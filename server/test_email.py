#!/usr/bin/env python
"""
Test script to verify email configuration
Run this from the server directory: python test_email.py
"""
import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.core.mail import send_mail
from django.conf import settings

def test_email_config():
    print("=" * 60)
    print("EMAIL CONFIGURATION TEST")
    print("=" * 60)
    
    print(f"\n📧 Email Settings:")
    print(f"   Backend: {settings.EMAIL_BACKEND}")
    print(f"   Host: {settings.EMAIL_HOST}")
    print(f"   Port: {settings.EMAIL_PORT}")
    print(f"   Use SSL: {settings.EMAIL_USE_SSL}")
    print(f"   Use TLS: {settings.EMAIL_USE_TLS}")
    print(f"   Host User: {settings.EMAIL_HOST_USER}")
    
    password_status = "SET" if settings.EMAIL_HOST_PASSWORD else "NOT SET"
    password_masked = "*" * len(settings.EMAIL_HOST_PASSWORD) if settings.EMAIL_HOST_PASSWORD else "NONE"
    print(f"   Host Password: {password_masked} ({password_status})")
    
    print(f"\n🎯 Recipient: goalrealestatemarketingtrading@gmail.com")
    
    print("\n" + "=" * 60)
    print("SENDING TEST EMAIL...")
    print("=" * 60)
    
    try:
        result = send_mail(
            subject='Test Email - Real Estate Platform',
            message='This is a test email from your Real Estate Platform contact form.\n\nIf you receive this, your email configuration is working correctly!',
            from_email=settings.EMAIL_HOST_USER,
            recipient_list=['goalrealestatemarketingtrading@gmail.com'],
            fail_silently=False
        )
        
        print("\n✅ SUCCESS! Email sent successfully!")
        print(f"   Number of emails sent: {result}")
        print("\n💡 Check the inbox at: goalrealestatemarketingtrading@gmail.com")
        print("   (Also check spam/junk folder)")
        
    except Exception as e:
        print(f"\n❌ FAILED! Error sending email:")
        print(f"   Error Type: {type(e).__name__}")
        print(f"   Error Message: {str(e)}")
        
        print("\n🔧 TROUBLESHOOTING TIPS:")
        
        if "Authentication" in str(e) or "Username and Password not accepted" in str(e):
            print("   ⚠️  Authentication Error - Your Gmail credentials are incorrect")
            print("   Solutions:")
            print("   1. Make sure you're using an App Password, not your regular Gmail password")
            print("   2. Generate an App Password:")
            print("      - Go to: https://myaccount.google.com/apppasswords")
            print("      - Sign in to your Google Account")
            print("      - Create a new app password for 'Mail'")
            print("      - Copy the 16-character password")
            print("      - Update EMAIL_HOST_PASSWORD in settings.py")
            
        elif "Connection" in str(e) or "timed out" in str(e):
            print("   ⚠️  Connection Error - Cannot reach Gmail's SMTP server")
            print("   Solutions:")
            print("   1. Check your internet connection")
            print("   2. Verify firewall isn't blocking port 465")
            print("   3. Try using TLS on port 587 instead of SSL on port 465")
            
        else:
            print(f"   ⚠️  Unexpected error: {str(e)}")
            print("   Check Django documentation: https://docs.djangoproject.com/en/stable/topics/email/")
    
    print("\n" + "=" * 60)

if __name__ == "__main__":
    test_email_config()
