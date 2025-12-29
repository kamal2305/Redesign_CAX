<div align="center">

# 🏛️ CreateX Architects

### *Where Vision Meets Structure*

[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Express](https://img.shields.io/badge/Express-5.1-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.15-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A modern, full-stack website for an award-winning architecture firm featuring an AI-powered design assistant, interactive project galleries, and comprehensive service showcase.

[**Live Demo**](#) · [**Documentation**](#-documentation) · [**API Reference**](#-api-reference) · [**Contributing**](#-contributing)

</div>

---

## 📸 Screenshots

<div align="center">
<table>
<tr>
<td align="center"><strong>🌙 Dark Mode</strong></td>
<td align="center"><strong>☀️ Light Mode</strong></td>
</tr>
<tr>
<td><img src="https://placehold.co/400x250/1a1a2e/ffffff?text=Dark+Theme" alt="Dark Theme"/></td>
<td><img src="https://placehold.co/400x250/f8fafc/1a1a2e?text=Light+Theme" alt="Light Theme"/></td>
</tr>
</table>
</div>

---

## ✨ Features

### 🎨 User Experience
| Feature | Description |
|---------|-------------|
| **Dark/Light Theme** | Automatic system preference detection with manual toggle and localStorage persistence |
| **Responsive Design** | Fully optimized for mobile, tablet, and desktop viewports |
| **Smooth Animations** | CSS transitions and hover effects throughout the application |
| **Accessibility** | WCAG-compliant with keyboard navigation and screen reader support |

### 🖼️ Project Showcase
| Feature | Description |
|---------|-------------|
| **Filterable Gallery** | Browse 12+ projects by category (Residential, Commercial, Cultural, Mixed-Use) |
| **Project Details** | Dedicated pages with full specifications, client info, and project timeline |
| **Image Lightbox** | Interactive gallery with thumbnail navigation and full-screen viewing |
| **Related Projects** | Smart recommendations based on project category |

### 👥 Team & Services
| Feature | Description |
|---------|-------------|
| **Team Profiles** | 8 team members with detailed bios, specializations, and social links |
| **Interactive Modals** | Click-to-view team member cards with education and experience details |
| **Service Pages** | Comprehensive showcase of 6 architectural services with features and CTAs |

### 🤖 AI Design Assistant
| Feature | Description |
|---------|-------------|
| **Gemini-Powered** | Intelligent chatbot powered by Google's Gemini AI |
| **Session Persistence** | Chat history preserved across page navigation via sessionStorage |
| **Quick Replies** | Pre-built suggestion buttons for common inquiries |
| **Rate Limiting** | 10 requests per minute to prevent abuse |
| **Company Knowledge** | Trained on CreateX Architects' portfolio, services, and expertise |

### 📧 Contact & Communication
| Feature | Description |
|---------|-------------|
| **Smart Contact Form** | Multi-field form with real-time validation |
| **Email Notifications** | Admin alerts and auto-reply confirmations via Nodemailer |
| **Inquiry Types** | Project Consultation, General Inquiry, Career Opportunities, Partnership |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0 or higher
- **MongoDB** 6.0+ (local installation or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Gemini API Key** ([Get one free](https://makersuite.google.com/app/apikey))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/createx-architects.git
cd createx-architects

# Install dependencies
npm install

# Copy environment template
cp .env.example .env
```

### Environment Configuration

Edit `.env` with your credentials:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/createx_architects

# AI Assistant
GEMINI_API_KEY=your_gemini_api_key_here

# Server
PORT=5000
NODE_ENV=development

# Email (Gmail example)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
ADMIN_EMAIL=admin@createxarchitects.com
```

> 💡 **Gmail Users:** You need an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password.

### Running the Application

```bash
# Development (starts both frontend & backend)
npm run dev:all

# Frontend only (port 3000)
npm run dev

# Backend only (port 5000)
npm run dev:server
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Project Structure

```
createx-architects/
│
├── 📁 client/                    # Frontend (React + Vite)
│   ├── 📁 src/
│   │   ├── 📁 components/          # Reusable React components
│   │   │   ├── DesignAssistant.tsx   # AI chatbot widget
│   │   │   ├── ErrorBoundary.tsx     # Error handling wrapper
│   │   │   ├── Footer.tsx            # Site footer
│   │   │   ├── Navbar.tsx            # Navigation header
│   │   │   └── ThemeToggle.tsx       # Dark/light mode switch
│   │   │
│   │   ├── 📁 pages/               # Route page components
│   │   │   ├── Home.tsx              # Landing page with hero section
│   │   │   ├── About.tsx             # Team profiles & company info
│   │   │   ├── Gallery.tsx           # Project showcase with filters
│   │   │   ├── ProjectDetail.tsx     # Individual project view
│   │   │   ├── Services.tsx          # Services listing
│   │   │   ├── ServiceDetail.tsx     # Individual service view
│   │   │   └── Contact.tsx           # Contact form
│   │   │
│   │   ├── 📄 App.tsx              # Main React application
│   │   ├── 📄 index.tsx            # React entry point
│   │   └── 📄 types.ts             # Frontend TypeScript interfaces
│   │
│   └── 📄 index.html             # HTML template
│
├── 📁 server/                    # Backend (Express + MongoDB)
│   ├── 📁 models/                # MongoDB/Mongoose schemas
│   │   ├── Project.ts              # Project data model
│   │   ├── TeamMember.ts           # Team member model
│   │   ├── Service.ts              # Service model
│   │   └── Contact.ts              # Contact submission model
│   │
│   ├── 📁 services/              # Business logic & external APIs
│   │   ├── geminiService.ts        # Google Gemini AI integration
│   │   └── emailService.ts         # Nodemailer email handling
│   │
│   ├── 📁 middleware/            # Express middleware
│   │   ├── errorHandler.ts         # Global error handling
│   │   ├── validation.ts           # Request validation
│   │   └── rateLimit.ts            # API rate limiting
│   │
│   ├── 📄 server.ts              # Express backend server
│   ├── 📄 constants.tsx          # Seed data (12 projects, 8 team members)
│   └── 📄 types.ts               # Backend TypeScript interfaces
│
├── 📁 dist/                      # Production build output
├── 📄 package.json               # Dependencies and scripts
├── 📄 tsconfig.json              # TypeScript configuration
├── 📄 vite.config.ts             # Vite build configuration
└── 📄 .env.example               # Environment variables template
```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite development server (frontend) |
| `npm run dev:server` | Start Express server with hot reload (backend) |
| `npm run dev:all` | Start both frontend and backend concurrently |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Start production server |
| `npm run production` | Build and start production server |

### Windows Quick Launch

```powershell
# PowerShell
.\start-production.ps1

# Command Prompt
start-production.bat
```

---

## 🔧 API Reference

### Base URL
- **Development:** `http://localhost:5000/api`
- **Production:** `https://yourdomain.com/api`

### Projects

| Method | Endpoint | Description | Rate Limit |
|--------|----------|-------------|------------|
| `GET` | `/projects` | Get all projects | 100/15min |
| `GET` | `/projects/:id` | Get project by ID | 100/15min |

**Query Parameters:**
- `category` - Filter by category (Residential, Commercial, Cultural, Mixed-Use)
- `featured` - Filter featured projects (`true`/`false`)
- `limit` - Number of results (default: 10)
- `page` - Pagination page number

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "title": "Skyline Tower",
      "category": "Commercial",
      "description": "A 45-story mixed-use development...",
      "imageUrl": "https://...",
      "images": ["...", "..."],
      "location": "Downtown Metro City",
      "year": 2024,
      "client": "Metro Development Corp",
      "budget": "$120M",
      "area": "1.2M sq ft",
      "featured": true
    }
  ]
}
```

### Services & Team

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/services` | Get all services |
| `GET` | `/team` | Get all team members |

### Contact Form

| Method | Endpoint | Description | Rate Limit |
|--------|----------|-------------|------------|
| `POST` | `/contact` | Submit inquiry | 5/hour |
| `GET` | `/contact` | Get all submissions (admin) | 100/15min |
| `GET` | `/contact/:id` | Get submission by ID (admin) | 100/15min |

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1 555-0123",
  "inquiryType": "Project Consultation",
  "message": "I'm interested in a residential project..."
}
```

### AI Assistant

| Method | Endpoint | Description | Rate Limit |
|--------|----------|-------------|------------|
| `POST` | `/ai-assistant` | Send chat message | 10/min |

**Request Body:**
```json
{
  "message": "What services do you offer?",
  "history": []
}
```

---

## 🔒 Security Features

- **Helmet.js** - HTTP security headers (XSS protection, content type sniffing, etc.)
- **Rate Limiting** - Protection against DDoS and brute force attacks
- **Input Validation** - Server-side validation on all endpoints
- **CORS** - Configured cross-origin resource sharing
- **Environment Variables** - Sensitive data kept out of codebase

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [PRODUCTION_BUILD.md](./PRODUCTION_BUILD.md) | Production deployment guide |
| [PRODUCTION_STATUS.md](./PRODUCTION_STATUS.md) | Build status and verification |
| [EMAIL_SETUP.md](./EMAIL_SETUP.md) | Email configuration guide |
| [AUDIT_REPORT.md](./AUDIT_REPORT.md) | Code audit and fixes |
| [.env.example](./.env.example) | Environment configuration template |

---

## 🛠️ Tech Stack

### Frontend
- **React 19.1** - UI library with hooks and functional components
- **TypeScript 5.8** - Type-safe JavaScript
- **Vite 6.4** - Next-generation frontend build tool
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **React Router 7** - Client-side routing

### Backend
- **Express 5.1** - Fast, minimalist web framework
- **MongoDB** - NoSQL document database
- **Mongoose 8.15** - MongoDB object modeling
- **Nodemailer** - Email sending library

### AI & APIs
- **Google Gemini** - Generative AI for design assistant
- **@google/genai** - Official Gemini SDK

### DevOps & Security
- **Helmet.js** - Security middleware
- **Express Rate Limit** - API rate limiting
- **Concurrently** - Run multiple scripts simultaneously

---

## 🚢 Deployment

### Production Build

```bash
# Build and start
npm run production

# Or separately
npm run build
npm run start
```

### Docker (Coming Soon)

```dockerfile
# Dockerfile example
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

### Environment Variables for Production

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/createx
GEMINI_API_KEY=your_production_key
PORT=5000
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is proprietary software developed for **CreateX Architects**.

---

<div align="center">

**Built with ❤️ by the CreateX Development Team**

[⬆ Back to Top](#-createx-architects)

</div>
