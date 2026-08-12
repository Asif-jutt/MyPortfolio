# Technical Requirements Document (TRD)
## Asif Hussain — Software Engineer Portfolio & Content Management System

> **Version:** 1.0  
> **Author:** Principal Software Architect  
> **Date:** 2026-08-12  
> **Cross-References:** [PRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/01_product_requirements_document.md) · [App Flow](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/03_app_flow_document.md) · [UI/UX Brief](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md) · [Backend Schema](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md) · [Implementation Plan](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/06_implementation_plan.md)

---

## 1. Architecture Overview

### 1.1 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          CLIENT (Browser)                               │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  React 18 + TypeScript + Vite                                     │  │
│  │  ┌──────────┐ ┌────────────┐ ┌──────────────┐ ┌──────────────┐   │  │
│  │  │ Zustand  │ │ React Query│ │ Framer Motion│ │ React Router │   │  │
│  │  │ (State)  │ │ (Data)     │ │ (Animation)  │ │ (Routing)    │   │  │
│  │  └──────────┘ └──────────┘ └──────────────┘ └──────────────┘   │  │
│  │         │            │                                            │  │
│  │         └────────────┼────────── Axios HTTP Client ──────────────│  │
│  └───────────────────────┼───────────────────────────────────────────┘  │
│                          │ HTTPS (JSON)                                  │
└──────────────────────────┼──────────────────────────────────────────────┘
                           │
                    ┌──────┴──────┐
                    │   CORS +    │
                    │   Reverse   │
                    │   Proxy     │
                    └──────┬──────┘
                           │
