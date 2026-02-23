#!/bin/bash
set -e

echo "Starting deployment script..."

# Diagnostics
echo "Current Directory: $(pwd)"
echo "Python Path: $PYTHONPATH"
ls -F

# Find Python
if command -v python3 >/dev/null 2>&1; then
    PYTHON="python3"
else
    PYTHON="python"
fi
echo "Using Python: $PYTHON"

# Set PYTHONPATH to include the server directory
export PYTHONPATH=$PYTHONPATH:$(pwd)/server

# Ensure build requirements are installed (Railway normally does this)
$PYTHON -m pip install -r server/requirements.txt || echo "Pip skip"

# Migrations & Static
cd server
echo "Running migrations..."
$PYTHON manage.py migrate --noinput || echo "Migrate failed"
echo "Collecting static files..."
$PYTHON manage.py collectstatic --noinput --clear || echo "Collectstatic failed"
cd ..

# Seed
$PYTHON server/seed_data.py || echo "Seed failed"

# Start Gunicorn
echo "Starting Gunicorn..."
exec $PYTHON -m gunicorn --chdir server config.wsgi --bind 0.0.0.0:${PORT:-8000} --log-level debug --access-logfile -
