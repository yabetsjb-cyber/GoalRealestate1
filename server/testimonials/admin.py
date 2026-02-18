from django.contrib import admin
from .models import Testimonial

class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'role', 'created_at', 'is_active')
    list_display_links = ('id', 'name')
    list_editable = ('is_active', )
    search_fields = ('name', 'comment')
    list_per_page = 25

admin.site.register(Testimonial, TestimonialAdmin)
