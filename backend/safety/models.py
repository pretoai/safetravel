from django.db import models
from core.models import TimeStampedModel
from locations.models import Location, Neighborhood
from django.core.validators import MinValueValidator, MaxValueValidator

class SafetyCategory(TimeStampedModel):
    """Categories of safety concerns (e.g., theft, harassment, scams)."""
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=50, blank=True)  # Icon identifier
    
    def __str__(self):
        return self.name
    
    class Meta:
        verbose_name_plural = "Safety Categories"

class SafetyData(TimeStampedModel):
    """Detailed safety data for locations."""
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name='safety_data')
    neighborhood = models.ForeignKey(Neighborhood, on_delete=models.SET_NULL, null=True, blank=True, related_name='safety_data')
    
    # Overall safety metrics
    overall_safety = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    
    # Specific safety metrics
    walkability_day = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    walkability_night = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    public_transport_safety = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    harassment_risk = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    petty_crime_risk = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    healthcare_access = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    
    # Additional safety data
    data_source = models.CharField(max_length=255)
    last_updated = models.DateField()
    confidence_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    
    def __str__(self):
        location_name = self.location.name
        if self.neighborhood:
            location_name = f"{self.neighborhood.name}, {location_name}"
        return f"Safety data for {location_name}"
    
    class Meta:
        verbose_name_plural = "Safety Data"

class SafetySentiment(TimeStampedModel):
    """Sentiment analysis of safety-related reviews and content."""
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name='safety_sentiment')
    neighborhood = models.ForeignKey(Neighborhood, on_delete=models.SET_NULL, null=True, blank=True, related_name='safety_sentiment')
    
    # Sentiment scores
    positive_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    neutral_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    negative_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    
    # Common terms
    positive_terms = models.JSONField(default=list)
    negative_terms = models.JSONField(default=list)
    
    # Data source and processing info
    source_count = models.IntegerField()  # Number of sources analyzed
    analysis_date = models.DateField()
    
    def __str__(self):
        location_name = self.location.name
        if self.neighborhood:
            location_name = f"{self.neighborhood.name}, {location_name}"
        return f"Safety sentiment for {location_name}"

class SafetyTip(TimeStampedModel):
    """Safety tips for specific locations or general travel safety."""
    AUDIENCE_CHOICES = [
        ('all', 'All Travelers'),
        ('solo', 'Solo Travelers'),
        ('female', 'Female Travelers'),
        ('lgbt', 'LGBTQ+ Travelers'),
        ('disability', 'Travelers with Disabilities'),
    ]
    
    title = models.CharField(max_length=200)
    content = models.TextField()
    category = models.ForeignKey(SafetyCategory, on_delete=models.SET_NULL, null=True, related_name='tips')
    location = models.ForeignKey(Location, on_delete=models.SET_NULL, null=True, blank=True, related_name='safety_tips')
    is_general = models.BooleanField(default=False)  # General tip applicable to all locations
    audience = models.CharField(max_length=20, choices=AUDIENCE_CHOICES, default='all')
    source = models.CharField(max_length=255, blank=True)
    is_verified = models.BooleanField(default=False)
    
    def __str__(self):
        return self.title
