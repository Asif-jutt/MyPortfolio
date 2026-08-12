# Product Requirements Document (PRD)
## Asif Hussain — Software Engineer Portfolio & Content Management System

> **Version:** 1.0  
> **Author:** Principal Software Architect  
> **Date:** 2026-08-12  
> **Cross-References:** [TRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md) · [App Flow](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/03_app_flow_document.md) · [UI/UX Brief](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md) · [Backend Schema](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md) · [Implementation Plan](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/06_implementation_plan.md)

---

## 1. Executive Summary & Goals

### 1.1 Product Vision

A high-performance, visually striking personal portfolio website and headless CMS for **Asif Hussain** — a Full-Stack Developer & AI/LLM Systems Engineer based in Lahore, Pakistan. The system serves as the primary digital presence targeting Engineering Hiring Managers, Technical Recruiters, and Clients seeking Full-Stack/AI solutions.

### 1.2 Core Objectives

| # | Objective | Success Metric | Target |
|---|-----------|---------------|--------|
| O1 | Showcase technical depth across Full-Stack & AI domains | Visitor time-on-site | ≥ 2 minutes avg |
| O2 | Drive recruiter/client engagement | Contact form submissions per month | ≥ 10 qualified leads |
| O3 | Demonstrate coding proficiency through live projects | Project detail view click-through rate | ≥ 30% of visitors |
| O4 | Enable frictionless CV distribution | Resume downloads per month | ≥ 25 downloads |
| O5 | Provide self-service content management | Admin CRUD operations without code deploys | 100% content editable |

### 1.3 Target Audience Personas

#### Persona 1: Engineering Hiring Manager ("Tariq")
- **Goal:** Assess Asif's technical range and project quality in < 3 minutes.
- **Key Actions:** Scan skill matrix → View 1–2 featured projects → Download CV → Shortlist.
- **Pain Points:** Generic portfolios with no live demos, unclear tech stack attribution.

#### Persona 2: Technical Recruiter ("Sarah")
- **Goal:** Quickly match Asif's skills to open job requisitions.
- **Key Actions:** Filter projects by category → Check skill proficiency levels → Send contact message.
- **Pain Points:** Portfolios that bury skills, no easy way to filter by technology.

#### Persona 3: Client / Collaborator ("Ahmed")
- **Goal:** Evaluate if Asif can deliver a specific AI or full-stack solution.
- **Key Actions:** Explore AI/LLM projects → Read case study details → Submit project inquiry via contact form.
- **Pain Points:** No detailed breakdowns of AI work, unclear availability.

---

## 2. Feature Hierarchy & Epics

### 2.1 P0 — Must Have (MVP Launch Blockers)

| Epic ID | Epic Name | Features |
|---------|-----------|----------|
| E-P0-01 | **Hero & Bio Section** | Animated headline ("Full-Stack Developer \| AI & LLM Systems Engineer"), live status badge ("Open for Full-Stack & AI Roles"), primary CTA "Download Resume" button (links to `/static/resume/Asif_Hussain_Resume.pdf`), secondary CTA "Get In Touch" button (scrolls to `#contact`), social links (GitHub: `github.com/Asif-Hussain`, LinkedIn: `linkedin.com/in/asif-hussain`) |
| E-P0-02 | **Interactive Skill Matrix** | Five category groupings: **Languages** (Python, C++, C, JavaScript, SQL, Dart), **Web & Mobile Frameworks** (React, Node.js, ASP.NET MVC, .NET Core, Flask, Flutter), **AI/ML & RAG** (LangChain, LLM & RAG Systems, Scikit-learn, Pandas, NumPy, Matplotlib), **Databases** (MongoDB, SQL Server), **Developer Tools** (Git, GitHub, VS Code, Visual Studio). Each skill displays: `name`, `icon`, `proficiency_level` (1–5 scale rendered as progress bar or dot indicators). Category tabs with animated filter transitions. |
| E-P0-03 | **Project Showcase** | Filterable gallery with tab bar: "All", "Full-Stack", "AI/ML", ".NET". Four pre-seeded projects: (1) **MessPro Digital Mess Management System** — C#, ASP.NET MVC, SQL Server, category: ".NET"; (2) **Full-Stack E-Commerce Platform** — React, Node.js, Express, MongoDB, category: "Full-Stack"; (3) **Machine Learning & Data Science Projects** — Python, Scikit-learn, Pandas, category: "AI/ML"; (4) **AI/LLM & RAG Systems Showcase** — LangChain, Custom Python integrations, category: "AI/ML". Each project card shows: title, summary (≤ 120 chars), tech stack pills, category badge, featured flag. Click opens a **Case Study Modal** with: full Markdown-rendered description, tech stack breakdown, GitHub link, live URL (if available). |
| E-P0-04 | **Education & Experience Timeline** | Interactive vertical timeline with two pre-seeded entries: (1) **BS Computer Science, UET Lahore** (Sep 2023 – May 2027, CGPA: 3.07/4.00); (2) **Full-Stack Academic Projects** (description of academic project work). Each entry displays: role/degree, organization, time period, description list, skills used tags. Scroll-triggered reveal animations. |
| E-P0-05 | **Contact Hub** | Form fields: `name` (required, 2–100 chars), `email` (required, valid email format), `subject` (required, 5–200 chars), `message` (required, 10–2000 chars). Client-side validation with inline error messages. Server-side rate limiting: max 5 submissions per IP per hour. On success: confirmation toast + message saved to MongoDB `contact_messages` collection. Django SMTP email notification sent to `asifhussain5115@gmail.com` on each new submission. |
| E-P0-06 | **Responsive Layout** | Breakpoints: Mobile (< 640px), Tablet (640–1024px), Desktop (> 1024px). All sections must render correctly across breakpoints. Navigation collapses to hamburger menu on mobile. |
| E-P0-07 | **Admin REST API** | JWT-authenticated endpoints for: CRUD on Projects, CRUD on Skills, Read/Update on Contact Messages (mark as read). Login endpoint returns access + refresh tokens. |

