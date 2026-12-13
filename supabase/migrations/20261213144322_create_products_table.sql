/*
# Create products table for the shop catalog

1. New Tables
- `products`: one row per gourmandise sold in the boutique.
  - `id` (uuid, primary key)
  - `name` (text, not null) — display name of the product.
  - `category` (text, not null) — catalog category (e.g. "Beldi", "Cake").
  - `description` (text, not null, default '') — short description shown in the shop list.
  - `price` (numeric, nullable) — standard price in MAD; null means "price to confirm".
  - `mini_price` (numeric, nullable) — optional smaller-format price.
  - `available` (boolean, not null, default true) — when false the product shows as unavailable on the website.
  - `sort_order` (integer, not null, default 0) — display order within a category.
  - `created_at` / `updated_at` (timestamptz).

2. Security
- Enable RLS on `products`.
- Public read (anon + authenticated SELECT): the shop and admin panel both load the catalog from the browser.
- Write policies (INSERT / UPDATE / DELETE) restricted TO authenticated only: only the signed-in admin account can modify products.
- Grant SELECT to anon + authenticated, and INSERT/UPDATE/DELETE to authenticated only.
- No user_id column: single-owner shop, auth is only used as an admin gate.

3. Notes
- The catalog is seeded from the frontend by the owner (add products in the admin panel); no seed data here.
*/

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  description text NOT NULL DEFAULT '',
  price numeric(10,2),
  mini_price numeric(10,2),
  available boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.products TO authenticated;

DROP POLICY IF EXISTS "Public can read products" ON public.products;
CREATE POLICY "Public can read products"
ON public.products FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Admin can insert products" ON public.products;
CREATE POLICY "Admin can insert products"
ON public.products FOR INSERT
TO authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can update products" ON public.products;
CREATE POLICY "Admin can update products"
ON public.products FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can delete products" ON public.products;
CREATE POLICY "Admin can delete products"
ON public.products FOR DELETE
TO authenticated
USING (true);
