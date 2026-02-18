from django.urls import path
from .views import ListingListView, ListingDetailView, ContactCreateView, SearchView

urlpatterns = [
    path('', ListingListView.as_view()),
    path('search', SearchView.as_view()),
    path('contact/', ContactCreateView.as_view()),  # Added trailing slash
    path('<slug:slug>/', ListingDetailView.as_view()),
]
