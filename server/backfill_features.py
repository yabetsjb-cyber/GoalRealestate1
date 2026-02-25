#!/usr/bin/env python
"""
Backfill features for existing listings
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from listings.models import Listing

def backfill():
    print("=" * 60)
    print("Backfilling Property Features")
    print("=" * 60)
    
    # Define some default features if none exist
    default_features = "Modern Kitchen, High Ceilings, Natural Light, Premium Finishes, Secure Parking, Storage Space"
    
    listings = Listing.objects.all()
    count = 0
    
    for listing in listings:
        if not listing.features or listing.features.strip() == "":
            listing.features = default_features
            listing.save()
            print(f"✅ Updated features for: {listing.title}")
            count += 1
        else:
            print(f"ℹ️  Skipping (already has features): {listing.title}")
            
    print("\n" + "=" * 60)
    print(f"Done! Updated {count} listings.")
    print("=" * 60)

if __name__ == "__main__":
    backfill()