┌──────────────────────────┼──────────────────────────────────────────────┐
│                    SERVER (Django)                                       │
│  ┌───────────────────────┼───────────────────────────────────────────┐  │
│  │  Django 5.x + DRF 3.x │                                          │  │
│  │  ┌────────────────────┴────────────────────────────────────────┐  │  │
│  │  │                    Middleware Stack                          │  │  │
│  │  │  CORS → Security → RateLimit → JWT Auth → Request Logging  │  │  │
│  │  └────────────────────┬────────────────────────────────────────┘  │  │
│  │                       │                                           │  │
│  │  ┌─────────────┐ ┌───┴──────────┐ ┌──────────────┐ ┌─────────┐  │  │
│  │  │ apps/core   │ │ apps/projects│ │ apps/skills   │ │apps/    │  │  │
│  │  │ (Auth, Base)│ │ (CRUD API)   │ │ (CRUD API)   │ │contact  │  │  │
│  │  └─────────────┘ └──────────────┘ └──────────────┘ └─────────┘  │  │
│  │         │                │               │              │         │  │
│  │         └────────────────┼───────────────┼──────────────┘         │  │
│  │                          │  MongoEngine ODM                       │  │
│  └──────────────────────────┼────────────────────────────────────────┘  │
│                             │                                           │
│  ┌──────────────────────────┼────────────────────────────────────────┐  │
│  │              MongoDB (mongodb://localhost:27017/)                  │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────┐ ┌────────────────┐   │  │
│  │  │projects  │ │skills    │ │contact_msgs  │ │experiences     │   │  │
│  │  └──────────┘ └──────────┘ └──────────────┘ └────────────────┘   │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Technology Stack Summary

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Frontend Runtime | React | 18.3+ | Component-based UI |
| Frontend Language | TypeScript | 5.4+ | Type safety |
| Build Tool | Vite | 5.x | Fast dev server & bundler |
| Styling | Tailwind CSS | 3.4+ | Utility-first CSS |
| Animation | Framer Motion | 11.x | Declarative animations |
| Icons | Lucide React | 0.400+ | Consistent icon set |
| HTTP Client | Axios | 1.7+ | API communication |
| Server State | TanStack Query (React Query) | 5.x | Data fetching, caching, sync |
| Client State | Zustand | 4.5+ | Lightweight global state |
| Routing | React Router DOM | 6.x | Client-side routing |
| SEO | React Helmet Async | 2.x | Dynamic head management |
| Backend Framework | Django | 5.x | Web framework |
| API Framework | Django REST Framework | 3.15+ | REST API toolkit |
| ODM | MongoEngine | 0.28+ | MongoDB document mapping |
| Auth | PyJWT + custom middleware | 2.9+ | JWT token handling |
| Backend Language | Python | 3.11+ | Backend logic |
| Database | MongoDB | 7.x | Document store |
| Email | Django SMTP (built-in) | — | Notification emails |

---

## 2. Frontend Architecture

### 2.1 Component Hierarchy

```
<App>
├── <ScrollToTop />                          # Resets scroll on route change
├── <SEOHead />                              # React Helmet Async wrapper
├── <Navbar />
│   ├── <Logo />                             # "AH" monogram + name
│   ├── <NavLinks />                         # Desktop nav items
│   │   └── <NavLink />                      # Individual link (active state)
│   ├── <ThemeToggle />                      # Dark/Light switch
│   ├── <ResumeButton />                     # "Download CV" CTA
│   └── <MobileMenu />                       # Hamburger + slide-out drawer
│       ├── <MobileNavLink />
│       └── <MobileResumeButton />
│
├── <HomePage />                             # Main single-page layout
│   ├── <HeroSection />
│   │   ├── <AnimatedHeadline />             # Typewriter/fade effect
│   │   ├── <StatusBadge />                  # Pulsing "Open for..." badge
│   │   ├── <CTAButtons />                   # Resume download + Contact scroll
│   │   ├── <SocialLinks />                  # GitHub, LinkedIn icons
│   │   └── <HeroBackground />              # Gradient mesh / particle bg
│   │
│   ├── <AboutSection />
│   │   ├── <ProfileSummary />               # Brief bio paragraph
│   │   └── <QuickStats />                   # Key metrics (Projects, Skills, etc.)
│   │
│   ├── <SkillsSection />
│   │   ├── <CategoryTabs />                 # Filter tabs (All, Languages, etc.)
│   │   │   └── <CategoryTab />              # Individual tab button
│   │   └── <SkillGrid />                    # Responsive grid of skill cards
│   │       └── <SkillCard />                # Icon + name + proficiency bar
│   │           └── <ProficiencyBar />       # Animated fill bar (1-5)
│   │
│   ├── <ProjectsSection />
│   │   ├── <FilterTabs />                   # "All", "Full-Stack", "AI/ML", ".NET"
│   │   │   └── <FilterTab />               # Individual filter button
│   │   └── <ProjectGrid />                  # AnimatePresence wrapper
│   │       └── <ProjectCard />              # Clickable card with hover effects
│   │           ├── <TechStackPills />       # Horizontal pill list
│   │           ├── <CategoryBadge />        # Category label
│   │           └── <FeaturedFlag />         # Star/featured indicator
│   │
│   ├── <TimelineSection />
│   │   └── <TimelineItem />                 # Scroll-triggered entry
│   │       ├── <TimelineDot />              # Animated connector dot
│   │       ├── <TimelineContent />          # Role, org, descriptions
│   │       └── <SkillTags />               # Related skill pills
│   │
│   └── <ContactSection />
│       ├── <ContactInfo />                  # Email, phone, location display
│       ├── <ContactForm />                  # Form with validation
│       │   ├── <FormField />                # Reusable input/textarea wrapper
│       │   ├── <SubmitButton />             # Loading state + disabled logic
│       │   └── <FormMessage />              # Success/Error/RateLimit toast
│       └── <SocialLinksBar />               # Repeated social links
│
├── <ProjectModal />                         # Full-screen overlay (portal)
│   ├── <ModalBackdrop />                    # Click-to-close overlay
│   ├── <ModalContent />                     # Scale+fade animated container
│   │   ├── <CloseButton />                  # X icon, top-right
│   │   ├── <MarkdownRenderer />             # Renders description_markdown
│   │   ├── <TechStackSection />             # Detailed tech pills
│   │   └── <ProjectLinks />                # GitHub + Live URL buttons
│   └── <KeyboardHandler />                  # Escape key listener
│
├── <Toast />                                # Global toast notification
└── <Footer />
    ├── <FooterLinks />                      # Quick nav links
    ├── <SocialIcons />
    └── <Copyright />                        # "© 2026 Asif Hussain"
```

### 2.2 State Management

#### 2.2.1 Zustand Stores

```typescript
// src/stores/useThemeStore.ts
interface ThemeState {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  initTheme: () => void; // reads localStorage + prefers-color-scheme
}

// src/stores/useModalStore.ts
interface ModalState {
  isOpen: boolean;
  activeProjectSlug: string | null;
  openModal: (slug: string) => void;
  closeModal: () => void;
}

// src/stores/useFilterStore.ts
type ProjectCategory = 'all' | 'full-stack' | 'ai-ml' | 'dotnet';
type SkillCategory = 'all' | 'languages' | 'frameworks' | 'ai-ml' | 'databases' | 'tools';

interface FilterState {
  projectFilter: ProjectCategory;
  skillFilter: SkillCategory;
  setProjectFilter: (category: ProjectCategory) => void;
  setSkillFilter: (category: SkillCategory) => void;
}

// src/stores/useToastStore.ts
type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastState {
  toast: { message: string; type: ToastType; id: string } | null;
  showToast: (message: string, type: ToastType) => void;
  dismissToast: () => void;
}
```

#### 2.2.2 React Query Configuration

```typescript
// src/lib/queryClient.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,       // 5 minutes
      gcTime: 30 * 60 * 1000,          // 30 minutes (formerly cacheTime)
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});
```

#### 2.2.3 Query Hooks

```typescript
// src/hooks/useProjects.ts
export function useProjects(category?: ProjectCategory) {
  return useQuery<Project[]>({
    queryKey: ['projects', category],
    queryFn: () => projectsApi.getAll(category !== 'all' ? category : undefined),
  });
}

// src/hooks/useSkills.ts
export function useSkills(category?: SkillCategory) {
  return useQuery<Skill[]>({
    queryKey: ['skills', category],
    queryFn: () => skillsApi.getAll(category !== 'all' ? category : undefined),
  });
}

// src/hooks/useExperiences.ts
export function useExperiences() {
  return useQuery<Experience[]>({
    queryKey: ['experiences'],
    queryFn: () => experiencesApi.getAll(),
  });
}

// src/hooks/useContactForm.ts
export function useContactForm() {
  return useMutation<ContactResponse, ApiError, ContactPayload>({
    mutationFn: (data) => contactApi.submit(data),
    onSuccess: () => {
      useToastStore.getState().showToast("Message sent! I'll get back to you soon.", 'success');
    },
    onError: (error) => {
      if (error.status === 429) {
        useToastStore.getState().showToast('Too many messages. Please try again later.', 'warning');
      } else {
        useToastStore.getState().showToast('Something went wrong. Please try again.', 'error');
      }
    },
  });
}
```

### 2.3 Route Layout

```typescript
// src/App.tsx — Route Configuration
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,    // Navbar + Footer + Outlet
    children: [
      {
        index: true,
        element: <HomePage />,   // Single-page portfolio (all sections)
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,   // 404 page
  },
]);

// RootLayout.tsx
function RootLayout() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <ProjectModal />
      <Toast />
    </>
  );
}
```

> **Note:** The portfolio is a single-page application. All sections (Hero, Skills, Projects, Timeline, Contact) are rendered on the index route. Navigation links use hash anchors (`#skills`, `#projects`, `#timeline`, `#contact`) with smooth scroll behavior.

### 2.4 API Client & Interceptors

```typescript
// src/lib/api.ts
import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor — Attach JWT if present (admin flows)
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor — Handle 401 (token refresh) and global errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Attempt token refresh on 401 (not on login endpoint)
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/login')
    ) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const { data } = await axios.post(`${API_BASE_URL}/auth/refresh/`, {
          refresh: refreshToken,
        });
        localStorage.setItem('access_token', data.access);
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${data.access}`;
        }
        return apiClient(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
```

### 2.5 TypeScript Interfaces (API Response Shapes)

```typescript
// src/types/api.ts

export interface Project {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  description_markdown: string;
  tech_stack: string[];
  github_url: string | null;
  live_url: string | null;
  category: 'full-stack' | 'ai-ml' | 'dotnet';
  is_featured: boolean;
  created_at: string; // ISO 8601
}

export interface Skill {
  _id: string;
  name: string;
  category: 'languages' | 'frameworks' | 'ai-ml' | 'databases' | 'tools';
  proficiency_level: 1 | 2 | 3 | 4 | 5;
  icon_name: string; // Lucide icon name or custom SVG identifier
  display_order: number;
}

export interface Experience {
  _id: string;
  role: string;
  organization: string;
  period: string;           // e.g. "Sep 2023 – May 2027"
  descriptions: string[];   // bullet points
  skills_used: string[];    // skill name references
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface ApiError {
  status: number;
  detail: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  count: number;
  results: T[];
}
```

### 2.6 API Service Modules

```typescript
// src/services/projectsApi.ts
import { apiClient } from '@/lib/api';
import type { Project } from '@/types/api';

export const projectsApi = {
  getAll: async (category?: string): Promise<Project[]> => {
    const params = category ? { category } : {};
    const { data } = await apiClient.get<Project[]>('/projects/', { params });
    return data;
  },

  getBySlug: async (slug: string): Promise<Project> => {
    const { data } = await apiClient.get<Project>(`/projects/${slug}/`);
    return data;
  },
};

// src/services/skillsApi.ts
import { apiClient } from '@/lib/api';
import type { Skill } from '@/types/api';

export const skillsApi = {
  getAll: async (category?: string): Promise<Skill[]> => {
    const params = category ? { category } : {};
    const { data } = await apiClient.get<Skill[]>('/skills/', { params });
    return data;
  },
};

// src/services/experiencesApi.ts
import { apiClient } from '@/lib/api';
import type { Experience } from '@/types/api';

export const experiencesApi = {
  getAll: async (): Promise<Experience[]> => {
    const { data } = await apiClient.get<Experience[]>('/experiences/');
    return data;
  },
};

// src/services/contactApi.ts
import { apiClient } from '@/lib/api';
import type { ContactPayload, ContactResponse } from '@/types/api';

export const contactApi = {
  submit: async (payload: ContactPayload): Promise<ContactResponse> => {
    const { data } = await apiClient.post<ContactResponse>('/contact/', payload);
    return data;
  },
};

// src/services/authApi.ts
import { apiClient } from '@/lib/api';
import type { AuthTokens } from '@/types/api';

export const authApi = {
  login: async (username: string, password: string): Promise<AuthTokens> => {
    const { data } = await apiClient.post<AuthTokens>('/auth/login/', { username, password });
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    return data;
  },

  refresh: async (refreshToken: string): Promise<{ access: string }> => {
    const { data } = await apiClient.post<{ access: string }>('/auth/refresh/', {
      refresh: refreshToken,
    });
    localStorage.setItem('access_token', data.access);
    return data;
  },

  logout: (): void => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};
```

---

## 3. Backend Architecture

### 3.1 Django App Modular Layout

```
backend/
├── manage.py
├── requirements.txt
├── .env.example
├── portfolio/                          # Django project root
│   ├── __init__.py
│   ├── settings.py                     # Main settings (imports from .env)
│   ├── urls.py                         # Root URL configuration
│   ├── wsgi.py
│   └── asgi.py
│
├── apps/
│   ├── __init__.py
│   │
│   ├── core/                           # Authentication & shared utilities
│   │   ├── __init__.py
│   │   ├── authentication.py           # Custom JWT auth backend for MongoEngine
│   │   ├── permissions.py              # IsAdmin permission class
│   │   ├── throttling.py               # Custom rate-limit classes
│   │   ├── middleware.py               # Request logging, security headers
│   │   ├── urls.py                     # /api/auth/ endpoints
│   │   ├── views.py                    # LoginView, RefreshView
│   │   ├── serializers.py              # Login/Token serializers
│   │   └── utils.py                    # JWT encode/decode helpers, email helpers
│   │
│   ├── projects/                       # Project CRUD
│   │   ├── __init__.py
│   │   ├── models.py                   # ProjectDocument (MongoEngine)
│   │   ├── serializers.py              # ProjectSerializer (DRF-MongoEngine or custom)
│   │   ├── views.py                    # ProjectListCreateView, ProjectDetailView
│   │   ├── urls.py                     # /api/projects/ endpoints
│   │   └── seed.py                     # Management command to seed initial projects
│   │
│   ├── skills/                         # Skills CRUD
│   │   ├── __init__.py
│   │   ├── models.py                   # SkillDocument (MongoEngine)
│   │   ├── serializers.py              # SkillSerializer
│   │   ├── views.py                    # SkillListCreateView, SkillDetailView
│   │   ├── urls.py                     # /api/skills/ endpoints
│   │   └── seed.py                     # Management command to seed initial skills
│   │
│   ├── experiences/                    # Experience/Education CRUD
│   │   ├── __init__.py
│   │   ├── models.py                   # ExperienceDocument (MongoEngine)
│   │   ├── serializers.py              # ExperienceSerializer
│   │   ├── views.py                    # ExperienceListCreateView, ExperienceDetailView
│   │   ├── urls.py                     # /api/experiences/ endpoints
│   │   └── seed.py                     # Seed initial timeline entries
│   │
│   └── contact/                        # Contact form submissions
│       ├── __init__.py
│       ├── models.py                   # ContactMessageDocument (MongoEngine)
│       ├── serializers.py              # ContactSerializer
│       ├── views.py                    # ContactCreateView (public), ContactListView (admin)
│       ├── urls.py                     # /api/contact/ endpoints
│       └── email.py                    # Email notification logic
│
└── static/
    └── resume/
        └── Asif_Hussain_Resume.pdf     # Downloadable resume file
```

### 3.2 MongoDB Connection Configuration

```python
# portfolio/settings.py — MongoDB connection via MongoEngine

import mongoengine
from decouple import config

# MongoDB Configuration
MONGODB_SETTINGS = {
    'db': config('MONGODB_DB_NAME', default='asif_portfolio'),
    'host': config('MONGODB_URI', default='mongodb://localhost:27017/'),
    'alias': 'default',
}

# Connect MongoEngine
mongoengine.connect(
    db=MONGODB_SETTINGS['db'],
    host=MONGODB_SETTINGS['host'],
    alias=MONGODB_SETTINGS['alias'],
)

# Since we use MongoEngine (not Django ORM), we do NOT add MongoDB to DATABASES.
# Django's default DATABASES can be set to a dummy or omitted if no Django ORM models are used.
# However, for Django admin and auth tables (if needed), use SQLite:
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}
# Note: SQLite is ONLY for Django's internal tables (sessions, migrations tracking).
# All application data resides in MongoDB via MongoEngine.
```

### 3.3 Middleware Stack

```python
# portfolio/settings.py — Middleware configuration

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',          # Static files in production
    'corsheaders.middleware.CorsMiddleware',                # CORS handling
    'django.middleware.common.CommonMiddleware',
    'apps.core.middleware.RequestLoggingMiddleware',        # Custom: log request method, path, time
    'apps.core.middleware.SecurityHeadersMiddleware',       # Custom: add security headers
]

