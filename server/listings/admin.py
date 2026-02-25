from django.contrib import admin
from .models import Listing, Contact

class ListingAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'is_published', 'price', 'list_date', 'realtor')
    list_display_links = ('id', 'title')
    list_filter = ('realtor', 'home_type', 'sale_type')
    list_editable = ('is_published', )
    search_fields = ('title', 'description', 'address', 'city', 'state', 'zipcode', 'price', 'features')
    list_per_page = 25
    fieldsets = (
        ('Listing Info', {
            'fields': ('realtor', 'title', 'slug', 'description', 'sale_type', 'price', 'is_published')
        }),
        ('Location', {
            'fields': ('address', 'city', 'state', 'zipcode')
        }),
        ('Property Details', {
            'fields': ('home_type', 'bedrooms', 'bathrooms', 'sqft', 'open_house')
        }),
        ('Features', {
            'description': 'Enter features separated by commas, e.g. "Modern Kitchen, High Ceilings, Secure Parking"',
            'fields': ('features',)
        }),
        ('Photos', {
            'fields': (
                'photo_main',
                'photo_1', 'photo_2', 'photo_3', 'photo_4', 'photo_5',
                'photo_6', 'photo_7', 'photo_8', 'photo_9', 'photo_10',
            )
        }),
    )

class ContactAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'listing', 'user', 'contact_date')
    list_display_links = ('id', 'name')
    search_fields = ('name', 'email', 'message')
    list_per_page = 25

admin.site.register(Listing, ListingAdmin)
admin.site.register(Contact, ContactAdmin)
