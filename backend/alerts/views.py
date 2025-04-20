from django.shortcuts import render, get_object_or_404
from rest_framework import viewsets, filters, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Q
from django.utils import timezone
from .models import (
    AlertCategory,
    Alert,
    UserAlert,
    AlertNotificationSettings,
    AlertComment
)
from locations.models import Location

# Create your views here.

class AlertCategoryViewSet(viewsets.ModelViewSet):
    """
    API endpoint for alert categories.
    """
    queryset = AlertCategory.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        queryset = AlertCategory.objects.all().order_by('name')
        return queryset


class AlertViewSet(viewsets.ModelViewSet):
    """
    API endpoint for safety alerts.
    """
    queryset = Alert.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        queryset = Alert.objects.all().order_by('-start_date')
        
        # Filter by location
        location = self.request.query_params.get('location', None)
        if location:
            queryset = queryset.filter(location__id=location)
        
        # Filter by neighborhood
        neighborhood = self.request.query_params.get('neighborhood', None)
        if neighborhood:
            queryset = queryset.filter(neighborhood__id=neighborhood)
        
        # Filter by category
        category = self.request.query_params.get('category', None)
        if category:
            queryset = queryset.filter(category__id=category)
        
        # Filter by severity
        severity = self.request.query_params.get('severity', None)
        if severity:
            queryset = queryset.filter(severity=severity)
        
        # Filter by status
        status_param = self.request.query_params.get('status', None)
        if status_param:
            queryset = queryset.filter(status=status_param)
        
        # Filter by date range
        start_date = self.request.query_params.get('start_date', None)
        if start_date:
            queryset = queryset.filter(start_date__gte=start_date)
        
        end_date = self.request.query_params.get('end_date', None)
        if end_date:
            queryset = queryset.filter(start_date__lte=end_date)
        
        # Filter by verification status
        is_verified = self.request.query_params.get('verified', None)
        if is_verified is not None:
            is_verified_bool = is_verified.lower() == 'true'
            queryset = queryset.filter(is_verified=is_verified_bool)
        
        return queryset
    
    @action(detail=False, methods=['get'])
    def active(self, request):
        """
        Get all active alerts.
        """
        alerts = Alert.objects.filter(status='active').order_by('-start_date')
        
        # Add serializer here when implemented
        return Response({
            "count": alerts.count(),
            "message": "Active alerts retrieved successfully"
        })
    
    @action(detail=True, methods=['post'])
    def mark_resolved(self, request, pk=None):
        """
        Mark an alert as resolved.
        """
        alert = self.get_object()
        alert.status = 'resolved'
        alert.end_date = timezone.now()
        alert.save()
        
        # Add serializer here when implemented
        return Response({
            "message": "Alert marked as resolved",
            "status": alert.status
        })


class UserAlertViewSet(viewsets.ModelViewSet):
    """
    API endpoint for user-specific alerts.
    """
    queryset = UserAlert.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        # Only show alerts for the requesting user
        queryset = UserAlert.objects.filter(user=self.request.user).order_by('-created_at')
        
        # Filter by read status
        is_read = self.request.query_params.get('read', None)
        if is_read is not None:
            is_read_bool = is_read.lower() == 'true'
            queryset = queryset.filter(is_read=is_read_bool)
        
        # Filter by snoozed status
        is_snoozed = self.request.query_params.get('snoozed', None)
        if is_snoozed is not None:
            is_snoozed_bool = is_snoozed.lower() == 'true'
            queryset = queryset.filter(is_snoozed=is_snoozed_bool)
        
        return queryset
    
    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        """
        Mark a user alert as read.
        """
        user_alert = self.get_object()
        user_alert.is_read = True
        user_alert.read_at = timezone.now()
        user_alert.save()
        
        # Add serializer here when implemented
        return Response({
            "message": "Alert marked as read",
            "is_read": user_alert.is_read
        })
    
    @action(detail=True, methods=['post'])
    def toggle_snooze(self, request, pk=None):
        """
        Toggle the snooze status of a user alert.
        """
        user_alert = self.get_object()
        user_alert.is_snoozed = not user_alert.is_snoozed
        user_alert.save()
        
        # Add serializer here when implemented
        return Response({
            "message": f"Alert {'snoozed' if user_alert.is_snoozed else 'unsnooozed'}",
            "is_snoozed": user_alert.is_snoozed
        })


