"""
Custom middleware for request logging and security headers.
"""

import time
import logging

logger = logging.getLogger('apps')


class RequestLoggingMiddleware:
    """Logs HTTP method, path, status code, and response time for each request."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        start_time = time.time()
        response = self.get_response(request)
        duration = time.time() - start_time

        logger.info(
            '%s %s %s %.3fs',
            request.method,
            request.path,
            response.status_code,
            duration,
        )
        return response


class SecurityHeadersMiddleware:
    """Adds security headers to all responses."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        response['X-Content-Type-Options'] = 'nosniff'
        response['X-Frame-Options'] = 'DENY'
        response['X-XSS-Protection'] = '1; mode=block'
        response['Referrer-Policy'] = 'strict-origin-when-cross-origin'
        return response
