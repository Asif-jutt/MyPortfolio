# UI/UX Design Brief
## Asif Hussain — Software Engineer Portfolio & Content Management System

> **Version:** 1.0  
> **Author:** Principal Software Architect  
> **Date:** 2026-08-12  
> **Cross-References:** [PRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/01_product_requirements_document.md) · [TRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md) · [App Flow](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/03_app_flow_document.md) · [Backend Schema](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/05_backend_schema_document.md) · [Implementation Plan](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/06_implementation_plan.md)

---

## 1. Design System & Theme

### 1.1 Color Palette

#### Dark Mode (Primary)

| Token | HSL Value | Hex | Usage |
|-------|-----------|-----|-------|
| `--bg-primary` | `hsl(240, 20%, 4%)` | `#09090f` | Page background |
| `--bg-secondary` | `hsl(240, 15%, 8%)` | `#111118` | Card backgrounds, sections |
| `--bg-tertiary` | `hsl(240, 12%, 12%)` | `#1a1a24` | Elevated surfaces, input fields |
| `--bg-glass` | `hsla(240, 15%, 15%, 0.6)` | — | Glassmorphism panels |
| `--text-primary` | `hsl(210, 40%, 93%)` | `#e2e8f0` | Headings, body text |
| `--text-secondary` | `hsl(215, 20%, 65%)` | `#94a3b8` | Subtext, descriptions |
| `--text-muted` | `hsl(215, 15%, 45%)` | `#64748b` | Placeholder text, timestamps |
| `--accent-cyan` | `hsl(188, 95%, 43%)` | `#06b6d4` | Primary accent, CTAs, links |
| `--accent-cyan-hover` | `hsl(188, 95%, 53%)` | `#22d3ee` | Hover state for cyan elements |
| `--accent-cyan-glow` | `hsla(188, 95%, 43%, 0.2)` | — | Glow effects, shadows |
| `--accent-emerald` | `hsl(160, 84%, 39%)` | `#10b981` | Success states, status badge |
| `--accent-emerald-glow` | `hsla(160, 84%, 39%, 0.2)` | — | Badge glow |
| `--accent-purple` | `hsl(270, 76%, 60%)` | `#8b5cf6` | AI/ML category accent |
| `--accent-orange` | `hsl(25, 95%, 53%)` | `#f97316` | .NET category accent |
| `--accent-blue` | `hsl(217, 91%, 60%)` | `#3b82f6` | Full-Stack category accent |
| `--border-subtle` | `hsl(240, 10%, 18%)` | `#2a2a35` | Card borders, dividers |
| `--border-hover` | `hsl(240, 10%, 28%)` | `#424250` | Hover border state |
| `--error` | `hsl(0, 84%, 60%)` | `#ef4444` | Error states, validation |
| `--warning` | `hsl(45, 93%, 47%)` | `#eab308` | Warning toast, rate limit |

#### Light Mode (Secondary)

| Token | HSL Value | Hex | Usage |
|-------|-----------|-----|-------|
| `--bg-primary` | `hsl(0, 0%, 98%)` | `#fafafa` | Page background |
| `--bg-secondary` | `hsl(0, 0%, 100%)` | `#ffffff` | Card backgrounds |
| `--bg-tertiary` | `hsl(210, 20%, 96%)` | `#f1f5f9` | Elevated surfaces |
| `--text-primary` | `hsl(240, 20%, 10%)` | `#15151e` | Headings, body text |
| `--text-secondary` | `hsl(215, 15%, 35%)` | `#475569` | Subtext |
| `--accent-cyan` | `hsl(188, 80%, 35%)` | `#0891b2` | Primary accent (slightly darker for contrast) |

### 1.2 Typography

```css
/* Font Imports */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
```

