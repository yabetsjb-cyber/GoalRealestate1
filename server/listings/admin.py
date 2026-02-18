from django.contrib import admin
from .models import Listing, Contact

class ListingAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'is_published', 'price', 'list_date', 'realtor')
    list_display_links = ('id', 'title')
    list_filter = ('realtor', )
    list_editable = ('is_published', )
    search_fields = ('title', 'description', 'address', 'city', 'state', 'zipcode', 'price')
    list_per_page = 25

class ContactAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'listing', 'contact_date')
    list_display_links = ('id', 'name')
    search_fields = ('name', 'email', 'message')
    list_per_page = 25

admin.site.register(Listing, ListingAdmin)
admin.site.register(Contact, ContactAdmin)
