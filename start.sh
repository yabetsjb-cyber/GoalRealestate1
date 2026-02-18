#!/bin/bash
# Install requirements from the server directory
python3 -m pip install -r server/requirements.txt

# Run migrations
python3 server/manage.py migrate --noinput

# Start the server
python3 -m gunicorn --chdir server config.wsgi --bind 0.0.0.0:$PORT
