import os
import sys
import django
import requests
from django.core.files.base import ContentFile
from django.utils.text import slugify

# Add the server directory to sys.path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.append(BASE_DIR)

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

# Now import models
from django.contrib.auth.models import User
from listings.models import Listing
from blog.models import BlogPost
from testimonials.models import Testimonial

from django.core.files import File

def get_image_file(url, slug):
    # Potential paths to look for local images
    paths_to_check = [
        os.path.join(django.conf.settings.MEDIA_ROOT, 'photos', '2026', '02', '10', f"{slug}.jpg"),
        os.path.join(django.conf.settings.MEDIA_ROOT, 'photos', '2026', '02', '13', f"{slug}.jpg"),
        os.path.join(django.conf.settings.MEDIA_ROOT, 'photos', '2026', '02', '14', f"{slug}.jpg"),
        os.path.join(django.conf.settings.MEDIA_ROOT, 'photos', 'testimonials', f"{slug}.jpg"),
        os.path.join(django.conf.settings.MEDIA_ROOT, 'photos', f"{slug}.jpg"),
    ]
    
    for local_path in paths_to_check:
        if os.path.exists(local_path):
            return File(open(local_path, 'rb'))
        
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            return ContentFile(response.content)
    except Exception as e:
        print(f"Error downloading {url}: {e}")
    return None

