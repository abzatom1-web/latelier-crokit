# Project memory

## Product intent & audience

- French-language site for a Moroccan pastry/tea business (story section, shop with cart, "Créations" gallery).
- Core conversion flow: customers add items to cart, then send the order via WhatsApp to the owner's phone (Moroccan number stored in international format).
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
- Product rows (refined): card-style rows; before adding, a single "Ajouter" button; once in cart, the row turns gold-tinted with a quantity badge ("×2") and +/− counter. Avoid a confusing multi-part counter before anything is added.
- Shop section was compacted for density (user found it too tall): smaller/medium header, shortened intro merged with the Christmas banner, rows roughly half their previous height, description line removed from rows (price is prioritized), slimmer buttons, reduced section padding.
- Category headers in shop are thin sticky bars that stay visible while scrolling their items; search and sliding category tabs retained.
- Main page has large animated snowflakes (~20–40px): drifting down with side-to-side sway, slow spin, soft glow so they read on both light and dark sections.
- Verify nav anchor targets actually correspond to rendered sections (a "Créations" section previously existed in code but was never rendered).
- Product tiles are now square cards (2 cols mobile / 3 sm / 4 lg) with a decorative two-letter monogram block, name, price, "Ajouter"/counter; grid uses `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`.
- Motion system: `ClipReveal` in Reveal.tsx (scroll-triggered `clipPath: inset(0 0 100% 0)` wipe with inner image scale-down from 1.18) used on Hero images and Story photos; Story photos have subtle useScroll parallax (±18px, images scaled 1.08+ to avoid gaps); Hero entrance staggers logo → accent → title words → subtitle → buttons → image clip reveals → badge (delays 0.1→1.35s).
- Env fallback: `src/lib/supabase.ts` accepts both `VITE_*` and `NEXT_PUBLIC_*` prefixes; client is nullable and every call site guards on null.

## Decisions, constraints & rationale

- WhatsApp ordering is automatic: opening the message auto-addresses the owner's number with full item list, quantities, and total pre-filled.
- Admin panel lives at the hidden route `/admin2000`. Scope: products/catalog management (add products, toggle availability); catalog is database-backed (Supabase) so the shop updates automatically. Order flow stays WhatsApp-based.
- Admin has **no login** (per user request — email/password auth was removed). Security relies solely on URL secrecy; user was warned not to share the link. Login can be re-added later if wanted.
- When database connection settings are missing, the admin panel shows a clear message instead of failing silently.
- Deployment constraint: on Vercel, `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` must be set in project environment variables (values in the project's `.env`); otherwise the admin panel and catalog fail. Never hardcode credentials or keys in source or config.
- UI must clearly reflect unavailability both on the storefront and in the admin list.

## Open questions & assumptions

- Assumes the WhatsApp number is a valid Moroccan mobile; user should verify the message lands correctly.
- User should verify the two Vercel env variables are added and the site redeployed.
- Build verified, but no live click-through testing — user should manually test admin access (no-login flow), cart → WhatsApp flow, scrolling, availability toggling, and the compacted shop density (user was asked if it feels too dense / text too small on mobile).