### 2.2 P1 — Should Have (Post-MVP Sprint 1)

| Epic ID | Epic Name | Features |
|---------|-----------|----------|
| E-P1-01 | **SEO & OpenGraph** | Dynamic `<title>`, `<meta description>`, OpenGraph `og:title`, `og:description`, `og:image` tags per page/route. Sitemap generation. `robots.txt` configuration. Canonical URLs. |
| E-P1-02 | **Dark/Light Mode Toggle** | System-preference detection on first load. Manual toggle persisted to `localStorage`. Smooth CSS transition between themes. |
| E-P1-03 | **Analytics Integration** | Google Analytics 4 or Plausible Analytics snippet. Event tracking for: resume download, contact form submit, project card click, skill category switch. |
| E-P1-04 | **Performance Optimization** | Lazy-loaded images with blur-up placeholders. Code splitting per route. Gzip/Brotli compression on backend. MongoDB query optimization with proper indexes. |

### 2.3 P2 — Nice to Have (Future Backlog)

| Epic ID | Epic Name | Features |
|---------|-----------|----------|
| E-P2-01 | **Blog / Articles Section** | Markdown-based blog with reading time estimates. Tags and categories. |
| E-P2-02 | **Testimonials Carousel** | Client/colleague testimonials with avatar, name, role, and quote. |
| E-P2-03 | **GitHub Activity Widget** | Live GitHub contribution graph pulled from GitHub API. |
| E-P2-04 | **Admin Dashboard UI** | React-based admin panel (separate route `/admin`) with forms for managing content. |

---

## 3. User Stories & Acceptance Criteria

### US-01: Visitor Views Hero Section

> **As a** visitor (recruiter/hiring manager),  
> **I want to** immediately see Asif's name, title, and availability status,  
> **So that** I can determine relevance within 5 seconds.

**Acceptance Criteria:**

```
GIVEN the visitor loads the portfolio homepage
WHEN the page finishes rendering
THEN the Hero section displays:
  - Full name "Asif Hussain" in a heading (h1)
  - Title "Full-Stack Developer | AI & LLM Systems Engineer"
  - A pulsing green status badge reading "Open for Full-Stack & AI Roles"
  - A "Download Resume" button that triggers a .pdf download
  - A "Get In Touch" button that smooth-scrolls to #contact section
  - GitHub and LinkedIn icon links opening in new tabs
AND the Hero section renders within 800ms of initial page load
```

### US-02: Visitor Filters Projects by Category

> **As a** visitor,  
> **I want to** filter projects by technology category (All, Full-Stack, AI/ML, .NET),  
> **So that** I can quickly find relevant work samples.

**Acceptance Criteria:**

```
GIVEN the visitor is on the Projects section
WHEN the visitor clicks the "AI/ML" filter tab
THEN only projects with category "ai-ml" are displayed:
  - "Machine Learning & Data Science Projects"
  - "AI/LLM & RAG Systems Showcase"
AND projects with categories "full-stack" and "dotnet" are hidden
AND the active tab has a highlighted visual state (underline or filled background)
AND the filter transition uses a Framer Motion layout animation (duration 300ms)
AND when "All" tab is clicked, all 4 projects are visible
```

### US-03: Visitor Explores Skill Matrix

> **As a** recruiter,  
> **I want to** browse Asif's skills grouped by category with proficiency indicators,  
> **So that** I can match his capabilities to job requirements.

