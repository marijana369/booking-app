# Deployment Guide

## Pre-Deployment Checklist

### 1. Update Services in Supabase
Run `supabase-update-services.sql` in your Supabase SQL Editor to replace the sample services with Digital Studio Sessions.

### 2. Verify Environment Variables
Make sure `.env.local` has your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

### 3. Test Locally
```bash
npm run dev
```

Test these routes:
- `/` - Main landing page
- `/book/[serviceId]` - Booking flow
- `/widget` - Embeddable widget
- `/widget/book/[serviceId]` - Widget booking flow
- `/admin/login` - Admin login
- `/admin` - Admin dashboard

## Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Add environment variables in Vercel dashboard:
   - Go to your project → Settings → Environment Variables
   - Add `NEXT_PUBLIC_SUPABASE_URL`
   - Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. Redeploy:
```bash
vercel --prod
```

### Option 2: Deploy via GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

## Embedding in Webflow

Once deployed, add this code to your Webflow page:

### Embed Code
```html
<iframe 
  src="https://YOUR-APP.vercel.app/widget"
  style="width: 100%; min-height: 800px; border: 0; border-radius: 12px;"
  title="Book a Session"
></iframe>
```

### Responsive Embed (Recommended)
```html
<div style="max-width: 900px; margin: 0 auto;">
  <iframe 
    src="https://YOUR-APP.vercel.app/widget"
    style="width: 100%; min-height: 800px; border: 0; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
    title="Book a Session"
  ></iframe>
</div>
```

## Routes Overview

### Public Routes
- `/` - Main landing page with all sessions
- `/book/[serviceId]` - Full booking page
- `/book/success` - Booking confirmation

### Widget Routes (Embeddable)
- `/widget` - Compact session list for embedding
- `/widget/book/[serviceId]` - Widget booking form
- `/widget/success` - Widget success page

### Admin Routes (Protected)
- `/admin/login` - Admin login
- `/admin` - View all bookings (requires auth)

## Post-Deployment

1. **Test the widget**: Visit `https://YOUR-APP.vercel.app/widget`
2. **Create admin user**: Go to Supabase → Authentication → Add User
3. **Test booking flow**: Book a test session
4. **Check admin dashboard**: Login and verify bookings appear

## Custom Domain (Optional)

1. Go to Vercel project → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update iframe src to use your custom domain

## Troubleshooting

**Widget not loading in iframe:**
- Check browser console for errors
- Verify Supabase credentials are set in Vercel
- Ensure RLS policies allow public INSERT on bookings

**Admin can't see bookings:**
- Verify user is created in Supabase Auth
- Check RLS policy allows authenticated SELECT on bookings
- Clear browser cache and try again

**Bookings not saving:**
- Check Supabase logs in Dashboard → Logs
- Verify tables exist and RLS policies are correct
- Check browser console for errors
