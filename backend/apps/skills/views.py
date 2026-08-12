"""
API views for Skill CRUD operations.
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import SkillDocument
from .serializers import SkillSerializer
from apps.core.permissions import IsAdminAuthenticated


class SkillListCreateView(APIView):
    """
    GET  /api/skills/     — Public: list all skills (filterable by category)
    POST /api/skills/     — Admin: create a new skill
    """

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminAuthenticated()]
        return []

    def get(self, request):
        queryset = SkillDocument.objects.all()

        category = request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)

        serializer = SkillSerializer(queryset, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = SkillSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class SkillDetailView(APIView):
    """
    PUT    /api/skills/<id>/  — Admin: full update
    DELETE /api/skills/<id>/  — Admin: delete skill
    """
    permission_classes = [IsAdminAuthenticated]

    def get_object(self, skill_id):
        try:
            return SkillDocument.objects.get(id=skill_id)
        except (SkillDocument.DoesNotExist, Exception):
            return None

    def put(self, request, skill_id):
        skill = self.get_object(skill_id)
        if not skill:
            return Response(
                {'detail': 'Skill not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = SkillSerializer(skill, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, skill_id):
        skill = self.get_object(skill_id)
        if not skill:
            return Response(
                {'detail': 'Skill not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        skill.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
