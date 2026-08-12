"""
Utility functions: custom exception handler and helpers.
"""

from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status


def custom_exception_handler(exc, context):
    """
    Custom exception handler that returns consistent error responses.
    """
    response = exception_handler(exc, context)

    if response is not None:
        # Normalize error response format
        if isinstance(response.data, dict):
            # If 'detail' key exists, keep it
            if 'detail' not in response.data:
                # Wrap field errors under 'errors' key
                errors = {}
                for field, messages in response.data.items():
                    if isinstance(messages, list):
                        errors[field] = messages
                    else:
                        errors[field] = [str(messages)]
                response.data = {'errors': errors}
        elif isinstance(response.data, list):
            response.data = {'detail': response.data[0] if response.data else 'An error occurred.'}

    return response
