-- Restore authentication requirement for viewing bookings
-- Run this in your Supabase SQL Editor

-- Drop the public policy
DROP POLICY IF EXISTS "Anyone can view bookings" ON bookings;

-- Restore the authenticated-only policy
CREATE POLICY "Authenticated users can view all bookings" ON bookings
  FOR SELECT USING (auth.role() = 'authenticated');
