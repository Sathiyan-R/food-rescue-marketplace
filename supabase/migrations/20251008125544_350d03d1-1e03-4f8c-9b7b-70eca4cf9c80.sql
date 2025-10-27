-- Simplest and most effective fix:
-- Drop all existing SELECT policies and the view
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Others can view public profile fields" ON public.profiles;
DROP VIEW IF EXISTS public.public_profiles;

-- Create a single policy: only authenticated users can query profiles
-- This prevents anonymous harvesting of email addresses
CREATE POLICY "Authenticated users can query profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (true);

-- Note: Application code should be responsible for not exposing
-- email/phone in public contexts. The database now at least requires authentication.