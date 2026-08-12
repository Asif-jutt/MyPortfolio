"""
API views for Experience CRUD operations.
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import ExperienceDocument
from .serializers import ExperienceSerializer
from apps.core.permissions import IsAdminAuthenticated


class ExperienceListCreateView(APIView):
    """
    GET  /api/experiences/   — Public: list all experiences
    POST /api/experiences/   — Admin: create a new experience
    """

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminAuthenticated()]
        return []

    def get(self, request):
        queryset = ExperienceDocument.objects.all()
        serializer = ExperienceSerializer(queryset, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = ExperienceSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ExperienceDetailView(APIView):
    """
    PUT    /api/experiences/<id>/  — Admin: full update
    DELETE /api/experiences/<id>/  — Admin: delete experience
    """
    permission_classes = [IsAdminAuthenticated]

    def get_object(self, experience_id):
        try:
            return ExperienceDocument.objects.get(id=experience_id)
        except (ExperienceDocument.DoesNotExist, Exception):
            return None

    def put(self, request, experience_id):
        experience = self.get_object(experience_id)
        if not experience:
            return Response(
                {'detail': 'Experience not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = ExperienceSerializer(experience, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, experience_id):
        experience = self.get_object(experience_id)
        if not experience:
            return Response(
                {'detail': 'Experience not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        experience.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
