-- Booking System Database Schema for Supabase
-- Run this in your Supabase SQL Editor

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Services table
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL,
  price_text TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true
);

-- Bookings table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  service_id UUID REFERENCES services(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'booked',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Users table (for admin authentication)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin'
);

-- Availability rules table (recurring weekly schedule)
CREATE TABLE availability_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  weekday INTEGER NOT NULL CHECK (weekday >= 0 AND weekday <= 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true
);

-- Blocked slots table (specific unavailable dates/times)
CREATE TABLE blocked_slots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  reason TEXT
);

-- Create indexes for better query performance
CREATE INDEX idx_bookings_service_id ON bookings(service_id);
CREATE INDEX idx_bookings_date ON bookings(date);
CREATE INDEX idx_bookings_start_time ON bookings(start_time);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_availability_rules_weekday ON availability_rules(weekday);
CREATE INDEX idx_blocked_slots_date ON blocked_slots(date);

-- Enable Row Level Security
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_slots ENABLE ROW LEVEL SECURITY;

-- RLS Policies for services
CREATE POLICY "Public can view active services" ON services
  FOR SELECT USING (is_active = true);

CREATE POLICY "Authenticated users can manage services" ON services
  FOR ALL USING (auth.role() = 'authenticated');

-- RLS Policies for bookings
CREATE POLICY "Public can create bookings" ON bookings
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can view all bookings" ON bookings
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update bookings" ON bookings
  FOR UPDATE USING (auth.role() = 'authenticated');

-- RLS Policies for users
CREATE POLICY "Authenticated users can view users" ON users
  FOR SELECT USING (auth.role() = 'authenticated');

-- RLS Policies for availability_rules
CREATE POLICY "Public can view active availability rules" ON availability_rules
  FOR SELECT USING (is_active = true);

CREATE POLICY "Authenticated users can manage availability rules" ON availability_rules
  FOR ALL USING (auth.role() = 'authenticated');

-- RLS Policies for blocked_slots
CREATE POLICY "Public can view blocked slots" ON blocked_slots
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage blocked slots" ON blocked_slots
  FOR ALL USING (auth.role() = 'authenticated');

-- Insert sample data
INSERT INTO services (name, description, duration_minutes, price_text, is_active) VALUES
  ('Haircut', 'Professional haircut and styling', 30, '$35', true),
  ('Hair Coloring', 'Full hair coloring service', 90, '$120', true),
  ('Massage', 'Relaxing 60-minute massage', 60, '$80', true),
  ('Consultation', 'Initial consultation session', 15, 'Free', true);

-- Insert sample availability rules (Monday-Friday, 9 AM - 5 PM)
INSERT INTO availability_rules (weekday, start_time, end_time, is_active) VALUES
  (1, '09:00:00', '17:00:00', true), -- Monday
  (2, '09:00:00', '17:00:00', true), -- Tuesday
  (3, '09:00:00', '17:00:00', true), -- Wednesday
  (4, '09:00:00', '17:00:00', true), -- Thursday
  (5, '09:00:00', '17:00:00', true); -- Friday

-- Insert sample admin user (you'll need to create this user in Supabase Auth first)
-- INSERT INTO users (email, role) VALUES ('admin@example.com', 'admin');
