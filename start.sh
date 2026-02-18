#!/bin/bash
# Install requirements from the server directory
pip install -r server/requirements.txt

# Run migrations
python server/manage.py migrate --noinput

# Start the server
gunicorn --chdir server config.wsgi --bind 0.0.0.0:$PORT
