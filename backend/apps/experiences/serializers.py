"""
DRF Serializer for ExperienceDocument.
"""

from rest_framework import serializers
from .models import ExperienceDocument


class ExperienceSerializer(serializers.Serializer):
    _id = serializers.CharField(read_only=True)
    role = serializers.CharField(min_length=3, max_length=200)
    organization = serializers.CharField(min_length=2, max_length=200)
    period = serializers.CharField(max_length=100)
    entry_type = serializers.ChoiceField(
        choices=['education', 'work', 'academic'],
        default='work',
    )
    descriptions = serializers.ListField(
        child=serializers.CharField(max_length=500),
        min_length=1,
    )
    skills_used = serializers.ListField(
        child=serializers.CharField(max_length=50),
        required=False,
        default=list,
    )
    additional_info = serializers.CharField(
        max_length=200, required=False, allow_null=True, default=None
    )
    display_order = serializers.IntegerField(default=0, required=False)

    def create(self, validated_data):
        exp = ExperienceDocument(**validated_data)
        exp.save()
        return exp

    def update(self, instance, validated_data):
        for key, value in validated_data.items():
            setattr(instance, key, value)
        instance.save()
        return instance

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'role': instance.role,
            'organization': instance.organization,
            'period': instance.period,
            'entry_type': instance.entry_type,
            'descriptions': instance.descriptions,
            'skills_used': instance.skills_used,
            'additional_info': instance.additional_info,
            'display_order': instance.display_order,
        }
