#!/bin/bash
# Fix database migration issue

echo "=========================================="
echo "Applying Django Migrations"
echo "=========================================="

cd /home/code/Desktop/real-estate-platform/server

# Show pending migrations
echo -e "\n📋 Checking for pending migrations..."
python manage.py showmigrations

# Apply migrations
echo -e "\n🔄 Applying migrations..."
python manage.py migrate

# Verify
echo -e "\n✅ Checking database state..."
python manage.py showmigrations

echo -e "\n=========================================="
echo "Migration complete!"
echo "=========================================="
