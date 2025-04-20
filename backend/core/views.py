from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.core.mail import send_mail
from django.conf import settings
from .models import UserProfile, Feedback, Testimonial, Waitlist
from .serializers import UserProfileSerializer, FeedbackSerializer, TestimonialSerializer, WaitlistSerializer

# Create your views here.

class UserProfileViewSet(viewsets.ViewSet):
    """
    A simple ViewSet for user profiles.
    """
    def list(self, request):
        return Response({"message": "List of user profiles"})
    
    def retrieve(self, request, pk=None):
        return Response({"message": f"Profile details for user {pk}"})
    
    def create(self, request):
        return Response({"message": "Profile created"}, status=status.HTTP_201_CREATED)
    
    def update(self, request, pk=None):
        return Response({"message": f"Profile {pk} updated"})
    
    def destroy(self, request, pk=None):
        return Response(status=status.HTTP_204_NO_CONTENT)


class FeedbackViewSet(viewsets.ViewSet):
    """
    A simple ViewSet for feedback.
    """
    def list(self, request):
        return Response({"message": "List of feedback"})
    
    def retrieve(self, request, pk=None):
        return Response({"message": f"Feedback details for {pk}"})
    
    def create(self, request):
        return Response({"message": "Feedback submitted"}, status=status.HTTP_201_CREATED)
    
    def update(self, request, pk=None):
        return Response({"message": f"Feedback {pk} updated"})
    
    def destroy(self, request, pk=None):
        return Response(status=status.HTTP_204_NO_CONTENT)


class TestimonialViewSet(viewsets.ModelViewSet):
    """
    API endpoint for testimonials displayed on the home page.
    """
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    
    def get_queryset(self):
        queryset = Testimonial.objects.filter(is_featured=True).order_by('display_order')
        limit = self.request.query_params.get('limit', None)
        if limit and limit.isdigit():
            queryset = queryset[:int(limit)]
        return queryset

@api_view(['POST'])
@permission_classes([AllowAny])
def join_waitlist(request):
    serializer = WaitlistSerializer(data=request.data)
    if serializer.is_valid():
        waitlist_entry = serializer.save()
        
        # Send confirmation email
        send_mail(
            'Welcome to SafeTravel Beta Waitlist',
            f'Thank you for joining the SafeTravel beta waitlist, {waitlist_entry.name}! We will notify you when you get access.',
            settings.DEFAULT_FROM_EMAIL,
            [waitlist_entry.email],
            fail_silently=False,
        )
        
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def verify_beta_access(request):
    token = request.data.get('token')
    if not token:
        return Response({'error': 'Token is required'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        waitlist_entry = Waitlist.objects.get(beta_access_token=token)
        if waitlist_entry.has_beta_access:
            return Response({'valid': True, 'email': waitlist_entry.email})
        return Response({'valid': False, 'error': 'Beta access not granted yet'}, status=status.HTTP_403_FORBIDDEN)
    except Waitlist.DoesNotExist:
        return Response({'valid': False, 'error': 'Invalid token'}, status=status.HTTP_404_NOT_FOUND)
