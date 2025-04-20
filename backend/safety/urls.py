from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    SafetyCategoryViewSet,
    SafetyDataViewSet,
    SafetySentimentViewSet,
    SafetyTipViewSet
)

router = DefaultRouter()
router.register(r'categories', SafetyCategoryViewSet, basename='safety-category')
router.register(r'data', SafetyDataViewSet, basename='safety-data')
router.register(r'sentiment', SafetySentimentViewSet, basename='safety-sentiment')
router.register(r'tips', SafetyTipViewSet, basename='safety-tip')

urlpatterns = router.urls

# Custom endpoints
urlpatterns += [
    path('location/<int:location_id>/data/', SafetyDataViewSet.as_view({'get': 'location_data'}), name='location-safety-data'),
    path('location/<int:location_id>/sentiment/', SafetySentimentViewSet.as_view({'get': 'location_sentiment'}), name='location-safety-sentiment'),
    path('location/<int:location_id>/tips/', SafetyTipViewSet.as_view({'get': 'location_tips'}), name='location-safety-tips'),
] 