# Note: We do NOT include SessionMiddleware or AuthenticationMiddleware
# because authentication is handled via JWT tokens, not sessions.
```

### 3.4 CORS Configuration

```python
# portfolio/settings.py — CORS settings

INSTALLED_APPS = [
    'django.contrib.staticfiles',
    'rest_framework',
    'corsheaders',
    # No apps in INSTALLED_APPS for MongoEngine-based apps
    # (MongoEngine doesn't use Django's app registry for models)
]

# CORS Configuration
CORS_ALLOWED_ORIGINS = config(
    'CORS_ALLOWED_ORIGINS',
    default='http://localhost:5173,http://localhost:3000',
    cast=lambda v: [s.strip() for s in v.split(',')]
)

CORS_ALLOW_CREDENTIALS = True

CORS_ALLOW_HEADERS = [
    'accept',
    'accept-encoding',
    'authorization',
    'content-type',
    'origin',
    'user-agent',
    'x-requested-with',
]

CORS_ALLOW_METHODS = [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS',
]
```

### 3.5 Django REST Framework Configuration

```python
# portfolio/settings.py — DRF settings

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'apps.core.authentication.JWTAuthentication',   # Custom JWT auth for MongoEngine
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',           # Default: public access
    ],
    'DEFAULT_THROTTLE_CLASSES': [
        'rest_framework.throttling.AnonRateThrottle',
    ],
    'DEFAULT_THROTTLE_RATES': {
        'anon': '100/hour',             # General anonymous rate limit
        'contact_submit': '5/hour',     # Contact form specific (applied per-view)
    },
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
    ],
    'DEFAULT_PARSER_CLASSES': [
        'rest_framework.parsers.JSONParser',
    ],
    'EXCEPTION_HANDLER': 'apps.core.utils.custom_exception_handler',
    'NON_FIELD_ERRORS_KEY': 'detail',
}
```

### 3.6 URL Configuration

```python
# portfolio/urls.py — Root URL configuration