| Token | Font | Weight | Size | Line Height | Letter Spacing | Usage |
|-------|------|--------|------|-------------|----------------|-------|
| `--font-display` | Inter | 800 | 3.5rem (56px) | 1.1 | -0.02em | Hero heading (h1) |
| `--font-h2` | Inter | 700 | 2.25rem (36px) | 1.2 | -0.01em | Section headings |
| `--font-h3` | Inter | 600 | 1.5rem (24px) | 1.3 | 0 | Card titles, sub-sections |
| `--font-h4` | Inter | 600 | 1.125rem (18px) | 1.4 | 0 | Small headings |
| `--font-body` | Inter | 400 | 1rem (16px) | 1.6 | 0 | Body text |
| `--font-body-sm` | Inter | 400 | 0.875rem (14px) | 1.5 | 0 | Small text, captions |
| `--font-caption` | Inter | 500 | 0.75rem (12px) | 1.4 | 0.05em | Labels, badges |
| `--font-code` | JetBrains Mono | 400 | 0.875rem (14px) | 1.6 | 0 | Code blocks, tech stack pills |

#### Responsive Typography Scale

| Breakpoint | h1 | h2 | h3 | body |
|------------|----|----|----|----|
| Mobile (< 640px) | 2rem | 1.5rem | 1.25rem | 0.9375rem |
| Tablet (640–1024px) | 2.75rem | 1.875rem | 1.375rem | 1rem |
| Desktop (≥ 1024px) | 3.5rem | 2.25rem | 1.5rem | 1rem |

### 1.3 Spacing Scale (8px Grid)

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tiny gaps (icon-text, pill padding-y) |
| `--space-2` | 8px | Small gaps (between pills, form label margin) |
| `--space-3` | 12px | Card internal padding (compact) |
| `--space-4` | 16px | Standard card padding, gaps between cards |
| `--space-5` | 20px | Medium section internal padding |
| `--space-6` | 24px | Card padding (large), grid gaps |
| `--space-8` | 32px | Section header bottom margin |
| `--space-10` | 40px | Between subsections |
| `--space-12` | 48px | Section vertical padding (mobile) |
| `--space-16` | 64px | Section vertical padding (tablet) |
| `--space-20` | 80px | Section vertical padding (desktop) |
| `--space-24` | 96px | Hero section top/bottom padding |

### 1.4 Glassmorphism Elevation Standards

```css
/* Level 1: Subtle — skill cards, tech pills */
.glass-1 {
  background: hsla(240, 15%, 15%, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid hsla(240, 10%, 25%, 0.3);
  border-radius: 12px;
}

/* Level 2: Medium — project cards, timeline cards */
.glass-2 {
  background: hsla(240, 15%, 12%, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid hsla(240, 10%, 25%, 0.4);
  border-radius: 16px;
  box-shadow: 0 8px 32px hsla(0, 0%, 0%, 0.3);
}

/* Level 3: Prominent — modals, navbar (scrolled) */
.glass-3 {
  background: hsla(240, 15%, 10%, 0.8);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid hsla(240, 10%, 25%, 0.5);
  border-radius: 20px;
  box-shadow: 0 16px 48px hsla(0, 0%, 0%, 0.4);
}
```

### 1.5 Border Radius Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 6px | Pills, badges, small buttons |
| `--radius-md` | 10px | Input fields, small cards |
| `--radius-lg` | 16px | Cards, panels |
| `--radius-xl` | 20px | Modals, large sections |
| `--radius-full` | 9999px | Circular buttons, avatars |

---

## 2. Key View Layouts

### 2.1 Hero Section

