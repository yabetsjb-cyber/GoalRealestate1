from rest_framework import generics, permissions
from .models import Testimonial
from .serializers import TestimonialSerializer

class TestimonialListView(generics.ListAPIView):
    permission_classes = (permissions.AllowAny, )
    queryset = Testimonial.objects.order_by('-created_at').filter(is_active=True)
    serializer_class = TestimonialSerializer
    pagination_class = None
