# Backend Schema Document
## Asif Hussain — Software Engineer Portfolio & Content Management System

> **Version:** 1.0  
> **Author:** Principal Software Architect  
> **Date:** 2026-08-12  
> **Cross-References:** [PRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/01_product_requirements_document.md) · [TRD](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/02_technical_requirements_document.md) · [App Flow](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/03_app_flow_document.md) · [UI/UX Brief](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/04_ui_ux_design_brief.md) · [Implementation Plan](file:///C:/Users/asifh/.gemini/antigravity-ide/brain/c0445acb-822b-48ab-8939-89478ab01ab2/06_implementation_plan.md)

---

## 1. MongoDB Document Schemas (MongoEngine Models)

### 1.1 ProjectDocument

```python
# apps/projects/models.py

import re
from datetime import datetime, timezone
from mongoengine import (
    Document,
    StringField,
    ListField,
    BooleanField,
    DateTimeField,
    URLField,
)


class ProjectDocument(Document):
    """
    Represents a portfolio project showcased on the public site.
    
    Collection: 'projects'
    """

    CATEGORY_CHOICES = (
        ('full-stack', 'Full-Stack'),
        ('ai-ml', 'AI/ML'),
        ('dotnet', '.NET'),
    )

    # === Fields ===
    title = StringField(
        required=True,
        min_length=3,
        max_length=200,
        help_text="Project display title",
    )
    slug = StringField(
        required=True,
        unique=True,
        max_length=250,
        regex=r'^[a-z0-9]+(?:-[a-z0-9]+)*$',
        help_text="URL-safe unique identifier (e.g., 'messpro-digital-mess-management')",
    )
    summary = StringField(
        required=True,
        min_length=10,
        max_length=300,
        help_text="Short description shown on project cards (max 300 chars)",
    )
    description_markdown = StringField(
        required=True,
        min_length=20,
        help_text="Full project description in Markdown format for the case study modal",
    )
    tech_stack = ListField(
        StringField(max_length=50),
        required=True,
        help_text="Array of technology names used in the project",
    )
    github_url = URLField(
        required=False,
        default=None,
        help_text="GitHub repository URL (null if private/unavailable)",
    )
    live_url = URLField(
        required=False,
        default=None,
        help_text="Live deployment URL (null if not deployed)",
    )
    category = StringField(
        required=True,
        choices=CATEGORY_CHOICES,
        help_text="Project category for filtering: 'full-stack', 'ai-ml', 'dotnet'",
    )
    is_featured = BooleanField(
        default=False,
        help_text="Whether to display the featured star badge on the project card",
    )
    display_order = IntField(
        default=0,
        help_text="Sort order for display (lower = shown first)",
    )
    created_at = DateTimeField(
        default=lambda: datetime.now(timezone.utc),
        help_text="Timestamp of document creation (auto-set)",
    )

    # === Indexes ===
    meta = {
        'collection': 'projects',
        'ordering': ['-created_at'],
        'indexes': [
            {'fields': ['slug'], 'unique': True},
            'category',
            '-created_at',
            ('category', '-created_at'),
            {
                'fields': ['$title', '$summary', '$description_markdown'],
                'default_language': 'english',
                'weights': {'title': 10, 'summary': 5, 'description_markdown': 1},
            },
        ],
    }

    # === Validation ===
    def clean(self):
        """Pre-save validation and normalization."""
        if self.slug:
            self.slug = self.slug.lower().strip()
            if not re.match(r'^[a-z0-9]+(?:-[a-z0-9]+)*$', self.slug):
                raise ValidationError('Slug must be URL-safe: lowercase alphanumeric with hyphens.')

        if self.tech_stack is not None and len(self.tech_stack) == 0:
            raise ValidationError('At least one technology must be specified in tech_stack.')

        if self.summary:
            self.summary = self.summary.strip()

        if self.title:
            self.title = self.title.strip()

    def __str__(self):
        return f"Project: {self.title} [{self.category}]"
```

### 1.2 SkillDocument

```python
# apps/skills/models.py

from mongoengine import (
    Document,
    StringField,
    IntField,
)


class SkillDocument(Document):
    """
    Represents a technical skill displayed in the Skill Matrix.
    
    Collection: 'skills'
    """

    CATEGORY_CHOICES = (
        ('languages', 'Languages'),
        ('frameworks', 'Web & Mobile Frameworks'),
        ('ai-ml', 'AI/ML & RAG'),
        ('databases', 'Databases'),
        ('tools', 'Developer Tools'),
    )

    PROFICIENCY_CHOICES = (
        (1, 'Beginner'),
        (2, 'Elementary'),
        (3, 'Intermediate'),
        (4, 'Advanced'),
        (5, 'Expert'),
    )

    # === Fields ===
    name = StringField(
        required=True,
        unique=True,
        min_length=1,
        max_length=100,
        help_text="Skill display name (e.g., 'Python', 'React', 'LangChain')",
    )
    category = StringField(
        required=True,
        choices=CATEGORY_CHOICES,
        help_text="Skill grouping category for the matrix tabs",
    )
    proficiency_level = IntField(
        required=True,
        min_value=1,
        max_value=5,
        help_text="Proficiency on a 1-5 scale: 1=Beginner, 2=Elementary, 3=Intermediate, 4=Advanced, 5=Expert",
    )
    icon_name = StringField(
        required=True,
        max_length=100,
        help_text="Lucide icon name (e.g., 'code-2', 'database') or custom SVG identifier",
    )
    display_order = IntField(
        default=0,
        help_text="Sort order within category (lower = shown first)",
    )

    # === Indexes ===
    meta = {
        'collection': 'skills',
        'ordering': ['category', 'display_order'],
        'indexes': [
            {'fields': ['name'], 'unique': True},
            'category',
            'display_order',
            ('category', 'display_order'),
        ],
    }

    # === Validation ===
    def clean(self):
        if self.name:
            self.name = self.name.strip()
        if self.proficiency_level is not None:
            if not (1 <= self.proficiency_level <= 5):
                raise ValidationError('Proficiency level must be between 1 and 5.')

    def __str__(self):
        return f"Skill: {self.name} ({self.category}, {self.proficiency_level}/5)"
```

### 1.3 ContactMessageDocument

```python
# apps/contact/models.py

import re
from datetime import datetime, timezone
from mongoengine import (
    Document,
    StringField,
    BooleanField,
    DateTimeField,
    EmailField,
)


class ContactMessageDocument(Document):
    """
    Stores contact form submissions from visitors.
    
    Collection: 'contact_messages'
    """

    # === Fields ===
    name = StringField(
        required=True,
        min_length=2,
        max_length=100,
        help_text="Sender's full name",
    )
    email = EmailField(
        required=True,
        help_text="Sender's email address (validated format)",
    )
    subject = StringField(
        required=True,
        min_length=5,
        max_length=200,
        help_text="Message subject line",
    )
    message = StringField(
        required=True,
        min_length=10,
        max_length=2000,
        help_text="Message body content",
    )
    is_read = BooleanField(
        default=False,
        help_text="Whether Asif has read this message (admin toggle)",
    )
    created_at = DateTimeField(
        default=lambda: datetime.now(timezone.utc),
        help_text="Timestamp of when the message was submitted",
    )

    # === Indexes ===
    meta = {
        'collection': 'contact_messages',
        'ordering': ['-created_at'],
        'indexes': [
            '-created_at',
            'is_read',
            ('is_read', '-created_at'),
        ],
    }

    # === Validation ===
    def clean(self):
        """Sanitize inputs: strip HTML tags and whitespace."""
        import bleach

        if self.name:
            self.name = bleach.clean(self.name.strip(), tags=[], strip=True)
        if self.subject:
            self.subject = bleach.clean(self.subject.strip(), tags=[], strip=True)
        if self.message:
            self.message = bleach.clean(self.message.strip(), tags=[], strip=True)
        if self.email:
            self.email = self.email.strip().lower()
            if not re.match(r'^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$', self.email):
                raise ValidationError('Please enter a valid email address.')

    def __str__(self):
        return f"Contact: {self.name} <{self.email}> — {self.subject}"
```

### 1.4 ExperienceDocument

```python
# apps/experiences/models.py

from mongoengine import (
    Document,
    StringField,
    ListField,
    IntField,
)


class ExperienceDocument(Document):
    """
    Represents an education or work experience entry for the timeline.
    
    Collection: 'experiences'
    """

    TYPE_CHOICES = (
        ('education', 'Education'),
        ('work', 'Work Experience'),
        ('academic', 'Academic Projects'),
    )

    # === Fields ===
    role = StringField(
        required=True,
        min_length=3,
        max_length=200,
        help_text="Role title or degree name (e.g., 'BS Computer Science', 'Full-Stack Developer')",
    )
    organization = StringField(
        required=True,
        min_length=2,
        max_length=200,
        help_text="Organization or institution name (e.g., 'University of Engineering and Technology, Lahore')",
    )
    period = StringField(
        required=True,
        max_length=100,
        help_text="Time period string (e.g., 'Sep 2023 – May 2027')",
    )
    entry_type = StringField(
        required=True,
        choices=TYPE_CHOICES,
        default='work',
        help_text="Type of timeline entry for icon/styling differentiation",
    )
    descriptions = ListField(
        StringField(max_length=500),
        required=True,
        help_text="Array of bullet-point descriptions for the entry",
    )
    skills_used = ListField(
        StringField(max_length=50),
        default=list,
        help_text="Array of skill/technology names associated with this experience",
    )
    additional_info = StringField(
        required=False,
        default=None,
        max_length=200,
        help_text="Extra info like CGPA, certifications, etc.",
    )
    display_order = IntField(
        default=0,
        help_text="Sort order (lower = shown first / most recent at top)",
    )

    # === Indexes ===
    meta = {
        'collection': 'experiences',
        'ordering': ['display_order'],
        'indexes': [
            'display_order',
            'entry_type',
        ],
    }

    # === Validation ===
    def clean(self):
        if self.descriptions is not None and len(self.descriptions) == 0:
            raise ValidationError('At least one description bullet point is required.')
        if self.role:
            self.role = self.role.strip()
        if self.organization:
            self.organization = self.organization.strip()

    def __str__(self):
        return f"Experience: {self.role} @ {self.organization}"
```

---

## 2. REST API Endpoint Specifications

### 2.1 Complete Endpoint Table

| # | Endpoint | Method | Auth | Rate Limit | Request Payload | Query Params | Response (Success) | Response (Error) |
|---|----------|--------|------|-----------|-----------------|-------------|-------------------|-----------------|
| 1 | `/api/auth/login/` | POST | None | 10/hr per IP | `{ "username": str, "password": str }` | — | `200: { "access": str, "refresh": str }` | `401: { "detail": "Invalid credentials" }` |
| 2 | `/api/auth/refresh/` | POST | None | 30/hr per IP | `{ "refresh": str }` | — | `200: { "access": str }` | `401: { "detail": "Invalid or expired refresh token" }` |
| 3 | `/api/projects/` | GET | None | 100/hr | — | `?category=ai-ml` `?is_featured=true` `?search=langchain` | `200: Project[]` | `400: { "detail": "Invalid query parameter" }` |
| 4 | `/api/projects/<slug>/` | GET | None | 100/hr | — | — | `200: Project` | `404: { "detail": "Project not found" }` |
| 5 | `/api/projects/` | POST | JWT (Admin) | 60/hr | `ProjectCreatePayload` | — | `201: Project` | `400: { "errors": {...} }` `401: Unauthorized` |
| 6 | `/api/projects/<slug>/` | PUT | JWT (Admin) | 60/hr | `ProjectUpdatePayload` | — | `200: Project` | `400` / `401` / `404` |
| 7 | `/api/projects/<slug>/` | PATCH | JWT (Admin) | 60/hr | Partial `ProjectUpdatePayload` | — | `200: Project` | `400` / `401` / `404` |
| 8 | `/api/projects/<slug>/` | DELETE | JWT (Admin) | 60/hr | — | — | `204: No Content` | `401` / `404` |
| 9 | `/api/skills/` | GET | None | 100/hr | — | `?category=languages` | `200: Skill[]` | `400: Invalid category` |
| 10 | `/api/skills/` | POST | JWT (Admin) | 60/hr | `SkillCreatePayload` | — | `201: Skill` | `400` / `401` |
| 11 | `/api/skills/<id>/` | PUT | JWT (Admin) | 60/hr | `SkillUpdatePayload` | — | `200: Skill` | `400` / `401` / `404` |
| 12 | `/api/skills/<id>/` | DELETE | JWT (Admin) | 60/hr | — | — | `204: No Content` | `401` / `404` |
| 13 | `/api/experiences/` | GET | None | 100/hr | — | — | `200: Experience[]` | — |
| 14 | `/api/experiences/` | POST | JWT (Admin) | 60/hr | `ExperienceCreatePayload` | — | `201: Experience` | `400` / `401` |
| 15 | `/api/contact/` | POST | None | **5/hr per IP** | `ContactPayload` | — | `201: ContactMessage` | `400: Validation` `429: Rate limited` |
| 16 | `/api/contact/` | GET | JWT (Admin) | 60/hr | — | `?is_read=false` | `200: ContactMessage[]` | `401: Unauthorized` |
| 17 | `/api/contact/<id>/` | PATCH | JWT (Admin) | 60/hr | `{ "is_read": true }` | — | `200: ContactMessage` | `401` / `404` |

### 2.2 Detailed Payload & Response Schemas

#### POST `/api/auth/login/`

**Request:**
```json
{
  "username": "asif",
  "password": "secure_password_here"
}
```

**Response (200):**
```json
{
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (401):**
```json
{
  "detail": "Invalid credentials"
}
```

---

#### GET `/api/projects/`

**Query Parameters:**
| Param | Type | Required | Values | Description |
|-------|------|----------|--------|-------------|
| `category` | string | No | `full-stack`, `ai-ml`, `dotnet` | Filter by category |
| `is_featured` | boolean | No | `true`, `false` | Filter featured projects |
| `search` | string | No | Any text | Full-text search on title, summary, description |

**Response (200):**
```json
[
  {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "title": "MessPro Digital Mess Management System",
    "slug": "messpro-digital-mess-management",
    "summary": "A comprehensive digital mess management platform built with ASP.NET MVC and SQL Server.",
    "description_markdown": "## Overview\n\nMessPro is a complete digital solution for managing mess (cafeteria) operations...\n\n## Features\n\n- User registration and meal plan management\n- Daily menu tracking with admin controls\n- Billing and payment history\n- Attendance tracking with QR codes\n\n## Technical Architecture\n\n- **Backend:** C# with ASP.NET MVC pattern\n- **Database:** SQL Server with Entity Framework\n- **Frontend:** Razor views with Bootstrap\n- **Authentication:** ASP.NET Identity",
    "tech_stack": ["C#", "ASP.NET MVC", "SQL Server", "Entity Framework", "Bootstrap"],
    "github_url": "https://github.com/Asif-Hussain/messpro",
    "live_url": null,
    "category": "dotnet",
    "is_featured": true,
    "display_order": 0,
    "created_at": "2026-08-01T10:00:00Z"
  },
  {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d2",
    "title": "Full-Stack E-Commerce Platform",
    "slug": "fullstack-ecommerce-platform",
    "summary": "A complete e-commerce solution with React frontend and Node.js/Express backend.",
    "description_markdown": "## Overview\n\nA full-featured e-commerce platform...\n\n## Features\n\n- Product catalog with search and filters\n- Shopping cart with persistent state\n- User authentication (JWT)\n- Order management and payment integration\n- Admin dashboard for product/order management\n\n## Tech Stack\n\n- **Frontend:** React with Context API\n- **Backend:** Node.js + Express REST API\n- **Database:** MongoDB (connection: mongodb://localhost:27017/)\n- **Auth:** JWT-based authentication",
    "tech_stack": ["React", "Node.js", "Express", "MongoDB", "JWT"],
    "github_url": "https://github.com/Asif-Hussain/ecommerce-platform",
    "live_url": null,
    "category": "full-stack",
    "is_featured": true,
    "display_order": 1,
    "created_at": "2026-07-15T14:30:00Z"
  }
]
```

---

#### POST `/api/projects/` (Admin)

**Request:**
```json
{
  "title": "AI Chatbot with RAG Pipeline",
  "slug": "ai-chatbot-rag-pipeline",
  "summary": "An intelligent chatbot leveraging Retrieval-Augmented Generation for context-aware responses.",
  "description_markdown": "## Overview\n\nBuilt a production-grade chatbot using LangChain...",
  "tech_stack": ["Python", "LangChain", "FastAPI", "ChromaDB"],
  "github_url": "https://github.com/Asif-Hussain/ai-chatbot-rag",
  "live_url": null,
  "category": "ai-ml",
  "is_featured": true
}
```

**Response (201):**
```json
{
  "_id": "64f1a2b3c4d5e6f7a8b9c0d5",
  "title": "AI Chatbot with RAG Pipeline",
  "slug": "ai-chatbot-rag-pipeline",
  "summary": "An intelligent chatbot leveraging Retrieval-Augmented Generation for context-aware responses.",
  "description_markdown": "## Overview\n\nBuilt a production-grade chatbot using LangChain...",
  "tech_stack": ["Python", "LangChain", "FastAPI", "ChromaDB"],
  "github_url": "https://github.com/Asif-Hussain/ai-chatbot-rag",
  "live_url": null,
  "category": "ai-ml",
  "is_featured": true,
  "display_order": 0,
  "created_at": "2026-08-12T09:15:00Z"
}
```

**Response (400) — Validation Error:**
```json
{
  "errors": {
    "slug": ["A project with this slug already exists."],
    "tech_stack": ["At least one technology must be specified."]
  }
}
```

---

#### POST `/api/contact/` (Public)

**Request:**
```json
{
  "name": "Ahmed Khan",
  "email": "ahmed@company.com",
  "subject": "AI Chatbot Project Inquiry",
  "message": "Hi Asif, I came across your portfolio and I'm impressed with your RAG system work. We're looking for someone to build an intelligent customer support chatbot. Would you be available for a freelance engagement? Let me know your rates and availability."
}
```

**Response (201):**
```json
{
  "_id": "64f1a2b3c4d5e6f7a8b9c0e1",
  "name": "Ahmed Khan",
  "email": "ahmed@company.com",
  "subject": "AI Chatbot Project Inquiry",
  "message": "Hi Asif, I came across your portfolio and I'm impressed with your RAG system work. We're looking for someone to build an intelligent customer support chatbot. Would you be available for a freelance engagement? Let me know your rates and availability.",
  "is_read": false,
  "created_at": "2026-08-12T10:30:00Z"
}
```

**Response (429) — Rate Limited:**
```json
{
  "detail": "Request was throttled. Expected available in 2400 seconds."
}
```

---

#### GET `/api/skills/?category=languages`

**Response (200):**
```json
[
  { "_id": "...", "name": "Python", "category": "languages", "proficiency_level": 5, "icon_name": "code-2", "display_order": 0 },
  { "_id": "...", "name": "JavaScript", "category": "languages", "proficiency_level": 4, "icon_name": "file-code", "display_order": 1 },
  { "_id": "...", "name": "SQL", "category": "languages", "proficiency_level": 4, "icon_name": "database", "display_order": 2 },
  { "_id": "...", "name": "C++", "category": "languages", "proficiency_level": 3, "icon_name": "cpu", "display_order": 3 },
  { "_id": "...", "name": "C", "category": "languages", "proficiency_level": 3, "icon_name": "terminal", "display_order": 4 },
  { "_id": "...", "name": "Dart", "category": "languages", "proficiency_level": 2, "icon_name": "smartphone", "display_order": 5 }
]
```

---

#### GET `/api/experiences/`

**Response (200):**
```json
[
  {
    "_id": "...",
    "role": "BS Computer Science",
    "organization": "University of Engineering and Technology, Lahore",
    "period": "Sep 2023 – May 2027",
    "entry_type": "education",
    "descriptions": [
      "Pursuing BS in Computer Science with a focus on software engineering and AI",
      "Core coursework: Data Structures, Algorithms, OOP, Database Systems, Operating Systems",
      "Maintaining a CGPA of 3.07/4.00"
    ],
    "skills_used": ["Python", "C++", "C", "JavaScript", "SQL"],
    "additional_info": "CGPA: 3.07/4.00",
    "display_order": 0
  },
  {
    "_id": "...",
    "role": "Full-Stack Academic Projects",
    "organization": "UET Lahore, CS Department",
    "period": "Sep 2023 – Present",
    "entry_type": "academic",
    "descriptions": [
      "Built MessPro Digital Mess Management System using C# and ASP.NET MVC with SQL Server",
      "Developed a Full-Stack E-Commerce Platform with React, Node.js, Express, and MongoDB",
      "Implemented Machine Learning projects using Python, Scikit-learn, and Pandas",
      "Created AI/LLM & RAG system showcases with LangChain and custom Python integrations"
    ],
    "skills_used": ["React", "Node.js", "C#", "ASP.NET MVC", "Python", "LangChain", "MongoDB", "SQL Server"],
    "additional_info": null,
    "display_order": 1
  }
]
```

---

## 3. Serializers (DRF)

Since MongoEngine documents don't work with DRF's `ModelSerializer` out of the box, we implement custom serializers using `rest_framework.serializers.Serializer`.

### 3.1 ProjectSerializer

```python
# apps/projects/serializers.py

from rest_framework import serializers


class ProjectSerializer(serializers.Serializer):
    """Serializer for ProjectDocument — handles both read and write."""

    _id = serializers.CharField(read_only=True)
    title = serializers.CharField(min_length=3, max_length=200)
    slug = serializers.SlugField(max_length=250, required=True)
    summary = serializers.CharField(min_length=10, max_length=300)
    description_markdown = serializers.CharField(min_length=20)
    tech_stack = serializers.ListField(
        child=serializers.CharField(max_length=50),
        min_length=1,
        help_text="At least one technology required",
    )
    github_url = serializers.URLField(required=False, allow_null=True, default=None)
    live_url = serializers.URLField(required=False, allow_null=True, default=None)
    category = serializers.ChoiceField(choices=['full-stack', 'ai-ml', 'dotnet'])
    is_featured = serializers.BooleanField(default=False)
    display_order = serializers.IntegerField(default=0, required=False)
    created_at = serializers.DateTimeField(read_only=True)

    def validate_slug(self, value):
        """Ensure slug uniqueness on creation."""
        from apps.projects.models import ProjectDocument

        instance = self.instance  # None on create, document on update
        existing = ProjectDocument.objects(slug=value).first()
        if existing and (instance is None or str(existing.id) != str(instance.id)):
            raise serializers.ValidationError("A project with this slug already exists.")
        return value

    def create(self, validated_data):
        from apps.projects.models import ProjectDocument

        project = ProjectDocument(**validated_data)
        project.save()
        return project

    def update(self, instance, validated_data):
        for key, value in validated_data.items():
            setattr(instance, key, value)
        instance.save()
        return instance

    def to_representation(self, instance):
        """Convert MongoEngine document to dict for JSON response."""
        return {
            '_id': str(instance.id),
            'title': instance.title,
            'slug': instance.slug,
            'summary': instance.summary,
            'description_markdown': instance.description_markdown,
            'tech_stack': instance.tech_stack,
            'github_url': instance.github_url,
            'live_url': instance.live_url,
            'category': instance.category,
            'is_featured': instance.is_featured,
            'display_order': instance.display_order,
            'created_at': instance.created_at.isoformat() if instance.created_at else None,
        }
```

### 3.2 SkillSerializer

```python
# apps/skills/serializers.py

from rest_framework import serializers


class SkillSerializer(serializers.Serializer):
    _id = serializers.CharField(read_only=True)
    name = serializers.CharField(min_length=1, max_length=100)
    category = serializers.ChoiceField(
        choices=['languages', 'frameworks', 'ai-ml', 'databases', 'tools']
    )
    proficiency_level = serializers.IntegerField(min_value=1, max_value=5)
    icon_name = serializers.CharField(max_length=100)
    display_order = serializers.IntegerField(default=0, required=False)

    def validate_name(self, value):
        from apps.skills.models import SkillDocument

        instance = self.instance
        existing = SkillDocument.objects(name=value).first()
        if existing and (instance is None or str(existing.id) != str(instance.id)):
            raise serializers.ValidationError("A skill with this name already exists.")
        return value

    def create(self, validated_data):
        from apps.skills.models import SkillDocument

        skill = SkillDocument(**validated_data)
        skill.save()
        return skill

    def update(self, instance, validated_data):
        for key, value in validated_data.items():
            setattr(instance, key, value)
        instance.save()
        return instance

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'name': instance.name,
            'category': instance.category,
            'proficiency_level': instance.proficiency_level,
            'icon_name': instance.icon_name,
            'display_order': instance.display_order,
        }
