# Contact Form Email Troubleshooting Guide

## Overview
The contact form at `/contact` sends emails to: **goalrealestatemarketingtrading@gmail.com**

## Quick Test

Run this command to test your email configuration:

```bash
cd /home/code/Desktop/real-estate-platform/server
python test_email.py
```

This will:
- Show your current email settings
- Attempt to send a test email
- Provide specific troubleshooting tips if it fails

## Common Issues & Solutions

### 1. Authentication Error (535 Username and Password not accepted)

**Problem:** Gmail is rejecting your credentials

**Solution:**
1. You MUST use a Gmail App Password, not your regular password
2. Generate an App Password:
   - Go to: https://myaccount.google.com/apppasswords
   - Sign in to goalrealestatemarketingtrading@gmail.com
   - Click "Select app" → Choose "Mail"
   - Click "Select device" → Choose "Other" → Type "Django"
   - Click "Generate"
   - Copy the 16-character password (no spaces)
3. Update `server/config/settings.py`:
   ```python
   EMAIL_HOST_PASSWORD = 'your-16-char-app-password'
   ```

### 2. Connection Timeout or SSL Error

**Problem:** Cannot connect to Gmail's SMTP server

**Solution A - Try TLS instead of SSL:**
1. Edit `server/config/settings.py`
2. Comment out the SSL settings:
   ```python
   # EMAIL_PORT = 465
   # EMAIL_USE_SSL = True
   # EMAIL_USE_TLS = False
   ```
3. Uncomment the TLS settings:
   ```python
   EMAIL_PORT = 587
   EMAIL_USE_SSL = False
   EMAIL_USE_TLS = True
   ```

**Solution B - Check firewall:**
- Make sure ports 465 (SSL) or 587 (TLS) are not blocked
- Try disabling firewall temporarily to test

### 3. "Less Secure Apps" Error

**Problem:** Gmail blocking access from Django

**Solution:**
- Google has deprecated "Less Secure Apps" access
- You MUST use an App Password (see solution #1)
- Regular passwords no longer work with SMTP

### 4. Email Sent but Not Received

**Problem:** No error but email doesn't arrive

**Check:**
1. Spam/Junk folder in goalrealestatemarketingtrading@gmail.com
2. Gmail's "All Mail" folder
3. Check if email was actually sent:
   - Look for "✅ Email sent successfully!" in server console
   - Check the Django server logs

### 5. Frontend Shows "Failed to send message"

**Problem:** Contact form returns error

**Debug Steps:**
1. Open browser developer console (F12)
2. Go to Network tab
3. Submit the contact form
4. Click on the `contact` request
5. Check the Response tab for the actual error message

**Also check Django server console for detailed error logs**

## Testing the Contact Form

### Method 1: Use the Web Interface
1. Start the Django server:
   ```bash
   cd /home/code/Desktop/real-estate-platform/server
   python manage.py runserver
   ```

2. Start the Next.js frontend:
   ```bash
   cd /home/code/Desktop/real-estate-platform/client
   npm run dev
   ```

3. Go to: http://localhost:3000/contact
4. Fill out and submit the form
5. Watch the Django server console for logs

### Method 2: Use curl (Direct API Test)
```bash
curl -X POST http://localhost:8000/api/listings/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "This is a test message",
    "listing": "General Inquiry",
    "listing_id": 0
  }'
```

**Expected Success Response:**
```json
{
  "success": "Message sent successfully",
  "contact_id": 123
}
```

**Expected Error Response:**
```json
{
  "error": "Failed to process contact form: [specific error message]"
}
```

## Monitoring Email Sending

When the contact form is submitted, you should see this in the Django console:

```
============================================================
📧 Contact Form Submission
============================================================
Name: John Doe
Email: john@example.com
Subject: Property Inquiry
============================================================

✅ Contact saved to database (ID: 5)
📤 Attempting to send email...
✅ Email sent successfully! (Result: 1)
```

If email fails, you'll see:
```
❌ Email failed: SMTPAuthenticationError: 535-5.7.8 Username and Password not accepted
```

## Current Configuration

**Email Settings** (in `server/config/settings.py`):
- Backend: SMTP
- Host: smtp.gmail.com
- Port: 465 (SSL) or 587 (TLS)
- From: goalrealestatemarketingtrading@gmail.com
- To: goalrealestatemarketingtrading@gmail.com

**API Endpoint:**
- URL: `POST /api/listings/contact`
- Frontend calls this from: `client/src/app/contact/page.tsx`

## Still Having Issues?

1. Run the test script: `python test_email.py`
2. Check the exact error message
3. Verify your App Password is correct
4. Try switching between SSL (port 465) and TLS (port 587)
5. Check Gmail account settings for any security blocks
6. Ensure 2-Step Verification is enabled on the Gmail account

## Alternative: Use Console Backend for Testing

If you just want to test the form without actually sending emails:

1. Edit `server/config/settings.py`:
   ```python
   EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'
   ```

2. Emails will be printed to the Django console instead of being sent
3. Useful for development/testing

Remember to change it back to SMTP for production!
