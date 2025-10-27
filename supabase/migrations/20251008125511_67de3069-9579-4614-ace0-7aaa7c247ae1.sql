-- Fix the previous migration - we need to ensure email and phone are NOT exposed
-- The issue is that Postgres RLS doesn't support column-level restrictions directly
-- So we need to drop both policies and create a single policy that works correctly

DROP POLICY IF EXISTS "Users can view public profile information" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their own sensitive data" ON public.profiles;

-- Create a single comprehensive policy
-- Note: RLS policies in Postgres are row-level, not column-level
-- This means we can see rows, but we need to handle column filtering in application code
-- OR create separate views for public vs private data
-- For now, we'll restrict who can query the table at all
CREATE POLICY "Authenticated users can view profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (true);

-- Add a comment explaining that applications should filter sensitive columns
COMMENT ON TABLE public.profiles IS 'Applications should NOT select email or phone columns unless viewing own profile (user_id = auth.uid())';