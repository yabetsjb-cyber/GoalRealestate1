from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from django.core.mail import send_mail
from django.conf import settings
from django.http import JsonResponse
from datetime import datetime, timezone, timedelta
import threading
import logging

from .models import Listing, Contact
from .serializers import ListingSerializer, ContactSerializer

logger = logging.getLogger(__name__)

class ListingListView(generics.ListAPIView):
    permission_classes = (permissions.AllowAny, )
    queryset = Listing.objects.select_related('realtor').order_by('-list_date').filter(is_published=True)
    serializer_class = ListingSerializer
    pagination_class = None

class ListingDetailView(generics.RetrieveAPIView):
    queryset = Listing.objects.select_related('realtor').order_by('-list_date').filter(is_published=True)
    serializer_class = ListingSerializer
    lookup_field = 'slug'

    def get_object(self):
        """Handle cases where multiple listings might have the same slug by returning the first matching one."""
        queryset = self.get_queryset()
        filter_kwargs = {self.lookup_field: self.kwargs[self.lookup_field]}
        
        # Return the first matching object (ordered by -list_date from queryset)
        obj = queryset.filter(**filter_kwargs).first()
        
        if not obj:
            from django.http import Http404
            raise Http404("No Listing matches the given query.")
            
        return obj

from django.core.mail import send_mail
from django.conf import settings
import threading

class ContactCreateView(APIView):
    permission_classes = (permissions.AllowAny, )

    def post(self, request, format=None):
        data = request.data
        
        logger.info("Contact form submission from: %s (%s)", data.get('name', 'N/A'), data.get('email', 'N/A'))
        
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
                phone=data.get('phone') or '',
                message=data.get('message', ''),
                user=request.user if request.user.is_authenticated else None,
            )
            contact.save()
            logger.info("Contact saved to database (ID: %s)", contact.id)
            
            # Send email synchronously (more reliable in environments like Railway/Vercel)
            try:
                recipient = getattr(settings, 'CONTACT_EMAIL', settings.EMAIL_HOST_USER)
                send_mail(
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
                    recipient_list=[recipient],
                    fail_silently=False
                )
                logger.info("Email sent successfully for contact ID: %s", contact.id)
            except Exception as e:
                logger.error("Email failed for contact ID %s: %s", contact.id, str(e), exc_info=True)
                # We still return success since the contact was saved, but log the error
                
            return Response({
                'success': 'Message sent successfully',
                'contact_id': contact.id
            })
        except Exception as e:
            logger.error("Contact form error: %s", str(e), exc_info=True)
            return Response({
                'error': 'Failed to process your message. Please try again later.'
            }, status=400)

class SearchView(APIView):
    permission_classes = (permissions.AllowAny, )
    serializer_class = ListingSerializer

    def get(self, request, format=None):
        return self.perform_search(request.query_params)

    def post(self, request, format=None):
        return self.perform_search(request.data)

    def perform_search(self, data):
        from django.db.models import Q, FloatField
        from django.db.models.functions import Cast

        queryset = Listing.objects.select_related('realtor').order_by('-list_date').filter(is_published=True)

        keywords = data.get('keywords')
        if keywords:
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
            try:
                bedrooms_num = float(bedrooms)
                # Cast the CharField to a float so comparison is numeric, not alphabetical
                queryset = queryset.annotate(
                    bedrooms_num=Cast('bedrooms', output_field=FloatField())
                ).filter(bedrooms_num__gte=bedrooms_num)
            except (ValueError, TypeError):
                pass  # Ignore invalid bedrooms filter values

        price = data.get('price')
        if price:
            try:
                price_num = float(str(price).replace(',', ''))
                # Cast the CharField to a float so comparison is numeric, not alphabetical
                queryset = queryset.annotate(
                    price_num=Cast('price', output_field=FloatField())
                ).filter(price_num__lte=price_num)
            except (ValueError, TypeError):
                pass  # Ignore invalid price filter values (e.g. "Negotiable")

        home_type = data.get('home_type')
        if home_type:
            queryset = queryset.filter(home_type__iexact=home_type)

        serializer = ListingSerializer(queryset, many=True)
        return Response(serializer.data)
