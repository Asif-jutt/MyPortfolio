"""
DRF Serializer for ProjectDocument.
"""

from rest_framework import serializers
from .models import ProjectDocument


class ProjectSerializer(serializers.Serializer):
    _id = serializers.CharField(read_only=True)
    title = serializers.CharField(min_length=3, max_length=200)
    slug = serializers.SlugField(max_length=250, required=True)
    summary = serializers.CharField(min_length=10, max_length=300)
    description_markdown = serializers.CharField(min_length=20)
    tech_stack = serializers.ListField(
        child=serializers.CharField(max_length=50),
        min_length=1,
    )
    github_url = serializers.URLField(required=False, allow_null=True, default=None)
    live_url = serializers.URLField(required=False, allow_null=True, default=None)
    category = serializers.ChoiceField(choices=['full-stack', 'ai-ml', 'dotnet'])
    is_featured = serializers.BooleanField(default=False)
    display_order = serializers.IntegerField(default=0, required=False)
    created_at = serializers.DateTimeField(read_only=True)

    def validate_slug(self, value):
        instance = self.instance
        existing = ProjectDocument.objects(slug=value).first()
        if existing and (instance is None or str(existing.id) != str(instance.id)):
            raise serializers.ValidationError("A project with this slug already exists.")
        return value

    def create(self, validated_data):
        project = ProjectDocument(**validated_data)
        project.save()
        return project

    def update(self, instance, validated_data):
        for key, value in validated_data.items():
            setattr(instance, key, value)
        instance.save()
        return instance

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'title': instance.title,
            'slug': instance.slug,
            'summary': instance.summary,
            'description_markdown': instance.description_markdown,
            'tech_stack': instance.tech_stack,
            'github_url': instance.github_url,
            'live_url': instance.live_url,
            'category': instance.category,
            'is_featured': instance.is_featured,
            'display_order': instance.display_order,
            'created_at': instance.created_at.isoformat() if instance.created_at else None,
        }