**Acceptance Criteria:**

```
GIVEN the visitor scrolls to the Skill Matrix section
WHEN the section enters the viewport
THEN skills are displayed in 5 category groups:
  - Languages: Python, C++, C, JavaScript, SQL, Dart
  - Web & Mobile Frameworks: React, Node.js, ASP.NET MVC, .NET Core, Flask, Flutter
  - AI/ML & RAG: LangChain, LLM & RAG Systems, Scikit-learn, Pandas, NumPy, Matplotlib
  - Databases: MongoDB, SQL Server
  - Developer Tools: Git, GitHub, VS Code, Visual Studio
AND each skill card shows: icon (from Lucide or custom SVG), name, proficiency bar (1-5)
AND clicking a category tab filters to that group with animated transition
AND skills stagger-animate into view on first scroll (50ms delay between each)
```

### US-04: Visitor Submits Contact Form

> **As a** potential client or recruiter,  
> **I want to** send Asif a message through a contact form,  
> **So that** I can initiate a conversation without leaving the site.

**Acceptance Criteria:**

```
GIVEN the visitor is on the Contact section
WHEN the visitor fills in all required fields (name, email, subject, message) with valid data
AND clicks "Send Message"
THEN a POST request is sent to /api/contact/
AND the form shows a loading spinner during the request
AND on success (HTTP 201):
  - A green success toast appears: "Message sent! I'll get back to you soon."
  - The form fields are cleared
  - The message is saved to MongoDB contact_messages collection
  - An email notification is sent to asifhussain5115@gmail.com
AND on validation error (HTTP 400):
  - Inline error messages appear below the respective fields
AND on rate limit (HTTP 429):
  - A warning toast appears: "Too many messages. Please try again later."
AND the rate limit is: max 5 submissions per IP address per hour
```

### US-05: Visitor Downloads Resume

> **As a** hiring manager,  
> **I want to** download Asif's resume as a PDF,  
> **So that** I can review it offline and share with my team.

**Acceptance Criteria:**

```
GIVEN the visitor clicks "Download Resume" button (in Hero or Navigation)
WHEN the click event fires
THEN the browser initiates a download of "Asif_Hussain_Resume.pdf"
AND the file is served from /static/resume/Asif_Hussain_Resume.pdf (or CDN URL)
AND the download link uses the HTML5 download attribute
AND the file size is < 2MB
```

### US-06: Visitor Views Project Case Study

> **As a** visitor,  
> **I want to** click on a project card to see detailed information,  
> **So that** I can understand the technical depth and scope.

**Acceptance Criteria:**

```
GIVEN the visitor is viewing the Project Showcase section
WHEN the visitor clicks on the "Full-Stack E-Commerce Platform" card
THEN a modal overlay appears with Framer Motion scale+fade animation (duration 400ms)
AND the modal displays:
  - Project title: "Full-Stack E-Commerce Platform"
  - Full description rendered from Markdown (description_markdown field)
  - Tech stack pills: React, Node.js, Express, MongoDB
  - GitHub URL link (opens in new tab)
  - Live URL link if available (opens in new tab)
AND clicking the backdrop or "X" button closes the modal with reverse animation
AND pressing Escape key also closes the modal
AND body scroll is locked while modal is open
```

### US-07: Admin Logs In

> **As** Asif (admin),  
> **I want to** authenticate via username and password,  
> **So that** I can access protected CMS endpoints.

**Acceptance Criteria:**

```
GIVEN Asif sends a POST request to /api/auth/login/
WITH payload { "username": "asif", "password": "<secure_password>" }
WHEN credentials are valid
THEN the response (HTTP 200) contains:
  - "access": "<JWT access token>" (expires in 60 minutes)
  - "refresh": "<JWT refresh token>" (expires in 7 days)
AND subsequent requests to protected endpoints include header:
  Authorization: Bearer <access_token>
AND when the access token expires, a POST to /api/auth/refresh/ with the refresh token returns a new access token
AND invalid credentials return HTTP 401 with { "detail": "Invalid credentials" }
```

### US-08: Admin Creates a New Project

> **As** Asif (admin),  
> **I want to** add a new project via the API,  
> **So that** it appears on the public portfolio without a code deploy.

**Acceptance Criteria:**

```
GIVEN Asif is authenticated with a valid JWT access token
WHEN he sends a POST request to /api/projects/ with payload:
{
  "title": "AI Chatbot with RAG Pipeline",
  "slug": "ai-chatbot-rag-pipeline",
  "summary": "An intelligent chatbot leveraging Retrieval-Augmented Generation.",
  "description_markdown": "## Overview\nBuilt a production-grade chatbot...",
  "tech_stack": ["Python", "LangChain", "FastAPI", "ChromaDB"],
  "github_url": "https://github.com/Asif-Hussain/ai-chatbot-rag",
  "live_url": null,
  "category": "ai-ml",
  "is_featured": true
}
THEN the response is HTTP 201 with the created project document including generated _id and created_at
AND the project appears in the public GET /api/projects/ response
AND the project is filterable by category "ai-ml"
AND the slug is unique (duplicate slug returns HTTP 400)
```

