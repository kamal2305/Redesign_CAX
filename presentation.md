# CreateX Architects — Website Project Presentation

<div align="center">

### 🏛️ **CREATEXARCHITECTS**

*Where Vision Meets Structure*

**Presented to:** Ar. Hariharan. L — Principal Architect
**Presented by:** Kamalesh T T — Full-Stack Developer
**Date:** March 10, 2026

</div>

---

## 📋 Project Overview

A modern, premium **full-stack portfolio website** designed and developed for **CreateX Architects** — showcasing the firm's projects, services, team, and brand identity with a luxury aesthetic and professional-grade functionality.

| | |
|---|---|
| **Project** | CreateX Architects — Company Portfolio Website |
| **Goal** | Establish a strong digital presence for the architectural firm |
| **Platform** | Full-stack responsive web application |
| **Status** | ✅ Completed & Deployed |

---

## 🎨 Design Philosophy

The website was designed with a **luxury architectural aesthetic** in mind:

- **Gold & Cream** brand color palette reflecting premium quality
- **Dark & Light mode** for user preference
- **Smooth animations** — scroll reveals, hover effects, and micro-interactions
- **Custom SVG illustrations** — hand-crafted architectural illustrations
- **Typography** — Modern display fonts paired with elegant serif accents
- **Mobile-first responsive design** — seamless across all devices

---

## 🖥️ Pages Built — Visual Walkthrough

### 1. Home Page — First Impression

The landing page makes a bold statement with animated hero text, architectural SVG illustration, and quick stats.

**Light Mode:**
![Home Page — Light Mode](docs/screenshots/home-hero.png)

**Dark Mode:**
![Home Page — Dark Mode](docs/screenshots/home-hero-dark.png)

**Key Elements:**
- Animated "CREATEXARCHITECTS" branding with gold-highlighted **X** and **H**
- Tagline: *"You dream, We create."*
- Quick stats: **15+ Projects** · **100% Satisfaction** · **2+ Awards**
- "Explore" & "Get Started" call-to-action buttons
- Custom animated SVG building illustration

---

### Features Section — "What We Offer"

Six service cards with hover animations showcasing core offerings.

**Light Mode:**
![Features Section — Light Mode](docs/screenshots/home-features.png)

**Dark Mode:**
![Features Section — Dark Mode](docs/screenshots/home-features-dark.png)

---

### Call to Action — "Ready to Build Your Dream?"

![CTA Section — Light Mode](docs/screenshots/home-cta.png)

![CTA Section — Dark Mode](docs/screenshots/home-cta-dark.png)

---

### 2. About Page — The Story & Team

Tells the brand story and introduces the team with interactive member cards.

![About Hero — Light Mode](docs/screenshots/about-hero.png)

![About Hero — Dark Mode](docs/screenshots/about-hero-dark.png)

---

#### Legacy Section — "A LEGACY OF INNOVATION"

![Legacy Section — Light Mode](docs/screenshots/about-legacy.png)

![Legacy Section — Dark Mode](docs/screenshots/about-legacy-dark.png)

---

#### Meet the Team

Interactive team cards — grayscale photos that turn full-color on hover, with popup modals showing full bios, specializations, and contact info.

| Team Member | Role | Experience |
|-------------|------|------------|
| **Ar. Hariharan. L** | Principal Architect | 03 years |
| **Ar. Balamurugan. L** | Architect | — |
| **Ar. Hemanath. S** | Architect | 1 year |

![Team Section — Light Mode](docs/screenshots/about-team.png)

![Team Section — Dark Mode](docs/screenshots/about-team-dark.png)

---

#### Core Values

![Core Values — Light Mode](docs/screenshots/about-values.png)

![Core Values — Dark Mode](docs/screenshots/about-values-dark.png)

---

### 3. Services Page — What You Offer

Six expandable service cards with detailed feature lists.

![Services Hero — Light Mode](docs/screenshots/services-hero.png)

![Services Hero — Dark Mode](docs/screenshots/services-hero-dark.png)

**Services included:**

| Service | Key Features |
|---------|-------------|
| Architectural Design | Concept Development, Feasibility Studies, BIM Modeling |
| Construction Management | Project Scheduling, Budget Oversight, Quality Control |
| Interior Design | Spatial Planning, Material Selection, Lighting Design |
| Urban Planning | Master Planning, Public Space Design, Compliance |
| Renovation & Restoration | Structural Assessments, Historical Preservation |
| 3D Visualization | Photorealistic Renderings, VR Walkthroughs |

![Services List — Light Mode](docs/screenshots/services-list.png)

![Services List — Dark Mode](docs/screenshots/services-list-dark.png)

---

#### The CreateX Process

![Process Steps](docs/screenshots/services-process.png)

---

### 4. Gallery Page — Project Portfolio

