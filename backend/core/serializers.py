from rest_framework import serializers
from .models import UserProfile, Feedback, Testimonial, Waitlist

class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.SerializerMethodField()
    
    class Meta:
        model = UserProfile
        fields = ['id', 'username', 'bio', 'profile_picture', 'safety_preferences']
    
    def get_username(self, obj):
        return obj.user.username

class FeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feedback
        fields = ['id', 'category', 'content', 'sentiment', 'rating', 'created_at']

class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ['id', 'name', 'initial', 'destination', 'rating', 'text', 'color']

class WaitlistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Waitlist
        fields = ['email', 'name', 'company', 'role']
        extra_kwargs = {
            'email': {'required': True},
            'name': {'required': True},
            'company': {'required': False},
            'role': {'required': False}
        } 