"""
Email notification utility for contact form submissions.
"""

from django.core.mail import send_mail
from django.conf import settings
import logging

logger = logging.getLogger('apps')


def send_contact_notification(contact_message) -> bool:
    """
    Send an email notification to Asif when a new contact form submission is received.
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
