"""
URL patterns for skill endpoints.
"""

from django.urls import path
from .views import SkillListCreateView, SkillDetailView

urlpatterns = [
    path('', SkillListCreateView.as_view(), name='skill-list-create'),
    path('<str:skill_id>/', SkillDetailView.as_view(), name='skill-detail'),
]
