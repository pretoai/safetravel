from django.shortcuts import render, get_object_or_404
from rest_framework import viewsets, filters, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Q, Avg
from .models import (
    Accommodation, 
    AccommodationReview, 
    Activity, 
    ActivityReview, 
    SavedItem
)
from locations.models import Location

# Create your views here.

class AccommodationViewSet(viewsets.ModelViewSet):
    """
    API endpoint for accommodations.
    """
    queryset = Accommodation.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        queryset = Accommodation.objects.all().order_by('name')
        
        # Filter by location
        location = self.request.query_params.get('location', None)
        if location:
            queryset = queryset.filter(location__id=location)
        
        # Filter by accommodation type
        acc_type = self.request.query_params.get('type', None)
        if acc_type:
            queryset = queryset.filter(accommodation_type=acc_type)
        
        # Filter by safety features
        safety_features = self.request.query_params.get('safety_features', None)
        if safety_features:
            features = safety_features.split(',')
            for feature in features:
                if feature == '24h_reception':
                    queryset = queryset.filter(has_24h_reception=True)
                elif feature == 'security_staff':
                    queryset = queryset.filter(has_security_staff=True)
                elif feature == 'female_only_areas':
                    queryset = queryset.filter(has_female_only_areas=True)
                elif feature == 'secure_entry':
                    queryset = queryset.filter(has_secure_entry=True)
                elif feature == 'safe_deposit':
                    queryset = queryset.filter(has_safe_deposit=True)
        
        return queryset
    
    @action(detail=False, methods=['get'])
    def safe_stays(self, request):
        """
        Get accommodations with high safety ratings.
        """
        # Get accommodations with safety score above 80
        accommodations = Accommodation.objects.filter(safety_score__gte=80)
        
        # Or with good safety ratings from users
        accommodations_with_reviews = AccommodationReview.objects.values('accommodation').annotate(
            avg_safety=Avg('safety_rating')
        ).filter(avg_safety__gte=4)
        
        accommodation_ids = [item['accommodation'] for item in accommodations_with_reviews]
        safe_accommodations = Accommodation.objects.filter(
            Q(id__in=accommodation_ids) | Q(id__in=accommodations)
        )
        
        # Add serializer here when implemented
        return Response({
            "count": safe_accommodations.count(),
            "message": "Safe accommodations retrieved successfully"
        })


class AccommodationReviewViewSet(viewsets.ModelViewSet):
    """
    API endpoint for accommodation reviews.
    """
    queryset = AccommodationReview.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        queryset = AccommodationReview.objects.all().order_by('-created_at')
        
        # Filter by accommodation
        accommodation = self.request.query_params.get('accommodation', None)
        if accommodation:
            queryset = queryset.filter(accommodation__id=accommodation)
        
        # Filter by minimum safety rating
        min_safety = self.request.query_params.get('min_safety', None)
        if min_safety:
            queryset = queryset.filter(safety_rating__gte=int(min_safety))
        
        return queryset


class ActivityViewSet(viewsets.ModelViewSet):
    """
    API endpoint for activities.
    """
    queryset = Activity.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        queryset = Activity.objects.all().order_by('name')
        
        # Filter by location
        location = self.request.query_params.get('location', None)
        if location:
            queryset = queryset.filter(location__id=location)
        
        # Filter by activity type
        activity_type = self.request.query_params.get('type', None)
        if activity_type:
            queryset = queryset.filter(activity_type=activity_type)
        
        # Filter by safety features
        if self.request.query_params.get('female_friendly', None) == 'true':
            queryset = queryset.filter(is_female_friendly=True)
        
        if self.request.query_params.get('guided_options', None) == 'true':
            queryset = queryset.filter(has_guided_options=True)
        
        return queryset
    
    @action(detail=False, methods=['get'])
    def safe_activities(self, request):
        """
        Get activities with high safety ratings.
        """
        # Get activities with safety score above 80
        activities = Activity.objects.filter(safety_score__gte=80)
        
        # Or with good safety ratings from users
        activities_with_reviews = ActivityReview.objects.values('activity').annotate(
            avg_safety=Avg('safety_rating')
        ).filter(avg_safety__gte=4)
        
        activity_ids = [item['activity'] for item in activities_with_reviews]
        safe_activities = Activity.objects.filter(
            Q(id__in=activity_ids) | Q(id__in=activities)
        )
        
        # Add serializer here when implemented
        return Response({
            "count": safe_activities.count(),
            "message": "Safe activities retrieved successfully"
        })


class ActivityReviewViewSet(viewsets.ModelViewSet):
    """
    API endpoint for activity reviews.
    """
    queryset = ActivityReview.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        queryset = ActivityReview.objects.all().order_by('-created_at')
        
        # Filter by activity
        activity = self.request.query_params.get('activity', None)
        if activity:
            queryset = queryset.filter(activity__id=activity)
        
        # Filter by minimum safety rating
        min_safety = self.request.query_params.get('min_safety', None)
        if min_safety:
            queryset = queryset.filter(safety_rating__gte=int(min_safety))
        
        return queryset


class SavedItemViewSet(viewsets.ModelViewSet):
    """
    API endpoint for saved items (accommodations or activities).
    """
    queryset = SavedItem.objects.all()
    # Add serializer_class when serializers are implemented
    
    def get_queryset(self):
        # Only show items saved by the requesting user
        queryset = SavedItem.objects.filter(user=self.request.user).order_by('-created_at')
        
        # Filter by item type
        item_type = self.request.query_params.get('type', None)
        if item_type == 'accommodation':
            queryset = queryset.filter(accommodation__isnull=False)
        elif item_type == 'activity':
            queryset = queryset.filter(activity__isnull=False)
        
        return queryset
    
    @action(detail=False, methods=['post'])
    def toggle(self, request):
        """
        Toggle an item as saved/unsaved.
        """
        user = request.user
        accommodation_id = request.data.get('accommodation')
        activity_id = request.data.get('activity')
        
        if not (accommodation_id or activity_id):
            return Response(
                {"error": "Either accommodation or activity ID must be provided"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check if the item is already saved
        if accommodation_id:
            saved_item = SavedItem.objects.filter(
                user=user, 
                accommodation_id=accommodation_id
            ).first()
        else:
            saved_item = SavedItem.objects.filter(
                user=user, 
                activity_id=activity_id
            ).first()
        
        # If saved, remove it
        if saved_item:
            saved_item.delete()
            return Response(
                {"message": "Item removed from saved items"},
                status=status.HTTP_200_OK
            )
        
        # If not saved, save it
        notes = request.data.get('notes', '')
        
        if accommodation_id:
            accommodation = get_object_or_404(Accommodation, id=accommodation_id)
            SavedItem.objects.create(
                user=user,
                accommodation=accommodation,
                notes=notes
            )
            item_name = accommodation.name
        else:
            activity = get_object_or_404(Activity, id=activity_id)
            SavedItem.objects.create(
                user=user,
                activity=activity,
                notes=notes
            )
            item_name = activity.name
        
        return Response(
            {"message": f"{item_name} saved successfully"},
            status=status.HTTP_201_CREATED
        )