```

### 3.3 ContactMessageSerializer

```python
# apps/contact/serializers.py

from rest_framework import serializers


class ContactCreateSerializer(serializers.Serializer):
    """Public-facing serializer for contact form submissions (create only)."""

    name = serializers.CharField(min_length=2, max_length=100)
    email = serializers.EmailField()
    subject = serializers.CharField(min_length=5, max_length=200)
    message = serializers.CharField(min_length=10, max_length=2000)

    def create(self, validated_data):
        from apps.contact.models import ContactMessageDocument

        msg = ContactMessageDocument(**validated_data)
        msg.save()
        return msg

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'name': instance.name,
            'email': instance.email,
            'subject': instance.subject,
            'message': instance.message,
            'is_read': instance.is_read,
            'created_at': instance.created_at.isoformat() if instance.created_at else None,
        }


class ContactMessageSerializer(serializers.Serializer):
    """Admin-facing serializer for reading and updating messages."""

    _id = serializers.CharField(read_only=True)
    name = serializers.CharField(read_only=True)
    email = serializers.EmailField(read_only=True)
    subject = serializers.CharField(read_only=True)
    message = serializers.CharField(read_only=True)
    is_read = serializers.BooleanField()
    created_at = serializers.DateTimeField(read_only=True)

    def update(self, instance, validated_data):
        instance.is_read = validated_data.get('is_read', instance.is_read)
        instance.save()
        return instance

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'name': instance.name,
            'email': instance.email,
            'subject': instance.subject,
            'message': instance.message,
            'is_read': instance.is_read,
            'created_at': instance.created_at.isoformat() if instance.created_at else None,
        }
