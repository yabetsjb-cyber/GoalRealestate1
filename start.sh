#!/bin/bash
set -e

echo "Starting deployment script..."

# Find the best python3 executable
if [ -f "server/venv/bin/python3" ]; then
    PYTHON="$(pwd)/server/venv/bin/python3"
    echo "Using virtual environment Python: $PYTHON"
elif command -v python3 >/dev/null 2>&1; then
    PYTHON="python3"
    echo "Using system Python 3"
elif command -v python >/dev/null 2>&1; then
    PYTHON="python"
    echo "Using system Python"
else
    echo "Error: Python not found! Please ensure Python is installed."
    exit 1
fi

# Ensure we are in the right directory if needed
# cd "$(dirname "$0")"

# Install requirements from the server directory
echo "Installing requirements..."
$PYTHON -m pip install -r server/requirements.txt

# Run migrations
echo "Running migrations..."
$PYTHON server/manage.py migrate --noinput

# Collect static files
echo "Collecting static files..."
rm -rf server/staticfiles
mkdir -p server/staticfiles
$PYTHON server/manage.py collectstatic --noinput

# Seed initial data (properties, blog posts, etc.)
echo "Seeding data..."
$PYTHON server/seed_data.py

# Create a superuser automatically
if [ "$DJANGO_SUPERUSER_USERNAME" ]; then
    echo "Checking superuser..."
    $PYTHON server/manage.py createsuperuser --noinput || echo "Superuser already exists."
fi

# Start the server
echo "Starting Gunicorn..."
$PYTHON -m gunicorn --chdir server config.wsgi --bind 0.0.0.0:${PORT:-8000}