class AlertNotificationSettingsViewSet(viewsets.ModelViewSet):
    """
    API endpoint for alert notification settings.
    """
    queryset = AlertNotificationSettings.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        # Only show settings for the requesting user
        return AlertNotificationSettings.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['get', 'put'])
    def my_settings(self, request):
        """
        Get or update the current user's notification settings.
        """
        user = request.user
        settings, created = AlertNotificationSettings.objects.get_or_create(user=user)
        
        # For GET requests, return the settings
        if request.method == 'GET':
            # Add serializer here when implemented
            return Response({
                "email_notifications": settings.email_notifications,
                "push_notifications": settings.push_notifications,
                "sms_notifications": settings.sms_notifications,
                "quiet_hours_enabled": settings.quiet_hours_enabled,
                "message": "Settings retrieved successfully"
            })
        
        # For PUT requests, update the settings
        elif request.method == 'PUT':
            # Email notifications
            if 'email_notifications' in request.data:
                settings.email_notifications = request.data['email_notifications']
            
            # Push notifications
            if 'push_notifications' in request.data:
                settings.push_notifications = request.data['push_notifications']
            
            # SMS notifications
            if 'sms_notifications' in request.data:
                settings.sms_notifications = request.data['sms_notifications']
            
            # Severity settings
            if 'notify_low_severity' in request.data:
                settings.notify_low_severity = request.data['notify_low_severity']
            
            if 'notify_medium_severity' in request.data:
                settings.notify_medium_severity = request.data['notify_medium_severity']
            
            if 'notify_high_severity' in request.data:
                settings.notify_high_severity = request.data['notify_high_severity']
            
            if 'notify_critical_severity' in request.data:
                settings.notify_critical_severity = request.data['notify_critical_severity']
            
            # Quiet hours
            if 'quiet_hours_enabled' in request.data:
                settings.quiet_hours_enabled = request.data['quiet_hours_enabled']
            
            if 'quiet_hours_start' in request.data:
                settings.quiet_hours_start = request.data['quiet_hours_start']
            
            if 'quiet_hours_end' in request.data:
                settings.quiet_hours_end = request.data['quiet_hours_end']
            
            # Category filters
            if 'included_categories' in request.data:
                settings.included_categories = request.data['included_categories']
            
            if 'excluded_categories' in request.data:
                settings.excluded_categories = request.data['excluded_categories']
            
            settings.save()
            
            # Add serializer here when implemented
            return Response({
                "message": "Settings updated successfully"
            })


class AlertCommentViewSet(viewsets.ModelViewSet):
    """
    API endpoint for alert comments.
    """
    queryset = AlertComment.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        queryset = AlertComment.objects.all().order_by('-created_at')
        
        # Filter by alert
        alert = self.request.query_params.get('alert', None)
        if alert:
            queryset = queryset.filter(alert__id=alert)
        
        # Filter by helpful status
        is_helpful = self.request.query_params.get('helpful', None)
        if is_helpful is not None:
            is_helpful_bool = is_helpful.lower() == 'true'
            queryset = queryset.filter(is_helpful=is_helpful_bool)
        
        # Filter by verification status
        is_verified = self.request.query_params.get('verified', None)
        if is_verified is not None:
            is_verified_bool = is_verified.lower() == 'true'
            queryset = queryset.filter(is_verified=is_verified_bool)
        
        return queryset
    
    @action(detail=True, methods=['post'])
    def mark_helpful(self, request, pk=None):
        """
        Mark a comment as helpful.
        """
        comment = self.get_object()
        comment.is_helpful = True
        comment.save()
        
        # Add serializer here when implemented
        return Response({
            "message": "Comment marked as helpful",
            "is_helpful": comment.is_helpful
        })
    
    @action(detail=True, methods=['post'])
    def verify(self, request, pk=None):
        """
        Verify a comment (admin/moderator function).
        """
        comment = self.get_object()
        comment.is_verified = True
        comment.save()
        
        # Add serializer here when implemented
        return Response({
            "message": "Comment verified",
            "is_verified": comment.is_verified
        })