```

### 3.4 ExperienceSerializer

```python
# apps/experiences/serializers.py

from rest_framework import serializers


class ExperienceSerializer(serializers.Serializer):
    _id = serializers.CharField(read_only=True)
    role = serializers.CharField(min_length=3, max_length=200)
    organization = serializers.CharField(min_length=2, max_length=200)
    period = serializers.CharField(max_length=100)
    entry_type = serializers.ChoiceField(
        choices=['education', 'work', 'academic'],
        default='work',
    )
    descriptions = serializers.ListField(
        child=serializers.CharField(max_length=500),
        min_length=1,
    )
    skills_used = serializers.ListField(
        child=serializers.CharField(max_length=50),
        required=False,
        default=list,
    )
    additional_info = serializers.CharField(
        max_length=200, required=False, allow_null=True, default=None
    )
    display_order = serializers.IntegerField(default=0, required=False)

    def create(self, validated_data):
        from apps.experiences.models import ExperienceDocument

        exp = ExperienceDocument(**validated_data)
        exp.save()
        return exp

    def update(self, instance, validated_data):
        for key, value in validated_data.items():
            setattr(instance, key, value)
        instance.save()
        return instance

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'role': instance.role,
            'organization': instance.organization,
            'period': instance.period,
            'entry_type': instance.entry_type,
            'descriptions': instance.descriptions,
            'skills_used': instance.skills_used,
            'additional_info': instance.additional_info,
            'display_order': instance.display_order,
        }
