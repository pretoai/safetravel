from django.db import models
from django.contrib.auth.models import User
from django.utils.translation import gettext_lazy as _
from django.core.validators import MinValueValidator, MaxValueValidator
import secrets

class TimeStampedModel(models.Model):
    """Abstract model with created and modified timestamps."""
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        abstract = True

class UserProfile(TimeStampedModel):
    """User profile with additional information about the user."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    bio = models.TextField(blank=True)
    profile_picture = models.ImageField(upload_to='profile_pictures/', blank=True, null=True)
    emergency_contacts = models.JSONField(default=list, blank=True)
    safety_preferences = models.JSONField(default=dict, blank=True)
    
    def __str__(self):
        return self.user.username

class Feedback(TimeStampedModel):
    """User feedback on the application or specific features."""
    SENTIMENT_CHOICES = [
        ('positive', _('Positive')),
        ('neutral', _('Neutral')),
        ('negative', _('Negative')),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    category = models.CharField(max_length=100)
    content = models.TextField()
    sentiment = models.CharField(max_length=20, choices=SENTIMENT_CHOICES, default='neutral')
    rating = models.IntegerField(null=True, blank=True)
    
    def __str__(self):
        return f"Feedback from {self.user.username if self.user else 'anonymous'}"

class Testimonial(TimeStampedModel):
    """User testimonials displayed on the home page."""
    RATING_CHOICES = [(i, str(i)) for i in range(1, 6)]
    COLOR_CHOICES = [
        ('primary', _('Primary')),
        ('secondary', _('Secondary')),
    ]
    
    name = models.CharField(max_length=100)
    initial = models.CharField(max_length=1)
    destination = models.CharField(max_length=100)
    rating = models.FloatField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    text = models.TextField()
    color = models.CharField(max_length=20, choices=COLOR_CHOICES, default='primary')
    is_featured = models.BooleanField(default=False)
    display_order = models.PositiveSmallIntegerField(default=0)
    
    def __str__(self):
        return f"Testimonial from {self.name} - {self.destination}"

class Waitlist(models.Model):
    email = models.EmailField(unique=True)
    name = models.CharField(max_length=255)
    company = models.CharField(max_length=255, blank=True, null=True)
    role = models.CharField(max_length=255, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    beta_access_token = models.CharField(max_length=64, unique=True, blank=True, null=True)
    has_beta_access = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.email} - {self.name}"

    def generate_beta_token(self):
        if not self.beta_access_token:
            self.beta_access_token = secrets.token_urlsafe(32)
            self.save()
        return self.beta_access_token
