#!/bin/bash

echo "=========================================="
echo "Contact Form Email Setup Verification"
echo "=========================================="
echo ""

# Check if we're in the right directory
if [ ! -f "manage.py" ]; then
    echo "❌ Error: Please run this script from the server directory"
    echo "   cd /home/code/Desktop/real-estate-platform/server"
    exit 1
fi

echo "✅ Found Django project"
echo ""

# Run the email test
echo "Running email configuration test..."
echo "=========================================="
python test_email.py

echo ""
echo "=========================================="
echo "Next Steps:"
echo "=========================================="
echo ""
echo "1. If the test passed:"
echo "   - Your email is configured correctly!"
echo "   - The contact form should work"
echo ""
echo "2. If the test failed:"
echo "   - Read the error message above"
echo "   - Check EMAIL_TROUBLESHOOTING.md for solutions"
echo "   - Most common issue: Need to generate Gmail App Password"
echo ""
echo "3. To test the contact form:"
echo "   Terminal 1: python manage.py runserver"
echo "   Terminal 2: cd ../client && npm run dev"
echo "   Browser: http://localhost:3000/contact"
echo ""
echo "=========================================="