A filterable gallery showcasing **12 projects** across 4 categories.

![Gallery — Light Mode](docs/screenshots/gallery.png)

![Gallery — Dark Mode](docs/screenshots/gallery-dark.png)

**Filter Categories:** All · Residential · Commercial · Interior · Urban

**Projects include:**
- The Obsidian House (Residential, Chennai)
- Vertex Tower (Commercial, Mumbai)
- Loft 92 (Interior, Bangalore)
- The Bridge Project (Urban, Hyderabad)
- Villa Serene (Residential, Coorg)
- Green Campus (Urban, Kochi)
- *and 6 more...*

Clicking a project opens a **detailed project page** with hero image, description, client info, budget, area, and image gallery.

![Project Detail](docs/screenshots/project-detail.png)

---

### 5. Contact Page — Get in Touch

A professional contact page with form, studio info, and embedded Google Map.

![Contact Hero — Light Mode](docs/screenshots/contact-hero.png)

![Contact Hero — Dark Mode](docs/screenshots/contact-hero-dark.png)

![Contact Form — Light Mode](docs/screenshots/contact-form.png)

![Contact Form — Dark Mode](docs/screenshots/contact-form-dark.png)

**Contact Form Fields:**
- First Name, Last Name, Email, Inquiry Type (dropdown), Message
- Validation with real-time error messages
- On submit: saves to database + sends admin email + auto-reply to visitor

---

## 🤖 AI Design Assistant

A floating chatbot powered by **Google Gemini AI**, available on every page.

![AI Chatbot](docs/screenshots/chatbot.png)

![AI Chatbot — Dark Mode](docs/screenshots/chatbot-dark.png)

**Features:**
- Answers architecture and design questions
- Pre-built quick question buttons
- Conversation session management
- Branded as "AI DESIGN ASSISTANT — Powered by Gemini"

---

## 🌗 Dark / Light Mode

Every page supports **both light and dark themes** with a one-click toggle.

- Light mode: Cream and gold palette
- Dark mode: Deep navy/charcoal with gold accents
- User preference is respected

---

## 📊 Global Components

These appear on **every page** automatically:

| Component | Description |
|-----------|-------------|
| **Navbar** | Fixed top bar with logo + links + mobile hamburger menu |
| **Footer** | Brand info, quick links, contact details, social icons |
| **Theme Toggle** | Dark/Light mode switch button |
| **AI Chatbot** | Floating "DESIGN AI" assistant button |

---

## ⚙️ Behind the Scenes (Technical Summary)

> *This section is for reference — the technology that powers the website.*

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 + TypeScript + Vite + TailwindCSS |
| **Backend** | Node.js + Express 5 REST API |
| **Database** | MongoDB (Atlas cloud) |
| **AI** | Google Gemini API |
| **Email** | Nodemailer SMTP (admin notifications + auto-replies) |
| **Security** | Helmet.js, CORS, rate limiting, input validation |

**8 API endpoints** powering all data operations.
**4 database collections** — Projects, Services, Team Members, Contacts.

---

## 📦 What's Delivered

| # | Deliverable | Status |
|---|------------|--------|
| 1 | Responsive website (6 pages) | ✅ |
| 2 | Backend API (6 endpoints) | ✅ |
| 3 | MongoDB database with seed data | ✅ |
| 4 | AI Design Assistant chatbot | ✅ |
| 5 | Contact form with email notifications | ✅ |
| 6 | Dark/Light mode theming | ✅ |
| 7 | Team profiles with bios & modals | ✅ |
| 8 | Project gallery with 12 projects | ✅ |
| 9 | Hosting setup & deployment | ✅ |
| 10 | Project documentation (30 screenshots) | ✅ |
| 11 | **GitHub Pages static deployment** (`docs/index.html`) | ✅ |

---

## 💰 Investment Summary

| Service | Amount |
|---------|--------|
| Frontend Development | ₹8,000 |
| Backend Development | ₹5,000 |
| Database Design & Setup | ₹2,500 |
| AI Chatbot Integration | ₹3,000 |
| Hosting Services | ₹3,500 |
| Database Cloud Service | ₹3,000 |
| **Total** | **₹25,000** |

---

## 🛡️ Post-Delivery Support

- **30 days** of free bug-fix support from delivery date
- **3 rounds** of minor revisions included (text, colors, content)
- Major features and redesigns quoted separately
- Full source code ownership transferred upon payment

---

## 📞 Contact Developer

| | |
|---|---|
| **Developer** | Kamalesh T T |
| **Role** | Freelance Full-Stack Developer |
| **Firm** | ReinCodeX |

---

<div align="center">

*Thank you for trusting us to build your digital presence.*

**CreateX Architects × ReinCodeX**

*March 2026*

</div>
