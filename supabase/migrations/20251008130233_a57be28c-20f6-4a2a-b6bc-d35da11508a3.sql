-- Add age column to profiles table
ALTER TABLE public.profiles
ADD COLUMN age integer;

-- Add comment
COMMENT ON COLUMN public.profiles.age IS 'User age for profile display';