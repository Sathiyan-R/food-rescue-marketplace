-- Add missing foreign key constraints (skip existing ones)
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fk_claims_user'
  ) THEN
    ALTER TABLE public.claims
    ADD CONSTRAINT fk_claims_user 
    FOREIGN KEY (user_id) 
    REFERENCES public.profiles(user_id) 
    ON DELETE CASCADE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fk_transactions_claim'
  ) THEN
    ALTER TABLE public.transactions
    ADD CONSTRAINT fk_transactions_claim 
    FOREIGN KEY (claim_id) 
    REFERENCES public.claims(id) 
    ON DELETE SET NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fk_transactions_buyer'
  ) THEN
    ALTER TABLE public.transactions
    ADD CONSTRAINT fk_transactions_buyer 
    FOREIGN KEY (buyer_id) 
    REFERENCES public.profiles(user_id) 
    ON DELETE CASCADE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fk_transactions_seller'
  ) THEN
    ALTER TABLE public.transactions
    ADD CONSTRAINT fk_transactions_seller 
    FOREIGN KEY (seller_id) 
    REFERENCES public.profiles(user_id) 
    ON DELETE CASCADE;
  END IF;
END $$;

-- Create storage bucket for images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'food-images', 
  'food-images', 
  true, 
  5242880, 
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/jpg']
)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for food images
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can view food images'
  ) THEN
    CREATE POLICY "Anyone can view food images" 
    ON storage.objects FOR SELECT 
    USING (bucket_id = 'food-images');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE policyname = 'Authenticated users can upload food images'
  ) THEN
    CREATE POLICY "Authenticated users can upload food images" 
    ON storage.objects FOR INSERT 
    WITH CHECK (
      bucket_id = 'food-images' AND 
      auth.role() = 'authenticated'
    );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE policyname = 'Users can update their own food images'
  ) THEN
    CREATE POLICY "Users can update their own food images" 
    ON storage.objects FOR UPDATE 
    USING (
      bucket_id = 'food-images' AND 
      auth.uid()::text = (storage.foldername(name))[1]
    );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE policyname = 'Users can delete their own food images'
  ) THEN
    CREATE POLICY "Users can delete their own food images" 
    ON storage.objects FOR DELETE 
    USING (
      bucket_id = 'food-images' AND 
      auth.uid()::text = (storage.foldername(name))[1]
    );
  END IF;
END $$;

-- Function to remove expired food listings
CREATE OR REPLACE FUNCTION public.remove_expired_food_listings()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.food_listings
  SET status = 'expired'
  WHERE expiry_date < NOW()
  AND status = 'available';
END;
$$;