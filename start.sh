#!/bin/bash
# Install requirements from the server directory
python3 -m pip install -r server/requirements.txt

# Run migrations
python3 server/manage.py migrate --noinput

# Seed initial data (properties, blog posts, etc.)
python3 server/seed_data.py

# Create a superuser automatically (Requires variables: DJANGO_SUPERUSER_USERNAME, DJANGO_SUPERUSER_EMAIL, DJANGO_SUPERUSER_PASSWORD)
if [ "$DJANGO_SUPERUSER_USERNAME" ]; then
    python3 server/manage.py createsuperuser --noinput || echo "Superuser already exists."
fi

# Start the server
python3 -m gunicorn --chdir server config.wsgi --bind 0.0.0.0:$PORT