```
┌──────────────────────────────────────────────────────────────────────────┐
│  NAVBAR (glass-3, fixed top, h: 64px)                                    │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  [AH Logo]    [About] [Skills] [Projects] [Timeline] [Contact]   │  │
│  │                                            [🌙 Toggle] [📄 CV]   │  │
│  └────────────────────────────────────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─── Hero Content (centered, max-w: 800px) ───────────────────────┐    │
│  │                                                                  │    │
│  │     ● Open for Full-Stack & AI Roles          ← pulsing green   │    │
│  │                                                  emerald badge   │    │
│  │                                                                  │    │
│  │  Asif Hussain                           ← h1, --font-display    │    │
│  │                                           gradient text:        │    │
│  │                                           cyan → emerald        │    │
│  │                                                                  │    │
│  │  Full-Stack Developer | AI & LLM         ← h2, --text-secondary│    │
│  │  Systems Engineer                          typewriter effect    │    │
│  │                                                                  │    │
│  │  I build performant web applications     ← p, --text-muted     │    │
│  │  and intelligent AI systems.               fade-in delayed     │    │
│  │                                                                  │    │
│  │  ┌──────────────────┐  ┌──────────────────┐                     │    │
│  │  │  📄 Download CV  │  │  ✉️  Get In Touch │   ← CTAs          │    │
│  │  │  (filled cyan)   │  │  (outlined cyan) │   gradient border  │    │
│  │  └──────────────────┘  └──────────────────┘   hover: fill      │    │
│  │                                                                  │    │
│  │     [GitHub ↗]  [LinkedIn ↗]  [Email ↗]     ← icon links       │    │
│  │                                                                  │    │
│  └──────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─── Background Layer ────────────────────────────────────────────┐    │
│  │  • Gradient mesh: dark navy → deep purple → dark (subtle)       │    │
│  │  • Floating dot grid pattern (opacity: 0.05)                    │    │
│  │  • Optional: subtle particle canvas (low density, slow speed)   │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  min-height: 100vh                                                       │
│  display: flex; align-items: center; justify-content: center            │
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.2 About Section

```
┌──────────────────────────────────────────────────────────────────────────┐
│  #about — section padding: --space-20 vertical                           │
│                                                                          │
│  ┌─── Section Header ──────────────────────────────────────────────┐    │
│  │  About Me                            ← h2, centered            │    │
│  │  ──────                              ← cyan underline accent   │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌──────── Two Column Layout (desktop) ───────────────────────────┐    │
│  │                                                                  │    │
│  │  ┌── Left: Bio (60%) ─────────────────┐  ┌── Right: Stats ──┐  │    │
│  │  │                                     │  │  (40%, glass-2)   │  │    │
│  │  │  A dedicated Computer Science       │  │                   │  │    │
│  │  │  student at UET Lahore...           │  │  ┌─────────────┐  │  │    │
│  │  │                                     │  │  │ 4+ Projects │  │  │    │
│  │  │  Paragraph 1: Background & passion  │  │  └─────────────┘  │  │    │
│  │  │  Paragraph 2: Technical focus areas │  │  ┌─────────────┐  │  │    │
│  │  │                                     │  │  │ 20+ Skills  │  │  │    │
│  │  │                                     │  │  └─────────────┘  │  │    │
│  │  │                                     │  │  ┌─────────────┐  │  │    │
│  │  │                                     │  │  │ 3.07 CGPA   │  │  │    │
│  │  │                                     │  │  └─────────────┘  │  │    │
│  │  └─────────────────────────────────────┘  └───────────────────┘  │    │
│  └──────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  Mobile: stacks vertically (bio → stats)                                 │
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.3 Skill Matrix Grid

