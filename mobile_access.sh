#!/bin/bash

# Find the local IP address
LOCAL_IP=$(hostname -I | awk '{print $1}')

if [ -z "$LOCAL_IP" ]; then
    echo "Could not automatically determine your IP address."
    echo "Please find it manually (run 'hostname -I' on Linux/Mac or 'ipconfig' on Windows)."
    exit 1
fi

echo "--------------------------------------------------"
echo "🚀 Mobile Access Helper"
echo "--------------------------------------------------"
echo "Your computer's local IP address is: $LOCAL_IP"
echo ""
echo "1. Update your client/.env.local file to:"
echo "   NEXT_PUBLIC_API_URL=http://$LOCAL_IP:8000"
echo ""
echo "2. Run this command to start the BACKEND:"
echo "   python manage.py runserver 0.0.0.0:8000"
echo ""
echo "3. Run this command to start the FRONTEND:"
echo "   npm run dev -- -H 0.0.0.0"
echo ""
echo "4. On your phone, open the browser and go to:"
echo "   http://$LOCAL_IP:3000"
echo "--------------------------------------------------"
