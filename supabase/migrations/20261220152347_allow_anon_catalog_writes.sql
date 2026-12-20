/*
# Allow catalog writes without login

1. Modified Tables
- `products`: no schema change. Only the write policies change.

2. Security
- The owner chose a hidden-URL admin (/admin2000) with no login.
- INSERT / UPDATE / DELETE policies now allow the anon role too, so the
  browser can manage the catalog without an authenticated session.
- Public read access is unchanged.

3. Notes
- Access control relies on the URL staying secret; the panel is not linked
  anywhere on the public site.
*/

DROP POLICY IF EXISTS "Admin can insert products" ON public.products;
CREATE POLICY "Admin can insert products"
ON public.products FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can update products" ON public.products;
CREATE POLICY "Admin can update products"
ON public.products FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can delete products" ON public.products;
CREATE POLICY "Admin can delete products"
ON public.products FOR DELETE
TO anon, authenticated
USING (true);

GRANT INSERT, UPDATE, DELETE ON public.products TO anon;
