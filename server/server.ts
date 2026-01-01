import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import { ProjectModel } from './models/Project.js';
import { ServiceModel } from './models/Service.js';
import { TeamMemberModel } from './models/TeamMember.js';
import { ContactModel } from './models/Contact.js';
import { PROJECTS, SERVICES, TEAM } from './constants.js';
import { getArchitecturalAdvice } from './services/geminiService.js';
import { sendContactNotification, sendAutoReply } from './services/emailService.js';
import { contactValidationRules, validate } from './middleware/validation.js';
import { errorHandler, asyncHandler, CustomError } from './middleware/errorHandler.js';
import { generalLimiter, aiLimiter, contactLimiter } from './middleware/rateLimit.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === 'production';

// Security middleware (per PRD Section 5.2)
app.use(helmet({
  contentSecurityPolicy: isProduction ? undefined : false, // Disable CSP in dev for hot reload
  crossOriginEmbedderPolicy: false, // Allow embedding external images
}) as any);

// CORS configuration - restrict origins in production
const corsOptions = {
  origin: isProduction 
    ? (process.env.ALLOWED_ORIGINS || 'https://createxarchitects.com').split(',')
    : true, // Allow all in development
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions) as any);
app.use(express.json() as any);

// Apply general rate limiting to all routes
app.use(generalLimiter as any);

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/createx_architects';
let isMongoConnected = false;

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    isMongoConnected = true;
    await seedDatabase();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('⚠️ Running with static fallback data (MongoDB unavailable)');
  });

// Listen for connection events
mongoose.connection.on('connected', () => {
  isMongoConnected = true;
});
mongoose.connection.on('disconnected', () => {
  isMongoConnected = false;
});

// Seeding logic for initial run
async function seedDatabase() {
  const projectCount = await ProjectModel.countDocuments();
  if (projectCount === 0) {
    await ProjectModel.insertMany(PROJECTS);
    await ServiceModel.insertMany(SERVICES);
    await TeamMemberModel.insertMany(TEAM);
    console.log('Database seeded with initial data');
  }
}

// Helper function to transform MongoDB _id to id
const transformId = (doc: any) => {
  if (!doc) return doc;
  const obj = doc.toObject ? doc.toObject() : doc;
  if (obj._id) {
    obj.id = obj._id.toString();
    delete obj._id;
  }
  return obj;
};

// API Routes

// Projects API with filtering, pagination support
app.get('/api/projects', async (req, res) => {
  try {
    // Fallback to static data if MongoDB is not connected
    if (!isMongoConnected) {
      const { category, featured, limit } = req.query;
      let filteredProjects = [...PROJECTS];
      
      if (category && category !== 'All') {
        filteredProjects = filteredProjects.filter(p => p.category === category);
      }
      if (featured === 'true') {
        filteredProjects = filteredProjects.filter(p => p.featured);
      }
      if (limit) {
        filteredProjects = filteredProjects.slice(0, parseInt(limit as string, 10));
      }
      
      res.json(filteredProjects);
      return;
    }

    const { category, featured, limit, page = 1 } = req.query;
    
    // Build query
    const query: any = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (featured === 'true') {
      query.featured = true;
    }

    // Pagination
    const pageNum = parseInt(page as string, 10) || 1;
    const limitNum = limit ? parseInt(limit as string, 10) : 0;
    const skip = limitNum ? (pageNum - 1) * limitNum : 0;

    // Execute query
    let projectsQuery = ProjectModel.find(query).sort({ featured: -1, createdAt: -1 });
    
    if (limitNum > 0) {
      projectsQuery = projectsQuery.skip(skip).limit(limitNum);
    }

    const projects = await projectsQuery;
    res.json(projects.map(transformId));
  } catch (error) {
    console.error('Error fetching projects:', error);
    // Fallback to static data on error
    res.json(PROJECTS);
  }
});

// Get single project by ID
app.get('/api/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Fallback to static data if MongoDB is not connected
    if (!isMongoConnected) {
      const project = PROJECTS.find(p => p.id === id);
      if (!project) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }
      res.json(project);
      return;
    }
    
    // Try to find by MongoDB ObjectId or by custom id field
    let project = null;
    
    if (mongoose.Types.ObjectId.isValid(id)) {
      project = await ProjectModel.findById(id);
    }
    
    // If not found by ObjectId, try to find by custom id field
    if (!project) {
      project = await ProjectModel.findOne({ id: id });
    }
    
    if (!project) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    
    res.json(transformId(project));
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

app.get('/api/services', async (req, res) => {
  try {
    // Fallback to static data if MongoDB is not connected
    if (!isMongoConnected) {
      res.json(SERVICES);
      return;
    }
    const services = await ServiceModel.find();
    res.json(services.map(transformId));
  } catch (error) {
    console.error('Error fetching services:', error);
    // Fallback on error
    res.json(SERVICES);
  }
});