from django.urls import path, include

urlpatterns = [
    path('api/auth/',        include('apps.core.urls')),
    path('api/projects/',    include('apps.projects.urls')),
    path('api/skills/',      include('apps.skills.urls')),
    path('api/experiences/', include('apps.experiences.urls')),
    path('api/contact/',     include('apps.contact.urls')),
]
```

### 3.7 Environment Variables

```bash
# .env.example — All required environment variables

# === Django ===
DJANGO_SECRET_KEY=your-secret-key-here-change-in-production
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

# === MongoDB ===
MONGODB_URI=mongodb://localhost:27017/
MONGODB_DB_NAME=asif_portfolio

# === CORS ===
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

# === JWT ===
JWT_SECRET_KEY=your-jwt-secret-key-change-in-production
JWT_ACCESS_TOKEN_LIFETIME_MINUTES=60
JWT_REFRESH_TOKEN_LIFETIME_DAYS=7

# === Email (SMTP) ===
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=asifhussain5115@gmail.com
EMAIL_HOST_PASSWORD=your-app-specific-password
DEFAULT_FROM_EMAIL=asifhussain5115@gmail.com
CONTACT_NOTIFICATION_EMAIL=asifhussain5115@gmail.com

# === Admin ===
ADMIN_USERNAME=asif
ADMIN_PASSWORD_HASH=pbkdf2_sha256$...hashed...

