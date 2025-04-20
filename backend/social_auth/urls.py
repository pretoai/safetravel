from django.urls import path
from . import views

urlpatterns = [
    # Google OAuth
    path('google/', views.google_auth, name='google_auth'),
    path('google/callback/', views.google_callback, name='google_callback'),
    
    # Reddit OAuth
    path('reddit/', views.reddit_auth, name='reddit_auth'),
    path('reddit/callback/', views.reddit_callback, name='reddit_callback'),
] 