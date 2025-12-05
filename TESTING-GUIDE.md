# Testing Guide

Follow these steps to test your booking system before deployment.

## Prerequisites

1. **Install dependencies**
```bash
npm install
```

2. **Update Supabase services**
   - Go to Supabase SQL Editor
   - Run `supabase-update-services.sql`
   - Verify 4 sessions exist in Table Editor

3. **Create admin user**
   - Supabase Dashboard → Authentication → Users
   - Click "Add user"
   - Email: `admin@test.com`
   - Password: `admin123` (or your choice)

4. **Start dev server**
```bash
npm run dev
```

## Test Sequence

### 1. Home Page (`/`)

**Expected:**
- Page loads without errors
- Shows "Digital Studio Sessions" header
- Displays 4 sessions:
  - UX Strategy Session - $120
  - Website Review & Audit - $90
  - Implementation Sprint - $180
  - Quick Q&A Call - $60
- Each card shows duration and price
- "Book Session" buttons are visible

**Test:**
- [ ] Page loads
- [ ] All 4 sessions display
- [ ] Hover effects work on cards
- [ ] Responsive on mobile (resize browser)

### 2. Booking Flow (`/book/[serviceId]`)

**Test Steps:**
1. Click "Book Session" on any service
2. Verify service details display correctly
3. Fill out the form:
   - Date: Tomorrow's date
   - Time: 2:00 PM
   - Name: Test User
   - Email: test@example.com
   - Message: This is a test booking
4. Click "Confirm Booking"

**Expected:**
- [ ] Service name and price display
- [ ] Form fields are styled correctly
- [ ] Date picker shows future dates only
- [ ] Summary box shows session details
- [ ] Form submits successfully
- [ ] Redirects to success page

### 3. Success Page (`/book/success`)

**Expected:**
- [ ] Green checkmark icon displays
- [ ] "Session Booked!" message shows
- [ ] Two buttons present:
  - "Back to Home"
  - "Book Another Session"
- [ ] Both buttons work

### 4. Verify Booking in Supabase

**Check:**
1. Go to Supabase → Table Editor → bookings
2. Find your test booking
3. Verify all fields are correct:
   - [ ] service_id matches
   - [ ] date is correct
   - [ ] start_time is correct
   - [ ] end_time = start_time + duration
   - [ ] client_name is correct
   - [ ] client_email is correct
   - [ ] message is saved
   - [ ] status = 'booked'

### 5. Widget Home (`/widget`)

**Expected:**
- [ ] Clean, compact layout
- [ ] "Book a Session" header
- [ ] All 4 sessions in list format
- [ ] Each session is clickable
- [ ] No extra navigation or chrome
- [ ] Looks good at 400px width

**Test:**
1. Visit `/widget`
2. Resize browser to 400px width
3. Resize to 900px width
4. Click on a session

### 6. Widget Booking (`/widget/book/[serviceId]`)

**Test Steps:**
1. From widget home, click a session
2. Fill out booking form
3. Submit

**Expected:**
- [ ] Form displays correctly
- [ ] "Back to sessions" link works
- [ ] Form submits successfully
- [ ] Redirects to widget success page

### 7. Widget Success (`/widget/success`)

**Expected:**
- [ ] Success message displays
- [ ] "Book Another Session" button works
- [ ] Returns to widget home

### 8. Widget Demo (`/widget-demo`)

**Expected:**
- [ ] Page loads with embed code
- [ ] Widget displays in iframe
- [ ] Mobile preview (400px) works
- [ ] Tablet preview (600px) works
- [ ] Can interact with widget in iframe

**Test:**
- [ ] Scroll through demo page
- [ ] Copy embed code
- [ ] Click through widget in iframe
- [ ] Test booking flow in iframe

### 9. Admin Login (`/admin/login`)

**Test Steps:**
1. Visit `/admin/login`
2. Enter admin credentials
3. Click "Login"

