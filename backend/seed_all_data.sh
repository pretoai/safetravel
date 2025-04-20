#!/bin/bash

echo "Starting data seeding process..."

# Activate virtual environment if using one
# source venv/bin/activate

# Run migrations to ensure the database is up to date
echo "Running migrations..."
python manage.py migrate

# Seed location data
echo "Seeding location data..."
python manage.py seed_data

# Seed testimonial data
echo "Seeding testimonial data..."
python manage.py seed_testimonials

echo "Data seeding completed!"
echo "You can now test the API endpoints for the home page." 