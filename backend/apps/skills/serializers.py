"""
DRF Serializer for SkillDocument.
"""

from rest_framework import serializers
from .models import SkillDocument


class SkillSerializer(serializers.Serializer):
    _id = serializers.CharField(read_only=True)
    name = serializers.CharField(min_length=1, max_length=100)
    category = serializers.ChoiceField(
        choices=['languages', 'frameworks', 'ai-ml', 'databases', 'tools']
    )
    proficiency_level = serializers.IntegerField(min_value=1, max_value=5)
    icon_name = serializers.CharField(max_length=100)
    display_order = serializers.IntegerField(default=0, required=False)

    def validate_name(self, value):
        instance = self.instance
        existing = SkillDocument.objects(name=value).first()
        if existing and (instance is None or str(existing.id) != str(instance.id)):
            raise serializers.ValidationError("A skill with this name already exists.")
        return value

    def create(self, validated_data):
        skill = SkillDocument(**validated_data)
        skill.save()
        return skill

    def update(self, instance, validated_data):
        for key, value in validated_data.items():
            setattr(instance, key, value)
        instance.save()
        return instance

    def to_representation(self, instance):
        return {
            '_id': str(instance.id),
            'name': instance.name,
            'category': instance.category,
            'proficiency_level': instance.proficiency_level,
            'icon_name': instance.icon_name,
            'display_order': instance.display_order,
        }
