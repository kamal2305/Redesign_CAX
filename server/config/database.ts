import mongoose from 'mongoose';
import { ProjectModel } from '../models/Project.js';
import { ServiceModel } from '../models/Service.js';
import { TeamMemberModel } from '../models/TeamMember.js';
import { PROJECTS, SERVICES, TEAM } from '../constants.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/createx_architects';

let isMongoConnected = false;

export const getConnectionStatus = () => isMongoConnected;

export const connectDatabase = async (): Promise<boolean> => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    isMongoConnected = true;
    await seedDatabase();
    return true;
  } catch (err) {
    console.error('MongoDB connection error:', err);
    console.log('⚠️ Running with static fallback data (MongoDB unavailable)');
    return false;
  }
};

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
export const transformId = (doc: any) => {
  if (!doc) return doc;
  const obj = doc.toObject ? doc.toObject() : doc;
  if (obj._id) {
    obj.id = obj._id.toString();
    delete obj._id;
  }
  return obj;
};