```

---

## 4. Seed Data Management Command

```python
# apps/core/management/commands/seed_data.py

from django.core.management.base import BaseCommand
from apps.projects.models import ProjectDocument
from apps.skills.models import SkillDocument
from apps.experiences.models import ExperienceDocument


class Command(BaseCommand):
    help = "Seed the MongoDB database with Asif Hussain's portfolio data"

    def handle(self, *args, **options):
        self.seed_projects()
        self.seed_skills()
        self.seed_experiences()
        self.stdout.write(self.style.SUCCESS('✅ Database seeded successfully!'))

    def seed_projects(self):
        ProjectDocument.drop_collection()

        projects = [
            {
                'title': 'MessPro Digital Mess Management System',
                'slug': 'messpro-digital-mess-management',
                'summary': 'A comprehensive digital mess management platform built with ASP.NET MVC and SQL Server.',
                'description_markdown': (
                    "## Overview\n\n"
                    "MessPro is a complete digital solution for managing mess (cafeteria) operations in educational institutions.\n\n"
                    "## Features\n\n"
                    "- User registration and meal plan management\n"
                    "- Daily menu tracking with admin controls\n"
                    "- Billing and payment history\n"
                    "- Attendance tracking with QR codes\n"
                    "- Role-based access (Admin, Staff, Student)\n\n"
                    "## Technical Architecture\n\n"
                    "- **Backend:** C# with ASP.NET MVC pattern\n"
                    "- **Database:** SQL Server with Entity Framework ORM\n"
                    "- **Frontend:** Razor views with Bootstrap UI\n"
                    "- **Authentication:** ASP.NET Identity with role management"
                ),
                'tech_stack': ['C#', 'ASP.NET MVC', 'SQL Server', 'Entity Framework', 'Bootstrap'],
                'github_url': 'https://github.com/Asif-Hussain/messpro',
                'live_url': None,
                'category': 'dotnet',
                'is_featured': True,
                'display_order': 0,
            },
            {
                'title': 'Full-Stack E-Commerce Platform',
                'slug': 'fullstack-ecommerce-platform',
                'summary': 'A complete e-commerce solution with React frontend and Node.js/Express backend powered by MongoDB.',
                'description_markdown': (
                    "## Overview\n\n"
                    "A full-featured e-commerce platform featuring product catalogs, user authentication, "
                    "shopping cart, and order management.\n\n"
                    "## Features\n\n"
                    "- Product catalog with search, filters, and sorting\n"
                    "- Shopping cart with persistent state across sessions\n"
                    "- User authentication and authorization (JWT)\n"
                    "- Order management and checkout flow\n"
                    "- Admin dashboard for product and order management\n\n"
                    "## Technical Architecture\n\n"
                    "- **Frontend:** React with Context API for state management\n"
                    "- **Backend:** Node.js + Express REST API\n"
                    "- **Database:** MongoDB (mongodb://localhost:27017/)\n"
                    "- **Auth:** JWT-based authentication with refresh tokens"
                ),
                'tech_stack': ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
                'github_url': 'https://github.com/Asif-Hussain/ecommerce-platform',
                'live_url': None,
                'category': 'full-stack',
                'is_featured': True,
                'display_order': 1,
            },
            {
                'title': 'Machine Learning & Data Science Projects',
                'slug': 'ml-data-science-projects',
                'summary': 'A collection of ML projects covering classification, regression, and data analysis with Python.',
                'description_markdown': (
                    "## Overview\n\n"
                    "A curated collection of machine learning and data science projects demonstrating "
                    "proficiency in Python's scientific computing ecosystem.\n\n"
                    "## Projects Included\n\n"
                    "- **Classification Models:** Spam detection, sentiment analysis using Scikit-learn\n"
                    "- **Regression Analysis:** Housing price prediction with feature engineering\n"
                    "- **Data Visualization:** Interactive dashboards with Matplotlib and exploratory data analysis\n"
                    "- **Data Preprocessing:** Cleaning, transformation, and feature extraction pipelines\n\n"
                    "## Technical Details\n\n"
                    "- **Language:** Python 3.11+\n"
                    "- **Libraries:** Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn\n"
                    "- **Methodology:** Cross-validation, hyperparameter tuning, ensemble methods"
                ),
                'tech_stack': ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
                'github_url': 'https://github.com/Asif-Hussain/ml-projects',
                'live_url': None,
                'category': 'ai-ml',
                'is_featured': False,
                'display_order': 2,
            },
            {
                'title': 'AI/LLM & RAG Systems Showcase',
                'slug': 'ai-llm-rag-systems',
                'summary': 'Intelligent AI systems leveraging LangChain and custom Python integrations for RAG pipelines.',
                'description_markdown': (
                    "## Overview\n\n"
                    "A showcase of AI systems built with Large Language Models (LLMs) and "
                    "Retrieval-Augmented Generation (RAG) architectures.\n\n"
                    "## Projects Included\n\n"
                    "- **Document Q&A System:** RAG pipeline for querying PDF/text documents using embeddings\n"
                    "- **Custom Chatbot:** Context-aware conversational AI with memory management\n"
                    "- **Knowledge Base Agent:** Multi-tool agent with web search and document retrieval\n\n"
                    "## Technical Architecture\n\n"
                    "- **Framework:** LangChain for LLM orchestration\n"
                    "- **Embeddings:** OpenAI / HuggingFace embedding models\n"
                    "- **Vector Store:** ChromaDB / FAISS for similarity search\n"
                    "- **Backend:** Python with custom integration layers\n"
                    "- **Patterns:** RAG, Chain-of-Thought, ReAct agents"
                ),
                'tech_stack': ['Python', 'LangChain', 'OpenAI API', 'ChromaDB', 'FAISS'],
                'github_url': 'https://github.com/Asif-Hussain/ai-rag-systems',
                'live_url': None,
                'category': 'ai-ml',
                'is_featured': True,
                'display_order': 3,
            },
        ]

        for p in projects:
            ProjectDocument(**p).save()
        self.stdout.write(f'  → Seeded {len(projects)} projects')

    def seed_skills(self):
        SkillDocument.drop_collection()

        skills = [
            # Languages
            {'name': 'Python', 'category': 'languages', 'proficiency_level': 5, 'icon_name': 'code-2', 'display_order': 0},
            {'name': 'JavaScript', 'category': 'languages', 'proficiency_level': 4, 'icon_name': 'file-code', 'display_order': 1},
            {'name': 'SQL', 'category': 'languages', 'proficiency_level': 4, 'icon_name': 'database', 'display_order': 2},
            {'name': 'C++', 'category': 'languages', 'proficiency_level': 3, 'icon_name': 'cpu', 'display_order': 3},
            {'name': 'C', 'category': 'languages', 'proficiency_level': 3, 'icon_name': 'terminal', 'display_order': 4},
            {'name': 'Dart', 'category': 'languages', 'proficiency_level': 2, 'icon_name': 'smartphone', 'display_order': 5},
            # Frameworks
            {'name': 'React', 'category': 'frameworks', 'proficiency_level': 4, 'icon_name': 'atom', 'display_order': 0},
            {'name': 'Node.js', 'category': 'frameworks', 'proficiency_level': 4, 'icon_name': 'server', 'display_order': 1},
            {'name': 'ASP.NET MVC', 'category': 'frameworks', 'proficiency_level': 3, 'icon_name': 'layout-grid', 'display_order': 2},
            {'name': '.NET Core', 'category': 'frameworks', 'proficiency_level': 3, 'icon_name': 'boxes', 'display_order': 3},
            {'name': 'Flask', 'category': 'frameworks', 'proficiency_level': 3, 'icon_name': 'flask-conical', 'display_order': 4},
            {'name': 'Flutter', 'category': 'frameworks', 'proficiency_level': 2, 'icon_name': 'tablet-smartphone', 'display_order': 5},
            # AI/ML
            {'name': 'LangChain', 'category': 'ai-ml', 'proficiency_level': 4, 'icon_name': 'link', 'display_order': 0},
            {'name': 'LLM & RAG Systems', 'category': 'ai-ml', 'proficiency_level': 4, 'icon_name': 'brain', 'display_order': 1},
            {'name': 'Scikit-learn', 'category': 'ai-ml', 'proficiency_level': 4, 'icon_name': 'bar-chart-3', 'display_order': 2},
            {'name': 'Pandas', 'category': 'ai-ml', 'proficiency_level': 4, 'icon_name': 'table', 'display_order': 3},
            {'name': 'NumPy', 'category': 'ai-ml', 'proficiency_level': 3, 'icon_name': 'calculator', 'display_order': 4},
            {'name': 'Matplotlib', 'category': 'ai-ml', 'proficiency_level': 3, 'icon_name': 'line-chart', 'display_order': 5},
            # Databases
            {'name': 'MongoDB', 'category': 'databases', 'proficiency_level': 4, 'icon_name': 'database', 'display_order': 0},
            {'name': 'SQL Server', 'category': 'databases', 'proficiency_level': 3, 'icon_name': 'hard-drive', 'display_order': 1},
            # Tools
            {'name': 'Git', 'category': 'tools', 'proficiency_level': 4, 'icon_name': 'git-branch', 'display_order': 0},
            {'name': 'GitHub', 'category': 'tools', 'proficiency_level': 4, 'icon_name': 'github', 'display_order': 1},
            {'name': 'VS Code', 'category': 'tools', 'proficiency_level': 5, 'icon_name': 'code', 'display_order': 2},
            {'name': 'Visual Studio', 'category': 'tools', 'proficiency_level': 3, 'icon_name': 'monitor', 'display_order': 3},
        ]

        for s in skills:
            SkillDocument(**s).save()
        self.stdout.write(f'  → Seeded {len(skills)} skills')

    def seed_experiences(self):
        ExperienceDocument.drop_collection()

        experiences = [
            {
                'role': 'BS Computer Science',
                'organization': 'University of Engineering and Technology, Lahore',
                'period': 'Sep 2023 – May 2027',
                'entry_type': 'education',
                'descriptions': [
                    'Pursuing BS in Computer Science with a focus on software engineering and AI',
                    'Core coursework: Data Structures, Algorithms, OOP, Database Systems, Operating Systems',
                    'Maintaining a CGPA of 3.07/4.00',
                ],
                'skills_used': ['Python', 'C++', 'C', 'JavaScript', 'SQL'],
                'additional_info': 'CGPA: 3.07/4.00',
                'display_order': 0,
            },
            {
                'role': 'Full-Stack Academic Projects',
                'organization': 'UET Lahore, CS Department',
                'period': 'Sep 2023 – Present',
                'entry_type': 'academic',
                'descriptions': [
                    'Built MessPro Digital Mess Management System using C# and ASP.NET MVC with SQL Server',
                    'Developed a Full-Stack E-Commerce Platform with React, Node.js, Express, and MongoDB',
                    'Implemented Machine Learning projects using Python, Scikit-learn, and Pandas',
                    'Created AI/LLM & RAG system showcases with LangChain and custom Python integrations',
                ],
                'skills_used': ['React', 'Node.js', 'C#', 'ASP.NET MVC', 'Python', 'LangChain', 'MongoDB', 'SQL Server'],
                'additional_info': None,
                'display_order': 1,
            },
        ]

        for e in experiences:
            ExperienceDocument(**e).save()
        self.stdout.write(f'  → Seeded {len(experiences)} experiences')
