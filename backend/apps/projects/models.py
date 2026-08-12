"""
MongoEngine document model for Portfolio Projects.
"""

import re
from datetime import datetime, timezone
from mongoengine import (
    Document,
    StringField,
    ListField,
    BooleanField,
    IntField,
    DateTimeField,
    URLField,
    ValidationError,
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

    title = StringField(
        required=True,
        min_length=3,
        max_length=200,
    )
    slug = StringField(
        required=True,
        unique=True,
        max_length=250,
        regex=r'^[a-z0-9]+(?:-[a-z0-9]+)*$',
    )
    summary = StringField(
        required=True,
        min_length=10,
        max_length=300,
    )
    description_markdown = StringField(
        required=True,
        min_length=20,
    )
    tech_stack = ListField(
        StringField(max_length=50),
        required=True,
    )
    github_url = URLField(required=False, default=None)
    live_url = URLField(required=False, default=None)
    category = StringField(
        required=True,
        choices=CATEGORY_CHOICES,
    )
    is_featured = BooleanField(default=False)
    display_order = IntField(default=0)
    created_at = DateTimeField(
        default=lambda: datetime.now(timezone.utc),
    )

    meta = {
        'collection': 'projects',
        'ordering': ['display_order', '-created_at'],
        'indexes': [
            {'fields': ['slug'], 'unique': True},
            'category',
            '-created_at',
            ('category', '-created_at'),
        ],
    }

    def clean(self):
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