def seed_data():
    print("Starting seed for Goal Marketing...")
    
    # 1. Get or create admin user
    admin, created = User.objects.get_or_create(username='admin')
    if created:
        admin_password = os.environ.get('DJANGO_SUPERUSER_PASSWORD', None)
        if admin_password:
            admin.set_password(admin_password)
        else:
            # Generate a random password and print it (for first-time setup only)
            import secrets
            admin_password = secrets.token_urlsafe(16)
            admin.set_password(admin_password)
            print(f"⚠️  Generated admin password: {admin_password}")
            print(f"   Save this password! It won't be shown again.")
        admin.is_staff = True
        admin.is_superuser = True
        admin.save()
        print("Admin user created.")

    # Only seed if database is empty (prevents wiping real data on redeploy)
    if Listing.objects.count() > 0:
        print("Database already has data. Skipping seed.")
        return

    print("Database is empty. Seeding sample data...")

    # 2. Sample Ethiopian Listings
    sample_listings = [
        {
            "title": "Modern Bole Villa",
            "address": "Bole Medhanealem Area",
            "city": "Addis Ababa",
            "state": "Bole",
            "zipcode": "1000",
            "description": "Stunning modern villa in the heart of Bole. Features private garden, high-end security, and spacious balconies. Perfect for diplomats and executives.",
            "price": 25000000,
            "bedrooms": 5,
            "bathrooms": 4.5,
            "home_type": "House",
            "sqft": 4500, # This will be displayed as ~418 m2
            "photo_url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
        },
        {
            "title": "Sarbet Luxury Apartment",
            "address": "Sarbet, Near AU Headquarters",
            "city": "Addis Ababa",
            "state": "Kirkos",
            "zipcode": "1000",
            "description": "Exquisite 3-bedroom apartment with a view of the African Union headquarters. Features modern kitchen, gym access, and 24/7 backup generator.",
            "price": 12000000,
            "bedrooms": 3,
            "bathrooms": 3.0,
            "home_type": "Apartment",
            "sqft": 2200, # ~204 m2
            "photo_url": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
        },
        {
            "title": "Summit Heights Condominium",
            "address": "Summit Safari Area",
            "city": "Addis Ababa",
            "state": "Yeka",
            "zipcode": "1000",
            "description": "Quiet and secure condominium in the fast-growing Summit area. Great for families, with nearby schools and shopping centers.",
            "price": 8500000,
            "bedrooms": 4,
            "bathrooms": 2.5,
            "home_type": "Condo",
            "sqft": 1800, # ~167 m2
            "photo_url": "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80"
        },
        {
            "title": "Old Airport Executive Residence",
            "address": "Old Airport, Near Golf Club",
            "city": "Addis Ababa",
            "state": "Nefas Silk",
            "zipcode": "1000",
            "description": "Classic and elegant residence in the prestigious Old Airport neighborhood. Features large yard, hardwood floors, and multiple guest rooms.",
            "price": 35000000,
            "bedrooms": 6,
            "bathrooms": 5.0,
            "home_type": "House",
            "sqft": 6000, # ~557 m2
            "photo_url": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
        },
        {
            "title": "CMC Green Village Villa",
            "address": "CMC, Near St. Michael Church",
            "city": "Addis Ababa",
            "state": "Yeka",
            "zipcode": "1000",
            "description": "Contemporary villa in a gated community at CMC. Focus on green living with solar water heating and greywater recycling.",
            "price": 18000000,
            "bedrooms": 4,
            "bathrooms": 3.5,
            "home_type": "House",
            "sqft": 3500, # ~325 m2
            "photo_url": "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80"
        }
    ]

    for item in sample_listings:
        print(f"Creating listing: {item['title']}...")
        listing = Listing(
            realtor=admin,
            title=item['title'],
            slug=slugify(item['title']),
            address=item['address'],
            city=item['city'],
            state=item['state'],
            zipcode=item['zipcode'],
            description=item['description'],
            price=item['price'],
            bedrooms=item['bedrooms'],
            bathrooms=item['bathrooms'],
            home_type=item['home_type'],
            sqft=item['sqft'],
            is_published=True
        )
        img_content = get_image_file(item['photo_url'], listing.slug)
        if img_content:
            listing.photo_main.save(f"{listing.slug}.jpg", img_content, save=False)
        listing.save()

    # 3. Sample Ethiopian Blog Posts
    sample_posts = [
        {
            "title": "Real Estate Trends in Addis Ababa 2026",
            "author": "Goal Marketing Team",
            "content": "Addis Ababa's skyline is changing fast. With new infrastructure projects and a growing middle class, property values in areas like Bole and CMC are expected to rise significantly...",
            "photo_url": "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"
        },
        {
            "title": "Guide for Diaspora Buyers",
            "author": "Abebe Kebede",
            "content": "Investing back home is a dream for many Ethiopians in the diaspora. This guide covers legal requirements, financing options, and the most promising neighborhoods for investment...",
            "photo_url": "https://images.unsplash.com/photo-1448630360428-65ff2c0238ff?auto=format&fit=crop&w=800&q=80"
        },
        {
            "title": "Why We Don't Sell What We Don't Believe In",
            "author": "Founder",
            "content": "Our motto, 'የማናምንበትን አንሸጥም!', isn't just a slogan. It's our business philosophy. We vet every property for quality, legality, and value before listing it...",
            "photo_url": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
        }
    ]

    for item in sample_posts:
        print(f"Creating blog post: {item['title']}...")
        post = BlogPost(
            title=item['title'],
            slug=slugify(item['title']),
            author=item['author'],
            content=item['content'],
            is_published=True
        )
        img_content = get_image_file(item['photo_url'], post.slug)
        if img_content:
            post.thumbnail.save(f"{post.slug}.jpg", img_content, save=False)
        post.save()

    # 4. Sample Ethiopian Testimonials
    sample_testimonials = [
        {
            "name": "Dawit Isaak",
            "role": "Business Owner",
            "comment": "Goal Marketing found me the perfect showroom space in Kazanchis. Their integrity and market insight are unmatched in Addis Ababa.",
            "photo_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
        },
        {
            "name": "Selamawit Tessema",
            "role": "Diaspora Client",
            "comment": "Buying a house while living in the DC area seemed impossible until I met the Goal team. They were honest about every drawback and helped me find a gem in CMC.",
            "photo_url": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
        },
        {
            "name": "Eskinder Negash",
            "role": "Real Estate Developer",
            "comment": "Working with Goal Marketing has streamlined my sales process. They only bring serious, pre-qualified leads. Highly recommended!",
            "photo_url": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
        }
    ]

    for item in sample_testimonials:
        print(f"Creating testimonial: {item['name']}...")
        t = Testimonial(
            name=item['name'],
            role=item['role'],
            comment=item['comment'],
            is_active=True
        )
        img_content = get_image_file(item['photo_url'], slugify(t.name))
        if img_content:
            t.photo.save(f"{slugify(t.name)}.jpg", img_content, save=False)
        t.save()

    print("Seeding complete for Goal Marketing!")

if __name__ == "__main__":
    seed_data()