# === Frontend ===
VITE_API_BASE_URL=http://localhost:8000/api
```

### 3.8 Custom JWT Authentication

```python
# apps/core/authentication.py

import jwt
from datetime import datetime, timedelta, timezone
from django.conf import settings
from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed


class JWTAuthentication(BaseAuthentication):
    """
    Custom JWT authentication that works with MongoEngine (no Django User model).
    The admin user is validated against environment variables.
    """

    def authenticate(self, request):
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return None  # No authentication attempted

        token = auth_header.split(' ')[1]
        try:
            payload = jwt.decode(
                token,
                settings.JWT_SECRET_KEY,
                algorithms=['HS256']
            )
        except jwt.ExpiredSignatureError:
            raise AuthenticationFailed('Access token has expired.')
        except jwt.InvalidTokenError:
            raise AuthenticationFailed('Invalid access token.')

        # Return a simple user-like object for DRF compatibility
        user = AdminUser(
            username=payload.get('username'),
            is_authenticated=True,
        )
        return (user, token)

    def authenticate_header(self, request):
        return 'Bearer'


class AdminUser:
    """Minimal user object for DRF permission checks."""

    def __init__(self, username: str, is_authenticated: bool = False):
        self.username = username
        self.is_authenticated = is_authenticated
        self.is_staff = True

    @property
    def is_active(self):
        return True