```
┌──────────────────────────────────────────────────────────────────────────┐
│  #skills — section padding: --space-20 vertical, bg: --bg-secondary     │
│                                                                          │
│  ┌─── Section Header ──────────────────────────────────────────────┐    │
│  │  Skills & Technologies               ← h2, centered            │    │
│  │  ──────                                                         │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─── Category Tabs (horizontal scroll on mobile) ─────────────────┐   │
│  │  [All] [Languages] [Frameworks] [AI/ML & RAG] [Databases]       │   │
│  │  [Dev Tools]                                                     │   │
│  │                                                                   │   │
│  │  Active tab: filled bg (--accent-cyan, opacity 0.15),            │   │
│  │              text (--accent-cyan), bottom border (2px cyan)      │   │
│  │  Inactive: text (--text-secondary), transparent bg               │   │
│  │  Animated underline indicator slides between tabs                │   │
│  └───────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─── Skill Grid (4 col desktop, 3 col tablet, 2 col mobile) ─────┐   │
│  │                                                                   │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────┐  │   │
│  │  │  ◆ Python   │  │  ◆ C++      │  │  ◆ JS       │  │ ◆ SQL  │  │   │
│  │  │  ██████████ │  │  ██████▒▒▒▒ │  │  ████████▒▒ │  │████████│  │   │
│  │  │  5/5        │  │  3/5        │  │  4/5        │  │ 4/5    │  │   │
│  │  │  (glass-1)  │  │             │  │             │  │        │  │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────┘  │   │
│  │  ┌─────────────┐  ┌─────────────┐                                │   │
│  │  │  ◆ C        │  │  ◆ Dart     │                                │   │
│  │  │  ██████▒▒▒▒ │  │  ████▒▒▒▒▒▒ │                                │   │
│  │  │  3/5        │  │  2/5        │                                │   │
│  │  └─────────────┘  └─────────────┘                                │   │
│  │                                                                   │   │
│  │  Skill Card anatomy:                                              │   │
│  │  ┌─────────────────────────────────────┐                          │   │
│  │  │  [Icon]  Skill Name                 │  h: 80px (approx)       │   │
│  │  │                                     │  glass-1 background     │   │
│  │  │  ┌─────────────────────────────┐    │  hover: border glow     │   │
│  │  │  │████████████░░░░░░░░░░░░░░░░│    │  (--accent-cyan-glow)   │   │
│  │  │  └─────────────────────────────┘    │                          │   │
│  │  │  4/5 — Advanced                     │  Proficiency labels:     │   │
│  │  └─────────────────────────────────────┘  1=Beginner 2=Elementary│   │
│  │                                            3=Intermediate         │   │
│  │                                            4=Advanced 5=Expert    │   │
│  └───────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.4 Project Cards & Grid

```
┌──────────────────────────────────────────────────────────────────────────┐
│  #projects — section padding: --space-20 vertical                        │
│                                                                          │
│  ┌─── Section Header ──────────────────────────────────────────────┐    │
│  │  Featured Projects                    ← h2, centered            │    │
│  │  ──────                                                         │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─── Filter Tabs ────────────────────────────────────────────────┐    │
│  │  [All]  [Full-Stack]  [AI/ML]  [.NET]                          │    │
│  │  Same styling as Skill Category Tabs                            │    │
│  └────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─── Project Grid (3 col desktop, 2 col tablet, 1 col mobile) ──┐    │
│  │                                                                  │    │
│  │  ┌─────────────────────────────┐  ┌─────────────────────────┐   │    │
│  │  │  ★ FEATURED                 │  │                         │   │    │
│  │  │  ┌───────────────────────┐  │  │  ┌───────────────────┐  │   │    │
│  │  │  │   Project Thumbnail   │  │  │  │  Thumbnail/       │  │   │    │
│  │  │  │   (gradient overlay   │  │  │  │  Gradient Card    │  │   │    │
│  │  │  │    or tech icon       │  │  │  │  Header           │  │   │    │
│  │  │  │    composition)       │  │  │  │                   │  │   │    │
│  │  │  └───────────────────────┘  │  │  └───────────────────┘  │   │    │
│  │  │                             │  │                         │   │    │
│  │  │  MessPro Digital Mess       │  │  Full-Stack E-Commerce │   │    │
│  │  │  Management System          │  │  Platform               │   │    │
│  │  │                             │  │                         │   │    │
│  │  │  A comprehensive digital    │  │  A complete e-commerce │   │    │
│  │  │  mess management platform   │  │  solution with React   │   │    │
│  │  │  built with ASP.NET MVC...  │  │  and Node.js...        │   │    │
│  │  │                             │  │                         │   │    │
│  │  │  [C#] [ASP.NET] [SQL Server]│  │  [React] [Node.js]     │   │    │
│  │  │                             │  │  [Express] [MongoDB]   │   │    │
│  │  │  ┌────────┐                 │  │                         │   │    │
│  │  │  │ .NET   │ ← category     │  │  ┌────────────┐         │   │    │
│  │  │  │ badge  │   accent:      │  │  │ Full-Stack │         │   │    │
│  │  │  └────────┘   orange       │  │  └────────────┘         │   │    │
│  │  └─────────────────────────────┘  └─────────────────────────┘   │    │
│  │                                                                  │    │
│  │  Project Card Anatomy:                                           │    │
│  │  • glass-2 background                                            │    │
│  │  • Hover: translateY(-4px), border glow, shadow increase         │    │
│  │  • Click: opens ProjectModal                                     │    │
│  │  • Category badge color:                                         │    │
│  │    - Full-Stack: --accent-blue (#3b82f6)                         │    │
│  │    - AI/ML: --accent-purple (#8b5cf6)                            │    │
│  │    - .NET: --accent-orange (#f97316)                              │    │
│  │  • Featured star icon: --accent-cyan, top-right corner           │    │
│  │  • Tech stack pills: glass-1, font-code, font-caption            │    │
│  └──────────────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.5 Case Study Modal

```
┌──────────────────────────────────────────────────────────────────────────┐
│  BACKDROP (fixed, inset: 0, bg: hsla(0,0%,0%,0.7), blur: 4px)           │
│                                                                          │
│  ┌─── Modal Container (glass-3, max-w: 720px, centered) ───────────┐   │
│  │                                                        [✕ Close] │   │
│  │                                                                   │   │
│  │  Project Title                          ← h2, --text-primary     │   │
│  │  ┌────────────┐                                                   │   │
│  │  │ AI/ML      │  ← category badge with accent color              │   │
│  │  └────────────┘                                                   │   │
│  │                                                                   │   │
│  │  ── Tech Stack ──────────────────────────────────────────────     │   │
│  │  [Python] [LangChain] [FastAPI] [ChromaDB]                       │   │
│  │                                                                   │   │
│  │  ── Description ─────────────────────────────────────────────     │   │
│  │  Rendered Markdown content with:                                  │   │
│  │  • Headings (## h2, ### h3)                                      │   │
│  │  • Code blocks (JetBrains Mono, glass-1 bg)                      │   │
│  │  • Bullet lists                                                   │   │
│  │  • Bold, italic, links                                           │   │
│  │                                                                   │   │
│  │  Max-height: 70vh, overflow-y: auto (custom scrollbar)           │   │
│  │                                                                   │   │
│  │  ── Links ───────────────────────────────────────────────────     │   │
│  │  ┌──────────────────┐  ┌──────────────────┐                      │   │
│  │  │  🔗 GitHub       │  │  🌐 Live Demo     │                      │   │
│  │  │  (outlined)      │  │  (filled cyan)    │                      │   │
│  │  └──────────────────┘  └──────────────────┘                      │   │
│  │                                                                   │   │
│  └───────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  Interaction notes:                                                      │
│  • body: overflow hidden while open                                      │
│  • Close triggers: ✕ button, Escape key, backdrop click                  │
│  • Scrollable content area with custom thin scrollbar                    │
│  • Mobile: full-width modal, no side margins                            │
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.6 Timeline Section

```
┌──────────────────────────────────────────────────────────────────────────┐
│  #timeline — section padding: --space-20 vertical, bg: --bg-secondary    │
│                                                                          │
│  ┌─── Section Header ──────────────────────────────────────────────┐    │
│  │  Education & Experience               ← h2, centered            │    │
│  │  ──────                                                         │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─── Timeline (vertical, centered line) ──────────────────────────┐   │
│  │                                                                   │   │
│  │                    │ ← 2px line, --accent-cyan, animated draw    │   │
│  │                    │                                              │   │
│  │  ┌─────────────────●                                              │   │
│  │  │  glass-2 card   │ ← dot: 12px, --accent-cyan, scale animation│   │
│  │  │                 │                                              │   │
│  │  │  🎓 BS Computer Science                                       │   │
│  │  │  University of Engineering and Technology, Lahore              │   │
│  │  │  Sep 2023 – May 2027                                          │   │
│  │  │  CGPA: 3.07/4.00                                              │   │
│  │  │                                                                │   │
│  │  │  • Core courses in Data Structures, Algorithms, OOP           │   │
│  │  │  • Academic projects spanning web, mobile, and AI domains     │   │
│  │  │                                                                │   │
│  │  │  [Python] [C++] [JavaScript] [React]  ← skill tags            │   │
│  │  │                                                                │   │
│  │  └────────────────────────────────────────────────────────────────│   │
│  │                                                                   │   │
│  │                    ●─────────────────────────────────────────┐    │   │
│  │                    │                              glass-2   │    │   │
│  │                    │                                        │    │   │
│  │                    │  💻 Full-Stack Academic Projects        │    │   │
│  │                    │  UET Lahore, CS Department              │    │   │
│  │                    │  Sep 2023 – Present                     │    │   │
│  │                    │                                        │    │   │
│  │                    │  • Built MessPro using ASP.NET MVC     │    │   │
│  │                    │  • Developed E-Commerce with MERN      │    │   │
│  │                    │  • Implemented ML/AI projects           │    │   │
│  │                    │                                        │    │   │
│  │                    │  [React] [Node.js] [C#] [Python]       │    │   │
│  │                    │                                        │    │   │
│  │                    └────────────────────────────────────────┘    │   │
│  │                    │                                              │   │
│  └───────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  Desktop: cards alternate left/right of center line                      │
│  Mobile: all cards on right of line, line on left edge                   │
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.7 Contact Form

```
┌──────────────────────────────────────────────────────────────────────────┐
│  #contact — section padding: --space-20 vertical                         │
│                                                                          │
│  ┌─── Section Header ──────────────────────────────────────────────┐    │
│  │  Get In Touch                         ← h2, centered            │    │
│  │  ──────                                                         │    │
│  │  "Have a project in mind or want to   ← p, --text-secondary    │    │
│  │   discuss opportunities? Let's talk." │                         │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌──────── Two Column Layout (desktop) ───────────────────────────┐    │
│  │                                                                  │    │
│  │  ┌── Left: Contact Info (40%) ────┐  ┌── Right: Form (60%) ──┐ │    │
│  │  │  glass-2 card                   │  │  glass-2 card          │ │    │
│  │  │                                 │  │                        │ │    │
│  │  │  📧 Email                       │  │  Name *                │ │    │
│  │  │  asifhussain5115@gmail.com      │  │  ┌──────────────────┐  │ │    │
│  │  │  (clickable mailto)             │  │  │                  │  │ │    │
│  │  │                                 │  │  └──────────────────┘  │ │    │
│  │  │  📱 Phone                       │  │                        │ │    │
│  │  │  0322-8407660                   │  │  Email *               │ │    │
│  │  │                                 │  │  ┌──────────────────┐  │ │    │
│  │  │  📍 Location                    │  │  │                  │  │ │    │
│  │  │  Lahore, Pakistan               │  │  └──────────────────┘  │ │    │
│  │  │                                 │  │                        │ │    │
│  │  │  ── Social Links ──             │  │  Subject *             │ │    │
│  │  │  [GitHub ↗] [LinkedIn ↗]        │  │  ┌──────────────────┐  │ │    │
│  │  │                                 │  │  │                  │  │ │    │
│  │  │                                 │  │  └──────────────────┘  │ │    │
│  │  │                                 │  │                        │ │    │
│  │  │                                 │  │  Message *             │ │    │
│  │  │                                 │  │  ┌──────────────────┐  │ │    │
│  │  │                                 │  │  │                  │  │ │    │
│  │  │                                 │  │  │  (textarea,      │  │ │    │
│  │  │                                 │  │  │   4 rows min)    │  │ │    │
│  │  │                                 │  │  │                  │  │ │    │
│  │  │                                 │  │  └──────────────────┘  │ │    │
│  │  │                                 │  │                        │ │    │
│  │  │                                 │  │  ┌──────────────────┐  │ │    │
│  │  │                                 │  │  │  Send Message ➤  │  │ │    │
│  │  │                                 │  │  │  (filled cyan,   │  │ │    │
│  │  │                                 │  │  │   full width)    │  │ │    │
│  │  │                                 │  │  └──────────────────┘  │ │    │
│  │  └─────────────────────────────────┘  └────────────────────────┘ │    │
│  └──────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  Input field styling:                                                    │
│  • bg: --bg-tertiary                                                     │
│  • border: 1px solid --border-subtle                                     │
│  • focus: border-color --accent-cyan, glow ring (0 0 0 3px cyan/20%)    │
│  • error: border-color --error, error msg below in --error color        │
│  • radius: --radius-md                                                   │
│  • padding: --space-3 --space-4                                          │
│  • font: --font-body                                                     │
│  • placeholder color: --text-muted                                       │
│                                                                          │
│  Mobile: stacks vertically (info → form)                                 │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Interactions & Micro-Animations

### 3.1 Framer Motion Specifications

All animations use Framer Motion's declarative API. Below are the exact variant definitions for each interaction type.

#### 3.1.1 Scroll-Triggered Section Reveals

```typescript
// Used by: all section containers (About, Skills, Projects, Timeline, Contact)
// Trigger: useInView hook with { once: true, margin: "-100px" }

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
    },
  },
};

// Usage:
// <motion.section
//   variants={sectionVariants}
//   initial="hidden"
//   whileInView="visible"
//   viewport={{ once: true, margin: "-100px" }}
// >
```

#### 3.1.2 Staggered Children (Skill Cards, Project Cards)

```typescript
// Container: wraps the grid of cards
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,     // 50ms between each child (skills)
      delayChildren: 0.1,
    },
  },
};

