from django.db import models
from django.contrib.auth.models import User
from core.models import TimeStampedModel
from django.core.validators import MinValueValidator, MaxValueValidator

class Country(TimeStampedModel):
    """Model representing a country."""
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=3, unique=True)
    region = models.CharField(max_length=100)  # e.g., Europe, Asia, North America
    
    def __str__(self):
        return self.name
    
    class Meta:
        verbose_name_plural = "Countries"

class Location(TimeStampedModel):
    """Model representing a city or destination."""
    name = models.CharField(max_length=100)
    country = models.ForeignKey(Country, on_delete=models.CASCADE, related_name='locations')
    latitude = models.FloatField()
    longitude = models.FloatField()
    description = models.TextField(blank=True)
    timezone = models.CharField(max_length=50, blank=True)
    population = models.PositiveIntegerField(null=True, blank=True)
    is_featured = models.BooleanField(default=False)
    
    # Safety metrics
    safety_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    walkability_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    public_transport_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    healthcare_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    
    def __str__(self):
        return f"{self.name}, {self.country.name}"

class Neighborhood(TimeStampedModel):
    """Model representing a neighborhood or area within a location."""
    name = models.CharField(max_length=100)
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name='neighborhoods')
    description = models.TextField(blank=True)
    latitude = models.FloatField()
    longitude = models.FloatField()
    
    # Safety metrics specific to neighborhood
    safety_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    day_safety = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    night_safety = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    
    def __str__(self):
        return f"{self.name}, {self.location.name}"

class LocationReview(TimeStampedModel):
    """User-generated reviews for locations."""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name='reviews')
    neighborhood = models.ForeignKey(Neighborhood, on_delete=models.SET_NULL, null=True, blank=True, related_name='reviews')
    title = models.CharField(max_length=200)
    content = models.TextField()
    rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    safety_rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    visit_date = models.DateField(null=True, blank=True)
    is_verified = models.BooleanField(default=False)
    helpful_count = models.PositiveIntegerField(default=0)
    
    def __str__(self):
        return f"Review of {self.location.name} by {self.user.username}"

class SavedLocation(TimeStampedModel):
    """Locations saved by users for future reference."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='saved_locations')
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name='saved_by')
    notes = models.TextField(blank=True)
    
    class Meta:
        unique_together = ('user', 'location')
    
    def __str__(self):
        return f"{self.location.name} saved by {self.user.username}"
