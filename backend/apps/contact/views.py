"""
API views for Contact form and message management.
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import ContactMessageDocument
from .serializers import ContactCreateSerializer, ContactMessageSerializer
from .email import send_contact_notification
from apps.core.permissions import IsAdminAuthenticated
from apps.core.throttling import ContactRateThrottle


class ContactCreateView(APIView):
    """
    POST /api/contact/  — Public: submit a contact form (rate-limited)
    """
    throttle_classes = [ContactRateThrottle]

    def post(self, request):
        serializer = ContactCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        contact_message = serializer.save()

        # Send email notification (non-blocking — log errors but don't fail request)
        send_contact_notification(contact_message)

        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ContactListView(APIView):
    """
    GET /api/contact/  — Admin: list all contact messages (filterable by is_read)
    """
    permission_classes = [IsAdminAuthenticated]

    def get(self, request):
        queryset = ContactMessageDocument.objects.all()

        is_read = request.query_params.get('is_read')
        if is_read is not None:
            queryset = queryset.filter(is_read=is_read.lower() == 'true')

        serializer = ContactMessageSerializer(queryset, many=True)
        return Response(serializer.data)


class ContactUpdateView(APIView):
    """
    PATCH /api/contact/<id>/  — Admin: update contact message (e.g., mark as read)
    """
    permission_classes = [IsAdminAuthenticated]

    def patch(self, request, message_id):
        try:
            message = ContactMessageDocument.objects.get(id=message_id)
        except (ContactMessageDocument.DoesNotExist, Exception):
            return Response(
                {'detail': 'Message not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ContactMessageSerializer(message, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)