**Expected:**
- [ ] Login form displays
- [ ] Email and password fields work
- [ ] Submit button works
- [ ] Redirects to admin dashboard on success
- [ ] Shows error for wrong credentials

### 10. Admin Dashboard (`/admin`)

**Expected:**
- [ ] Shows "Admin Dashboard" header
- [ ] Displays logged-in email
- [ ] Logout button present
- [ ] Table shows all bookings
- [ ] Bookings sorted by date (newest first)
- [ ] Status badges are colored correctly
- [ ] Total count displays

**Test:**
- [ ] Dashboard loads
- [ ] See your test bookings
- [ ] Table is readable
- [ ] Zebra rows work
- [ ] Click logout

### 11. Admin Protection

**Test:**
1. Logout from admin
2. Try to visit `/admin` directly

**Expected:**
- [ ] Redirects to `/admin/login`
- [ ] Cannot access dashboard without auth

### 12. API Test (`/api/test`)

**Test:**
Visit `/api/test` in browser

**Expected:**
```json
{
  "data": [
    {
      "id": "...",
      "name": "UX Strategy Session",
      ...
    }
  ]
}
```

**Check:**
- [ ] Returns JSON
- [ ] Contains service data
- [ ] No errors

## Responsive Testing

### Mobile (375px)
- [ ] Home page: Cards stack vertically
- [ ] Booking form: Inputs full width
- [ ] Widget: Compact layout works
- [ ] Admin: Table scrolls horizontally

### Tablet (768px)
- [ ] Home page: 2 columns
- [ ] Booking form: 2-column date/time
- [ ] Widget: Comfortable spacing
- [ ] Admin: Table fits

### Desktop (1440px)
- [ ] Home page: 2-3 columns
- [ ] Booking form: Centered, max-width
- [ ] Widget: Optimal layout
- [ ] Admin: Full table visible

## Browser Testing

Test in:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## Error Testing

### 1. Invalid Service ID
Visit `/book/invalid-id`

**Expected:**
- [ ] Shows "Session Not Found" error
- [ ] Displays troubleshooting tips
- [ ] "Back to Home" button works

### 2. Missing Form Fields
Try to submit booking form without filling required fields

**Expected:**
- [ ] Browser validation prevents submit
- [ ] Required fields highlighted

### 3. Wrong Admin Credentials
Try to login with wrong password

**Expected:**
- [ ] Shows error message
- [ ] Doesn't redirect
- [ ] Can try again

## Performance Testing

### Build Test
```bash
npm run build
```

**Expected:**
- [ ] Build completes without errors
- [ ] No TypeScript errors
- [ ] No warnings (or only minor ones)

### Lighthouse Test
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Run audit on `/`

**Target Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

## Final Checks

- [ ] No console errors on any page
- [ ] All links work
- [ ] All forms submit
- [ ] All images load (if any)
- [ ] Favicon displays
- [ ] Page titles are correct
- [ ] Meta descriptions present

## Common Issues

### "Module not found: @supabase/ssr"
**Fix:** Run `npm install`

### "Service not found" on all pages
**Fix:** 
1. Check `.env.local` has correct credentials
2. Run `supabase-update-services.sql`
3. Restart dev server

### Admin can't see bookings
**Fix:**
1. Verify you're logged in
2. Check RLS policy in Supabase
3. Run `supabase-restore-auth-rls.sql`

### Widget not loading in iframe
**Fix:**
1. Check URL is correct
2. Verify app is running
3. Check browser console

## Success Criteria

All tests pass when:
- ✅ All pages load without errors
- ✅ Booking flow works end-to-end
- ✅ Widget works in iframe
- ✅ Admin can login and view bookings
- ✅ Responsive on all screen sizes
- ✅ No TypeScript errors
- ✅ Build succeeds

## Ready for Deployment!

Once all tests pass, you're ready to deploy to Vercel.

See `DEPLOYMENT.md` for deployment instructions.

---

**Pro Tip**: Test everything twice - once in development, once in production after deployment!
