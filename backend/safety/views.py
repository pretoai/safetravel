from django.shortcuts import render, get_object_or_404
from rest_framework import viewsets, filters, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import SafetyCategory, SafetyData, SafetySentiment, SafetyTip
from .serializers import (
    SafetyCategorySerializer,
    SafetyDataSerializer,
    SafetySentimentSerializer,
    SafetyTipSerializer
)
from locations.models import Location

# Create your views here.

class SafetyCategoryViewSet(viewsets.ModelViewSet):
    """
    API endpoint for safety categories.
    """
    queryset = SafetyCategory.objects.all()
    serializer_class = SafetyCategorySerializer
    
    def get_queryset(self):
        queryset = SafetyCategory.objects.all().order_by('name')
        return queryset


class SafetyDataViewSet(viewsets.ModelViewSet):
    """
    API endpoint for safety data.
    """
    queryset = SafetyData.objects.all()
    serializer_class = SafetyDataSerializer
    
    def get_queryset(self):
        queryset = SafetyData.objects.all().order_by('-created_at')
        return queryset
    
    @action(detail=False, methods=['get'])
    def location_data(self, request, location_id=None):
        """
        Get safety data for a specific location.
        """
        location = get_object_or_404(Location, id=location_id)
        safety_data = SafetyData.objects.filter(location=location)
        if not safety_data.exists():
            return Response(
                {"error": f"No safety data found for location {location.name}"},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = SafetyDataSerializer(safety_data, many=True)
        return Response(serializer.data)


class SafetySentimentViewSet(viewsets.ModelViewSet):
    """
    API endpoint for safety sentiment analysis.
    """
    queryset = SafetySentiment.objects.all()
    serializer_class = SafetySentimentSerializer
    
    def get_queryset(self):
        queryset = SafetySentiment.objects.all().order_by('-created_at')
        return queryset
    
    @action(detail=False, methods=['get'])
    def location_sentiment(self, request, location_id=None):
        """
        Get safety sentiment for a specific location.
        """
        location = get_object_or_404(Location, id=location_id)
        sentiment = SafetySentiment.objects.filter(location=location).first()
        if not sentiment:
            return Response(
                {"error": f"No safety sentiment found for location {location.name}"},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = SafetySentimentSerializer(sentiment)
        return Response(serializer.data)


class SafetyTipViewSet(viewsets.ModelViewSet):
    """
    API endpoint for safety tips.
    """
    queryset = SafetyTip.objects.all()
    serializer_class = SafetyTipSerializer
    
    def get_queryset(self):
        queryset = SafetyTip.objects.all().order_by('-created_at')
        audience = self.request.query_params.get('audience', None)
        if audience:
            queryset = queryset.filter(audience=audience)
        return queryset
    
    @action(detail=False, methods=['get'])
    def location_tips(self, request, location_id=None):
        """
        Get safety tips for a specific location.
        """
        location = get_object_or_404(Location, id=location_id)
        # Get both location-specific tips and general tips
        tips = SafetyTip.objects.filter(location=location) | SafetyTip.objects.filter(is_general=True)
        
        audience = request.query_params.get('audience', None)
        if audience:
            tips = tips.filter(audience=audience)
            
        serializer = SafetyTipSerializer(tips, many=True)
        return Response(serializer.data)
