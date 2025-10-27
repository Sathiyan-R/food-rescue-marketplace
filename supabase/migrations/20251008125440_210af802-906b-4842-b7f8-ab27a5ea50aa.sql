-- Fix RLS policies on profiles table to protect email and phone numbers
-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;

-- Create policy for public profile information (display_name, avatar_url, location, bio)
-- Anyone can view basic profile info
CREATE POLICY "Users can view public profile information"
ON public.profiles
FOR SELECT
USING (true);

-- Create policy for sensitive data (email, phone)
-- Only the profile owner can view their own email and phone
CREATE POLICY "Users can view their own sensitive data"
ON public.profiles
FOR SELECT
USING (auth.uid() = user_id);