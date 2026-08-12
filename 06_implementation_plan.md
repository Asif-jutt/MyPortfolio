# Implementation Plan
## Asif Hussain — Software Engineer Portfolio & Content Management System

> **Version:** 1.0  
> **Author:** Principal Software Architect  
> **Date:** 2026-08-12  
> **Cross-References:** [PRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/01_product_requirements_document.md) · [TRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md) · [App Flow](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/03_app_flow_document.md) · [UI/UX Brief](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md) · [Backend Schema](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md)

---

## 1. Phased Execution Roadmap

### Phase 1: Django + MongoDB Backend Foundation

**Duration:** ~3-4 days  
**Objective:** Stand up the Django REST API with MongoDB connection, all models, serializers, views, authentication, and seed data.

#### Step 1.1: Project Scaffolding
1. Create project root directory structure:
   ```
   mkdir backend && cd backend
   python -m venv venv
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   ```
2. Install dependencies:
   ```
   pip install django==5.0.* djangorestframework==3.15.* 
   pip install mongoengine==0.28.* pymongo==4.8.*
   pip install django-cors-headers==4.4.* python-decouple==3.8
   pip install PyJWT==2.9.* bleach==6.1.* whitenoise==6.7.*
   pip install gunicorn==22.*
   pip freeze > requirements.txt
   ```
3. Initialize Django project:
   ```
   django-admin startproject portfolio .
   ```

#### Step 1.2: MongoDB Connection
1. Create `.env` from `.env.example` (see [TRD §3.7](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md)).
2. Configure `portfolio/settings.py`:
   - MongoEngine connection to `mongodb://localhost:27017/asif_portfolio`
   - SQLite for Django internals only
   - REST Framework settings per [TRD §3.5](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md)
   - CORS configuration per [TRD §3.4](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md)
   - Email SMTP settings