// Alternate stagger for project cards (slightly slower)
const projectStaggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,     // 100ms between each project card
      delayChildren: 0.15,
    },
  },
};

// Individual card animation
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};
```

#### 3.1.3 Project Card Hover Effects

```typescript
// Applied to each <motion.div> wrapping a ProjectCard

const cardHover = {
  rest: {
    y: 0,
    boxShadow: '0 4px 16px hsla(0, 0%, 0%, 0.2)',
    borderColor: 'hsla(240, 10%, 18%, 1)',   // --border-subtle
  },
  hover: {
    y: -4,
    boxShadow: '0 12px 40px hsla(188, 95%, 43%, 0.15)',  // cyan glow
    borderColor: 'hsla(188, 95%, 43%, 0.4)',              // cyan border
    transition: {
      duration: 0.25,
      ease: 'easeOut',
    },
  },
};

// Usage:
// <motion.div
//   variants={cardHover}
//   initial="rest"
//   whileHover="hover"
//   className="cursor-pointer"
// >
```

#### 3.1.4 Filter Tab Transitions

```typescript
// AnimatePresence wraps the filterable grid
// layoutId on each card enables smooth layout shift when filtering

// Filter tab indicator (sliding underline)
const tabIndicator = {
  // Uses layoutId="activeTab" on a motion.div positioned under active tab
  // Framer Motion auto-animates position between tabs
  layout: true,
  transition: {
    type: 'spring',
    stiffness: 400,
    damping: 30,
  },
};

