"""
URL patterns for project endpoints.
"""

from django.urls import path
from .views import ProjectListCreateView, ProjectDetailView

urlpatterns = [
    path('', ProjectListCreateView.as_view(), name='project-list-create'),
    path('<slug:slug>/', ProjectDetailView.as_view(), name='project-detail'),
]