### US-09: Admin Reads Contact Messages

> **As** Asif (admin),  
> **I want to** view all contact form submissions and mark them as read,  
> **So that** I can manage incoming inquiries efficiently.

**Acceptance Criteria:**

```
GIVEN Asif is authenticated with a valid JWT access token
WHEN he sends GET /api/contact/?is_read=false
THEN the response contains an array of unread messages sorted by created_at descending
AND each message object includes: _id, name, email, subject, message, is_read, created_at
AND when he sends PATCH /api/contact/<message_id>/ with { "is_read": true }
THEN the message is marked as read and excluded from subsequent unread queries
AND unauthenticated requests to GET /api/contact/ return HTTP 401
```

---

## 4. Non-Functional Requirements

### 4.1 Performance

| Metric | Target | Measurement Method |
|--------|--------|--------------------|
| First Contentful Paint (FCP) | < 1.2s | Lighthouse audit |
| Largest Contentful Paint (LCP) | < 1.5s | Lighthouse audit |
| Time to Interactive (TTI) | < 2.0s | Lighthouse audit |
| Cumulative Layout Shift (CLS) | < 0.1 | Lighthouse audit |
| API Response Time (p95) | < 300ms | Server-side logging |
| Bundle Size (gzipped) | < 200KB initial load | Vite build analysis |

### 4.2 SEO

| Requirement | Implementation |
|-------------|---------------|
| Unique `<title>` per route | React Helmet Async: `"Asif Hussain | Full-Stack Developer & AI Engineer"` |
| Meta description | `"Portfolio of Asif Hussain — Full-Stack Developer & AI/LLM Systems Engineer specializing in React, Django, and LangChain-based RAG systems."` |
| OpenGraph tags | `og:title`, `og:description`, `og:image` (auto-generated preview card), `og:url`, `og:type: website` |
| Twitter Card | `twitter:card: summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image` |
| Sitemap | Auto-generated `sitemap.xml` with all public routes |
| Robots.txt | Allow all crawlers, disallow `/api/` paths |
| Canonical URL | Self-referencing canonical on each page |
| Structured Data | JSON-LD `Person` schema with name, jobTitle, url, sameAs links |

### 4.3 Accessibility (WCAG 2.1 AA)

| Requirement | Implementation |
|-------------|---------------|
| Color contrast ratio | ≥ 4.5:1 for normal text, ≥ 3:1 for large text |
| Keyboard navigation | All interactive elements focusable via Tab, activated via Enter/Space |
| ARIA labels | All icon buttons have `aria-label`; form inputs have associated `<label>` elements |
| Focus indicators | Visible focus ring (2px cyan outline) on all focusable elements |
| Screen reader support | Semantic HTML5 elements (`<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`) |
| Skip navigation | "Skip to main content" link as first focusable element |
| Alt text | All images have descriptive `alt` attributes |
| Motion preferences | Respect `prefers-reduced-motion` media query; disable animations when set |

### 4.4 Responsive Breakpoints

| Breakpoint Name | Min Width | Max Width | Layout Behavior |
|----------------|-----------|-----------|-----------------|
| `mobile` | 0px | 639px | Single column, hamburger nav, stacked cards, full-width form |
| `tablet` | 640px | 1023px | Two-column grid for skills/projects, side nav possible |
| `desktop` | 1024px | 1279px | Three-column project grid, sticky nav, side-by-side timeline |
| `wide` | 1280px | ∞ | Max-width container (1280px centered), four-column skill grid |

### 4.5 Security

| Requirement | Implementation |
|-------------|---------------|
| HTTPS | Enforced in production via deployment platform |
| CORS | Whitelist only frontend origin(s): `https://asifhussain.dev`, `http://localhost:5173` |
| CSRF | Django CSRF middleware for session-based admin; JWT endpoints exempt |
| Input sanitization | Server-side validation on all API inputs; HTML stripped from text fields |
| Rate limiting | `django-ratelimit` or `djangorestframework-throttle`: 5 req/hr on `/api/contact/` per IP |
| JWT security | Short-lived access tokens (60 min), refresh tokens (7 days), HttpOnly cookies optional |
| Environment secrets | All secrets in `.env` (never committed); `.env.example` checked in |

### 4.6 Browser Support

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Mobile Safari (iOS) | 14+ |
| Chrome Mobile (Android) | 90+ |
