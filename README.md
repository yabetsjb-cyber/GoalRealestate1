# Professional Real Estate Platform

A modern, fast, and SEO-optimized real estate platform built with **Next.js 15 (Frontend)** and **Django (Backend)**.

## Core Features
- **Property Listings**: Multi-filter search (keywords, city, state, price).
- **Listing Details**: High-quality gallery, property specifics, and integrated contact form.
- **Blog**: Real estate tips and news section.
- **Testimonials**: Modern client feedback carousel/grid.
- **Favorites**: Save properties to a personal list (using browser storage).
- **Admin Dashboard**: Full control over listings, blog posts, and testimonials via Django Admin.
- **Lead Generation**: WhatsApp integration and automated inquiry forms.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.

## Tech Stack
- **Frontend**: Next.js 15, React, Tailwind CSS, Axios, Lucide/React-Icons.
- **Backend**: Django, Django REST Framework, PostgreSQL.
- **Storage**: Cloud-ready image handling (currently local media).

---

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- PostgreSQL # not installed

### 2. Backend Setup (Django)
```bash
cd server
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser  # Create an admin account
python manage.py runserver
```

### 3. Frontend Setup (Next.js)
```bash
cd client
npm install
npm run dev
```

### 4. Database Configuration
Update `server/config/settings.py` with your PostgreSQL credentials:
```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'real_estate_db',
        'USER': 'your_user',
        'PASSWORD': 'your_password',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

---

## Deployment
- **Frontend**: Deploy on Vercel or Netlify.
- **Backend**: Deploy on Heroku, DigitalOcean, or AWS (using Gunicorn/Nginx).
- **Static/Media**: Use AWS S3 or Cloudinary for image storage in production.

---

## Contact
Developed for Luxury Estate Agents.
