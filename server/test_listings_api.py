#!/usr/bin/env python
"""
Quick test script to verify the /api/listings/ endpoint works
"""
import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from listings.models import Listing
from listings.serializers import ListingSerializer

print("=" * 60)
print("Testing Listings API Serialization")
print("=" * 60)

try:
    # Get all published listings
    listings = Listing.objects.filter(is_published=True).order_by('-list_date')
    count = listings.count()
    print(f"\n✅ Found {count} published listing(s)")
    
    # Try to serialize them
    serializer = ListingSerializer(listings, many=True)
    data = serializer.data
    
    print(f"✅ Successfully serialized {len(data)} listing(s)")
    
    if data:
        print(f"\n📋 First listing preview:")
        first = data[0]
        print(f"   Title: {first.get('title', 'N/A')}")
        print(f"   Price: {first.get('price', 'N/A')}")
        print(f"   City: {first.get('city', 'N/A')}")
        print(f"   Realtor: {first.get('realtor', {})}")
        
    print("\n" + "=" * 60)
    print("✅ API serialization test PASSED!")
    print("=" * 60)
    
except Exception as e:
    print(f"\n❌ ERROR: {type(e).__name__}: {str(e)}")
    import traceback
    traceback.print_exc()
    print("\n" + "=" * 60)
    print("❌ API serialization test FAILED!")
    print("=" * 60)
