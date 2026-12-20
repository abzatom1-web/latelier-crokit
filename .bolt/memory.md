# Project memory

## Product intent & audience

- French-language site for a Moroccan pastry/tea business (story section, shop with cart, "Créations" gallery).
- Core conversion flow: customers add items to cart, then send the order via WhatsApp to the owner's phone (Moroccan number, stored in international format +212 6 75 00 29 08 — omit leading 0).
- Audience: French-speaking customers browsing an artisanal Moroccan pastry brand.

## Brand personality & voice

- Artisanal, warm, Moroccan heritage feel; French copy with occasional Moroccan terms.
- Copy should be typo-free French; typos were previously fixed in the story section ("amandes effilées", "autour d'un thé").

## Visual design & UX direction

- Palette: cream, dark, bordeaux, with gold accents; brand gold used for dividers/details.
- Section transitions: gold divider that draws from center outward with a pulsing glowing diamond; its tone adapts (cream/dark/bordeaux) to adjacent sections.
- Creations gallery: hover reveals description via smooth fade with no layout shift (avoid hover-induced layout jumps).
- Cart drawer: modal-style — locks background scroll while open, closes on Escape key.
- Unavailable products: grayed out with a red "Indisponible" badge, crossed-out price, "Momentanément épuisé" note, and a disabled "Épuisé" button (also grayed rows in admin list). Never hide them silently.
- Main-page product display (refined): card-style rows; before adding, a single "Ajouter" button; once in cart, the row turns gold-tinted with a small quantity badge ("×2") and a +/− counter. Avoid a confusing multi-part counter before anything is added.
- Main page has large animated snowflakes (~20–40px): drifting down with side-to-side sway, slow spin, soft glow so they read on both light and dark sections.
- Verify nav anchor targets actually correspond to rendered sections (a "Créations" section previously existed in code but was never rendered).

## Decisions, constraints & rationale

- WhatsApp ordering is automatic: opening the message auto-addresses the owner's number with full item list, quantities, and total pre-filled; number stored in international format.
- Admin panel lives at the hidden route `/admin2000`. Scope: products/catalog management (add products, toggle availability); catalog is database-backed (Supabase) so the shop updates automatically. Order flow stays WhatsApp-based.
- Admin has **no login** (per user request — email/password auth was removed). Opening `/admin2000` goes straight to the panel; database rules allow unauthenticated access. Security relies solely on URL secrecy — user was warned not to share the link. If protection is wanted later, login can be re-added.
- When database connection settings are missing, the admin panel shows a clear message instead of failing silently (a previous bug caused a blank response).
- Deployment constraint: on Vercel, `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` must be set in project environment variables (values in the project's `.env`); otherwise the admin panel and database-backed catalog fail. Never hardcode credentials or keys in source or config.
- UI must clearly reflect unavailability both on the storefront and in the admin list.

## Open questions & assumptions

- Assumes 0675002908 is a Moroccan mobile number (+212 country code); user should verify the message lands correctly.
- User should verify the two Vercel env variables are added and the site redeployed, since the admin panel and live catalog depend on them.
- Build/compile verified, but no live click-through testing was done — user should manually test admin panel access (no-login flow), cart → WhatsApp flow, scrolling, availability toggling, grayed-out display, refined product rows, and the snowflake animation.
- User accepted the tradeoff of an unprotected admin URL; revisit if they change their mind.