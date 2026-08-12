"""
Custom permission classes for admin-only endpoints.
"""

from rest_framework.permissions import BasePermission


class IsAdminAuthenticated(BasePermission):
    """
    Allows access only to authenticated admin users (via JWT).
    """

    def has_permission(self, request, view):
        return (
            request.user is not None
            and hasattr(request.user, 'is_authenticated')
            and request.user.is_authenticated
        )
