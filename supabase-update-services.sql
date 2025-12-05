-- Update services for Digital Studio Sessions
-- Run this in your Supabase SQL Editor

-- Clear existing services
DELETE FROM services;

-- Insert new digital studio services
INSERT INTO services (name, description, duration_minutes, price_text, is_active) VALUES
  ('UX Strategy Session', 'Deep dive into your product, goals, and user flows.', 60, '$120', true),
  ('Website Review & Audit', 'Screen-share audit of your current site with actionable recommendations.', 45, '$90', true),
  ('Implementation Sprint', 'Hands-on session where we work together on your site or product.', 90, '$180', true),
  ('Quick Q&A Call', 'Ask me anything about your website, Webflow, or UX.', 30, '$60', true);