```

---

## 5. Email Notification Utility

```python
# apps/contact/email.py

from django.core.mail import send_mail
from django.conf import settings
import logging

logger = logging.getLogger(__name__)


def send_contact_notification(contact_message) -> bool:
    """
    Send an email notification to Asif when a new contact form submission is received.
    
    Args:
        contact_message: ContactMessageDocument instance
        
    Returns:
        True if email sent successfully, False otherwise
    """
    subject = f"[Portfolio Contact] {contact_message.subject}"
    body = (
        f"New contact form submission received:\n\n"
        f"Name: {contact_message.name}\n"
        f"Email: {contact_message.email}\n"
        f"Subject: {contact_message.subject}\n\n"
        f"Message:\n{contact_message.message}\n\n"
        f"---\n"
        f"Submitted at: {contact_message.created_at.strftime('%Y-%m-%d %H:%M:%S UTC')}\n"
        f"Message ID: {str(contact_message.id)}"
    )

    try:
        send_mail(
            subject=subject,
            message=body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.CONTACT_NOTIFICATION_EMAIL],
            fail_silently=False,
        )
        logger.info(f"Contact notification email sent for message {contact_message.id}")
        return True
    except Exception as e:
        logger.error(f"Failed to send contact notification email: {e}")
        return False
```