app.get('/api/team', async (req, res) => {
  try {
    // Fallback to static data if MongoDB is not connected
    if (!isMongoConnected) {
      res.json(TEAM);
      return;
    }
    const team = await TeamMemberModel.find();
    res.json(team.map(transformId));
  } catch (error) {
    console.error('Error fetching team:', error);
    // Fallback on error
    res.json(TEAM);
  }
});

// Contact API Routes

/**
 * POST /api/contact - Submit a contact form
 * Validates input, saves to database, and sends email notifications
 */
app.post(
  '/api/contact',
  contactLimiter as any,
  asyncHandler(async (req, res) => {
    const { firstName, lastName, email, inquiryType, message } = req.body;

    // Basic validation
    if (!firstName || !lastName || !email || !message) {
      res.status(400).json({
        success: false,
        error: 'Please fill in all required fields (First Name, Last Name, Email, Message)',
      });
      return;
    }

    // Save contact submission to database
    const contact = new ContactModel({
      firstName,
      lastName,
      email,
      inquiryType: inquiryType || 'General Inquiry',
      message,
      status: 'new',
    });

    await contact.save();

    // Send email notifications (non-blocking)
    // Send notification to admin
    sendContactNotification({ firstName, lastName, email, inquiryType: inquiryType || 'General Inquiry', message })
      .catch(err => console.error('Failed to send admin notification:', err));

    // Send auto-reply to user
    sendAutoReply({ firstName, lastName, email, inquiryType: inquiryType || 'General Inquiry', message })
      .catch(err => console.error('Failed to send auto-reply:', err));

    res.status(201).json({
      success: true,
      message: 'Thank you for your inquiry. We will get back to you soon!',
      data: {
        id: contact._id.toString(),
        submittedAt: contact.submittedAt,
      },
    });
  })
);

/**
 * GET /api/contact - Get all contact submissions (Admin endpoint)
 * TODO: Add authentication middleware in production
 */
app.get(
  '/api/contact',
  asyncHandler(async (req, res) => {
    const { status, page = 1, limit = 20, sort = '-submittedAt' } = req.query;

    // Build query with NoSQL injection prevention
    const query: any = {};
    const allowedStatuses = ['new', 'read', 'replied', 'archived'];
    if (status && typeof status === 'string' && allowedStatuses.includes(status)) {
      query.status = status;
    }

    // Pagination with bounds
    const pageNum = Math.max(1, parseInt(page as string, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit as string, 10) || 20));
    const skip = (pageNum - 1) * limitNum;

    // Sorting with allowed fields only (prevent injection)
    const allowedSortFields = ['submittedAt', 'status', 'firstName', 'lastName', 'email'];
    const sortString = sort.toString();
    const sortField = sortString.startsWith('-') ? sortString.substring(1) : sortString;
    const sortOrder = sortString.startsWith('-') ? -1 : 1;
    const finalSortField = allowedSortFields.includes(sortField) ? sortField : 'submittedAt';

    // Execute query
    const contacts = await ContactModel.find(query)
      .sort({ [finalSortField]: sortOrder })
      .skip(skip)
      .limit(limitNum)
      .select('-__v')
      .lean();

    const total = await ContactModel.countDocuments(query);

    res.json({
      success: true,
      data: contacts.map(transformId),
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  })
);

/**
 * GET /api/contact/:id - Get a specific contact submission (Admin endpoint)
 */
app.get(
  '/api/contact/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new CustomError('Invalid contact ID', 400);
    }

    const contact = await ContactModel.findById(id).select('-__v').lean();

    if (!contact) {
      throw new CustomError('Contact not found', 404);
    }

    res.json({
      success: true,
      data: transformId(contact),
    });
  })
);

// AI Design Assistant endpoint with rate limiting
app.post(
  '/api/ai-assistant',
  aiLimiter as any,
  asyncHandler(async (req, res) => {
    const { message } = req.body;
    
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      throw new CustomError('Message is required', 400);
    }

    const response = await getArchitecturalAdvice(message);
    res.json({ response });
  })
);

// Global error handler (must be after all routes)
app.use(errorHandler);

// Serve static files from the React app in production
if (isProduction) {
  const distPath = path.join(__dirname, '..', 'dist');
  app.use(express.static(distPath));
  
  // The "catchall" handler: for any request that doesn't match an API route, send back React's index.html file.
  app.get('*', (req, res) => {
    // Don't serve index.html for API routes
    if (req.path.startsWith('/api')) {
      return res.status(404).json({ error: 'API route not found' });
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  if (isProduction) {
    console.log(`Serving production build from ${path.join(__dirname, '..', 'dist')}`);
  } else {
    console.log('Running in development mode');
  }
});