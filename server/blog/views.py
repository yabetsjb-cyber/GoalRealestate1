from rest_framework import generics, permissions
from .models import BlogPost
from .serializers import BlogPostSerializer

class BlogPostListView(generics.ListAPIView):
    permission_classes = (permissions.AllowAny, )
    queryset = BlogPost.objects.order_by('-date_created').filter(is_published=True)
    serializer_class = BlogPostSerializer
    lookup_field = 'slug'

class BlogPostDetailView(generics.RetrieveAPIView):
    permission_classes = (permissions.AllowAny, )
    queryset = BlogPost.objects.order_by('-date_created').filter(is_published=True)
    serializer_class = BlogPostSerializer
    lookup_field = 'slug'
