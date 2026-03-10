# How This Project Works — CreateX Architects Website

> A comprehensive guide for the client explaining every page, component, button, and field in the **CreateX Architects** website.

---

## Table of Contents

1. [Overview](#overview)
2. [Global Components](#global-components)
   - [Navigation Bar (Navbar)](#1-navigation-bar-navbar)
   - [Footer](#2-footer)
   - [Design AI Chatbot](#3-design-ai-chatbot)
   - [Theme Toggle (Dark/Light Mode)](#4-theme-toggle-darklight-mode)
3. [Pages](#pages)
   - [Home Page](#1-home-page)
   - [About Page](#2-about-page)
   - [Services Page](#3-services-page)
   - [Gallery Page](#4-gallery-page)
   - [Project Detail Page](#5-project-detail-page)
   - [Contact Page](#6-contact-page)
4. [Technical Architecture](#technical-architecture)

---

## Overview

The CreateX Architects website is a **full-stack web application** built with:
- **Frontend**: React + TypeScript + Vite (with TailwindCSS)
- **Backend**: Node.js + Express + MongoDB
- **AI Integration**: Google Gemini API (for the Design AI chatbot)
- **Email**: SMTP integration for contact form auto-replies

The website has **6 main pages** and **4 global components** that appear on every page.

---

## Global Components

These components are visible on **every page** of the website.

---

### 1. Navigation Bar (Navbar)

The top navigation bar is fixed and follows the user as they scroll.

![Navbar with logo and navigation links — Light Mode](docs/screenshots/home-hero.png)

![Navbar with logo and navigation links — Dark Mode](docs/screenshots/home-hero-dark.png)

| Element | Description |
|---------|-------------|
| **Logo** (CREATEXARCHITECTS) | Company brand logo in the top-left. Clicking it navigates to the Home page. The **X** and **H** are highlighted in gold (primary brand color). |
| **Home** link | Navigates to the Home page (`/`). Highlighted in gold when active. |
| **About us** link | Navigates to the About page (`/about`). |
| **Services** link | Navigates to the Services page (`/services`). |
| **Gallery** link | Navigates to the Gallery page (`/gallery`). |
| **Contact** button | A gold pill-shaped CTA button that navigates to the Contact page (`/contact`). |
| **Mobile Menu** (☰) | On mobile/tablet screens, the nav links are replaced by a hamburger menu icon. Tapping it opens a full-screen gold overlay with navigation links. |

**Behavior:**
- The navbar is **transparent** at the top of the page and becomes a **solid background with blur** once the user scrolls down (> 50px).
- The active page link is underlined with a gold accent line.

---

### 2. Footer

The footer appears at the bottom of every page.

![Footer — Light Mode](docs/screenshots/footer.png)

![Footer — Dark Mode](docs/screenshots/footer-dark.png)

| Element | Description |
|---------|-------------|
| **Brand Section** (left) | Logo + tagline: *"Crafting innovative spaces that inspire and endure."* |
| **Social Icons** | Three circular icon buttons — 📍 Location (opens Google Maps), ✉️ Email (opens mail client), 📞 Phone (initiates a call). |
| **Quick Links** (middle) | Navigation shortcuts: Home, About Us, Services, Gallery, Contact. |
| **Contact Info** (right) | Company address, email (`createxarchitects@gmail.com`), and phone (`+91 7358 362 016`). |
| **Bottom Bar** | Copyright notice + "Designed & Developed by **ReinCodeX**". |

---

### 3. Design AI Chatbot

A floating AI-powered assistant available on all pages.

![Design AI Chatbot panel open showing welcome message and quick questions](docs/screenshots/chatbot.png)
(docs/screenshots/chatbot-dark.png)

| Element | Description |
|---------|-------------|
| **"DESIGN AI" Button** | Gold floating button at the bottom-right corner of every page. Shows a notification badge. Clicking it opens the chatbot panel. |
| **Header** | "AI DESIGN ASSISTANT — Powered by Gemini". Has a 🔄 refresh button (to start a new conversation) and ✕ close button. |
| **Welcome Message** | *"Welcome to CreateX. I am your AI Design Assistant. How can I help you visualize your dream space today?"* with a timestamp. |
| **Quick Questions** | Pre-built question buttons: "What services do you offer?", "How do I start a project?", "What's your design process?", "Can you help with renovations?", "What areas do you serve?" |
| **Text Input** | Placeholder: *"Ask about design, services..."* with a gold send button (➤). |
| **Disclaimer** | *"AI responses are for guidance only. Contact us for detailed consultation."* |

**How it works:** The chatbot sends user messages to the backend, which calls the **Google Gemini API** to generate architectural advice. The conversation history is stored in the browser session.

---

### 4. Theme Toggle (Dark/Light Mode)

| Element | Description |
|---------|-------------|
| **Moon/Sun Icon** (🌙/☀️) | A circular button at the bottom-right corner (below the chatbot). Clicking it toggles between **light mode** (cream/white) and **dark mode** (dark navy/black). |

---

## Pages

---

### 1. Home Page

**Route:** `/`

The landing page introduces the firm and creates a strong first impression.

![Home Hero — Light Mode](docs/screenshots/home-hero.png)

![Home Hero — Dark Mode](docs/screenshots/home-hero-dark.png)

#### Hero Section

| Element | Description |
|---------|-------------|
| **Badge** | "ARCHITECTURE STUDIO" — a small gold label at the top. |
| **Main Heading** | "CREATE **X** ARC **H** ITECTS" — the firm's name in large uppercase letters with gold-highlighted X and H. |
| **Tagline** | *"— You dream, We create. —"* in italic serif font. |
| **"Explore →" Button** | Gold filled CTA button. Navigates to the Gallery page (`/gallery`). Has a hover animation with an arrow slide. |
| **"Get Started" Button** | Outlined CTA button. Navigates to the Contact page (`/contact`). |
| **Quick Stats** | Three key metrics displayed below the buttons: **15+** Projects, **100%** Satisfaction, **2+** Awards. |
| **Architectural Illustration** | An animated SVG drawing of a building with trees, rendered in gold wireframe style. Includes floating accent cards: "Premium Design" and "Award Winning". |
| **Scroll Indicator** | "SCROLL" text with a bouncing arrow at the bottom center. |

---

#### Features Section — "What We Offer"

![Features Section — Light Mode](docs/screenshots/home-features.png)

![Features Section — Dark Mode](docs/screenshots/home-features-dark.png)

| Card | Icon | Description |
|------|------|-------------|
| **Residential Design** | 🏠 | *"Custom homes that reflect your lifestyle and aspirations."* |
| **Commercial Projects** | 🏢 | *"Innovative spaces that drive business success."* |
| **Landscape Planning** | 🌿 | *"Harmonious outdoor environments that complement architecture."* |
| **3D Visualization** | 📐 | *"Experience your project before construction begins."* |
| **Construction Management** | ⚙️ | *"Expert oversight from groundbreaking to completion."* |
| **Interior Design** | 🪑 | *"Thoughtfully curated spaces that inspire daily living."* |

**Behavior:** Each card has a hover effect — the icon background turns gold and scales up, and the title changes to gold.

---

#### CTA Section

![CTA Section — Light Mode](docs/screenshots/home-cta.png)

![CTA Section — Dark Mode](docs/screenshots/home-cta-dark.png)

| Element | Description |
|---------|-------------|
| **Heading** | "Ready to Build Your Dream?" on a gold background. |
| **Description** | *"Let's create something extraordinary together."* |
| **"Start Your Project →" Button** | White button on gold background. Navigates to Contact page. |

---

#### Footer Quote

| Element | Description |
|---------|-------------|
| **Quote** | *"You dream, **We create.**"* — The firm's motto displayed as a decorative quote. |

---

### 2. About Page

**Route:** `/about`

Tells the story of the firm, showcases the team, and highlights core values.

#### Hero Section

![About Hero — Light Mode](docs/screenshots/about-hero.png)

![About Hero — Dark Mode](docs/screenshots/about-hero-dark.png)

| Element | Description |
|---------|-------------|
| **Badge** | "Our Story" in gold uppercase. |
| **Heading** | "DESIGNING THE **EXTRAORDINARY**" — with "EXTRAORDINARY" in gold. |
| **Description** | *"We don't just build structures; we craft environments that inspire, endure, and elevate the human experience."* |
| **Background** | A blurred office image overlay. |

---

#### Legacy Section — "A LEGACY OF INNOVATION"

![Legacy Section — Light Mode](docs/screenshots/about-legacy.png)

![Legacy Section — Dark Mode](docs/screenshots/about-legacy-dark.png)

| Element | Description |
|---------|-------------|
| **Heading** | "A LEGACY OF **INNOVATION**" with "INNOVATION" in gold. |
| **Description Paragraphs** | Three paragraphs describing the firm's founding in 2024, vision, and portfolio. |
| **Stats Bar** | **15+** Projects · **1** Year · **2+** Awards. |
| **Quote Card** (right side) | A decorative dark card with an architecture icon and the quote: *"Architecture is a visual art, and the buildings speak for themselves."* |

---

#### Team Section — "Meet the Team"

![Team Section — Light Mode](docs/screenshots/about-team.png)

![Team Section — Dark Mode](docs/screenshots/about-team-dark.png)

| Team Member | Role | Experience |
|-------------|------|------------|
| **Ar. Hariharan. L** | Principal Architect | 03 years |
| **Ar. Balamurugan. L** | Architect | — |
| **Ar. Hemanath. S** | Architect | 1 year |

**Each team card shows:**
- Grayscale photo (turns to color on hover)
- Name, role, experience
- Hover overlay showing "View Profile" and specialization tags

**Clicking a team member** opens a **modal** with:
- Full-size photo
- Role and name
- Bio with **highlighted keywords** (in gold) for important terms like "Landscape Architecture", "CADD", etc.
- Experience and education details
- Specialization tags (gold pills)
- Email link and social media icons

---

#### Core Values Section

![Core Values — Light Mode](docs/screenshots/about-values.png)

![Core Values — Dark Mode](docs/screenshots/about-values-dark.png)

| Value | Icon | Description |
|-------|------|-------------|
| **Sustainability** | 🌱 | *"Every project we undertake prioritizes environmental responsibility and long-term ecological impact."* |
| **Innovation** | ✨ | *"We embrace cutting-edge technology and creative thinking to push the boundaries of what's possible."* |
| **Collaboration** | 🤝 | *"Our client partnerships are built on transparency, communication, and shared vision for success."* |

---

### 3. Services Page

**Route:** `/services`

Displays all architectural services offered by the firm.

#### Hero Section

![Services Hero — Light Mode](docs/screenshots/services-hero.png)

![Services Hero — Dark Mode](docs/screenshots/services-hero-dark.png)

| Element | Description |
|---------|-------------|
| **Badge** | "What We Do" in gold. |
| **Heading** | "Our **Expertise**" with "Expertise" in gold. |
| **Description** | *"Comprehensive solutions for every phase of your architectural journey."* |

---

#### Services List

![Services List — Light Mode](docs/screenshots/services-list.png)

![Services List — Dark Mode](docs/screenshots/services-list-dark.png)

Each service is displayed as an **expandable card**:

| Service | Features |
|---------|----------|
| **Architectural Design** | Concept Development, Feasibility Studies, Sustainable Integration, BIM Modeling |
| **Construction Management** | Project Scheduling, Budget Oversight, Quality Control, Vendor Coordination |
| **Interior Design** | Spatial Planning, Material Selection, Custom Millwork, Lighting Design |
| **Urban Planning** | Master Planning, Infrastructure Design, Public Space Design, Regulatory Compliance |
| **Renovation & Restoration** | Structural Assessments, Adaptive Reuse, Historical Preservation, Energy Retrofitting |
| **3D Visualization** | Photorealistic Renderings, Animation & Flythroughs, VR Walkthroughs, Shadow Analysis |

**Behavior:**
- Clicking on a service card **expands** it to show a detailed description and feature list.
- Each feature is shown with a checkmark (✓) icon.
- A "Learn More →" link navigates to the **Service Detail page**.

---

#### The CreateX Process Section

![Process steps section](docs/screenshots/services-process.png)

Shows the firm's workflow in numbered steps (e.g., Consultation → Concept → Design Development → Construction → Delivery).

---

### 4. Gallery Page

**Route:** `/gallery`

Showcases all completed and ongoing projects in a visual grid.

![Gallery — Light Mode](docs/screenshots/gallery.png)

![Gallery — Dark Mode](docs/screenshots/gallery-dark.png)

| Element | Description |
|---------|-------------|
| **Badge** | "Selected Works" in gold. |
| **Heading** | "Our **Portfolio**" with "Portfolio" in gold. |
| **Description** | *"Exploring the boundaries between function and form."* |

#### Filter Tabs

| Filter | Description |
|--------|-------------|
| **All** | Shows all projects (default). |
| **Residential** | Filters to residential design projects. |
| **Commercial** | Filters to commercial projects. |
| **Interior** | Filters to interior design projects. |
| **Urban** | Filters to urban planning projects. |

**Behavior:** The active filter tab has a gold filled background. Clicking a tab instantly filters the project grid below.

#### Project Cards

Each project card shows:
- **Full-bleed image** (grayscale, turns color on hover)
- **Featured badge** (gold "★ Featured" tag for featured projects)
- **Hover overlay** revealing: Category tag, Project title, Description, Location with pin icon, "View Project →" button
- **Clicking** navigates to the Project Detail page

---

### 5. Project Detail Page

**Route:** `/project/:id`

Shows full details of a selected project.

![Project Detail page for The Obsidian House](docs/screenshots/project-detail.png)

| Element | Description |
|---------|-------------|
| **"← Back to Gallery" link** | Returns to the Gallery page. |
| **Hero Image** | Large banner image of the project. |
| **Project Title** | e.g., "The Obsidian House". |
| **Category Badge** | e.g., "Residential" in a gold tag. |
| **Description** | Full project description paragraph. |
| **Project Info Cards** | Displayed in a grid: **Client** (name), **Location** (city), **Year** (completion year), **Area** (sq ft), **Budget** (₹). |
| **Image Gallery** | Multiple project images displayed in a grid/carousel. |
| **Related Info** | Contextual section about the design approach. |

---

### 6. Contact Page

**Route:** `/contact`

Allows visitors to send inquiries to the firm.

#### Hero Section

![Contact Hero — Light Mode](docs/screenshots/contact-hero.png)

![Contact Hero — Dark Mode](docs/screenshots/contact-hero-dark.png)

| Element | Description |
|---------|-------------|
| **Badge** | "Get in Touch" in gold. |
| **Heading** | "Let's Start **Creating**" with "Creating" in gold. |
| **Description** | *"Ready to bring your vision to life? Contact our team for consultations or project inquiries."* |

---

#### Contact Form & Info

![Contact Form — Light Mode](docs/screenshots/contact-form.png)

![Contact Form — Dark Mode](docs/screenshots/contact-form-dark.png)

##### Info Cards (Left Side)

| Card | Icon | Content |
|------|------|---------|
| **Our Studio** | 📍 | No 14, 1st floor, VGP Amudha Nagar, Maduravoyal, Chennai, Tamil Nadu 600095, India |
| **Email Us** | ✉️ | createxarchitects@gmail.com (clickable — opens email client) |
| **Call Us** | 📞 | +91 7358362016 / +91 9344585784 / +91 9444334439 |

##### Google Map

An embedded Google Map showing the firm's location. The map is initially displayed in grayscale and turns to color on hover.

##### Contact Form (Right Side)

| Field | Type | Validation |
|-------|------|------------|
| **First Name** | Text input | Required |
| **Last Name** | Text input | Required |
| **Email Address** | Email input | Required, must be valid email format |
| **Inquiry Type** | Dropdown select | Options: "General Inquiry", "Project Consultation", "Career Opportunity" |
| **Your Message** | Multiline textarea | Required, minimum 10 characters |
| **"Send Inquiry" Button** | Submit button | Gold background, shows loading spinner while sending |

**Form Behavior:**
1. **Validation** — If required fields are empty or email is invalid, red error messages appear below the respective fields.
2. **On Submit** — The form data is sent to the backend API (`POST /api/contact`).
3. **Success** — A green success banner appears: *"Thank you for your inquiry!"*. The form resets.
4. **Failure** — A red error banner shows the error message.
5. **Email Notifications** — On successful submission:
   - An **admin notification email** is sent to `createxarchitects@gmail.com`
   - An **auto-reply email** is sent to the visitor's email address

---

## GitHub Pages Static Version

In addition to the full-stack application, a **standalone static HTML version** is available for deployment via **GitHub Pages** — no server or database required.

### What's Included

The file `docs/index.html` is a single-page application that contains:

- All **6 pages** (Home, About, Services, Gallery, Project Detail, Contact) with hash-based routing (`#home`, `#about`, etc.)
- All **12 projects** with images, details, filtering, and individual project detail views
- All **6 services** with expandable detail cards and feature lists
- All **3 team members** with clickable profile modals
- **Dark/Light mode** toggle with localStorage persistence
- **Scroll animations**, mobile-responsive navbar, and contact form
- **Google Maps** embed for the office location

### What's Not Included (Requires Full-Stack Backend)

| Feature | Reason |
|---------|--------|
| AI Design Assistant chatbot | Requires Google Gemini API (server-side) |
| Contact form email delivery | Requires SMTP email service (server-side) |
| Database storage | Contact submissions are shown as success but not stored |

### How to Deploy on GitHub Pages

1. Push the repository to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, select **Deploy from a branch**
4. Choose branch `main` and folder `/docs`
5. Click **Save** — the site will be live at `https://<username>.github.io/<repo-name>/`

---

## Technical Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (React + Vite)                  │
│  ┌──────────┬──────────┬──────────┬──────────┬─────────┐ │
│  │   Home   │  About   │ Services │ Gallery  │ Contact │ │
│  └────┬─────┴────┬─────┴────┬─────┴────┬─────┴────┬────┘ │
│       │          │          │          │          │       │
│  ┌────┴──────────┴──────────┴──────────┴──────────┴────┐ │
│  │          Navbar · Footer · ThemeToggle               │ │
│  │                 DesignAssistant (AI)                  │ │
│  └─────────────────────┬───────────────────────────────┘ │
└────────────────────────┼─────────────────────────────────┘
                         │ API Calls
┌────────────────────────┼─────────────────────────────────┐
│               SERVER (Express + MongoDB)                  │
│  ┌─────────────────────┴───────────────────────────────┐ │
│  │  GET /api/projects   — Fetch projects (with filters) │ │
│  │  GET /api/projects/:id — Fetch single project        │ │
│  │  GET /api/services   — Fetch services                │ │
│  │  GET /api/team       — Fetch team members            │ │
│  │  POST /api/contact   — Submit contact form           │ │
│  │  POST /api/ai-assistant — AI chat (Gemini API)       │ │
│  └──────────────────────────────────────────────────────┘ │
│  ┌──────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │   MongoDB    │  │ Gemini API  │  │  SMTP Email     │  │
│  │  (Database)  │  │  (AI Chat)  │  │  (Nodemailer)   │  │
│  └──────────────┘  └─────────────┘  └─────────────────┘  │
└──────────────────────────────────────────────────────────┘

    ┌──────────────────────────────────────────────────┐
    │        STATIC VERSION (GitHub Pages)              │
    │  docs/index.html — All pages inlined as SPA      │
    │  docs/404.html   — SPA redirect handler          │
    │  (No server required — pure client-side)          │
    └──────────────────────────────────────────────────┘
```

### API Endpoints

| Method | Route | Purpose |
|--------|-------|---------|
| `GET` | `/api/projects` | Fetch all projects (supports `?category=`, `?featured=`, `?limit=` filters) |
| `GET` | `/api/projects/:id` | Fetch a single project by ID |
| `GET` | `/api/services` | Fetch all service offerings |
| `GET` | `/api/team` | Fetch all team members |
| `POST` | `/api/contact` | Submit a contact form (validated, rate-limited) |
| `POST` | `/api/ai-assistant` | Send a message to the AI Design Assistant (rate-limited) |

### Database Collections

| Collection | Fields |
|------------|--------|
| **Projects** | id, title, category, location, year, description, imageUrl, images[], client, budget, area, featured |
| **Services** | id, title, description, icon, tagline, features[] |
| **Team Members** | id, name, role, bio, imageUrl, specializations[], email, linkedin, experience, education |
| **Contacts** | firstName, lastName, email, inquiryType, message, status, submittedAt |

---

*Document generated on March 1, 2026 · Updated on March 10, 2026 — CreateX Architects*
