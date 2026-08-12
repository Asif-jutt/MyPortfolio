"""
MongoEngine document model for Experience/Education timeline entries.
"""

from mongoengine import (
    Document,
    StringField,
    ListField,
    IntField,
    ValidationError,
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

    role = StringField(required=True, min_length=3, max_length=200)
    organization = StringField(required=True, min_length=2, max_length=200)
    period = StringField(required=True, max_length=100)
    entry_type = StringField(required=True, choices=TYPE_CHOICES, default='work')
    descriptions = ListField(StringField(max_length=500), required=True)
    skills_used = ListField(StringField(max_length=50), default=list)
    additional_info = StringField(required=False, default=None, max_length=200)
    display_order = IntField(default=0)

    meta = {
        'collection': 'experiences',
        'ordering': ['display_order'],
        'indexes': [
            'display_order',
            'entry_type',
        ],
    }

    def clean(self):
        if self.descriptions is not None and len(self.descriptions) == 0:
            raise ValidationError('At least one description bullet point is required.')
        if self.role:
            self.role = self.role.strip()
        if self.organization:
            self.organization = self.organization.strip()

    def __str__(self):
        return f"Experience: {self.role} @ {self.organization}"
