from rest_framework import serializers
from .models import SafetyCategory, SafetyData, SafetySentiment, SafetyTip

class SafetyCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = SafetyCategory
        fields = ['id', 'name', 'description', 'icon']

class SafetyDataSerializer(serializers.ModelSerializer):
    category = SafetyCategorySerializer(read_only=True)
    
    class Meta:
        model = SafetyData
        fields = [
            'id', 'location', 'category', 'score', 'notes', 
            'overall_safety', 'created_at', 'updated_at'
        ]

class SafetySentimentSerializer(serializers.ModelSerializer):
    class Meta:
        model = SafetySentiment
        fields = [
            'id', 'location', 'positive_score', 'negative_score', 
            'neutral_score', 'keywords', 'created_at', 'updated_at'
        ]
        
    def to_representation(self, instance):
        data = super().to_representation(instance)
        if instance.keywords:
            data['keywords'] = [kw.strip() for kw in instance.keywords.split(',')]
        else:
            data['keywords'] = []
        return data

class SafetyTipSerializer(serializers.ModelSerializer):
    class Meta:
        model = SafetyTip
        fields = [
            'id', 'location', 'tip', 'audience', 'category',
            'is_general', 'created_at', 'updated_at'
        ] 