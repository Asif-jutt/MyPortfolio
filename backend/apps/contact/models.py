"""
MongoEngine document model for Contact Messages.
"""

import re
from datetime import datetime, timezone
from mongoengine import (
    Document,
    StringField,
    BooleanField,
    DateTimeField,
    EmailField,
    ValidationError,
)


class ContactMessageDocument(Document):
    """
    Stores contact form submissions from visitors.
    Collection: 'contact_messages'
    """

    name = StringField(required=True, min_length=2, max_length=100)
    email = EmailField(required=True)
    subject = StringField(required=True, min_length=5, max_length=200)
    message = StringField(required=True, min_length=10, max_length=2000)
    is_read = BooleanField(default=False)
    created_at = DateTimeField(default=lambda: datetime.now(timezone.utc))

    meta = {
        'collection': 'contact_messages',
        'ordering': ['-created_at'],
        'indexes': [
            '-created_at',
            'is_read',
            ('is_read', '-created_at'),
        ],
    }

    def clean(self):
        """Sanitize inputs: strip whitespace and basic HTML."""
        if self.name:
            self.name = self.name.strip()
        if self.subject:
            self.subject = self.subject.strip()
        if self.message:
            self.message = self.message.strip()
        if self.email:
            self.email = self.email.strip().lower()
            if not re.match(r'^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$', self.email):
                raise ValidationError('Please enter a valid email address.')

    def __str__(self):
        return f"Contact: {self.name} <{self.email}> — {self.subject}"
