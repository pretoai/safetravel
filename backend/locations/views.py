from django.shortcuts import render
from rest_framework import viewsets, filters, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Q
from .models import Country, Location, Neighborhood, LocationReview, SavedLocation
from .serializers import (
    CountrySerializer, 
    LocationSerializer,
    LocationSearchSerializer, 
    NeighborhoodSerializer,
    LocationReviewSerializer,
    SavedLocationSerializer
)

# Create your views here.

class CountryViewSet(viewsets.ModelViewSet):
    """
    API endpoint for countries.
    """
    queryset = Country.objects.all()
    serializer_class = CountrySerializer
    
    def get_queryset(self):
        queryset = Country.objects.all().order_by('name')
        region = self.request.query_params.get('region', None)
        if region:
            queryset = queryset.filter(region__icontains=region)
        return queryset


class LocationViewSet(viewsets.ModelViewSet):
    """
    API endpoint for locations (cities/destinations).
    """
    queryset = Location.objects.all()
    serializer_class = LocationSerializer
    
    def get_queryset(self):
        queryset = Location.objects.all().order_by('name')
        country = self.request.query_params.get('country', None)
        if country:
            queryset = queryset.filter(country__code=country)
        return queryset
    
    @action(detail=False, methods=['get'])
    def search(self, request):
        """
        Search locations by name, country, or region.
        Returns formatted results for search functionality.
        """
        query = request.query_params.get('q', '')
        limit = request.query_params.get('limit', '10')
        
        if not query:
            return Response({"error": "Search query required"}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            limit_val = int(limit)
        except ValueError:
            limit_val = 10
        
        locations = Location.objects.filter(
            Q(name__icontains=query) | 
            Q(country__name__icontains=query) |
            Q(country__region__icontains=query)
        ).order_by('name')[:limit_val]
        
        # Format results in a frontend-friendly way
        result = []
        for location in locations:
            result.append({
                'id': location.id,
                'name': location.name,
                'country': location.country.name,
                'region': location.country.region,
                'safetyScore': int(location.safety_score) if location.safety_score else 0,
                'image': f'/images/destinations/{location.id}.jpg'
            })
        
        return Response(result)
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        """
        Get featured destinations for the homepage.
        Returns locations with high safety scores and is_featured=True.
        Includes essential data needed by the FeaturedDestinations component.
        """
        limit = request.query_params.get('limit', '6')
        try:
            limit_val = int(limit)
        except ValueError:
            limit_val = 6
        
        # Get featured locations with good safety scores
        locations = Location.objects.filter(
            is_featured=True,
            safety_score__isnull=False
        ).order_by('-safety_score')[:limit_val]
        
        # Format data to match the frontend schema
        result = []
        for location in locations:
            result.append({
                'id': location.id,
                'name': location.name,
                'country': location.country.name,
                'image': f'/images/destinations/{location.id}.jpg',  # This assumes images follow this naming pattern
                'safetyScore': int(location.safety_score) if location.safety_score else 0
            })
        
        return Response(result)
    
    @action(detail=False, methods=['get'])
    def popular(self, request):
        """
        Get popular destinations for search suggestions.
        Returns a list of popular destinations for the search dropdown.
        """
        limit = request.query_params.get('limit', '9')
        try:
            limit_val = int(limit)
        except ValueError:
            limit_val = 9
            
        # Get most popular locations by search count or other metrics
        # For simplicity, just get top locations with highest safety scores
        locations = Location.objects.all().order_by('-safety_score')[:limit_val]
        
        # Format data to match the frontend schema
        result = []
        for location in locations:
            result.append({
                'id': location.id,
                'name': location.name,
                'country': location.country.name
            })
        
        return Response(result)


class NeighborhoodViewSet(viewsets.ModelViewSet):
    """
    API endpoint for neighborhoods.
    """
    queryset = Neighborhood.objects.all()
    serializer_class = NeighborhoodSerializer
    
    def get_queryset(self):
        queryset = Neighborhood.objects.all().order_by('name')
        location = self.request.query_params.get('location', None)
        if location:
            queryset = queryset.filter(location__id=location)
        return queryset


class LocationReviewViewSet(viewsets.ModelViewSet):
    """
    API endpoint for location reviews.
    """
    queryset = LocationReview.objects.all()
    serializer_class = LocationReviewSerializer
    
    def get_queryset(self):
        queryset = LocationReview.objects.all().order_by('-created_at')
        location = self.request.query_params.get('location', None)
        if location:
            queryset = queryset.filter(location__id=location)
        return queryset


class SavedLocationViewSet(viewsets.ModelViewSet):
    """
    API endpoint for saved locations.
    """
    queryset = SavedLocation.objects.all()
    serializer_class = SavedLocationSerializer
    
    def get_queryset(self):
        return SavedLocation.objects.filter(user=self.request.user).order_by('-created_at')
