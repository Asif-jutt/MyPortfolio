"""
API views for Project CRUD operations.
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import ProjectDocument
from .serializers import ProjectSerializer
from apps.core.permissions import IsAdminAuthenticated


class ProjectListCreateView(APIView):
    """
    GET  /api/projects/          — Public: list all projects (filterable)
    POST /api/projects/          — Admin: create a new project
    """

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminAuthenticated()]
        return []

    def get(self, request):
        queryset = ProjectDocument.objects.all()

        # Filter by category
        category = request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)

        # Filter by featured
        is_featured = request.query_params.get('is_featured')
        if is_featured is not None:
            queryset = queryset.filter(is_featured=is_featured.lower() == 'true')

        # Text search
        search = request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                __raw__={
                    '$or': [
                        {'title': {'$regex': search, '$options': 'i'}},
                        {'summary': {'$regex': search, '$options': 'i'}},
                    ]
                }
            )

        serializer = ProjectSerializer(queryset, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = ProjectSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ProjectDetailView(APIView):
    """
    GET    /api/projects/<slug>/  — Public: get project by slug
    PUT    /api/projects/<slug>/  — Admin: full update
    PATCH  /api/projects/<slug>/  — Admin: partial update
    DELETE /api/projects/<slug>/  — Admin: delete project
    """

    def get_permissions(self):
        if self.request.method in ('PUT', 'PATCH', 'DELETE'):
            return [IsAdminAuthenticated()]
        return []

    def get_object(self, slug):
        project = ProjectDocument.objects(slug=slug).first()
        if not project:
            return None
        return project

    def get(self, request, slug):
        project = self.get_object(slug)
        if not project:
            return Response(
                {'detail': 'Project not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = ProjectSerializer(project)
        return Response(serializer.data)

    def put(self, request, slug):
        project = self.get_object(slug)
        if not project:
            return Response(
                {'detail': 'Project not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = ProjectSerializer(project, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def patch(self, request, slug):
        project = self.get_object(slug)
        if not project:
            return Response(
                {'detail': 'Project not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = ProjectSerializer(project, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, slug):
        project = self.get_object(slug)
        if not project:
            return Response(
                {'detail': 'Project not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        project.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
