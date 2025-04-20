from django.db import models
from core.models import TimeStampedModel
from django.contrib.auth.models import User
from locations.models import Location, Neighborhood

class AlertCategory(TimeStampedModel):
    """Categories of safety alerts (e.g., weather, crime, transportation)."""
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=50, blank=True)  # Icon identifier
    alert_color = models.CharField(max_length=7, default="#FFC107")  # Color for alerts of this category (hex)
    
    def __str__(self):
        return self.name
    
    class Meta:
        verbose_name_plural = "Alert Categories"

class Alert(TimeStampedModel):
    """Model for real-time safety alerts."""
    SEVERITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('critical', 'Critical'),
    ]
    
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('resolved', 'Resolved'),
        ('monitoring', 'Monitoring'),
    ]
    
    title = models.CharField(max_length=255)
    content = models.TextField()
    location = models.ForeignKey(Location, on_delete=models.CASCADE, related_name='alerts')
    neighborhood = models.ForeignKey(Neighborhood, on_delete=models.SET_NULL, null=True, blank=True, related_name='alerts')
    category = models.ForeignKey(AlertCategory, on_delete=models.SET_NULL, null=True, related_name='alerts')
    severity = models.CharField(max_length=10, choices=SEVERITY_CHOICES, default='medium')
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='active')
    
    # Alert details
    start_date = models.DateTimeField()
    end_date = models.DateTimeField(null=True, blank=True)
    affected_area_radius = models.FloatField(help_text="Radius in kilometers", null=True, blank=True)
    reported_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='reported_alerts')
    source = models.CharField(max_length=255, blank=True)
    is_verified = models.BooleanField(default=False)
    verified_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='verified_alerts')
    
    # External IDs for alerts from official sources
    external_id = models.CharField(max_length=100, blank=True, null=True)
    external_source = models.CharField(max_length=100, blank=True, null=True)
    
    def __str__(self):
        return f"{self.title} - {self.location.name}"

class UserAlert(TimeStampedModel):
    """Mapping between users and alerts they should receive."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='user_alerts')
    alert = models.ForeignKey(Alert, on_delete=models.CASCADE, related_name='user_alerts')
    is_read = models.BooleanField(default=False)
    read_at = models.DateTimeField(null=True, blank=True)
    is_snoozed = models.BooleanField(default=False)
    
    class Meta:
        unique_together = ('user', 'alert')
    
    def __str__(self):
        return f"Alert for {self.user.username}: {self.alert.title}"

class AlertNotificationSettings(TimeStampedModel):
    """User preferences for alert notifications."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='alert_settings')
    
    # General notification settings
    email_notifications = models.BooleanField(default=True)
    push_notifications = models.BooleanField(default=True)
    sms_notifications = models.BooleanField(default=False)
    
    # Severity-based filters
    notify_low_severity = models.BooleanField(default=False)
    notify_medium_severity = models.BooleanField(default=True)
    notify_high_severity = models.BooleanField(default=True)
    notify_critical_severity = models.BooleanField(default=True)
    
    # Category-based filters (stored as a list of category IDs)
    included_categories = models.JSONField(default=list, blank=True)
    excluded_categories = models.JSONField(default=list, blank=True)
    
    # Quiet hours
    quiet_hours_enabled = models.BooleanField(default=False)
    quiet_hours_start = models.TimeField(null=True, blank=True)
    quiet_hours_end = models.TimeField(null=True, blank=True)
    
    def __str__(self):
        return f"Alert settings for {self.user.username}"

class AlertComment(TimeStampedModel):
    """User comments on alerts for community feedback."""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    alert = models.ForeignKey(Alert, on_delete=models.CASCADE, related_name='comments')
    content = models.TextField()
    is_helpful = models.BooleanField(default=False)
    is_verified = models.BooleanField(default=False)
    
    def __str__(self):
        return f"Comment on {self.alert.title} by {self.user.username}"
