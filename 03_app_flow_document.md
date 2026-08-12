# App Flow Document
## Asif Hussain — Software Engineer Portfolio & Content Management System

> **Version:** 1.0  
> **Author:** Principal Software Architect  
> **Date:** 2026-08-12  
> **Cross-References:** [PRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/01_product_requirements_document.md) · [TRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md) · [UI/UX Brief](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md) · [Backend Schema](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md) · [Implementation Plan](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/06_implementation_plan.md)

---

## 1. User Journey Maps

### 1.1 Journey 1: Visitor Exploring AI & Full-Stack Projects → Contact Form

**Persona:** Ahmed (Client seeking AI solutions)  
**Goal:** Evaluate Asif's AI/RAG expertise → Submit a project inquiry

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          JOURNEY 1: PROJECT EXPLORATION → CONTACT          │
└─────────────────────────────────────────────────────────────────────────────┘

 [START]
    │
    ▼
┌──────────────────┐    auto     ┌────────────────────────────────────────┐
│  Visitor lands   │───────────▶ │  Hero section renders:                 │
│  on homepage     │             │  • "Asif Hussain" (h1)                 │
│  (GET /)         │             │  • "Full-Stack Developer | AI & LLM    │
│                  │             │    Systems Engineer"                   │
│                  │             │  • Green pulsing "Open for..." badge   │
│                  │             │  • "Download Resume" & "Get In Touch"  │
└──────────────────┘             └──────────────┬─────────────────────────┘
                                                │
                                    scrolls down │
                                                ▼
                                 ┌──────────────────────────────┐
                                 │  Skills section animates in   │
                                 │  (stagger reveal on scroll)   │
                                 │  Visitor scans proficiency     │
                                 │  levels for Python, LangChain  │
                                 └──────────────┬───────────────┘
                                                │
                                    scrolls down │
                                                ▼
                              ┌─────────────────────────────────────┐
                              │  Projects section loads             │
                              │  Default: "All" tab active          │
                              │  4 project cards visible            │
                              │                                     │
                              │  ┌─────────────────────────────┐    │
                              │  │ [All] [Full-Stack] [AI/ML]  │    │
                              │  │ [.NET]                       │    │
                              │  └─────────────────────────────┘    │
                              └──────────────┬──────────────────────┘
                                             │
                              clicks "AI/ML" │ tab
                                             ▼
                              ┌─────────────────────────────────────┐
                              │  Filtered view (Framer Motion       │
                              │  layout animation, 300ms):          │
                              │                                     │
                              │  ┌─────────────────────────────┐    │
                              │  │ Machine Learning & Data      │    │
                              │  │ Science Projects              │    │
                              │  │ [Python] [Scikit-learn]       │    │
                              │  │ [Pandas]                      │    │
                              │  └─────────────────────────────┘    │
                              │  ┌─────────────────────────────┐    │
                              │  │ AI/LLM & RAG Systems         │    │
                              │  │ Showcase                      │    │
                              │  │ [LangChain] [Python]          │    │
                              │  └─────────────────────────────┘    │
                              └──────────────┬──────────────────────┘
                                             │
                           clicks project    │ card
                                             ▼
                              ┌─────────────────────────────────────┐
                              │  Project Modal opens:               │
                              │  (scale+fade animation, 400ms)      │
                              │  • Full markdown description         │
                              │  • Tech stack breakdown              │
                              │  • GitHub link (new tab)             │
                              │  • Body scroll locked                │
                              │                                     │
                              │  [Close ✕] [Backdrop click] [Esc]   │
                              └──────────────┬──────────────────────┘
                                             │
                         closes modal,       │ scrolls to contact
                         impressed           │
                                             ▼
                              ┌─────────────────────────────────────┐
                              │  Contact Section:                   │
                              │                                     │
                              │  Name:    [Ahmed Khan          ]    │
                              │  Email:   [ahmed@company.com   ]    │
                              │  Subject: [AI Chatbot Project  ]    │
                              │  Message: [I need a RAG-based..]    │
                              │                                     │
                              │  [    Send Message    ]             │
                              └──────────────┬──────────────────────┘
                                             │
                                   submits   │ form
                                             ▼
                              ┌─────────────────────────────────────┐
                              │  POST /api/contact/                 │
                              │                                     │
                              │  ┌──── Loading spinner shown ────┐  │
                              │  │                               │  │
                              │  ▼                               │  │
                              │  HTTP 201 ──▶ Success toast:     │  │
                              │  "Message sent! I'll get back    │  │
                              │   to you soon."                  │  │
                              │  • Form cleared                  │  │
                              │  • Email sent to Asif            │  │
                              │                                  │  │
                              │  HTTP 400 ──▶ Inline validation  │  │
                              │  errors shown                    │  │
                              │                                  │  │
                              │  HTTP 429 ──▶ Warning toast:     │  │
                              │  "Too many messages..."          │  │
                              └─────────────────────────────────────┘
                                             │
                                             ▼
                                          [END]
