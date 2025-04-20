import json
from channels.generic.websocket import AsyncWebsocketConsumer
from asgiref.sync import sync_to_async
from .models import Alert
from locations.models import Location

class AlertConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.location_name = self.scope['url_route']['kwargs']['location_name']
        self.room_group_name = f'alerts_{self.location_name}'
        
        # Join room group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        
        await self.accept()
    
    async def disconnect(self, close_code):
        # Leave room group
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )
    
    # Receive message from WebSocket
    async def receive(self, text_data):
        text_data_json = json.loads(text_data)
        message = text_data_json['message']
        
        # Send message to room group
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'alert_message',
                'message': message
            }
        )
    
    # Receive message from room group
    async def alert_message(self, event):
        message = event['message']
        
        # Send message to WebSocket
        await self.send(text_data=json.dumps({
            'message': message
        }))
    
    @sync_to_async
    def get_location(self):
        try:
            return Location.objects.get(name=self.location_name)
        except Location.DoesNotExist:
            return None
    
    @sync_to_async
    def get_alerts(self, location):
        if location:
            return list(Alert.objects.filter(location=location).order_by('-created_at')[:10].values())
        return [] 