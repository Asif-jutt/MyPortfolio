"""
URL patterns for experience endpoints.
"""

from django.urls import path
from .views import ExperienceListCreateView, ExperienceDetailView

urlpatterns = [
    path('', ExperienceListCreateView.as_view(), name='experience-list-create'),
    path('<str:experience_id>/', ExperienceDetailView.as_view(), name='experience-detail'),
]
