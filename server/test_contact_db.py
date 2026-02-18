import os
import django
from datetime import datetime

# Setup Django environment manually
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from listings.models import Contact

def test_contact_creation():
    print("Attempting to create a Contact object directly...")
    try:
        contact = Contact(
            listing='Test Listing',
            listing_id=1,
            name='Test User',
            email='test@example.com',
            phone='1234567890',
            message='This is a test message',
            user_id=0
        )
        contact.save()
        print("SUCCESS: Contact object saved to database!")
        
        # Verify it exists
        print(f"Contact ID: {contact.id}")
        
    except Exception as e:
        print(f"FAILURE: Could not save Contact object. Error:\n{e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_contact_creation()
