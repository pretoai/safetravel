import random
from django.core.management.base import BaseCommand
from django.db import transaction
from locations.models import Country, Location, Neighborhood
from django.core.files.base import ContentFile
from django.core.files.storage import default_storage

class Command(BaseCommand):
    help = 'Seed database with country, location, and neighborhood data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding data...')
        
        self.seed_countries()
        self.seed_locations()
        self.seed_neighborhoods()
        
        self.stdout.write(self.style.SUCCESS('Data seeding completed successfully!'))
    
    @transaction.atomic
    def seed_countries(self):
        if Country.objects.exists():
            self.stdout.write('Countries already exist. Skipping.')
            return
        
        countries_data = [
            {'name': 'United States', 'code': 'USA', 'region': 'North America'},
            {'name': 'France', 'code': 'FRA', 'region': 'Europe'},
            {'name': 'Spain', 'code': 'ESP', 'region': 'Europe'},
            {'name': 'Italy', 'code': 'ITA', 'region': 'Europe'},
            {'name': 'Japan', 'code': 'JPN', 'region': 'Asia'},
            {'name': 'Australia', 'code': 'AUS', 'region': 'Oceania'},
            {'name': 'Brazil', 'code': 'BRA', 'region': 'South America'},
            {'name': 'Canada', 'code': 'CAN', 'region': 'North America'},
            {'name': 'United Kingdom', 'code': 'GBR', 'region': 'Europe'},
            {'name': 'Germany', 'code': 'DEU', 'region': 'Europe'},
            {'name': 'India', 'code': 'IND', 'region': 'Asia'},
            {'name': 'Thailand', 'code': 'THA', 'region': 'Asia'},
            {'name': 'Peru', 'code': 'PER', 'region': 'South America'},
            {'name': 'Egypt', 'code': 'EGY', 'region': 'Africa'},
            {'name': 'South Africa', 'code': 'ZAF', 'region': 'Africa'},
        ]
        
        for country_data in countries_data:
            Country.objects.create(**country_data)
            
        self.stdout.write(f'Created {len(countries_data)} countries')
    
    @transaction.atomic
    def seed_locations(self):
        if Location.objects.exists():
            self.stdout.write('Locations already exist. Skipping.')
            return
        
        usa = Country.objects.get(code='USA')
        france = Country.objects.get(code='FRA')
        spain = Country.objects.get(code='ESP')
        italy = Country.objects.get(code='ITA')
        japan = Country.objects.get(code='JPN')
        australia = Country.objects.get(code='AUS')
        uk = Country.objects.get(code='GBR')
        india = Country.objects.get(code='IND')
        
        locations_data = [
            {
                'name': 'New York', 'country': usa, 
                'latitude': 40.7128, 'longitude': -74.0060,
                'description': 'The city that never sleeps with iconic landmarks like Times Square and the Statue of Liberty.',
                'safety_score': 75, 'walkability_score': 88, 'public_transport_score': 92, 'healthcare_score': 85,
                'is_featured': True
            },
            {
                'name': 'Paris', 'country': france, 
                'latitude': 48.8566, 'longitude': 2.3522,
                'description': 'The City of Light famous for the Eiffel Tower, the Louvre, and romantic ambiance.',
                'safety_score': 82, 'walkability_score': 94, 'public_transport_score': 90, 'healthcare_score': 88,
                'is_featured': True
            },
            {
                'name': 'Barcelona', 'country': spain, 
                'latitude': 41.3851, 'longitude': 2.1734,
                'description': 'A vibrant city known for its art, architecture, and beaches along the Mediterranean coast.',
                'safety_score': 78, 'walkability_score': 92, 'public_transport_score': 86, 'healthcare_score': 84,
                'is_featured': True
            },
            {
                'name': 'Rome', 'country': italy, 
                'latitude': 41.9028, 'longitude': 12.4964,
                'description': 'The Eternal City with ancient ruins, Vatican City, and world-renowned Italian cuisine.',
                'safety_score': 73, 'walkability_score': 90, 'public_transport_score': 75, 'healthcare_score': 82,
                'is_featured': True
            },
            {
                'name': 'Tokyo', 'country': japan, 
                'latitude': 35.6762, 'longitude': 139.6503,
                'description': 'A bustling metropolis that blends ultramodern and traditional, from neon-lit skyscrapers to historic temples.',
                'safety_score': 94, 'walkability_score': 85, 'public_transport_score': 96, 'healthcare_score': 92,
                'is_featured': True
            },
            {
                'name': 'Sydney', 'country': australia, 
                'latitude': -33.8688, 'longitude': 151.2093,
                'description': 'A stunning harbor city known for the Sydney Opera House, beautiful beaches, and vibrant culture.',
                'safety_score': 89, 'walkability_score': 80, 'public_transport_score': 85, 'healthcare_score': 91,
                'is_featured': True
            },
            {
                'name': 'London', 'country': uk, 
                'latitude': 51.5074, 'longitude': -0.1278,
                'description': 'A dynamic city with rich history, diverse culture, and iconic landmarks like Big Ben and Buckingham Palace.',
                'safety_score': 84, 'walkability_score': 88, 'public_transport_score': 94, 'healthcare_score': 87,
                'is_featured': False
            },
            {
                'name': 'Mumbai', 'country': india, 
                'latitude': 19.0760, 'longitude': 72.8777,
                'description': 'India\'s financial center and entertainment capital, offering a mix of colonial-era architecture, street markets, and Bollywood.',
                'safety_score': 65, 'walkability_score': 75, 'public_transport_score': 78, 'healthcare_score': 72,
                'is_featured': True
            },
            {
                'name': 'Delhi', 'country': india, 
                'latitude': 28.6139, 'longitude': 77.2090,
                'description': 'India\'s capital territory, with ancient monuments, bustling markets, and diverse cultural experiences.',
                'safety_score': 62, 'walkability_score': 70, 'public_transport_score': 75, 'healthcare_score': 74,
                'is_featured': False
            },
            {
                'name': 'San Francisco', 'country': usa, 
                'latitude': 37.7749, 'longitude': -122.4194,
                'description': 'A hilly city known for the Golden Gate Bridge, cable cars, and Victorian houses.',
                'safety_score': 70, 'walkability_score': 87, 'public_transport_score': 80, 'healthcare_score': 89,
                'is_featured': True
            },
            {
                'name': 'Chicago', 'country': usa, 
                'latitude': 41.8781, 'longitude': -87.6298,
                'description': 'A city famous for its bold architecture, museums, and food scene on the shores of Lake Michigan.',
                'safety_score': 68, 'walkability_score': 82, 'public_transport_score': 85, 'healthcare_score': 84,
                'is_featured': False
            },
            {
                'name': 'Jaipur', 'country': india, 
                'latitude': 26.9124, 'longitude': 75.7873,
                'description': 'The Pink City of India, known for its stunning architecture and vibrant culture.',
                'safety_score': 70, 'walkability_score': 65, 'public_transport_score': 60, 'healthcare_score': 75,
                'is_featured': False
            }
        ]
        
        for location_data in locations_data:
            location = Location.objects.create(**location_data)
            
        self.stdout.write(f'Created {len(locations_data)} locations')
    
    @transaction.atomic
    def seed_neighborhoods(self):
        if Neighborhood.objects.exists():
            self.stdout.write('Neighborhoods already exist. Skipping.')
            return
        
        # Get some locations to add neighborhoods to
        try:
            nyc = Location.objects.get(name='New York')
            paris = Location.objects.get(name='Paris')
            barcelona = Location.objects.get(name='Barcelona')
            mumbai = Location.objects.get(name='Mumbai')
            
            # NYC neighborhoods
            Neighborhood.objects.create(
                name="Manhattan", location=nyc, description="The central borough with most of the city's skyscrapers and landmarks.",
                latitude=40.7831, longitude=-73.9712, safety_score=78, day_safety=85, night_safety=72
            )
            Neighborhood.objects.create(
                name="Brooklyn", location=nyc, description="A diverse borough known for its cultural diversity and trendy areas.",
                latitude=40.6782, longitude=-73.9442, safety_score=75, day_safety=82, night_safety=68
            )
            Neighborhood.objects.create(
                name="Queens", location=nyc, description="The largest borough with diverse communities and the city's airports.",
                latitude=40.7282, longitude=-73.7949, safety_score=73, day_safety=80, night_safety=65
            )
            
            # Paris neighborhoods
            Neighborhood.objects.create(
                name="Le Marais", location=paris, description="A historic district with medieval architecture and vibrant Jewish and LGBTQ+ communities.",
                latitude=48.8561, longitude=2.3625, safety_score=86, day_safety=92, night_safety=80
            )
            Neighborhood.objects.create(
                name="Montmartre", location=paris, description="A hill known for its artistic history and the Sacré-Cœur Basilica.",
                latitude=48.8867, longitude=2.3431, safety_score=80, day_safety=88, night_safety=72
            )
            Neighborhood.objects.create(
                name="Saint-Germain-des-Prés", location=paris, description="An upscale district known for cafes and designer boutiques.",
                latitude=48.8542, longitude=2.3340, safety_score=88, day_safety=93, night_safety=83
            )
            
            # Barcelona neighborhoods
            Neighborhood.objects.create(
                name="Gothic Quarter", location=barcelona, description="The historic center with narrow medieval streets and Roman remains.",
                latitude=41.3833, longitude=2.1774, safety_score=82, day_safety=89, night_safety=75
            )
            Neighborhood.objects.create(
                name="Eixample", location=barcelona, description="A modernist district with Gaudí's famous buildings.",
                latitude=41.3917, longitude=2.1649, safety_score=85, day_safety=90, night_safety=80
            )
            
            # Mumbai neighborhoods
            Neighborhood.objects.create(
                name="Colaba", location=mumbai, description="A southern district with colonial buildings and tourist attractions.",
                latitude=18.9067, longitude=72.8147, safety_score=72, day_safety=80, night_safety=64
            )
            Neighborhood.objects.create(
                name="Bandra", location=mumbai, description="An upscale coastal suburb known for shopping and restaurants.",
                latitude=19.0596, longitude=72.8295, safety_score=75, day_safety=82, night_safety=68
            )
            
            self.stdout.write('Created neighborhoods for selected cities')
            
        except Location.DoesNotExist:
            self.stdout.write(self.style.WARNING('Some locations not found. Skipping neighborhoods creation.')) 