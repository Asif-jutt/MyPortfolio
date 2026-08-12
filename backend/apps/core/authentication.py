"""
Custom JWT authentication backend for MongoEngine (no Django User model).
"""

import jwt
from datetime import datetime, timedelta, timezone
from django.conf import settings
from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed


class AdminUser:
    """Minimal user object for DRF permission checks."""

    def __init__(self, username: str, is_authenticated: bool = False):
        self.username = username
        self.is_authenticated = is_authenticated
        self.is_staff = True

    @property
    def is_active(self):
        return True

    def __str__(self):
        return self.username


class AnonymousUser:
    """Minimal anonymous user object for DRF permission checks."""
    is_authenticated = False
    is_staff = False
    is_active = False

    def __str__(self):
        return 'AnonymousUser'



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

        if payload.get('type') != 'access':
            raise AuthenticationFailed('Invalid token type.')

        user = AdminUser(
            username=payload.get('username'),
            is_authenticated=True,
        )
        return (user, token)

    def authenticate_header(self, request):
        return 'Bearer'


def generate_access_token(username: str) -> str:
    """Generate a short-lived JWT access token."""
    payload = {
        'username': username,
        'type': 'access',
        'exp': datetime.now(timezone.utc) + timedelta(
            minutes=settings.JWT_ACCESS_TOKEN_LIFETIME_MINUTES
        ),
        'iat': datetime.now(timezone.utc),
    }
    return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm='HS256')


def generate_refresh_token(username: str) -> str:
    """Generate a long-lived JWT refresh token."""
    payload = {
        'username': username,
        'type': 'refresh',
        'exp': datetime.now(timezone.utc) + timedelta(
            days=settings.JWT_REFRESH_TOKEN_LIFETIME_DAYS
        ),
        'iat': datetime.now(timezone.utc),
    }
    return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm='HS256')