// Grid items during filter change
// Wrap grid with <AnimatePresence mode="popLayout">
const filterItemVariants = {
  initial: {
    opacity: 0,
    scale: 0.9,
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: {
      duration: 0.2,
      ease: 'easeIn',
    },
  },
};
```

#### 3.1.5 Modal Entrance & Exit

```typescript
// Backdrop
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, delay: 0.1 },
  },
};

// Modal content
const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1], // Custom spring-like ease
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: {
      duration: 0.3,
      ease: 'easeIn',
    },
  },
};

// Usage (rendered via React Portal):
// <AnimatePresence>
//   {isOpen && (
//     <>
//       <motion.div key="backdrop" variants={backdropVariants} ... />
//       <motion.div key="modal" variants={modalVariants} ... />
//     </>
//   )}
// </AnimatePresence>
```

#### 3.1.6 Status Badge Pulse

```typescript
// Pulsing dot on "Open for Full-Stack & AI Roles" badge

const pulseDot = {
  animate: {
    scale: [1, 1.4, 1],
    opacity: [1, 0.5, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Badge background glow
const badgeGlow = {
  animate: {
    boxShadow: [
      '0 0 0 0 hsla(160, 84%, 39%, 0.4)',
      '0 0 0 8px hsla(160, 84%, 39%, 0)',
      '0 0 0 0 hsla(160, 84%, 39%, 0)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};
```

#### 3.1.7 Hero Typewriter Effect

```typescript
// Title "Full-Stack Developer | AI & LLM Systems Engineer"
// Typed out character by character

const typewriterVariants = {
  hidden: { width: 0 },
  visible: {
    width: '100%',
    transition: {
      duration: 2.5,
      ease: 'linear',
    },
  },
};

// CSS companion:
// .typewriter {
//   overflow: hidden;
//   white-space: nowrap;
//   border-right: 2px solid var(--accent-cyan);
//   animation: blink-caret 0.75s step-end infinite;
// }
// @keyframes blink-caret {
//   from, to { border-color: transparent }
//   50% { border-color: var(--accent-cyan) }
// }
```

#### 3.1.8 Timeline Draw Animation

```typescript
// Vertical line draws from top to bottom as user scrolls

const timelineLineVariants = {
  hidden: {
    pathLength: 0,
    opacity: 0,
  },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        duration: 1.5,
        ease: 'easeInOut',
      },
      opacity: {
        duration: 0.3,
      },
    },
  },
};

// Timeline dot (at each entry)
const dotVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15,
    },
  },
};

// Timeline card (alternating left/right)
const timelineCardVariants = (isLeft: boolean) => ({
  hidden: {
    opacity: 0,
    x: isLeft ? -30 : 30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
});
```

### 3.2 Reduced Motion Accessibility

```typescript
// Wrap all animation variants with reduced-motion check

import { useReducedMotion } from 'framer-motion';

function useAccessibleVariants(standardVariants: Variants): Variants {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.01 }, // Instant
      },
    };
  }

  return standardVariants;
}

// Applied globally: if prefers-reduced-motion is set,
// ALL animations collapse to simple opacity fades with near-zero duration.
```

### 3.3 Toast Notification Animation

```typescript
const toastVariants = {
  initial: {
    opacity: 0,
    y: -20,
    x: '-50%',
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    y: 0,
    x: '-50%',
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 25,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.95,
    transition: {
      duration: 0.2,
    },
  },
};

// Auto-dismiss after 4 seconds
// Position: fixed, top: 24px, left: 50%, transform: translateX(-50%)
// Colors by type:
//   success: bg emerald-900/80, border emerald-500
//   error:   bg red-900/80, border red-500
//   warning: bg yellow-900/80, border yellow-500
//   info:    bg cyan-900/80, border cyan-500
```
