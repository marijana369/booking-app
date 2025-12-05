# Digital Studio Sessions - Booking System

A modern, embeddable booking system built with Next.js 15, Supabase, and TypeScript. Designed for consultants, designers, and digital professionals to manage 1-on-1 session bookings.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-2-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## ✨ Features

### Public Booking Flow
- Browse available sessions with pricing and duration
- Select date and time for booking
- Fill out booking form with client details
- Instant confirmation with success page

### Embeddable Widget
- Clean, compact design optimized for iframes
- Responsive layout (400-900px width)
- No page chrome or navigation
- Easy integration with Webflow, Framer, or any website

### Admin Dashboard
- Secure authentication with Supabase Auth
- View all bookings in a sortable table
- Filter by status (booked, cancelled, etc.)
- See client details and session information

### Technical Highlights
- **Server Components** for optimal performance
- **Row Level Security** for data protection
- **TypeScript** for type safety
- **Server Actions** for form handling
- **Responsive Design** with Tailwind CSS

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Supabase account
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd booking-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to SQL Editor and run `supabase-schema.sql`
   - Run `supabase-update-services.sql` to add Digital Studio sessions

4. **Configure environment variables**
```bash
# Create .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. **Run development server**
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Main landing page
│   ├── book/
│   │   ├── [serviceId]/page.tsx   # Booking form
│   │   └── success/page.tsx       # Confirmation page
│   ├── widget/                     # Embeddable widget routes
│   │   ├── page.tsx               # Widget session list
│   │   ├── book/[serviceId]/      # Widget booking form
│   │   └── success/               # Widget success page
│   └── admin/
│       ├── login/page.tsx         # Admin login
│       └── page.tsx               # Admin dashboard
├── lib/
│   ├── supabase.ts                # Supabase client (public)
│   ├── supabase-server.ts         # Supabase server client
│   ├── supabase-client.ts         # Supabase browser client
│   └── database.types.ts          # TypeScript types
```

## 🎨 Available Sessions

1. **UX Strategy Session** - 60 min - $120
   - Deep dive into your product, goals, and user flows

2. **Website Review & Audit** - 45 min - $90
   - Screen-share audit with actionable recommendations

3. **Implementation Sprint** - 90 min - $180
   - Hands-on session working together on your product

4. **Quick Q&A Call** - 30 min - $60
   - Ask anything about your website, Webflow, or UX

## 🔌 Embedding the Widget

Add this code to any website (Webflow, Framer, WordPress, etc.):

```html
<iframe 
  src="https://your-app.vercel.app/widget"
  style="width: 100%; min-height: 800px; border: 0; border-radius: 12px;"
  title="Book a Session"
></iframe>
```

### Responsive Container (Recommended)
```html
<div style="max-width: 900px; margin: 0 auto; padding: 20px;">
  <iframe 
    src="https://your-app.vercel.app/widget"
    style="width: 100%; min-height: 800px; border: 0; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
    title="Book a Session"
  ></iframe>
</div>
```

## 🔐 Admin Access

1. **Create admin user in Supabase:**
   - Dashboard → Authentication → Users
   - Click "Add user" → Create new user
   - Save email and password

2. **Login:**
   - Visit `/admin/login`
   - Enter credentials
   - Access dashboard at `/admin`

## 🗄️ Database Schema

### Tables
- **services** - Available sessions with pricing and duration
- **bookings** - Customer bookings with date/time
- **users** - Admin users (managed by Supabase Auth)
- **availability_rules** - Weekly availability schedule
- **blocked_slots** - Specific unavailable dates/times

### Row Level Security
- Public can INSERT bookings
- Public can SELECT active services
- Authenticated users can SELECT all bookings
- Authenticated users can manage services

## 🚢 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the button above
2. Add environment variables
3. Deploy!

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Styling:** Tailwind CSS 4
- **Deployment:** Vercel

## 📝 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Adding New Sessions

1. Go to Supabase SQL Editor
2. Run:
```sql
INSERT INTO services (name, description, duration_minutes, price_text, is_active) 
VALUES ('Session Name', 'Description', 60, '$100', true);
```

### Customizing Styles

All styling uses Tailwind CSS. Main colors:
- Primary: Purple (`purple-600`)
- Background: Gray (`gray-50`)
- Text: Gray (`gray-900`, `gray-600`)

## 🤝 Contributing

This is a portfolio project, but suggestions are welcome!

## 📄 License

MIT License - feel free to use this for your own projects.

## 🙋 Support

For questions or issues, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Supabase
