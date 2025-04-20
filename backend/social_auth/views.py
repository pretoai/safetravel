from django.shortcuts import render
import os
import json
import requests
import secrets
import base64
from django.http import HttpResponseRedirect, HttpResponse
from django.contrib.auth.models import User
from django.contrib.auth import login
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings
from core.models import UserProfile
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

# OAuth endpoints
GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
GOOGLE_USER_INFO_URL = 'https://www.googleapis.com/oauth2/v3/userinfo'

REDDIT_AUTH_URL = 'https://www.reddit.com/api/v1/authorize'
REDDIT_TOKEN_URL = 'https://www.reddit.com/api/v1/access_token'
REDDIT_USER_INFO_URL = 'https://oauth.reddit.com/api/v1/me'

# Generate a secure state token
def generate_state_token():
    return secrets.token_urlsafe(32)

# Store OAuth states in memory (in production use Redis/DB)
oauth_states = {}

@api_view(['GET'])
def google_auth(request):
    """Initiate Google OAuth2 flow"""
    # Generate and store state
    state = generate_state_token()
    oauth_states[state] = {'provider': 'google'}
    
    # Build authorization URL
    params = {
        'response_type': 'code',
        'client_id': settings.GOOGLE_CLIENT_ID,
        'redirect_uri': settings.GOOGLE_REDIRECT_URI,
        'scope': 'email profile',
        'state': state,
        'access_type': 'offline',
        'prompt': 'consent',
    }
    
    # Create query string
    query_string = '&'.join([f"{key}={params[key]}" for key in params])
    auth_url = f"{GOOGLE_AUTH_URL}?{query_string}"
    
    return HttpResponseRedirect(auth_url)

@api_view(['GET'])
def google_callback(request):
    """Handle Google OAuth2 callback"""
    code = request.GET.get('code')
    state = request.GET.get('state')
    
    # Verify state
    if not state or state not in oauth_states or oauth_states[state]['provider'] != 'google':
        return HttpResponse(
            '<script>window.opener.postMessage({error: "Invalid state"}, window.location.origin); window.close();</script>',
            content_type='text/html'
        )
    
    # Clean up the state
    del oauth_states[state]
    
    # Exchange code for token
    token_data = {
        'code': code,
        'client_id': settings.GOOGLE_CLIENT_ID,
        'client_secret': settings.GOOGLE_CLIENT_SECRET,
        'redirect_uri': settings.GOOGLE_REDIRECT_URI,
        'grant_type': 'authorization_code',
    }
    
    token_response = requests.post(GOOGLE_TOKEN_URL, data=token_data)
    token_json = token_response.json()
    
    if 'access_token' not in token_json:
        return HttpResponse(
            '<script>window.opener.postMessage({error: "Failed to get access token"}, window.location.origin); window.close();</script>',
            content_type='text/html'
        )
    
    # Get user info
    access_token = token_json['access_token']
    user_response = requests.get(
        GOOGLE_USER_INFO_URL,
        headers={'Authorization': f'Bearer {access_token}'}
    )
    user_data = user_response.json()
    
    # Create or get user
    email = user_data.get('email')
    if not email:
        return HttpResponse(
            '<script>window.opener.postMessage({error: "No email provided"}, window.location.origin); window.close();</script>',
            content_type='text/html'
        )
    
    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        # Create new user
        username = f"google_{user_data.get('sub')}"
        user = User.objects.create_user(
            username=username,
            email=email,
            first_name=user_data.get('given_name', ''),
            last_name=user_data.get('family_name', '')
        )
        # Create profile
        UserProfile.objects.create(
            user=user,
            profile_picture=user_data.get('picture', '')
        )
    
    # Log the user in
    login(request, user)
    
    # Prepare user data to send back to frontend
    user_json = {
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'name': f"{user.first_name} {user.last_name}".strip(),
    }
    
    # Return HTML with script to post message to parent window
    return HttpResponse(
        f'''
        <script>
            window.opener.postMessage({{
                type: 'auth-success',
                provider: 'google',
                user: {json.dumps(user_json)}
            }}, window.location.origin);
            window.close();
        </script>
        ''',
        content_type='text/html'
    )

@api_view(['GET'])
def reddit_auth(request):
    """Initiate Reddit OAuth2 flow"""
    # Generate and store state
    state = generate_state_token()
    oauth_states[state] = {'provider': 'reddit'}
    
    # Build authorization URL
    params = {
        'response_type': 'code',
        'client_id': settings.REDDIT_CLIENT_ID,
        'redirect_uri': settings.REDDIT_REDIRECT_URI,
        'scope': 'identity',
        'state': state,
        'duration': 'permanent',
    }
    
    # Create query string
    query_string = '&'.join([f"{key}={params[key]}" for key in params])
    auth_url = f"{REDDIT_AUTH_URL}?{query_string}"
    
    return HttpResponseRedirect(auth_url)

@api_view(['GET'])
def reddit_callback(request):
    """Handle Reddit OAuth2 callback"""
    code = request.GET.get('code')
    state = request.GET.get('state')
    
    # Verify state
    if not state or state not in oauth_states or oauth_states[state]['provider'] != 'reddit':
        return HttpResponse(
            '<script>window.opener.postMessage({error: "Invalid state"}, window.location.origin); window.close();</script>',
            content_type='text/html'
        )
    
    # Clean up the state
    del oauth_states[state]
    
    # Exchange code for token
    auth_header = base64.b64encode(
        f"{settings.REDDIT_CLIENT_ID}:{settings.REDDIT_CLIENT_SECRET}".encode()
    ).decode()
    
    token_data = {
        'code': code,
        'redirect_uri': settings.REDDIT_REDIRECT_URI,
        'grant_type': 'authorization_code',
    }
    
    token_response = requests.post(
        REDDIT_TOKEN_URL,
        data=token_data,
        headers={
            'Authorization': f'Basic {auth_header}',
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    )
    token_json = token_response.json()
    
    if 'access_token' not in token_json:
        return HttpResponse(
            '<script>window.opener.postMessage({error: "Failed to get access token"}, window.location.origin); window.close();</script>',
            content_type='text/html'
        )
    
    # Get user info
    access_token = token_json['access_token']
    user_response = requests.get(
        REDDIT_USER_INFO_URL,
        headers={
            'Authorization': f'Bearer {access_token}',
            'User-Agent': 'preto.ai:social_auth:1.0 (by /u/pretoai)'
        }
    )
    user_data = user_response.json()
    
    # Create or get user
    username = f"reddit_{user_data.get('id')}"
    reddit_username = user_data.get('name')
    
    try:
        user = User.objects.get(username=username)
    except User.DoesNotExist:
        # Create new user with random email since Reddit doesn't provide email
        email = f"{username}@reddit-user.com"
        user = User.objects.create_user(
            username=username,
            email=email,
            first_name=reddit_username,
        )
        # Create profile
        UserProfile.objects.create(
            user=user,
            profile_picture=user_data.get('icon_img', '')
        )
    
    # Log the user in
    login(request, user)
    
    # Prepare user data to send back to frontend
    user_json = {
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'name': user.first_name,  # Reddit username
    }
    
    # Return HTML with script to post message to parent window
    return HttpResponse(
        f'''
        <script>
            window.opener.postMessage({{
                type: 'auth-success',
                provider: 'reddit',
                user: {json.dumps(user_json)}
            }}, window.location.origin);
            window.close();
        </script>
        ''',
        content_type='text/html'
    )
