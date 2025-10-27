-- Add proper foreign key relationships for all tables

-- 1. Add foreign keys for food_listings
ALTER TABLE public.food_listings
ADD CONSTRAINT fk_food_listings_user
FOREIGN KEY (user_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;

-- 2. Add foreign keys for claims
ALTER TABLE public.claims
ADD CONSTRAINT fk_claims_user
FOREIGN KEY (user_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;

ALTER TABLE public.claims
ADD CONSTRAINT fk_claims_food_listing
FOREIGN KEY (food_listing_id) REFERENCES public.food_listings(id) ON DELETE CASCADE;

-- 3. Add claim_id to transactions to link transactions to claims
ALTER TABLE public.transactions
ADD COLUMN claim_id UUID REFERENCES public.claims(id) ON DELETE SET NULL;

-- 4. Add foreign keys for transactions
ALTER TABLE public.transactions
ADD CONSTRAINT fk_transactions_buyer
FOREIGN KEY (buyer_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;

ALTER TABLE public.transactions
ADD CONSTRAINT fk_transactions_seller
FOREIGN KEY (seller_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;

ALTER TABLE public.transactions
ADD CONSTRAINT fk_transactions_food_listing
FOREIGN KEY (food_listing_id) REFERENCES public.food_listings(id) ON DELETE CASCADE;

-- 5. Add profit calculation columns to transactions
ALTER TABLE public.transactions
ADD COLUMN seller_profit NUMERIC GENERATED ALWAYS AS (amount - platform_fee) STORED;

-- 6. Add index for claim_id in transactions for better query performance
CREATE INDEX idx_transactions_claim_id ON public.transactions(claim_id);

-- 7. Add indexes for foreign keys to improve query performance
CREATE INDEX idx_food_listings_user_id ON public.food_listings(user_id);
CREATE INDEX idx_claims_user_id ON public.claims(user_id);
CREATE INDEX idx_claims_food_listing_id ON public.claims(food_listing_id);
CREATE INDEX idx_transactions_buyer_id ON public.transactions(buyer_id);
CREATE INDEX idx_transactions_seller_id ON public.transactions(seller_id);
CREATE INDEX idx_transactions_food_listing_id ON public.transactions(food_listing_id);