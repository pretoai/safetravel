from django.db import models
from core.models import TimeStampedModel
from locations.models import Location, Neighborhood
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator, MaxValueValidator

class Accommodation(TimeStampedModel):
    """Model representing accommodation options."""
    ACCOMMODATION_TYPES = [
        ('hotel', 'Hotel'),
        ('hostel', 'Hostel'),
        ('guesthouse', 'Guesthouse'),
        ('apartment', 'Apartment/Vacation Rental'),
        ('homestay', 'Homestay'),
        ('other', 'Other'),
    ]
    
    name = models.CharField(max_length=200)
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name='accommodations')
    neighborhood = models.ForeignKey(Neighborhood, on_delete=models.SET_NULL, null=True, blank=True, related_name='accommodations')
    accommodation_type = models.CharField(max_length=20, choices=ACCOMMODATION_TYPES)
    address = models.TextField()
    latitude = models.FloatField()
    longitude = models.FloatField()
    description = models.TextField()
    website = models.URLField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    price_range = models.CharField(max_length=50, blank=True)  # e.g., $, $$, $$$
    
    # Safety features
    safety_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    has_24h_reception = models.BooleanField(default=False)
    has_security_staff = models.BooleanField(default=False)
    has_female_only_areas = models.BooleanField(default=False)
    has_secure_entry = models.BooleanField(default=False)
    has_safe_deposit = models.BooleanField(default=False)
    additional_safety_features = models.JSONField(default=list, blank=True)
    
    # Verification
    is_verified = models.BooleanField(default=False)
    verification_source = models.CharField(max_length=100, blank=True)
    
    def __str__(self):
        return f"{self.name} ({self.get_accommodation_type_display()})"

class AccommodationReview(TimeStampedModel):
    """User reviews for accommodations."""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    accommodation = models.ForeignKey(Accommodation, on_delete=models.CASCADE, related_name='reviews')
    title = models.CharField(max_length=200)
    content = models.TextField()
    overall_rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    safety_rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    cleanliness_rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    value_rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    stay_date = models.DateField(null=True, blank=True)
    is_verified = models.BooleanField(default=False)
    helpful_count = models.PositiveIntegerField(default=0)
    
    def __str__(self):
        return f"Review of {self.accommodation.name} by {self.user.username}"

class Activity(TimeStampedModel):
    """Model representing activities and attractions."""
    ACTIVITY_TYPES = [
        ('attraction', 'Tourist Attraction'),
        ('tour', 'Guided Tour'),
        ('outdoor', 'Outdoor Activity'),
        ('wellness', 'Wellness & Spa'),
        ('food', 'Food & Dining'),
        ('nightlife', 'Nightlife'),
        ('shopping', 'Shopping'),
        ('cultural', 'Cultural Experience'),
        ('other', 'Other'),
    ]
    
    name = models.CharField(max_length=200)
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name='activities')
    neighborhood = models.ForeignKey(Neighborhood, on_delete=models.SET_NULL, null=True, blank=True, related_name='activities')
    activity_type = models.CharField(max_length=20, choices=ACTIVITY_TYPES)
    address = models.TextField()
    latitude = models.FloatField()
    longitude = models.FloatField()
    description = models.TextField()
    website = models.URLField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    price_range = models.CharField(max_length=50, blank=True)  # e.g., $, $$, $$$
    operating_hours = models.JSONField(default=dict, blank=True)
    
    # Safety features
    safety_score = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True, blank=True
    )
    is_female_friendly = models.BooleanField(default=False)
    has_guided_options = models.BooleanField(default=False)
    best_time_to_visit = models.CharField(max_length=100, blank=True)
    safety_notes = models.TextField(blank=True)
    
    # Verification
    is_verified = models.BooleanField(default=False)
    verification_source = models.CharField(max_length=100, blank=True)
    
    def __str__(self):
        return f"{self.name} ({self.get_activity_type_display()})"
    
    class Meta:
        verbose_name_plural = "Activities"

class ActivityReview(TimeStampedModel):
    """User reviews for activities."""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    activity = models.ForeignKey(Activity, on_delete=models.CASCADE, related_name='reviews')
    title = models.CharField(max_length=200)
    content = models.TextField()
    overall_rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    safety_rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    value_rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    visit_date = models.DateField(null=True, blank=True)
    is_verified = models.BooleanField(default=False)
    helpful_count = models.PositiveIntegerField(default=0)
    
    def __str__(self):
        return f"Review of {self.activity.name} by {self.user.username}"

class SavedItem(TimeStampedModel):
    """Items (accommodations or activities) saved by users."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='saved_items')
    accommodation = models.ForeignKey(Accommodation, on_delete=models.CASCADE, null=True, blank=True, related_name='saved_by')
    activity = models.ForeignKey(Activity, on_delete=models.CASCADE, null=True, blank=True, related_name='saved_by')
    notes = models.TextField(blank=True)
    
    class Meta:
        constraints = [
            models.CheckConstraint(
                check=models.Q(accommodation__isnull=False) | models.Q(activity__isnull=False),
                name='accommodation_or_activity_not_null'
            ),
            models.UniqueConstraint(
                fields=['user', 'accommodation'], 
                name='unique_user_accommodation',
                condition=models.Q(accommodation__isnull=False)
            ),
            models.UniqueConstraint(
                fields=['user', 'activity'], 
                name='unique_user_activity',
                condition=models.Q(activity__isnull=False)
            ),
        ]
    
    def __str__(self):
        item_name = self.accommodation.name if self.accommodation else self.activity.name
        return f"{item_name} saved by {self.user.username}"
