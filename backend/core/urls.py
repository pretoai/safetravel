from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserProfileViewSet, FeedbackViewSet, TestimonialViewSet, join_waitlist, verify_beta_access

router = DefaultRouter()
router.register(r'profiles', UserProfileViewSet, basename='profile')
router.register(r'feedback', FeedbackViewSet, basename='feedback')
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')

urlpatterns = router.urls + [
    path('waitlist/join/', join_waitlist, name='join_waitlist'),
    path('waitlist/verify/', verify_beta_access, name='verify_beta_access'),
] 