"""
DRF Serializers for Contact Messages.
"""

from rest_framework import serializers
from .models import ContactMessageDocument


class ContactCreateSerializer(serializers.Serializer):
    """Public-facing serializer for contact form submissions (create only)."""

    name = serializers.CharField(min_length=2, max_length=100)
    email = serializers.EmailField()
    subject = serializers.CharField(min_length=5, max_length=200)
    message = serializers.CharField(min_length=10, max_length=2000)

    def create(self, validated_data):
        msg = ContactMessageDocument(**validated_data)
        msg.save()
        return msg

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'name': instance.name,
            'email': instance.email,
            'subject': instance.subject,
            'message': instance.message,
            'is_read': instance.is_read,
            'created_at': instance.created_at.isoformat() if instance.created_at else None,
        }


class ContactMessageSerializer(serializers.Serializer):
    """Admin-facing serializer for reading and updating messages."""

    _id = serializers.CharField(read_only=True)
    name = serializers.CharField(read_only=True)
    email = serializers.EmailField(read_only=True)
    subject = serializers.CharField(read_only=True)
    message = serializers.CharField(read_only=True)
    is_read = serializers.BooleanField()
    created_at = serializers.DateTimeField(read_only=True)

    def update(self, instance, validated_data):
        instance.is_read = validated_data.get('is_read', instance.is_read)
        instance.save()
        return instance

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'name': instance.name,
            'email': instance.email,
            'subject': instance.subject,
            'message': instance.message,
            'is_read': instance.is_read,
            'created_at': instance.created_at.isoformat() if instance.created_at else None,
        }
