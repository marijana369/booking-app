-- Fix RLS policies to allow public read access to bookings
-- Run this in your Supabase SQL Editor

-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "Authenticated users can view all bookings" ON bookings;

-- Create a new policy that allows anyone to view bookings
-- (In production, you'd want to add proper authentication)
CREATE POLICY "Anyone can view bookings" ON bookings
  FOR SELECT USING (true);
