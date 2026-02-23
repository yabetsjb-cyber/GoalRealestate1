from rest_framework import serializers
from .models import Listing, Contact

class ListingSerializer(serializers.ModelSerializer):
    realtor_name = serializers.SerializerMethodField()
    realtor_email = serializers.SerializerMethodField()
    
    class Meta:
        model = Listing
        fields = '__all__'
    
    def get_realtor_name(self, obj):
        """Safely get realtor username"""
        try:
            return obj.realtor.username if obj.realtor else 'Unknown'
        except (AttributeError, Exception):
            return 'Unknown'
    
    def get_realtor_email(self, obj):
        """Safely get realtor email"""
        try:
            return obj.realtor.email if obj.realtor else ''
        except (AttributeError, Exception):
            return ''

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = '__all__'