```

---

### 1.2 Journey 2: Recruiter Filtering Skills → Downloading CV

**Persona:** Sarah (Technical Recruiter)  
**Goal:** Match Asif's skills to an open React/Node.js requisition → Download CV

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     JOURNEY 2: SKILL EVALUATION → CV DOWNLOAD              │
└─────────────────────────────────────────────────────────────────────────────┘

 [START]
    │
    ▼
┌──────────────────┐    auto     ┌────────────────────────────────────────┐
│  Recruiter lands │───────────▶ │  Hero section renders                  │
│  on homepage     │             │  Sees "Open for Full-Stack & AI Roles" │
│  (via LinkedIn)  │             │  badge — confirms availability         │
└──────────────────┘             └──────────────┬─────────────────────────┘
                                                │
                                     clicks nav │ "Skills"
                                                ▼
                              ┌─────────────────────────────────────┐
                              │  Smooth scroll to #skills section   │
                              │  Skills stagger-animate into view   │
                              │                                     │
                              │  Category tabs:                     │
                              │  [All] [Languages] [Frameworks]     │
                              │  [AI/ML & RAG] [Databases] [Tools]  │
                              │                                     │
                              │  Default: "All" — 20+ skills shown  │
                              └──────────────┬──────────────────────┘
                                             │
                          clicks "Frameworks" │ tab
                                             ▼
                              ┌─────────────────────────────────────┐
                              │  Filtered to Web & Mobile Frameworks│
                              │  (animated transition, 300ms)       │
                              │                                     │
                              │  ┌────────┐ ┌────────┐ ┌────────┐  │
                              │  │ React  │ │Node.js │ │ASP.NET │  │
                              │  │ ████▒  │ │ ████▒  │ │ ███▒▒  │  │
                              │  │  4/5   │ │  4/5   │ │  3/5   │  │
                              │  └────────┘ └────────┘ └────────┘  │
                              │  ┌────────┐ ┌────────┐ ┌────────┐  │
                              │  │.NET    │ │ Flask  │ │Flutter │  │
                              │  │Core    │ │ ███▒▒  │ │ ██▒▒▒  │  │
                              │  │ ███▒▒  │ │  3/5   │ │  2/5   │  │
                              │  └────────┘ └────────┘ └────────┘  │
                              └──────────────┬──────────────────────┘
                                             │
                              Sees React 4/5 │ + Node.js 4/5
                              ✓ Good match   │
                                             │
                          clicks "Languages" │ tab (cross-checks)
                                             ▼
                              ┌─────────────────────────────────────┐
                              │  Languages category shown:          │
                              │  Python(5) JS(4) C++(3)             │
                              │  C(3) SQL(4) Dart(2)                │
                              │  ✓ JavaScript proficiency confirmed │
                              └──────────────┬──────────────────────┘
                                             │
                          clicks "Download    │ Resume" (nav button)
                                             ▼
                              ┌─────────────────────────────────────┐
                              │  Browser triggers download of       │
                              │  Asif_Hussain_Resume.pdf            │
                              │  (< 2MB, HTML5 download attribute)  │
                              │                                     │
                              │  Source: /static/resume/             │
                              │         Asif_Hussain_Resume.pdf     │
                              └─────────────────────────────────────┘
                                             │
                                             ▼
                                          [END]
```

---

### 1.3 Journey 3: Admin (Asif) Managing Content

