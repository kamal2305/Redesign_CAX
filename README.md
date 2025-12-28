<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# CreateX Architects - Architecture Firm Website

A modern, responsive website for CreateX Architects featuring project galleries, services, team profiles, and an AI-powered design assistant.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB (local or cloud instance)
- Gemini API Key (for AI assistant feature)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/createx_architects
   GEMINI_API_KEY=your_api_key_here
   PORT=5000
   
   # Email Configuration (for contact form notifications)
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_app_password
   ADMIN_EMAIL=admin@createxarchitects.com
   
   # Optional: For custom SMTP servers
   # SMTP_HOST=smtp.example.com
   # SMTP_PORT=587
   # SMTP_SECURE=false
   ```
   
   **Note:** For Gmail, you'll need to use an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password. For other email providers, configure SMTP settings accordingly.

3. **Run in development mode:**
   ```bash
   npm run dev:all
   ```
   This starts both frontend (port 3000) and backend (port 5000) servers.

### Production Build

**Build and run production server:**
```bash
npm run production
```

**Or use Windows scripts:**
- PowerShell: `.\start-production.ps1`
- Command Prompt: `start-production.bat`

The production server will run on **http://localhost:5000**

## 📋 Available Scripts

- `npm run dev` - Start Vite dev server (frontend only)
- `npm run dev:server` - Start Express server (backend only)
- `npm run dev:all` - Start both frontend and backend
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run production` - Build and start production server

## 🏗️ Project Structure

```
createx-architects/
├── components/          # React components
├── pages/              # Page components
├── models/             # MongoDB models (Project, Service, TeamMember, Contact)
├── services/           # API services (emailService, geminiService)
├── middleware/         # Express middleware (validation, errorHandler)
├── server.ts           # Express backend server
├── dist/               # Production build output
└── package.json        # Dependencies and scripts
```

## ✨ Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/Light theme toggle
- ✅ Project gallery with filtering
- ✅ Services showcase
- ✅ Team member profiles
- ✅ Contact form with validation and email notifications
- ✅ AI-powered design assistant
- ✅ MongoDB database integration
- ✅ RESTful API endpoints
- ✅ Production-ready error handling

## 📚 Documentation

- [AUDIT_REPORT.md](./AUDIT_REPORT.md) - Comprehensive audit and fixes
- [PRODUCTION_BUILD.md](./PRODUCTION_BUILD.md) - Production deployment guide
- [PRODUCTION_STATUS.md](./PRODUCTION_STATUS.md) - Build status and verification

## 🔧 API Endpoints

### Public Endpoints

- `GET /api/projects` - Get all projects
- `GET /api/services` - Get all services
- `GET /api/team` - Get all team members
- `POST /api/contact` - Submit contact form (with validation, database persistence, and email notifications)
- `POST /api/ai-assistant` - Get AI design advice

### Contact API Details

**POST /api/contact**
- Validates input fields (name, email, message)
- Saves submission to MongoDB
- Sends email notification to admin
- Sends auto-reply confirmation to user
- Returns success response with submission ID

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "inquiryType": "Project Consultation",
  "message": "I'm interested in your services..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your inquiry. We will get back to you soon!",
  "data": {
    "id": "contact_id",
    "submittedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Admin Endpoints (Optional)

- `GET /api/contact` - Get all contact submissions (with pagination and filtering)
  - Query params: `status`, `page`, `limit`, `sort`
- `GET /api/contact/:id` - Get a specific contact submission

## 🌐 Deployment

See [PRODUCTION_BUILD.md](./PRODUCTION_BUILD.md) for detailed deployment instructions.

## 📝 License

Private project for CreateX Architects
# create-X-architects
# create-X-architects
