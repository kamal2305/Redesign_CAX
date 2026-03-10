# 🏛️ CreateX Architects

> **Where Vision Meets Structure** — A modern architecture firm website with AI-powered design assistant

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Express](https://img.shields.io/badge/Express-5.2-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-9.0-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ 
- **MongoDB** 6.0+ (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Gemini API Key** ([Get free key](https://makersuite.google.com/app/apikey))

### Installation

```bash
# Clone and install
git clone https://github.com/yourusername/createx-architects.git
cd createx-architects
npm install

# Configure environment
cp .env.example .env
# Edit .env with your credentials
```

### Environment Variables

```env
# Database
MONGODB_URI=mongodb://localhost:27017/createx_architects

# AI Assistant
GEMINI_API_KEY=your_gemini_api_key

# Server
PORT=5000
NODE_ENV=development

# Email (optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
ADMIN_EMAIL=admin@createxarchitects.com
```

### Run the Application

```bash
# Development (frontend + backend)
npm run dev:all

# Frontend only (http://localhost:3000)
npm run dev

# Backend only (http://localhost:5000)
npm run dev:server

# Production build
npm run production
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎨 **Dark/Light Theme** | System preference detection with manual toggle |
| 🖼️ **Project Gallery** | Filterable showcase with 12+ architecture projects |
| 👥 **Team Profiles** | Interactive team member cards with detailed bios |
| 🤖 **AI Design Assistant** | Gemini-powered chatbot for architecture inquiries |
| 📧 **Contact Form** | Email notifications with auto-reply system |
| 📱 **Responsive Design** | Optimized for mobile, tablet, and desktop |

---

## 📁 Project Structure

```
createx-architects/
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── DesignAssistant.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── pages/              # Route pages
│   │   │   ├── Home.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── ProjectDetail.tsx
│   │   │   ├── Services.tsx
│   │   │   └── Contact.tsx
│   │   ├── App.tsx
│   │   ├── config.ts
│   │   └── types.ts
│   └── index.html
│
├── server/                     # Express Backend
│   ├── config/
│   │   └── database.ts         # MongoDB connection
│   ├── middleware/
│   │   ├── errorHandler.ts
│   │   ├── rateLimit.ts
│   │   └── validation.ts
│   ├── models/
│   │   ├── Project.ts
│   │   ├── Service.ts
│   │   ├── TeamMember.ts
│   │   └── Contact.ts
│   ├── services/
│   │   ├── geminiService.ts    # AI integration
│   │   └── emailService.ts
│   ├── server.ts
│   ├── constants.ts            # Seed data
│   └── types.ts
│
├── docs/                       # GitHub Pages Static Site
│   ├── index.html              # Standalone SPA (all pages inlined)
│   ├── 404.html                # SPA redirect handler
│   └── screenshots/            # 30 annotated screenshots
│
├── _archive/                   # Archived dev files
│   ├── docs/                   # Old documentation
│   └── dist/                   # Old build artifacts
│
├── scripts/                    # Utility scripts
│   ├── start-production.bat
│   └── start-production.ps1
│
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (frontend) |
| `npm run dev:server` | Start Express server (backend) |
| `npm run dev:all` | Start both concurrently |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run production` | Build + start production |
| `npm run preview` | Preview production build |

---

## 🔧 API Endpoints

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | List all projects |
| GET | `/api/projects/:id` | Get project by ID |

**Query params:** `category`, `featured`, `limit`, `page`

### Services & Team
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/services` | List all services |
| GET | `/api/team` | List all team members |

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |

### AI Assistant
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai-assistant` | Send chat message |

---

## 🔒 Security

- **Helmet.js** — HTTP security headers
- **Rate Limiting** — API abuse protection
- **Input Validation** — Server-side validation with express-validator
- **CORS** — Configured cross-origin policies
- **Environment Variables** — Secrets kept out of code

---

## 🛠️ Tech Stack

**Frontend:** React 19.2 • TypeScript • Vite • React Router 7

**Backend:** Express 5.2 • MongoDB • Mongoose 9.0 • Nodemailer

**AI:** Google Gemini API

**Security:** Helmet • Express Rate Limit • CORS

---

## 🌐 GitHub Pages Deployment

The website has a **standalone static version** in the `docs/` folder for deployment via **GitHub Pages** — no server required.

### How to Deploy

1. Push your code to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, select **Deploy from a branch**
4. Choose branch `main` and folder `/docs`
5. Click **Save** — your site will be live at `https://<username>.github.io/<repo-name>/`

### What's Included

- **Single-file SPA** (`docs/index.html`) — all 6 pages, 12 projects, 6 services, 3 team members inlined
- **Hash-based routing** — `#home`, `#about`, `#services`, `#gallery`, `#contact`
- **Dark/Light mode** with localStorage persistence
- **Scroll animations**, mobile menu, gallery filters, project detail views
- **404.html** redirect handler for SPA support

> **Note:** The static version does not include the AI chatbot or server-side contact form submission (these require the full-stack backend).

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [how-this-project-works.md](how-this-project-works.md) | Comprehensive guide explaining every page, component, and field |
| [presentation.md](presentation.md) | Project presentation for the client |
| [invoice.md](invoice.md) | Project invoice and billing details |

> Archived dev docs (setup guides, code review, PRD, etc.) are in the `_archive/docs/` folder.

---

## 📄 License

Proprietary software developed for **CreateX Architects**.

---

<div align="center">

**Built with ❤️ for CreateX Architects**

</div>