**Persona:** Asif Hussain (Admin)  
**Goal:** Log in → Post a new project → Read unread messages

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     JOURNEY 3: ADMIN CONTENT MANAGEMENT                    │
└─────────────────────────────────────────────────────────────────────────────┘

 [START]
    │
    ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  STEP 1: AUTHENTICATION                                                 │
│                                                                          │
│  POST /api/auth/login/                                                   │
│  Payload: { "username": "asif", "password": "****" }                    │
│                                                                          │
│         ┌─────────────┐          ┌──────────────────────┐               │
│         │ Valid creds? │───YES──▶ │ 200: {access, refresh}│              │
│         └──────┬──────┘          │ Store in localStorage  │              │
│                │                 └──────────┬───────────┘               │
│               NO                            │                           │
│                │                            │                           │
│                ▼                            │                           │
│         ┌──────────────┐                    │                           │
│         │ 401: Invalid │                    │                           │
│         │ credentials  │                    │                           │
│         └──────────────┘                    │                           │
└─────────────────────────────────────────────┼────────────────────────────┘
                                              │
                                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  STEP 2: CREATE NEW PROJECT                                              │
│                                                                          │
│  POST /api/projects/                                                     │
│  Headers: { Authorization: "Bearer <access_token>" }                    │
│  Payload: {                                                              │
│    "title": "AI Chatbot with RAG Pipeline",                             │
│    "slug": "ai-chatbot-rag-pipeline",                                   │
│    "summary": "An intelligent chatbot leveraging RAG.",                 │
│    "description_markdown": "## Overview\nBuilt a production...",        │
│    "tech_stack": ["Python", "LangChain", "FastAPI", "ChromaDB"],        │
│    "github_url": "https://github.com/Asif-Hussain/ai-chatbot-rag",     │
│    "live_url": null,                                                     │
│    "category": "ai-ml",                                                  │
│    "is_featured": true                                                   │
│  }                                                                       │
│                                                                          │
│         ┌─────────────────┐       ┌───────────────────────────┐         │
│         │  Valid payload?  │──YES─▶│ 201: Project created       │         │
│         └────────┬────────┘       │ Returns full document with │         │
│                  │                │ _id and created_at         │         │
│                 NO                └───────────────┬───────────┘         │
│                  │                                │                     │
│                  ▼                                │                     │
│         ┌────────────────┐                        │                     │
│         │ 400: Validation│                        │                     │
│         │ errors returned│                        │                     │
│         └────────────────┘                        │                     │
│                                                   │                     │
│  On 401 (token expired):                          │                     │
│    POST /api/auth/refresh/ → new access token     │                     │
│    → retry original POST                          │                     │
└───────────────────────────────────────────────────┼──────────────────────┘
                                                    │
                                                    ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  STEP 3: READ UNREAD CONTACT MESSAGES                                    │
│                                                                          │
│  GET /api/contact/?is_read=false                                         │
│  Headers: { Authorization: "Bearer <access_token>" }                    │
│                                                                          │
│  Response 200:                                                           │
│  [                                                                       │
│    {                                                                     │
│      "_id": "66a1...",                                                   │
│      "name": "Ahmed Khan",                                              │
│      "email": "ahmed@company.com",                                      │
│      "subject": "AI Chatbot Project",                                   │
│      "message": "I need a RAG-based chatbot...",                        │
│      "is_read": false,                                                   │
│      "created_at": "2026-08-12T10:30:00Z"                              │
│    },                                                                    │
│    { ... }                                                               │
│  ]                                                                       │
│                                                                          │
│  Asif reads message, then marks it read:                                 │
│                                                                          │
│  PATCH /api/contact/66a1.../                                             │
│  Payload: { "is_read": true }                                           │
│  Response 200: Updated document                                          │
│                                                                          │
│  Unauthenticated request → 401: "Authentication credentials were        │
│  not provided."                                                          │
└──────────────────────────────────────────────────────────────────────────┘
                                              │
                                              ▼
                                           [END]
```

---

## 2. State Machine Diagrams

### 2.1 Navigation State Machine

```
                    ┌─────────────────────────────┐
                    │         NAVBAR STATES        │
                    └─────────────────────────────┘

