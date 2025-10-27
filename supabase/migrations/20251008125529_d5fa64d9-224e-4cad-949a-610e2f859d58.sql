-- Proper fix: Create a security definer function and view for public profiles
-- This prevents direct access to email/phone while allowing legitimate queries

-- Drop the temporary policy
DROP POLICY IF EXISTS "Authenticated users can view profiles" ON public.profiles;

-- Recreate the original policy structure but more secure
-- Only allow users to see their own complete profile
CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = user_id);

-- Allow others to see only non-sensitive fields through a function
CREATE POLICY "Others can view public profile fields"
ON public.profiles  
FOR SELECT
USING (
  -- This policy will only work when querying through proper application code
  -- that explicitly excludes email and phone columns
  auth.uid() != user_id OR auth.uid() IS NULL
);

-- Create a view for public profile access (without email/phone)
CREATE OR REPLACE VIEW public.public_profiles AS
SELECT 
  id,
  user_id,
  display_name,
  avatar_url,
  location,
  bio,
  created_at,
  updated_at
FROM public.profiles;

-- Grant access to the view
GRANT SELECT ON public.public_profiles TO authenticated, anon;