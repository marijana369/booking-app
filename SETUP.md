# Booking System Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the database to be ready
3. Go to **SQL Editor** in your Supabase dashboard
4. Copy and paste the contents of `supabase-schema.sql` and run it
   - This creates the `services` and `bookings` tables
   - Sets up Row Level Security policies
   - Inserts sample services

### 3. Configure Environment Variables

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy your **Project URL** and **anon/public key**
3. Update `.env.local` with your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run the Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx           # Landing page
│   ├── booking/
│   │   └── page.tsx       # Public booking flow
│   └── admin/
│       └── page.tsx       # Admin dashboard
├── lib/
│   ├── supabase.ts        # Supabase client
│   └── database.types.ts  # TypeScript types
```

## 🎯 Features

### Public Booking Flow
- Browse available services
- Select date and time
- Fill booking form
- Instant confirmation

### Admin Dashboard
- View all bookings
- Separate upcoming/past bookings
- Simple password protection (demo: `admin123`)

## 🔐 Security Notes

**Current Setup (MVP):**
- Admin uses simple password check (sessionStorage)
- Row Level Security enabled on Supabase
- Public can only INSERT bookings and SELECT services

**For Production:**
1. Replace admin password with Supabase Auth:
   ```typescript
   const { data: { user } } = await supabase.auth.getUser();
   ```
2. Add proper authentication flow
3. Update RLS policies to check `auth.uid()`
4. Add email notifications
5. Add booking conflict prevention

## 🗄️ Database Schema

### Services Table
- `id` (UUID, primary key)
- `name` (text)
- `description` (text)
- `duration_minutes` (integer)
- `price` (decimal)
- `created_at` (timestamp)

### Bookings Table
- `id` (UUID, primary key)
- `service_id` (UUID, foreign key)
- `customer_name` (text)
- `customer_email` (text)
- `booking_date` (date)
- `booking_time` (time)
- `message` (text, optional)
- `status` (text, default: 'pending')
- `created_at` (timestamp)

## 🎨 Customization

### Add More Services
Run in Supabase SQL Editor:
```sql
INSERT INTO services (name, description, duration_minutes, price) 
VALUES ('New Service', 'Description here', 45, 50.00);
```

### Modify Time Slots
Edit `src/app/booking/page.tsx` → `DateTimeSelection` component:
```typescript
const timeSlots = ['09:00', '10:00', ...]; // Customize here
```

### Change Styling
All components use Tailwind CSS classes - modify directly in the components.

## 🐛 Troubleshooting

**"Failed to create booking"**
- Check your `.env.local` has correct Supabase credentials
- Verify RLS policies are set up correctly
- Check browser console for detailed errors

**Services not loading**
- Ensure you ran the SQL schema
- Check Supabase dashboard → Table Editor to verify data exists

**Admin page not working**
- Demo password is `admin123`
- For production, implement proper Supabase Auth

## 📝 Next Steps

1. Add email notifications (Supabase Edge Functions + Resend)
2. Implement proper authentication (Supabase Auth)
3. Add booking conflict prevention
4. Add calendar view for admin
5. Allow admin to update booking status
6. Add customer booking management (view/cancel)
7. Implement payment integration (Stripe)

## 🤝 Need Help?

Check the Supabase docs: https://supabase.com/docs