┌──────────┐  scroll > 50px   ┌──────────────┐
│          │────────────────▶ │              │
│  TOP     │                  │  SCROLLED    │
│  (transparent bg)           │  (solid bg   │
│          │◀────────────────│   + shadow)  │
└──────────┘  scroll ≤ 50px   └──────────────┘


                    ┌─────────────────────────────┐
                    │     MOBILE MENU STATES       │
                    └─────────────────────────────┘

┌──────────┐  click hamburger  ┌──────────────┐
│          │─────────────────▶│              │
│  CLOSED  │                   │  OPEN        │
│          │◀─────────────────│  (slide-in   │
└──────────┘  click X / link   │   from right)│
              / click backdrop └──────────────┘


                    ┌─────────────────────────────┐
                    │    ACTIVE SECTION TRACKING   │
                    └─────────────────────────────┘

      ┌────────────────────────────────────────────────┐
      │  IntersectionObserver watches each <section>   │
      │                                                │
      │  hero ──▶ about ──▶ skills ──▶ projects ──▶    │
      │  timeline ──▶ contact                          │
      │                                                │
      │  Active nav link highlighted based on          │
      │  which section has ≥ 50% viewport visibility   │
      └────────────────────────────────────────────────┘
```

### 2.2 API Fetch State Machine

```
                    ┌─────────────────────────────┐
                    │    API FETCH LIFECYCLE       │
                    │   (React Query managed)      │
                    └─────────────────────────────┘

                         ┌──────────┐
                         │          │
                 ┌──────▶│  IDLE    │◀──────────────────────┐
                 │       │          │                        │
                 │       └────┬─────┘                        │
                 │            │                              │
                 │     component mounts /                    │
                 │     query key changes                     │
                 │            │                              │
                 │            ▼                              │
                 │       ┌──────────┐                        │
                 │       │          │                        │
                 │       │ LOADING  │                        │
                 │       │          │                        │
                 │       └────┬─────┘                        │
                 │            │                              │
                 │     ┌──────┴──────┐                       │
                 │     │             │                       │
                 │     ▼             ▼                       │
                 │ ┌──────────┐ ┌──────────┐                │
                 │ │          │ │          │                 │
                 │ │ SUCCESS  │ │  ERROR   │                 │
                 │ │          │ │          │                 │
                 │ └────┬─────┘ └────┬─────┘                │
                 │      │            │                       │
                 │      │   retry /  │  refetch on           │
                 │      │   manual   │  window focus         │
                 │      │            │                       │
                 │      ▼            ▼                       │
                 │ ┌─────────────────────┐                   │
                 │ │  STALE              │                   │
                 │ │  (after staleTime)  │───────────────────┘
                 │ │  Background refetch │   triggers LOADING
                 │ └─────────────────────┘
                 │
                 └── unmount (React Query GC after gcTime)


    UI Rendering per State:
    ┌──────────┬─────────────────────────────────────────────┐
    │  IDLE    │  (not typically visible — initial render)    │
    ├──────────┼─────────────────────────────────────────────┤
    │  LOADING │  Skeleton loaders (pulsing placeholder      │
    │          │  cards/bars matching content shape)          │
    ├──────────┼─────────────────────────────────────────────┤
    │  SUCCESS │  Render data: skill cards, project cards,   │
    │          │  timeline items, contact messages            │
    ├──────────┼─────────────────────────────────────────────┤
    │  ERROR   │  Error card with:                           │
    │          │  • Error message text                       │
    │          │  • "Try Again" button (triggers refetch)    │
    └──────────┴─────────────────────────────────────────────┘
