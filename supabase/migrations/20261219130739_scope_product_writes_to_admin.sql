/*
# Restrict product writes to the admin account

1. Modified Tables
- `products`: no schema change. Only the row level security write policies change.

2. Security
- Previously any signed-in user could insert/update/delete products.
- Now the INSERT / UPDATE / DELETE policies require the signed-in user's email
  to equal the single admin address (admin@crokit.app), enforced by the database.
- Public read access is unchanged: everyone can still browse the catalog.
*/

DROP POLICY IF EXISTS "Admin can insert products" ON public.products;
CREATE POLICY "Admin can insert products"
ON public.products FOR INSERT
TO authenticated
WITH CHECK (auth.email() = 'admin@crokit.app');

DROP POLICY IF EXISTS "Admin can update products" ON public.products;
CREATE POLICY "Admin can update products"
ON public.products FOR UPDATE
TO authenticated
USING (auth.email() = 'admin@crokit.app')
WITH CHECK (auth.email() = 'admin@crokit.app');

DROP POLICY IF EXISTS "Admin can delete products" ON public.products;
CREATE POLICY "Admin can delete products"
ON public.products FOR DELETE
TO authenticated
USING (auth.email() = 'admin@crokit.app');
