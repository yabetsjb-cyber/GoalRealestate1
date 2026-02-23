# Deployment Guide

This guide provides instructions for deploying the Goal Real Estate platform, consisting of a Django backend and a Next.js frontend.

## 1. Backend Deployment (Railway)

The backend is configured to be deployed on [Railway](https://railway.app/).

### Prerequisites
- A Railway account.
- A GitHub repository containing the project.
- A Cloudinary account (for media storage).
- A Gmail account with an App Password (for email functionality).

### Deployment Steps
1. **Create a New Project on Railway**: Select "Deploy from GitHub repo" and choose your repository.
2. **Configure Environment Variables**: In the Railway dashboard, navigate to "Variables" and add the following:
   - `DEBUG`: `False`
   - `SECRET_KEY`: (A long, random string)
   - `ALLOWED_HOSTS`: `your-backend.up.railway.app` (Railway will provide this)
   - `DATABASE_URL`: (Railway will automatically provide this if you add a PostgreSQL plugin)
   - `CORS_ALLOWED_ORIGINS`: `https://your-frontend.vercel.app`
   - `CLOUDINARY_CLOUD_NAME`: (From Cloudinary dashboard)
   - `CLOUDINARY_API_KEY`: (From Cloudinary dashboard)
   - `CLOUDINARY_API_SECRET`: (From Cloudinary dashboard)
   - `EMAIL_HOST_PASSWORD`: (Your Gmail App Password)
3. **Automatic Deployment**: Railway will detect the `railway.json` and `Procfile` in the root directory and build the project using the `start.sh` script.

> [!IMPORTANT]
> **Environment Variables are Required**:
> - You **must** set `SECRET_KEY` in the Railway dashboard.
> - You **must** add a PostgreSQL database to your Railway project to get the `DATABASE_URL` automatically.
> - **CORS**: Ensure `CORS_ALLOWED_ORIGINS` includes the full URL (e.g., `https://your-frontend.vercel.app`).
> - **Cloudinary**: Ensure `CLOUDINARY_CLOUD_NAME` is exactly your Cloudinary "Cloud Name" and NOT a rule name or placeholder.
> - Ensure `DEBUG` is set to `False` for production.

---

## 2. Frontend Deployment (Vercel)

The frontend is optimized for deployment on [Vercel](https://vercel.com/).

### Prerequisites
- A Vercel account.
- The GitHub repository containing the project.

### Deployment Steps
1. **Import Project to Vercel**: Select your repository.
2. **Set Root Directory**: Point the root directory to the `client/` folder.
3. **Configure Environment Variables**: Add the following:
   - `NEXT_PUBLIC_API_URL`: `https://your-backend.up.railway.app` (The URL of your deployed Railway backend)
4. **Deploy**: Vercel will automatically build and deploy the Next.js application.

---

## 3. Post-Deployment Verification
- Ensure the frontend can fetch listings from the backend.
- Verify that images (stored in Cloudinary) are displaying correctly.
- Test the contact form to ensure emails are being sent.
- Check the admin panel at `https://your-backend.up.railway.app/admin/` to manage properties.

---

## 4. Setting a Custom Admin (Superuser)

To create your own admin account automatically without using the terminal:

1. **Open Railway Dashboard**: Go to your project.
2. **Select Backend Service**: Click on your Django service.
3. **Configure Variables**: Go to the **"Variables"** tab and add:
   - `ADMIN_USERNAME`: Your desired username (e.g., `yabets`).
   - `ADMIN_EMAIL`: Your email address.
   - `ADMIN_PASSWORD`: A secure password.
4. **Deploy**: Railway will automatically detect these and create the account on the next successful deployment.

Once created, you can log in at `https://your-backend.up.railway.app/admin/`.
