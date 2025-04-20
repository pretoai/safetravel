# Preto.ai Backend

This is the Django REST Framework backend for Preto.ai, a safety companion app designed specifically for solo female adventure travelers.

## Overview

Preto.ai provides location-based safety insights and curated recommendations, empowering women to travel with greater confidence. The backend uses Django, PostgreSQL, and Channels for real-time alerts.

## Features

- **Location Search & Display**: Search for destinations and view safety information
- **Safety Sentiment Analysis**: Visualization of safety sentiment for locations
- **Key Safety Indicators**: Metrics for walkability, public transport safety, etc.
- **Curated Recommendations**: Female-friendly accommodations and activities
- **Real-Time Alerts**: Location-based safety alerts via WebSockets
- **User Profiles**: Personalized safety preferences and settings

## Project Structure

The backend is organized into the following Django apps:

- **core**: User profiles, feedback, and common utilities
- **locations**: Countries, cities, neighborhoods, and location reviews
- **safety**: Safety data, sentiment analysis, and safety tips
- **recommendations**: Accommodations, activities, and their reviews
- **alerts**: Real-time safety alerts and notification preferences

## Technology Stack

- **Framework**: Django 5.2, Django REST Framework 3.16
- **Database**: PostgreSQL
- **Real-time Communication**: Django Channels, WebSockets
- **Authentication**: Django's built-in authentication system
- **API Documentation**: Django REST Framework's built-in documentation

## Setup Instructions

### Prerequisites

- Python 3.10+
- PostgreSQL
- Redis (for Channels and Celery)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd safetravel/backend
   ```

2. Create and activate a virtual environment:
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   Create a `.env` file in the project root with the following variables:
   ```
   DB_NAME=preto_db
   DB_USER=postgres
   DB_PASSWORD=postgres
   DB_HOST=localhost
   DB_PORT=5432
   SECRET_KEY=your-secret-key
   DEBUG=True
   ```

5. Create the database:
   ```
   createdb preto_db
   ```

6. Run migrations:
   ```
   python manage.py migrate
   ```

7. Create a superuser:
   ```
   python manage.py createsuperuser
   ```

8. Run the development server:
   ```
   python manage.py runserver
   ```

### Running with Daphne (for WebSockets)

For full functionality including real-time alerts:

```
daphne preto.asgi:application
```

## API Documentation

Once the server is running, you can access the API documentation at:

```
http://localhost:8000/api/docs/
```

## Running Tests

```
python manage.py test
```

## License

[License information] 