#!/usr/bin/env python
"""
Fix common database issues with listings
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from listings.models import Listing
from django.contrib.auth.models import User

print("=" * 60)
print("Fixing Listing Database Issues")
print("=" * 60)

# Check for orphaned listings (listings with invalid realtor_id)
all_listings = Listing.objects.all()
print(f"\n📊 Total listings in database: {all_listings.count()}")

orphaned_listings = []
for listing in all_listings:
    try:
        # Try to access the realtor
        realtor = listing.realtor
        if realtor is None:
            orphaned_listings.append(listing)
    except Exception as e:
        print(f"⚠️  Listing '{listing.title}' (ID: {listing.id}) has invalid realtor_id: {listing.realtor_id}")
        orphaned_listings.append(listing)

if orphaned_listings:
    print(f"\n❌ Found {len(orphaned_listings)} orphaned listing(s)")
    print("\nOptions to fix:")
    print("1. Create a default 'System' user and assign orphaned listings to it")
    print("2. Delete orphaned listings")
    print("3. Manually fix in Django admin")
    
    # Option 1: Create default user
    default_user, created = User.objects.get_or_create(
        username='system',
        defaults={
            'email': 'system@goalmarketing.com',
            'first_name': 'System',
            'last_name': 'User',
            'is_staff': False,
            'is_active': True
        }
    )
    
    if created:
        default_user.set_password('changeme123')
        default_user.save()
        print(f"\n✅ Created default user: {default_user.username}")
    else:
        print(f"\n✅ Using existing default user: {default_user.username}")
    
    print(f"\nAssigning {len(orphaned_listings)} orphaned listing(s) to default user...")
    for listing in orphaned_listings:
        listing.realtor = default_user
        listing.save()
        print(f"   ✅ Fixed: {listing.title}")
    
    print(f"\n✅ All orphaned listings have been fixed!")
else:
    print("\n✅ No orphaned listings found!")

# Verify all listings can be accessed
print("\n" + "=" * 60)
print("Verification")
print("=" * 60)

from listings.serializers import ListingSerializer

try:
    listings = Listing.objects.select_related('realtor').filter(is_published=True)
    serializer = ListingSerializer(listings, many=True)
    data = serializer.data
    print(f"✅ Successfully serialized {len(data)} published listing(s)")
    print("\n🎉 All listings are now working correctly!")
except Exception as e:
    print(f"❌ Still having issues: {e}")
    import traceback
    traceback.print_exc()
