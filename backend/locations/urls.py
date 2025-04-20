from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    CountryViewSet, 
    LocationViewSet, 
    NeighborhoodViewSet,
    LocationReviewViewSet,
    SavedLocationViewSet
)

router = DefaultRouter()
router.register(r'countries', CountryViewSet, basename='country')
router.register(r'locations', LocationViewSet, basename='location')
router.register(r'neighborhoods', NeighborhoodViewSet, basename='neighborhood')
router.register(r'reviews', LocationReviewViewSet, basename='location-review')
router.register(r'saved', SavedLocationViewSet, basename='saved-location')

urlpatterns = router.urls

# Custom endpoints
urlpatterns += [
    path('search/', LocationViewSet.as_view({'get': 'search'}), name='location-search'),
    path('featured/', LocationViewSet.as_view({'get': 'featured'}), name='featured-locations'),
    path('popular/', LocationViewSet.as_view({'get': 'popular'}), name='popular-locations'),
] 