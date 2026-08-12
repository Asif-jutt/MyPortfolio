"""
URL patterns for contact endpoints.
"""

from django.urls import path
from .views import ContactCreateView, ContactListView, ContactUpdateView

urlpatterns = [
    path('', ContactCreateView.as_view(), name='contact-create'),
    path('messages/', ContactListView.as_view(), name='contact-list'),
    path('messages/<str:message_id>/', ContactUpdateView.as_view(), name='contact-update'),
]
