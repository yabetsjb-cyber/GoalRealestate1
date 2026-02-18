#!/usr/bin/env python
"""Check database for listings and potential issues"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from listings.models import Listing
from django.contrib.auth.models import User

print("=" * 60)
print("Database Diagnostic Check")
print("=" * 60)

# Check users
users = User.objects.all()
print(f"\n👥 Users in database: {users.count()}")
for user in users:
    print(f"   - {user.username} (ID: {user.id})")

# Check listings
listings = Listing.objects.all()
print(f"\n📋 Total listings: {listings.count()}")
print(f"📋 Published listings: {Listing.objects.filter(is_published=True).count()}")

if listings.exists():
    print("\n🔍 Listing details:")
    for listing in listings[:3]:  # Show first 3
        print(f"\n   Listing: {listing.title}")
        print(f"   - ID: {listing.id}")
        print(f"   - Slug: {listing.slug}")
        print(f"   - Realtor ID: {listing.realtor_id}")
        try:
            print(f"   - Realtor: {listing.realtor.username}")
        except Exception as e:
            print(f"   - ⚠️  Realtor ERROR: {e}")
        print(f"   - Published: {listing.is_published}")

# Try to serialize
print("\n" + "=" * 60)
print("Testing Serialization")
print("=" * 60)

try:
    from listings.serializers import ListingSerializer
    listings = Listing.objects.filter(is_published=True)
    serializer = ListingSerializer(listings, many=True)
    data = serializer.data
    print(f"✅ Successfully serialized {len(data)} listings")
    if data:
        print(f"\n📄 First listing keys: {list(data[0].keys())[:10]}")
except Exception as e:
    print(f"❌ Serialization FAILED: {type(e).__name__}: {e}")
    import traceback
    traceback.print_exc()
