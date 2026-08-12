"""
URL configuration for portfolio project.
All API endpoints are namespaced under /api/.
"""

from django.urls import path, include
from apps.core.views import APIRootView

urlpatterns = [
    path('', APIRootView.as_view(), name='api-root'),
    path('api/auth/', include('apps.core.urls')),
    path('api/projects/', include('apps.projects.urls')),
    path('api/skills/', include('apps.skills.urls')),
    path('api/experiences/', include('apps.experiences.urls')),
    path('api/contact/', include('apps.contact.urls')),
]

