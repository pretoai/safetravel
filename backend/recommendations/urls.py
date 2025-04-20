from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    AccommodationViewSet,
    AccommodationReviewViewSet,
    ActivityViewSet,
    ActivityReviewViewSet,
    SavedItemViewSet
)

router = DefaultRouter()
router.register(r'accommodations', AccommodationViewSet, basename='accommodation')
router.register(r'accommodation-reviews', AccommodationReviewViewSet, basename='accommodation-review')
router.register(r'activities', ActivityViewSet, basename='activity')
router.register(r'activity-reviews', ActivityReviewViewSet, basename='activity-review')
router.register(r'saved', SavedItemViewSet, basename='saved-item')

urlpatterns = router.urls

# Custom endpoints
urlpatterns += [
    path('location/<int:location_id>/accommodations/', AccommodationViewSet.as_view({'get': 'location_accommodations'}), name='location-accommodations'),
    path('location/<int:location_id>/activities/', ActivityViewSet.as_view({'get': 'location_activities'}), name='location-activities'),
    path('search/accommodations/', AccommodationViewSet.as_view({'get': 'search'}), name='search-accommodations'),
    path('search/activities/', ActivityViewSet.as_view({'get': 'search'}), name='search-activities'),
] 