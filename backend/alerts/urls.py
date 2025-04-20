from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    AlertCategoryViewSet,
    AlertViewSet,
    UserAlertViewSet,
    AlertNotificationSettingsViewSet,
    AlertCommentViewSet
)

router = DefaultRouter()
router.register(r'categories', AlertCategoryViewSet, basename='alert-category')
router.register(r'alerts', AlertViewSet, basename='alert')
router.register(r'user-alerts', UserAlertViewSet, basename='user-alert')
router.register(r'settings', AlertNotificationSettingsViewSet, basename='alert-settings')
router.register(r'comments', AlertCommentViewSet, basename='alert-comment')

urlpatterns = router.urls

# Custom endpoints
urlpatterns += [
    path('location/<int:location_id>/alerts/', AlertViewSet.as_view({'get': 'location_alerts'}), name='location-alerts'),
    path('user/alerts/', UserAlertViewSet.as_view({'get': 'user_alerts'}), name='my-alerts'),
    path('mark-read/<int:alert_id>/', UserAlertViewSet.as_view({'post': 'mark_read'}), name='mark-alert-read'),
    path('broadcast/', AlertViewSet.as_view({'post': 'broadcast'}), name='broadcast-alert'),
] 