#### Step 1.3: App Module Creation
1. Create Django app directories (manually, since MongoEngine apps don't need `startapp`):
   ```
   mkdir -p apps/core apps/projects apps/skills apps/experiences apps/contact
   ```
2. Create `__init__.py` in each directory.
3. Implement MongoEngine models per [Backend Schema §1](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md):
   - `apps/projects/models.py` — `ProjectDocument`
   - `apps/skills/models.py` — `SkillDocument`
   - `apps/contact/models.py` — `ContactMessageDocument`
   - `apps/experiences/models.py` — `ExperienceDocument`

#### Step 1.4: Authentication System
1. Implement `apps/core/authentication.py` — Custom JWT auth backend per [TRD §3.8](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md):
   - `JWTAuthentication` class (DRF `BaseAuthentication`)
   - `AdminUser` minimal user class
   - `generate_access_token()` and `generate_refresh_token()` helpers
2. Implement `apps/core/views.py`:
   - `LoginView` — validates username/password against env vars, returns JWT pair
   - `RefreshView` — validates refresh token, returns new access token
3. Implement `apps/core/permissions.py`:
   - `IsAdminAuthenticated` — checks JWT auth for admin-only endpoints
4. Implement `apps/core/throttling.py`:
   - `ContactRateThrottle` — 5/hr per IP
   - `LoginRateThrottle` — 10/hr per IP
5. Implement `apps/core/middleware.py`:
   - `RequestLoggingMiddleware` — logs method, path, response time
   - `SecurityHeadersMiddleware` — adds X-Content-Type-Options, X-Frame-Options, etc.

#### Step 1.5: Serializers & Views
1. Implement serializers per [Backend Schema §3](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md):
   - `apps/projects/serializers.py` — `ProjectSerializer`
   - `apps/skills/serializers.py` — `SkillSerializer`
   - `apps/contact/serializers.py` — `ContactCreateSerializer`, `ContactMessageSerializer`
   - `apps/experiences/serializers.py` — `ExperienceSerializer`

2. Implement API views:

   **`apps/projects/views.py`:**
   - `ProjectListCreateView` (GET: public, POST: admin)
   - `ProjectDetailView` (GET: public, PUT/PATCH/DELETE: admin) — lookup by `slug`

   **`apps/skills/views.py`:**
   - `SkillListCreateView` (GET: public with `?category=` filter, POST: admin)
   - `SkillDetailView` (PUT/DELETE: admin) — lookup by `id`

   **`apps/contact/views.py`:**
   - `ContactCreateView` (POST: public, rate-limited) — saves + sends email notification
   - `ContactListView` (GET: admin, with `?is_read=` filter)
   - `ContactUpdateView` (PATCH: admin) — mark as read

   **`apps/experiences/views.py`:**
   - `ExperienceListCreateView` (GET: public, POST: admin)
   - `ExperienceDetailView` (PUT/DELETE: admin)

3. Configure URL routing per [TRD §3.6](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md):
   - Each app's `urls.py` with path patterns
   - Root `portfolio/urls.py` including all app URLs

#### Step 1.6: Email & Utilities
1. Implement `apps/contact/email.py` — `send_contact_notification()` per [Backend Schema §5](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md).
2. Implement `apps/core/utils.py`:
   - `custom_exception_handler` for consistent error response format

#### Step 1.7: Seed Data
1. Implement management command `apps/core/management/commands/seed_data.py` per [Backend Schema §4](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md).
2. Run: `python manage.py seed_data`

#### Step 1.8: Backend Verification
- Start server: `python manage.py runserver`
- Test all endpoints with `curl` or Postman:
  - `GET /api/projects/` → returns 4 seeded projects
  - `GET /api/projects/?category=ai-ml` → returns 2 projects
  - `GET /api/skills/` → returns 24 skills
  - `GET /api/skills/?category=languages` → returns 6 skills
  - `GET /api/experiences/` → returns 2 entries
  - `POST /api/auth/login/` → returns JWT tokens
  - `POST /api/contact/` → saves message + sends email
  - `GET /api/contact/` (with JWT) → returns messages

---

### Phase 2: React (TypeScript) Frontend Foundation

**Duration:** ~2-3 days  
**Objective:** Set up the React application with all tooling, design system, state management, API client, and routing.

#### Step 2.1: Project Initialization
1. Create Vite React TypeScript project:
   ```bash
   npm create vite@latest frontend -- --template react-ts
   cd frontend
   npm install
   ```
2. Install dependencies:
   ```bash
   # Styling
   npm install -D tailwindcss@3 postcss autoprefixer
   npx tailwindcss init -p

   # Animation
   npm install framer-motion@11

   # Icons
   npm install lucide-react

   # HTTP & State
   npm install axios @tanstack/react-query zustand

   # Routing
   npm install react-router-dom

   # SEO
   npm install react-helmet-async

   # Markdown rendering (for project descriptions)
   npm install react-markdown remark-gfm

   # Form handling
   npm install react-hook-form

   # Dev tools
   npm install -D @tanstack/react-query-devtools
   ```

#### Step 2.2: Tailwind CSS Configuration
1. Configure `tailwind.config.js`:
   - Custom color palette from [UI/UX Brief §1.1](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md)
   - Font family: Inter, JetBrains Mono
   - Spacing scale extensions
   - Dark mode: `class` strategy
   - Custom animations and keyframes
2. Configure `src/index.css`:
   - Import Tailwind directives (`@tailwind base/components/utilities`)
   - Import Google Fonts
   - Custom CSS variables for theme tokens
   - Glassmorphism utility classes per [UI/UX Brief §1.4](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md)
   - Custom scrollbar styles
   - Global transition for dark/light mode switch

#### Step 2.3: Core Configuration
1. Set up `src/lib/api.ts` — Axios instance with interceptors per [TRD §2.4](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md).
2. Set up `src/lib/queryClient.ts` — React Query configuration per [TRD §2.2.2](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md).
3. Set up `.env` with `VITE_API_BASE_URL=http://localhost:8000/api`.

#### Step 2.4: TypeScript Types
1. Create `src/types/api.ts` with all interfaces per [TRD §2.5](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md):
   - `Project`, `Skill`, `Experience`, `ContactPayload`, `ContactResponse`, `AuthTokens`, `ApiError`

#### Step 2.5: API Service Modules
1. Create service files per [TRD §2.6](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md):
   - `src/services/projectsApi.ts`
   - `src/services/skillsApi.ts`
   - `src/services/experiencesApi.ts`
   - `src/services/contactApi.ts`
   - `src/services/authApi.ts`

#### Step 2.6: Zustand Stores
1. Create stores per [TRD §2.2.1](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md):
   - `src/stores/useThemeStore.ts`
   - `src/stores/useModalStore.ts`
   - `src/stores/useFilterStore.ts`
   - `src/stores/useToastStore.ts`

#### Step 2.7: React Query Hooks
1. Create custom hooks per [TRD §2.2.3](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md):
   - `src/hooks/useProjects.ts`
   - `src/hooks/useSkills.ts`
   - `src/hooks/useExperiences.ts`
   - `src/hooks/useContactForm.ts`

#### Step 2.8: Routing & Layout
1. Set up `src/App.tsx` with React Router per [TRD §2.3](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md).
2. Create `src/layouts/RootLayout.tsx` — Navbar + Outlet + Footer + Modal + Toast.
3. Create `src/pages/HomePage.tsx` — renders all sections.
4. Create `src/pages/NotFoundPage.tsx` — 404 page.

#### Step 2.9: Reusable UI Components
1. Create base components:
   - `src/components/ui/SectionHeader.tsx` — h2 + underline accent
   - `src/components/ui/Button.tsx` — primary/secondary/outline variants
   - `src/components/ui/Badge.tsx` — category/status badges
   - `src/components/ui/Skeleton.tsx` — loading skeleton variants
   - `src/components/ui/Toast.tsx` — notification toast
   - `src/components/ui/FormField.tsx` — input/textarea with label + error

#### Step 2.10: Frontend Verification
- Run: `npm run dev`
- Verify: App loads at `localhost:5173`, RootLayout renders, routes work, API client configured

---

### Phase 3: Feature Integration

**Duration:** ~4-5 days  
**Objective:** Build all public-facing sections and connect them to the API.

#### Step 3.1: Navbar Component
1. Create `src/components/Navbar/Navbar.tsx`:
   - Fixed position, glassmorphism on scroll (transparent → glass-3)
   - Logo "AH" monogram
   - Desktop nav links with active section tracking (IntersectionObserver)
   - Theme toggle button
   - "Download CV" button
   - Mobile hamburger menu with slide-out drawer
2. Implement scroll-aware transparency per [App Flow §2.1](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/03_app_flow_document.md).

#### Step 3.2: Hero Section
1. Create `src/components/Hero/HeroSection.tsx`:
   - Gradient text heading "Asif Hussain"
   - Typewriter subtitle per [UI/UX Brief §3.1.7](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md)
   - Pulsing status badge per [UI/UX Brief §3.1.6](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md)
   - CTA buttons: "Download Resume" (link to `/static/resume/`) + "Get In Touch" (scroll to `#contact`)
   - Social links: GitHub, LinkedIn, Email
   - Background: gradient mesh + dot pattern
2. Create `StatusBadge.tsx`, `CTAButtons.tsx`, `SocialLinks.tsx` sub-components.

#### Step 3.3: About Section
1. Create `src/components/About/AboutSection.tsx`:
   - Two-column layout: bio text + stats cards
   - Quick stats: Projects (4+), Skills (20+), CGPA (3.07)
   - Scroll-triggered fade-up animation

#### Step 3.4: Skill Matrix
1. Create `src/components/Skills/SkillsSection.tsx`:
   - Fetch skills via `useSkills()` hook
   - `CategoryTabs` component with animated sliding indicator
   - `SkillGrid` with staggered card animations per [UI/UX Brief §3.1.2](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md)
   - `SkillCard` with icon (Lucide), name, proficiency bar
   - Filter state managed by `useFilterStore`
   - Skeleton loading state

#### Step 3.5: Project Showcase
1. Create `src/components/Projects/ProjectsSection.tsx`:
   - Fetch projects via `useProjects()` hook
   - `FilterTabs` — "All", "Full-Stack", "AI/ML", ".NET"
   - `ProjectGrid` wrapped in `AnimatePresence` for filter transitions
   - `ProjectCard` with hover effects per [UI/UX Brief §3.1.3](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md)
     - Gradient header area
     - Title, summary, tech stack pills, category badge
     - Featured star indicator
     - Click handler → `openModal(slug)`
2. Create `src/components/Projects/ProjectModal.tsx`:
   - React Portal to `document.body`
   - AnimatePresence with backdrop + modal animations per [UI/UX Brief §3.1.5](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md)
   - Markdown rendering via `react-markdown` + `remark-gfm`
   - Close on: ✕ button, Escape key, backdrop click
   - Body scroll lock
   - State from `useModalStore`

#### Step 3.6: Timeline Section
1. Create `src/components/Timeline/TimelineSection.tsx`:
   - Fetch experiences via `useExperiences()` hook
   - Vertical timeline with center line (SVG stroke animation) per [UI/UX Brief §3.1.8](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md)
   - `TimelineItem` — alternating left/right cards on desktop
   - Each item: role, organization, period, description bullets, skill tags
   - Timeline dots scale-in on scroll

#### Step 3.7: Contact Section
1. Create `src/components/Contact/ContactSection.tsx`:
   - Two-column layout: contact info + form
   - `ContactInfo` — email, phone, location, social links
   - `ContactForm` with `react-hook-form`:
     - Fields: name, email, subject, message per [PRD §US-04](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/01_product_requirements_document.md)
     - Client-side validation with inline errors
     - Submit via `useContactForm()` mutation hook
     - Loading spinner during submission
     - Success/Error/RateLimit toast notifications

#### Step 3.8: Footer
1. Create `src/components/Footer/Footer.tsx`:
   - Quick nav links, social icons, copyright "© 2026 Asif Hussain"

---

### Phase 4: Animations, SEO & Responsiveness

**Duration:** ~2-3 days  
**Objective:** Polish the UI with animations, optimize for SEO, and verify responsive layouts.

#### Step 4.1: Framer Motion Integration
1. Add scroll-triggered animations per [UI/UX Brief §3.1.1](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md) to all sections.
2. Add staggered children animations per [UI/UX Brief §3.1.2](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md) to skill/project grids.
3. Add card hover effects per [UI/UX Brief §3.1.3](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md).
4. Add filter transitions with AnimatePresence per [UI/UX Brief §3.1.4](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md).
5. Implement `prefers-reduced-motion` support per [UI/UX Brief §3.2](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md).

#### Step 4.2: SEO & Meta Tags
1. Create `src/components/SEOHead.tsx` using `react-helmet-async`:
   - Title: "Asif Hussain | Full-Stack Developer & AI Engineer"
   - Meta description
   - OpenGraph tags (og:title, og:description, og:image, og:url)
   - Twitter card tags
   - Canonical URL
   - JSON-LD structured data (Person schema)
2. Create `public/robots.txt`:
   ```
   User-agent: *
   Allow: /
   Disallow: /api/
   Sitemap: https://asifhussain.dev/sitemap.xml
   ```
3. Create `public/sitemap.xml` (static for SPA).

#### Step 4.3: Dark/Light Mode
1. Implement theme toggle in `useThemeStore`:
   - Read system preference (`prefers-color-scheme`)
   - Check `localStorage` override
   - Toggle `dark` class on `<html>` element
   - CSS transition for smooth switch (200ms)
2. Verify all components respect theme classes

#### Step 4.4: Responsive Verification
1. Test at all breakpoints per [PRD §4.4](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/01_product_requirements_document.md):
   - Mobile (< 640px): single column, hamburger nav, stacked cards
   - Tablet (640–1024px): two-column grids
   - Desktop (> 1024px): three-column project grid, side-by-side timeline
   - Wide (> 1280px): max-width container centered
2. Verify mobile menu functionality
3. Verify touch interactions

#### Step 4.5: Accessibility Audit
1. Verify per [PRD §4.3](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/01_product_requirements_document.md):
   - Color contrast ratios (≥ 4.5:1)
   - Keyboard navigation (Tab, Enter, Escape)
   - ARIA labels on icon buttons
   - Focus indicators (2px cyan ring)
   - Skip-to-content link
   - Alt text on images
   - Semantic HTML5 structure

#### Step 4.6: Performance Optimization
1. Implement code splitting:
   - Lazy load `ProjectModal` (React.lazy + Suspense)
2. Optimize images:
   - Use WebP format
   - Add `loading="lazy"` to below-fold images
3. Verify bundle size < 200KB (gzipped)
4. Run Lighthouse audit → target ≥ 90 performance score

---

### Phase 5: CI/CD & Deployment

**Duration:** ~1-2 days  
**Objective:** Deploy frontend and backend to production with CI/CD pipeline.

#### Step 5.1: Production Environment Setup

1. **MongoDB Atlas:**
   - Create a free-tier cluster on MongoDB Atlas
   - Create database `asif_portfolio`
   - Create database user with read/write permissions
   - Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/asif_portfolio`
   - Update backend `.env` with production `MONGODB_URI`

2. **Backend Production Settings:**
   ```python
   # portfolio/settings.py additions for production
   DEBUG = config('DJANGO_DEBUG', default=False, cast=bool)
   ALLOWED_HOSTS = config('DJANGO_ALLOWED_HOSTS', cast=lambda v: [s.strip() for s in v.split(',')])
   STATIC_ROOT = BASE_DIR / 'staticfiles'
   STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'
   ```

#### Step 5.2: Frontend Deployment (Vercel)

1. Create `vercel.json` in frontend root:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```
2. Set environment variables in Vercel dashboard:
   - `VITE_API_BASE_URL=https://asif-portfolio-api.onrender.com/api`
3. Connect GitHub repo → auto-deploy on push to `main`

#### Step 5.3: Backend Deployment (Render)

1. Create `Procfile`:
   ```
   web: gunicorn portfolio.wsgi:application --bind 0.0.0.0:$PORT
   ```
2. Create `render.yaml`:
   ```yaml
   services:
     - type: web
       name: asif-portfolio-api
       runtime: python
       buildCommand: pip install -r requirements.txt && python manage.py collectstatic --noinput
       startCommand: gunicorn portfolio.wsgi:application --bind 0.0.0.0:$PORT
       envVars:
         - key: DJANGO_SECRET_KEY
           generateValue: true
         - key: DJANGO_DEBUG
           value: false
         - key: MONGODB_URI
           sync: false  # Set manually in dashboard
         - key: CORS_ALLOWED_ORIGINS
           value: https://asifhussain.dev
   ```
3. Set all environment variables in Render dashboard
4. Run seed data command after first deploy:
   ```
   python manage.py seed_data
   ```

#### Step 5.4: CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/ci.yml

name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  backend-lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.11'
      - run: pip install ruff
      - run: ruff check backend/

  frontend-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - working-directory: frontend
        run: |
          npm ci
          npm run build
          npm run lint

  deploy-backend:
    needs: [backend-lint]
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Render
        uses: johnbeynon/render-deploy-action@v0.0.8
        with:
          service-id: ${{ secrets.RENDER_SERVICE_ID }}
          api-key: ${{ secrets.RENDER_API_KEY }}
```

#### Step 5.5: Post-Deployment Verification

1. Verify backend API endpoints are accessible
2. Verify frontend loads and fetches data from production API
3. Test contact form submission → email notification
4. Test project filtering
5. Test resume download
6. Run Lighthouse on production URL
7. Verify SEO meta tags with social media preview tools

---

## 2. File Structure Trees

### 2.1 Backend (Django) File Structure

```
backend/
├── .env                                # Environment variables (gitignored)
├── .env.example                        # Template for environment variables
├── .gitignore
├── manage.py                           # Django management script
├── requirements.txt                    # Python dependencies
├── Procfile                            # Gunicorn start command (deployment)
├── render.yaml                         # Render deployment config
│
├── portfolio/                          # Django project settings
│   ├── __init__.py
│   ├── settings.py                     # Main settings (MongoDB, DRF, CORS, Email)
│   ├── urls.py                         # Root URL routing → apps
│   ├── wsgi.py                         # WSGI entry point
│   └── asgi.py                         # ASGI entry point
│
├── apps/
│   ├── __init__.py
│   │
│   ├── core/                           # Auth, middleware, shared utilities
│   │   ├── __init__.py
│   │   ├── authentication.py           # JWTAuthentication, AdminUser, token generators
│   │   ├── permissions.py              # IsAdminAuthenticated permission class
│   │   ├── throttling.py               # ContactRateThrottle, LoginRateThrottle
│   │   ├── middleware.py               # RequestLoggingMiddleware, SecurityHeadersMiddleware
│   │   ├── serializers.py              # LoginSerializer, RefreshSerializer
│   │   ├── views.py                    # LoginView, RefreshView
│   │   ├── urls.py                     # /api/auth/ routes
│   │   ├── utils.py                    # custom_exception_handler, helpers
│   │   └── management/
│   │       ├── __init__.py
│   │       └── commands/
│   │           ├── __init__.py
│   │           └── seed_data.py        # Seed projects, skills, experiences
│   │
│   ├── projects/                       # Project CRUD app
│   │   ├── __init__.py
│   │   ├── models.py                   # ProjectDocument (MongoEngine)
│   │   ├── serializers.py              # ProjectSerializer (DRF)
│   │   ├── views.py                    # ProjectListCreateView, ProjectDetailView
│   │   └── urls.py                     # /api/projects/ routes
│   │
│   ├── skills/                         # Skills CRUD app
│   │   ├── __init__.py
│   │   ├── models.py                   # SkillDocument (MongoEngine)
│   │   ├── serializers.py              # SkillSerializer (DRF)
│   │   ├── views.py                    # SkillListCreateView, SkillDetailView
│   │   └── urls.py                     # /api/skills/ routes
│   │
│   ├── experiences/                    # Experience/Education CRUD app
│   │   ├── __init__.py
│   │   ├── models.py                   # ExperienceDocument (MongoEngine)
│   │   ├── serializers.py              # ExperienceSerializer (DRF)
│   │   ├── views.py                    # ExperienceListCreateView, ExperienceDetailView
│   │   └── urls.py                     # /api/experiences/ routes
│   │
│   └── contact/                        # Contact form app
│       ├── __init__.py
│       ├── models.py                   # ContactMessageDocument (MongoEngine)
│       ├── serializers.py              # ContactCreateSerializer, ContactMessageSerializer
│       ├── views.py                    # ContactCreateView, ContactListView, ContactUpdateView
│       ├── urls.py                     # /api/contact/ routes
│       └── email.py                    # send_contact_notification()
│
└── static/
    └── resume/
        └── Asif_Hussain_Resume.pdf     # Downloadable resume file
```

### 2.2 Frontend (React) File Structure

```
frontend/
├── .env                                # VITE_API_BASE_URL (gitignored)
├── .env.example                        # Template
├── .gitignore
├── index.html                          # Vite entry HTML
├── package.json
├── package-lock.json
├── tsconfig.json                       # TypeScript config
├── tsconfig.node.json
├── vite.config.ts                      # Vite config (path aliases, build)
├── tailwind.config.js                  # Tailwind theme customization
├── postcss.config.js                   # PostCSS config
├── vercel.json                         # SPA rewrite rules
│
├── public/
│   ├── favicon.ico                     # Site favicon
│   ├── og-image.png                    # OpenGraph preview image
│   ├── robots.txt                      # SEO robots file
│   ├── sitemap.xml                     # SEO sitemap
│   └── resume/
│       └── Asif_Hussain_Resume.pdf     # Alternative resume location
│
└── src/
    ├── main.tsx                        # React entry point
    ├── App.tsx                         # Router + providers setup
    ├── index.css                       # Tailwind imports + custom CSS + theme variables
    ├── vite-env.d.ts                   # Vite type declarations
    │
    ├── types/
    │   └── api.ts                      # TypeScript interfaces (Project, Skill, etc.)
    │
    ├── lib/
    │   ├── api.ts                      # Axios instance + interceptors
    │   └── queryClient.ts              # React Query client config
    │
    ├── services/
    │   ├── projectsApi.ts              # Project API calls
    │   ├── skillsApi.ts                # Skill API calls
    │   ├── experiencesApi.ts           # Experience API calls
    │   ├── contactApi.ts               # Contact form submission
    │   └── authApi.ts                  # Auth (login, refresh, logout)
    │
    ├── stores/
    │   ├── useThemeStore.ts            # Dark/Light mode state
    │   ├── useModalStore.ts            # Project modal open/close
    │   ├── useFilterStore.ts           # Project & skill category filters
    │   └── useToastStore.ts            # Toast notification state
    │
    ├── hooks/
    │   ├── useProjects.ts              # React Query hook for projects
    │   ├── useSkills.ts                # React Query hook for skills
    │   ├── useExperiences.ts           # React Query hook for experiences
    │   ├── useContactForm.ts           # React Query mutation for contact
    │   ├── useScrollspy.ts             # IntersectionObserver for active section
    │   └── useAccessibleVariants.ts    # Reduced motion animation helper
    │
    ├── layouts/
    │   └── RootLayout.tsx              # Navbar + <Outlet /> + Footer + Modal + Toast
    │
    ├── pages/
    │   ├── HomePage.tsx                # All sections composed together
    │   └── NotFoundPage.tsx            # 404 page
    │
    ├── components/
    │   ├── ui/                         # Reusable UI primitives
    │   │   ├── SectionHeader.tsx       # h2 + decorative underline
    │   │   ├── Button.tsx              # Primary/secondary/outline button
    │   │   ├── Badge.tsx               # Category/status badges
    │   │   ├── Skeleton.tsx            # Loading skeleton variants
    │   │   ├── Toast.tsx               # Notification toast
    │   │   ├── FormField.tsx           # Input/textarea with label + error
    │   │   └── ScrollToTop.tsx         # Scroll reset on route change
    │   │
    │   ├── SEOHead.tsx                 # React Helmet meta tags
    │   │
    │   ├── Navbar/
    │   │   ├── Navbar.tsx              # Main navigation bar
    │   │   ├── Logo.tsx                # "AH" monogram
    │   │   ├── NavLinks.tsx            # Desktop nav links
    │   │   ├── ThemeToggle.tsx         # Dark/light mode switch
    │   │   └── MobileMenu.tsx          # Hamburger + drawer
    │   │
    │   ├── Hero/
    │   │   ├── HeroSection.tsx         # Main hero layout
    │   │   ├── AnimatedHeadline.tsx    # Gradient text + typewriter
    │   │   ├── StatusBadge.tsx         # Pulsing availability badge
    │   │   ├── CTAButtons.tsx          # Resume download + contact scroll
    │   │   ├── SocialLinks.tsx         # GitHub, LinkedIn, Email icons
    │   │   └── HeroBackground.tsx      # Gradient mesh background
    │   │
    │   ├── About/
    │   │   ├── AboutSection.tsx        # Bio + stats layout
    │   │   ├── ProfileSummary.tsx      # Bio paragraphs
    │   │   └── QuickStats.tsx          # Metric cards
    │   │
    │   ├── Skills/
    │   │   ├── SkillsSection.tsx       # Skills container
    │   │   ├── CategoryTabs.tsx        # Filter tab bar
    │   │   ├── SkillGrid.tsx           # Responsive grid + AnimatePresence
    │   │   ├── SkillCard.tsx           # Individual skill card
    │   │   └── ProficiencyBar.tsx      # Animated progress bar (1-5)
    │   │
    │   ├── Projects/
    │   │   ├── ProjectsSection.tsx     # Projects container
    │   │   ├── FilterTabs.tsx          # Category filter bar
    │   │   ├── ProjectGrid.tsx         # Filterable grid + AnimatePresence
    │   │   ├── ProjectCard.tsx         # Project card with hover effects
    │   │   ├── TechStackPills.tsx      # Horizontal pill list
    │   │   ├── CategoryBadge.tsx       # Colored category label
    │   │   └── ProjectModal.tsx        # Full case study overlay
    │   │
    │   ├── Timeline/
    │   │   ├── TimelineSection.tsx     # Timeline container
    │   │   ├── TimelineItem.tsx        # Individual timeline entry
    │   │   ├── TimelineDot.tsx         # Animated connector dot
    │   │   └── SkillTags.tsx           # Related skill pills
    │   │
    │   ├── Contact/
    │   │   ├── ContactSection.tsx      # Contact container
    │   │   ├── ContactInfo.tsx         # Email, phone, location, social
    │   │   ├── ContactForm.tsx         # Form with react-hook-form
    │   │   └── SubmitButton.tsx        # Loading state button
    │   │
    │   └── Footer/
    │       └── Footer.tsx              # Footer with links + copyright
    │
    └── utils/
        ├── constants.ts                # Category mappings, social links, etc.
        ├── animations.ts               # Shared Framer Motion variants
        └── helpers.ts                  # Formatting utilities
```

---

## 3. Dependency Summary

### 3.1 Backend (`requirements.txt`)

```
Django==5.0.8
djangorestframework==3.15.2
mongoengine==0.28.2
pymongo==4.8.0
django-cors-headers==4.4.0
python-decouple==3.8
PyJWT==2.9.0
bleach==6.1.0
whitenoise==6.7.0
gunicorn==22.0.0
```

### 3.2 Frontend (`package.json` dependencies)

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "axios": "^1.7.4",
    "@tanstack/react-query": "^5.51.0",
    "zustand": "^4.5.4",
    "framer-motion": "^11.3.0",
    "lucide-react": "^0.400.0",
    "react-helmet-async": "^2.0.5",
    "react-markdown": "^9.0.1",
    "remark-gfm": "^4.0.0",
    "react-hook-form": "^7.52.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.6",
    "typescript": "^5.5.3",
    "vite": "^5.3.4",
    "@tanstack/react-query-devtools": "^5.51.0"
  }
}
```

---

## 4. Quick Start (Local Development)

```bash
# === Terminal 1: Start MongoDB ===
mongod --dbpath /data/db
# Or if using MongoDB as a Windows service, ensure it's running

# === Terminal 2: Backend ===
cd backend
python -m venv venv
venv\Scripts\activate                    # Windows
pip install -r requirements.txt
cp .env.example .env                     # Edit with your values
python manage.py seed_data               # Seed initial data
python manage.py runserver               # http://localhost:8000

# === Terminal 3: Frontend ===
cd frontend
npm install
cp .env.example .env                     # Set VITE_API_BASE_URL=http://localhost:8000/api
npm run dev                              # http://localhost:5173
```
