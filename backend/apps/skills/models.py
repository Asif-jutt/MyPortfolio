"""
MongoEngine document model for Skills.
"""

from mongoengine import (
    Document,
    StringField,
    IntField,
    ValidationError,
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

    name = StringField(required=True, unique=True, min_length=1, max_length=100)
    category = StringField(required=True, choices=CATEGORY_CHOICES)
    proficiency_level = IntField(required=True, min_value=1, max_value=5)
    icon_name = StringField(required=True, max_length=100)
    display_order = IntField(default=0)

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

    def clean(self):
        if self.name:
            self.name = self.name.strip()
        if self.proficiency_level is not None:
            if not (1 <= self.proficiency_level <= 5):
                raise ValidationError('Proficiency level must be between 1 and 5.')

    def __str__(self):
        return f"Skill: {self.name} ({self.category}, {self.proficiency_level}/5)"