```

### 2.3 Project Modal State Machine

```
                    ┌─────────────────────────────┐
                    │   PROJECT MODAL STATES       │
                    └─────────────────────────────┘

 ┌──────────┐  click project card    ┌──────────────┐
 │          │──────────────────────▶ │              │
 │  CLOSED  │                        │  OPENING     │
 │          │                        │  (scale 0.9  │
 └──────────┘                        │   → 1.0,     │
      ▲                              │   opacity    │
      │                              │   0 → 1,     │
      │                              │   400ms)     │
      │                              └──────┬───────┘
      │                                     │
      │                            animation│ complete
      │                                     │
      │                                     ▼
      │                              ┌──────────────┐
      │                              │              │
      │                              │    OPEN      │
      │                              │              │
      │                              │  • body      │
      │                              │    overflow: │
      │                              │    hidden    │
      │                              │  • Escape    │
      │                              │    listener  │
      │                              │    active    │
      │                              │  • Backdrop  │
      │                              │    click     │
      │                              │    active    │
      │                              └──────┬───────┘
      │                                     │
      │                  click X / Escape /  │ backdrop click
      │                                     │
      │                                     ▼
      │                              ┌──────────────┐
      │                              │              │
      │                              │  CLOSING     │
      └──────────────────────────────│  (reverse    │
           animation complete        │   animation, │
                                     │   300ms)     │
                                     │  • body      │
                                     │    overflow: │
                                     │    auto      │
                                     └──────────────┘

    Zustand Store Transitions:
    ┌─────────────────────────────────────────────────────────┐
    │  openModal(slug)  → isOpen: true,  activeProjectSlug   │
    │  closeModal()     → isOpen: false, activeProjectSlug: null │
    └─────────────────────────────────────────────────────────┘
```

### 2.4 Contact Form State Machine

```
                    ┌─────────────────────────────┐
                    │   CONTACT FORM STATES        │
                    └─────────────────────────────┘

 ┌──────────┐  user types in field   ┌──────────────┐
 │          │──────────────────────▶ │              │
 │  EMPTY   │                        │  FILLING     │
 │          │                        │  (onChange   │
 └──────────┘                        │   updates    │
      ▲                              │   form state)│
      │                              └──────┬───────┘
      │                                     │
      │                          clicks     │ "Send Message"
      │                                     │
      │                                     ▼
      │                              ┌──────────────┐
      │                              │              │
      │                              │ VALIDATING   │
      │                              │ (client-side)│
      │                              └──────┬───────┘
      │                                     │
      │                        ┌────────────┴────────────┐
      │                        │                         │
      │                   valid│                    invalid│
      │                        │                         │
      │                        ▼                         ▼
      │                 ┌──────────────┐          ┌──────────────┐
      │                 │              │          │              │
      │                 │ SUBMITTING   │          │ VALIDATION   │
      │                 │ (POST to     │          │ ERROR        │
      │                 │  /api/contact│          │ (inline msgs │
      │                 │  + spinner)  │          │  under fields)│
      │                 └──────┬───────┘          └──────┬───────┘
      │                        │                         │
      │              ┌─────────┼─────────┐    user fixes │ input
      │              │         │         │               │
      │              ▼         ▼         ▼               │
      │      ┌───────────┐ ┌───────┐ ┌──────────┐       │
      │      │           │ │       │ │          │       │
      │      │  SUCCESS  │ │ ERROR │ │ RATE     │       │
      │      │  (toast:  │ │(toast:│ │ LIMITED  │       │
      │      │  green)   │ │ red)  │ │ (toast:  │       │
      │      │           │ │       │ │  yellow) │       │
      │      └─────┬─────┘ └───┬───┘ └────┬─────┘       │
      │            │           │          │              │
      │  form      │     user  │  wait    │              │
      │  cleared   │     retries          │              │
      │            │           │          │              │
      └────────────┘           └──────────┘──────────────┘
                                         ▲
                                         │
                                     returns to FILLING

    Field-Level Validation Rules:
    ┌────────────┬──────────────────────────────────────────┐
    │ name       │ Required, 2-100 chars                    │
    │ email      │ Required, valid email format              │
    │ subject    │ Required, 5-200 chars                    │
    │ message    │ Required, 10-2000 chars                  │
    └────────────┴──────────────────────────────────────────┘
```

### 2.5 Theme Toggle State Machine

```
                    ┌─────────────────────────────┐
                    │    THEME STATES              │
                    └─────────────────────────────┘

                    ┌─────────────────┐
                    │  APP INIT       │
                    │                 │
                    │  Check order:   │
                    │  1. localStorage│
                    │  2. prefers-    │
                    │     color-      │
                    │     scheme      │
                    │  3. default:    │
                    │     'dark'      │
                    └────────┬────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
                    ▼                 ▼
             ┌───────────┐    ┌───────────┐
             │           │    │           │
             │   DARK    │    │   LIGHT   │
             │           │    │           │
             │ • bg:     │    │ • bg:     │
             │   #0a0a0f │    │   #fafafa │
             │ • text:   │    │ • text:   │
             │   #e2e8f0 │    │   #1a1a2e │
             │ • accent: │    │ • accent: │
             │   #06b6d4 │    │   #0891b2 │
             └─────┬─────┘    └─────┬─────┘
                   │                │
                   │  toggle click  │
                   │◀──────────────▶│
                   │                │
                   │  On each       │
                   │  transition:   │
                   │  1. Update     │
                   │     Zustand    │
                   │  2. Set        │
                   │     localStorage│
                   │  3. Toggle     │
                   │     class on   │
                   │     <html>     │
                   │  4. CSS        │
                   │     transition │
                   │     (200ms)    │
                   └────────────────┘
