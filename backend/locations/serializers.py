from rest_framework import serializers
from .models import Country, Location, Neighborhood, LocationReview, SavedLocation

class CountrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Country
        fields = ['id', 'name', 'code', 'region']

class NeighborhoodSerializer(serializers.ModelSerializer):
    class Meta:
        model = Neighborhood
        fields = ['id', 'name', 'safety_score', 'day_safety', 'night_safety']

class LocationSerializer(serializers.ModelSerializer):
    country = CountrySerializer(read_only=True)
    neighborhoods = NeighborhoodSerializer(many=True, read_only=True)
    
    class Meta:
        model = Location
        fields = [
            'id', 'name', 'country', 'latitude', 'longitude',
            'description', 'safety_score', 'walkability_score', 
            'public_transport_score', 'healthcare_score', 'neighborhoods'
        ]

class LocationSearchSerializer(serializers.ModelSerializer):
    country = CountrySerializer(read_only=True)
    region = serializers.SerializerMethodField()
    
    class Meta:
        model = Location
        fields = [
            'id', 'name', 'country', 'region', 'safety_score', 
            'walkability_score', 'public_transport_score', 'healthcare_score'
        ]
    
    def get_region(self, obj):
        return obj.country.region

class LocationReviewSerializer(serializers.ModelSerializer):
    username = serializers.SerializerMethodField()
    
    class Meta:
        model = LocationReview
        fields = [
            'id', 'username', 'title', 'content', 'rating', 
            'safety_rating', 'visit_date', 'helpful_count', 'created_at'
        ]
    
    def get_username(self, obj):
        return obj.user.username

class SavedLocationSerializer(serializers.ModelSerializer):
    location = LocationSerializer(read_only=True)
    
    class Meta:
        model = SavedLocation
        fields = ['id', 'location', 'notes', 'created_at'] 