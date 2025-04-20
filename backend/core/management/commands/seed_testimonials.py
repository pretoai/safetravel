from django.core.management.base import BaseCommand
from django.db import transaction
from core.models import Testimonial

class Command(BaseCommand):
    help = 'Seed database with testimonial data for the home page'

    def handle(self, *args, **options):
        self.stdout.write('Seeding testimonial data...')
        
        self.seed_testimonials()
        
        self.stdout.write(self.style.SUCCESS('Testimonial data seeding completed successfully!'))
    
    @transaction.atomic
    def seed_testimonials(self):
        if Testimonial.objects.exists():
            self.stdout.write('Testimonials already exist. Skipping.')
            return
        
        testimonials_data = [
            {
                'name': 'Sarah J.',
                'initial': 'S',
                'destination': 'Paris',
                'rating': 5.0,
                'text': 'Preto.ai gave me the confidence to explore Paris on my own. The safety insights were spot-on and helped me avoid tourist traps.',
                'color': 'primary',
                'is_featured': True,
                'display_order': 1
            },
            {
                'name': 'Leah T.',
                'initial': 'L',
                'destination': 'Mumbai',
                'rating': 4.5,
                'text': 'As a first-time traveler to India, Preto.ai\'s recommendations were invaluable. I felt prepared and well-informed throughout my journey.',
                'color': 'secondary',
                'is_featured': True,
                'display_order': 2
            },
            {
                'name': 'Maya R.',
                'initial': 'M',
                'destination': 'New York',
                'rating': 5.0,
                'text': 'The safety score feature helped me choose accommodations in the right neighborhoods. I\'ll never travel without checking Preto.ai first!',
                'color': 'primary',
                'is_featured': True,
                'display_order': 3
            },
            {
                'name': 'Jamie H.',
                'initial': 'J',
                'destination': 'Tokyo',
                'rating': 5.0,
                'text': 'Tokyo felt overwhelming at first, but Preto.ai\'s neighborhood guides made it so much easier to navigate safely, even at night.',
                'color': 'secondary',
                'is_featured': True,
                'display_order': 4
            },
            {
                'name': 'Priya K.',
                'initial': 'P',
                'destination': 'Barcelona',
                'rating': 4.0,
                'text': 'The app saved me during my solo trip to Barcelona. The local insights and safety tips were incredibly accurate.',
                'color': 'primary',
                'is_featured': True,
                'display_order': 5
            },
            {
                'name': 'Emma C.',
                'initial': 'E',
                'destination': 'Rome',
                'rating': 4.5,
                'text': 'Traveling alone in Rome was made much easier with Preto.ai. Their safety recommendations gave me peace of mind throughout my stay.',
                'color': 'secondary',
                'is_featured': False,
                'display_order': 6
            }
        ]
        
        for testimonial_data in testimonials_data:
            Testimonial.objects.create(**testimonial_data)
            
        self.stdout.write(f'Created {len(testimonials_data)} testimonials') 