def generate_access_token(username: str) -> str:
    payload = {
        'username': username,
        'type': 'access',
        'exp': datetime.now(timezone.utc) + timedelta(
            minutes=int(settings.JWT_ACCESS_TOKEN_LIFETIME_MINUTES)
        ),
        'iat': datetime.now(timezone.utc),
    }
    return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm='HS256')


def generate_refresh_token(username: str) -> str:
    payload = {
        'username': username,
        'type': 'refresh',
        'exp': datetime.now(timezone.utc) + timedelta(
            days=int(settings.JWT_REFRESH_TOKEN_LIFETIME_DAYS)
        ),
        'iat': datetime.now(timezone.utc),
    }
    return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm='HS256')
```

---

## 4. Security & Performance Requirements

### 4.1 Rate Limiting

| Endpoint | Rate Limit | Scope | Implementation |
|----------|-----------|-------|----------------|
| `POST /api/contact/` | 5 requests / hour | Per IP address | Custom DRF throttle class `ContactRateThrottle` |
| `POST /api/auth/login/` | 10 requests / hour | Per IP address | Custom DRF throttle class `LoginRateThrottle` |
| All other `GET` endpoints | 100 requests / hour | Per IP address | DRF `AnonRateThrottle` |
| All admin `POST/PUT/PATCH/DELETE` | 60 requests / hour | Per authenticated user | DRF `UserRateThrottle` |

```python
# apps/core/throttling.py

from rest_framework.throttling import SimpleRateThrottle


class ContactRateThrottle(SimpleRateThrottle):
    scope = 'contact_submit'
    rate = '5/hour'

    def get_cache_key(self, request, view):
        ident = self.get_ident(request)  # IP address
        return self.cache_format % {'scope': self.scope, 'ident': ident}


class LoginRateThrottle(SimpleRateThrottle):
    scope = 'login'
    rate = '10/hour'

    def get_cache_key(self, request, view):
        ident = self.get_ident(request)
        return self.cache_format % {'scope': self.scope, 'ident': ident}
