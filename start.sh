#!/bin/bash
set -e

echo "Starting deployment script..."

# Find the best python3 executable
if [ -f "server/venv/bin/python3" ]; then
    PYTHON="$(pwd)/server/venv/bin/python3"
elif [ -f ".venv/bin/python3" ]; then
    PYTHON="$(pwd)/.venv/bin/python3"
elif command -v python3 >/dev/null 2>&1; then
    PYTHON="python3"
else
    PYTHON="python"
fi

echo "Using Python: $PYTHON"
$PYTHON --version

# Install/Update requirements (allow failures on read-only filesystems)
echo "Ensuring requirements..."
$PYTHON -m pip install -r server/requirements.txt || echo "Pip install skipped or failed."

# Run migrations
echo "Running migrations..."
$PYTHON server/manage.py migrate --noinput

# Collect static files
echo "Collecting static files..."
rm -rf server/staticfiles
mkdir -p server/staticfiles
$PYTHON server/manage.py collectstatic --noinput

# Seed initial data
echo "Seeding data..."
$PYTHON server/seed_data.py || echo "Seeding failed."

# Start the server
echo "Starting Gunicorn on port ${PORT:-8000}..."
$PYTHON -m gunicorn --chdir server config.wsgi --bind 0.0.0.0:${PORT:-8000} --workers 2 --timeout 120
