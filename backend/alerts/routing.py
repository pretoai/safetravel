from django.urls import path
from . import consumers

websocket_urlpatterns = [
    path('ws/alerts/<str:location_name>/', consumers.AlertConsumer.as_asgi()),
] 