```

### 4.2 JWT Authentication Workflow

```mermaid
sequenceDiagram
    participant Admin as Asif (Admin)
    participant Client as React App
    participant API as Django API
    participant DB as MongoDB

    Admin->>Client: Enter username + password
    Client->>API: POST /api/auth/login/ {username, password}
    API->>API: Validate credentials against env vars
    API->>API: Generate access_token (60 min) + refresh_token (7 days)
    API-->>Client: 200 {access, refresh}
    Client->>Client: Store tokens in localStorage

    Note over Client,API: Subsequent authenticated requests

    Client->>API: GET /api/contact/ [Authorization: Bearer <access>]
    API->>API: Decode & validate JWT
    API->>DB: Query contact_messages
    DB-->>API: Documents
    API-->>Client: 200 [{...}, {...}]

    Note over Client,API: Token expired scenario

    Client->>API: GET /api/contact/ [Authorization: Bearer <expired>]
    API-->>Client: 401 "Access token has expired"
    Client->>API: POST /api/auth/refresh/ {refresh: <refresh_token>}
    API->>API: Validate refresh token
    API->>API: Generate new access_token
    API-->>Client: 200 {access: <new_token>}
    Client->>Client: Update stored access_token
    Client->>API: Retry original request with new token
```

### 4.3 Input Validation Rules

| Field | Validation | Error Message |
|-------|-----------|---------------|
| `contact.name` | Required, 2–100 chars, strip HTML | "Name must be between 2 and 100 characters." |
| `contact.email` | Required, valid email regex `^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$` | "Please enter a valid email address." |
| `contact.subject` | Required, 5–200 chars, strip HTML | "Subject must be between 5 and 200 characters." |
| `contact.message` | Required, 10–2000 chars, strip HTML | "Message must be between 10 and 2000 characters." |
| `project.title` | Required, 3–200 chars | "Title must be between 3 and 200 characters." |
| `project.slug` | Required, unique, regex `^[a-z0-9]+(?:-[a-z0-9]+)*$` | "Slug must be URL-safe and unique." |
| `project.summary` | Required, 10–300 chars | "Summary must be between 10 and 300 characters." |
| `project.tech_stack` | Required, array of strings, min 1 item | "At least one technology must be specified." |
| `project.category` | Required, one of: `full-stack`, `ai-ml`, `dotnet` | "Category must be one of: full-stack, ai-ml, dotnet." |
| `skill.name` | Required, 1–100 chars, unique | "Skill name is required and must be unique." |
| `skill.proficiency_level` | Required, integer 1–5 | "Proficiency level must be between 1 and 5." |

### 4.4 MongoDB Indexing Strategy

```python
# Indexes are defined within each MongoEngine Document's meta class

# ProjectDocument indexes
meta = {
    'collection': 'projects',
    'indexes': [
        'slug',                          # Unique lookup by slug
        'category',                      # Filter by category
        '-created_at',                   # Sort by newest first
        ('category', '-created_at'),     # Compound: filter + sort
        {'fields': ['$title', '$summary', '$description_markdown'],
         'default_language': 'english',
         'weights': {'title': 10, 'summary': 5, 'description_markdown': 1}},  # Text search
    ],
}

# SkillDocument indexes
meta = {
    'collection': 'skills',
    'indexes': [
        'category',                      # Filter by category
        'display_order',                 # Sort by display order
        ('category', 'display_order'),   # Compound: filter + sort
    ],
}

# ContactMessageDocument indexes
meta = {
    'collection': 'contact_messages',
    'indexes': [
        '-created_at',                   # Sort by newest first
        'is_read',                       # Filter by read status
        ('is_read', '-created_at'),      # Compound: unread + sort
    ],
}

# ExperienceDocument indexes
meta = {
    'collection': 'experiences',
    'indexes': [
        'display_order',                 # Sort by display order
    ],
}
```

### 4.5 Performance Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| API cold start | < 2s | Minimal Django middleware; MongoEngine lazy connections |
| API warm response (p95) | < 300ms | Indexed queries; lean serializers; no N+1 patterns |
| MongoDB query time (p95) | < 50ms | Compound indexes; projection (only needed fields) |
| Frontend bundle (gzipped) | < 200KB | Vite code splitting; tree shaking; lazy route loading |
| Image assets | < 100KB each | WebP format; responsive srcset; lazy loading |
| Lighthouse Performance | ≥ 90 | Above optimizations combined |
