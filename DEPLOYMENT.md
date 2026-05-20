# Deployment Guide

## Backend (Render.com / Railway)

1. **Push to GitHub**: Create a repository and push your code.
2. **Create Web Service**:
   - Link your repo.
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port 10000` (Render default port)
   - **Environment Variables**: Add `GOOGLE_MAPS_API_KEY`.

## Frontend (Vercel / Netlify)

1. **Import Project**: Link your GitHub repo.
2. **Settings**:
   - Root Directory: `frontend`
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - **Environment Variables**: Add `VITE_GOOGLE_MAPS_API_KEY`.
3. **Deploy**: Click Deploy.

## Notes
- You may need to update the `backend/app/main.py` CORS origins to allow your Vercel/Netlify domain instead of just `*` (though `*` works for public APIs).
- Ensure your Google Maps API Key has restrictions set to your deployment domains for security.
