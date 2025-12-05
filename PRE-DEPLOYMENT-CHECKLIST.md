# Pre-Deployment Checklist

Use this checklist before deploying to Vercel.

## ✅ Database Setup

- [ ] Supabase project created
- [ ] Run `supabase-schema.sql` in SQL Editor
- [ ] Run `supabase-update-services.sql` to add Digital Studio sessions
- [ ] Verify 4 services exist in Supabase Table Editor
- [ ] RLS policies are enabled and working

## ✅ Environment Variables

- [ ] `.env.local` exists with correct values
- [ ] `NEXT_PUBLIC_SUPABASE_URL` is set
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` is set
- [ ] Test API connection at `/api/test`

## ✅ Local Testing

### Public Routes
- [ ] `/` - Landing page loads with 4 sessions
- [ ] `/book/[serviceId]` - Booking form works
- [ ] `/book/success` - Success page displays
- [ ] Can complete a full booking flow
- [ ] Booking appears in Supabase

### Widget Routes
- [ ] `/widget` - Widget session list loads
- [ ] `/widget/book/[serviceId]` - Widget booking form works
- [ ] `/widget/success` - Widget success page displays
- [ ] `/widget-demo` - Demo page shows widget in iframe
- [ ] Widget is responsive (test at 400px, 600px, 900px)

### Admin Routes
- [ ] Created admin user in Supabase Auth
- [ ] `/admin/login` - Can login with admin credentials
- [ ] `/admin` - Dashboard shows bookings
- [ ] Logout button works
- [ ] Redirects to login when not authenticated

## ✅ Code Quality

- [ ] No TypeScript errors (`npm run build`)
- [ ] No console errors in browser
- [ ] All forms validate properly
- [ ] Error states display correctly
- [ ] Loading states work

## ✅ Content & Branding

- [ ] All text refers to "sessions" not "services"
- [ ] "Digital Studio Sessions" branding is consistent
- [ ] Session descriptions are accurate
- [ ] Pricing is correct
- [ ] Duration times are correct

## ✅ UI/UX Polish

- [ ] All pages use consistent purple accent color
- [ ] Hover states work on all interactive elements
- [ ] Forms have proper focus states
- [ ] Spacing is consistent across pages
- [ ] Typography hierarchy is clear
- [ ] Mobile responsive on all pages

## ✅ Security

- [ ] RLS policies prevent unauthorized access
- [ ] Admin routes require authentication
- [ ] Public can only INSERT bookings
- [ ] No sensitive data exposed in client
- [ ] Environment variables not committed to git

## ✅ Performance

- [ ] Images optimized (if any)
- [ ] No unnecessary client components
- [ ] Server components used where possible
- [ ] Build completes without warnings

## ✅ Documentation

- [ ] README.md is complete
- [ ] DEPLOYMENT.md has clear instructions
- [ ] SQL files are documented
- [ ] Embed code is provided

## 🚀 Ready to Deploy!

Once all items are checked:

1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel
4. Deploy!
5. Test production deployment
6. Update embed code with production URL

## 📝 Post-Deployment

- [ ] Test production URL
- [ ] Test widget embed in Webflow/test site
- [ ] Create admin user in production (if different from dev)
- [ ] Test booking flow in production
- [ ] Verify emails are sent (if configured)
- [ ] Check Supabase logs for errors
- [ ] Monitor first few bookings

## 🎉 Launch

- [ ] Add to portfolio
- [ ] Share on social media
- [ ] Document in case studies
- [ ] Collect feedback

---

**Note:** Keep this checklist for future updates and deployments!