```

---

## 3. Page-Level Flow

### 3.1 Initial Page Load Sequence

```
┌──────────────────────────────────────────────────────────────────────┐
│                     INITIAL PAGE LOAD SEQUENCE                       │
└──────────────────────────────────────────────────────────────────────┘

Browser navigates to /
         │
         ▼
┌─────────────────┐
│ Vite serves     │  1. index.html loaded
│ static bundle   │  2. CSS loaded (Tailwind, custom)
│                 │  3. JS bundle loaded (code-split)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ React mounts    │  1. <App /> renders
│                 │  2. ThemeStore.initTheme() → read localStorage / system pref
│                 │  3. React Query provider initialized
│                 │  4. Router resolves to <HomePage />
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Parallel API    │  React Query fires:
│ fetches         │
│                 │  GET /api/projects/       ──▶ SkeletonCards shown
│                 │  GET /api/skills/         ──▶ SkeletonCards shown
│                 │  GET /api/experiences/    ──▶ SkeletonTimeline shown
│                 │
│                 │  (staleTime: 5 min — no refetch on re-render)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Data arrives    │  1. Skeleton → Content swap (fade transition)
│                 │  2. IntersectionObserver initialized for:
│                 │     - Scroll-triggered section animations
│                 │     - Active nav link tracking
│                 │  3. Scroll event listener for navbar transparency
│                 │  4. Page fully interactive
└─────────────────┘
```

### 3.2 Section Scroll & Animation Trigger Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│           SCROLL-TRIGGERED ANIMATION SEQUENCE                        │
└──────────────────────────────────────────────────────────────────────┘

  Viewport scroll position
  ┌──────────────────────────────────────────────────────────┐
  │                                                          │
  │  ┌─────────┐  threshold: 0.3                             │
  │  │  HERO   │  → already visible, immediate animation     │
  │  │         │    (typewriter headline, fade-in CTAs)       │
  │  └─────────┘                                             │
  │       │                                                  │
  │       ▼ scroll                                           │
  │  ┌─────────┐  threshold: 0.2                             │
  │  │  ABOUT  │  → fade-up + slide (stagger: 100ms)         │
  │  │         │                                              │
  │  └─────────┘                                             │
  │       │                                                  │
  │       ▼ scroll                                           │
  │  ┌─────────┐  threshold: 0.2                             │
  │  │ SKILLS  │  → section title fade-in                    │
  │  │         │  → category tabs slide-in                   │
  │  │         │  → skill cards stagger (50ms delay each)    │
  │  └─────────┘                                             │
  │       │                                                  │
  │       ▼ scroll                                           │
  │  ┌─────────┐  threshold: 0.2                             │
  │  │PROJECTS │  → filter tabs fade-in                      │
  │  │         │  → project cards stagger (100ms delay each) │
  │  │         │  → featured badge pulse animation           │
  │  └─────────┘                                             │
  │       │                                                  │
  │       ▼ scroll                                           │
  │  ┌─────────┐  threshold: 0.3                             │
  │  │TIMELINE │  → timeline line draws (SVG stroke)         │
  │  │         │  → entries alternate left/right fade-in     │
  │  │         │  → dots scale-in on intersection            │
  │  └─────────┘                                             │
  │       │                                                  │
  │       ▼ scroll                                           │
  │  ┌─────────┐  threshold: 0.2                             │
  │  │CONTACT  │  → form fields slide-up (stagger: 80ms)    │
  │  │         │  → info cards fade-in from left             │
  │  └─────────┘                                             │
  │                                                          │
  └──────────────────────────────────────────────────────────┘
```
