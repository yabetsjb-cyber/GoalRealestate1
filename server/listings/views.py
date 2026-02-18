from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from datetime import datetime, timezone, timedelta
from .models import Listing, Contact
from .serializers import ListingSerializer, ContactSerializer

class ListingListView(generics.ListAPIView):
    permission_classes = (permissions.AllowAny, )
    queryset = Listing.objects.select_related('realtor').order_by('-list_date').filter(is_published=True)
    serializer_class = ListingSerializer
    pagination_class = None

class ListingDetailView(generics.RetrieveAPIView):
    queryset = Listing.objects.select_related('realtor').order_by('-list_date').filter(is_published=True)
    serializer_class = ListingSerializer
    lookup_field = 'slug'

from django.core.mail import send_mail
from django.conf import settings
import threading

class ContactCreateView(APIView):
    permission_classes = (permissions.AllowAny, )

    def post(self, request, format=None):
        data = request.data
        
        # Log incoming request
        print(f"\n{'='*60}")
        print(f"📧 Contact Form Submission")
        print(f"{'='*60}")
        print(f"Name: {data.get('name', 'N/A')}")
        print(f"Email: {data.get('email', 'N/A')}")
        print(f"Subject: {data.get('subject', 'N/A')}")
        print(f"{'='*60}\n")
        
        try:
            # Handle both listing inquiries and general contact form
            listing_title = data.get('listing', 'General Inquiry')
            listing_id = data.get('listing_id', 0)
            subject = data.get('subject', 'New Contact Request')
            
            contact = Contact(
                listing=listing_title,
                listing_id=listing_id,
                name=data.get('name', 'Anonymous'),
                email=data.get('email', 'no-email@provided.com'),
                phone=data.get('phone') or '', # Handle None/null
                message=data.get('message', ''),
                user_id=data.get('user_id') or 0 # Handle None/null
            )
            contact.save()
            print(f"✅ Contact saved to database (ID: {contact.id})")
            
            # Send email in background thread
            def send_email_thread():
                try:
                    print("📤 Attempting to send email...")
                    result = send_mail(
                        subject=f'New Inquiry: {subject}',
                        message=f"""
New Contact Form Submission

Name: {data.get('name', 'N/A')}
Email: {data.get('email', 'N/A')}
Phone: {data.get('phone', 'N/A')}
Listing: {listing_title}

Message:
{data.get('message', '')}

---
Sent from Goal Marketing Real Estate Platform
                        """,
                        from_email=settings.EMAIL_HOST_USER,
                        recipient_list=['goalrealestatemarketingtrading@gmail.com'],
                        fail_silently=False
                    )
                    print(f"✅ Email sent successfully! (Result: {result})")
                except Exception as e:
                    print(f"❌ Email failed: {type(e).__name__}: {str(e)}")
                    import traceback
                    traceback.print_exc()

            threading.Thread(target=send_email_thread).start()
                
            return Response({
                'success': 'Message sent successfully',
                'contact_id': contact.id
            })
        except Exception as e:
            print(f"❌ Contact form error: {type(e).__name__}: {str(e)}")
            import traceback, logging
            logging.error('Contact form failed', exc_info=e)
            traceback.print_exc()
            return Response({
                'error': f'Failed to process contact form: {str(e)}'
            }, status=400)

class SearchView(APIView):
    permission_classes = (permissions.AllowAny, )
    serializer_class = ListingSerializer

    def get(self, request, format=None):
        return self.perform_search(request.query_params)

    def post(self, request, format=None):
        return self.perform_search(request.data)

    def perform_search(self, data):
        queryset = Listing.objects.select_related('realtor').order_by('-list_date').filter(is_published=True)

        keywords = data.get('keywords')
        if keywords:
            from django.db.models import Q
            queryset = queryset.filter(
                Q(description__icontains=keywords) |
                Q(title__icontains=keywords) |
                Q(address__icontains=keywords) |
                Q(city__icontains=keywords) |
                Q(state__icontains=keywords)
            )

        city = data.get('city')
        if city:
            queryset = queryset.filter(city__iexact=city)

        state = data.get('state')
        if state:
            queryset = queryset.filter(state__iexact=state)

        bedrooms = data.get('bedrooms')
        if bedrooms:
            queryset = queryset.filter(bedrooms__gte=bedrooms)
            
        price = data.get('price')
        if price:
            queryset = queryset.filter(price__lte=price)

        home_type = data.get('home_type')
        if home_type:
            queryset = queryset.filter(home_type__iexact=home_type)

        serializer = ListingSerializer(queryset, many=True)
        return Response(serializer.data)
