"""
Django management command to seed initial portfolio data into MongoDB.
"""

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
        self.stdout.write(self.style.SUCCESS('[SUCCESS] Database seeded successfully!'))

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
                    "- **Database:** MongoDB (connection: mongodb://localhost:27017/)\n"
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
        self.stdout.write(f'  -> Seeded {len(projects)} projects')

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
        self.stdout.write(f'  -> Seeded {len(skills)} skills')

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
                    'Maintaining a CGPA of 3.12/4.00',
                ],
                'skills_used': ['Python', 'C++', 'C', 'JavaScript', 'SQL'],
                'additional_info': 'CGPA: 3.12/4.00',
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
        self.stdout.write(f'  -> Seeded {len(experiences)} experiences')
