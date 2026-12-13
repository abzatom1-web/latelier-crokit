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
- Section transitions: gold divider that draws from center outward with a pulsing glowing diamond; its tone adapts (cream/dark/bordeaux) to adjacent sections to avoid clashing between light and dark sections.
- Creations gallery: hover reveals description via smooth fade with no layout shift (avoid hover-induced layout jumps).
- Cart drawer: modal-style — locks background scroll while open, closes on Escape key.
- Unavailable products: rendered but grayed out with an "Indisponible" badge and a disabled add-to-cart button (also grayed rows in admin product list). Never hide them silently — show the unavailable state in the UI.
- Verify nav anchor targets actually correspond to rendered sections (a "Créations" section previously existed in code but was never rendered).

## Decisions, constraints & rationale

- WhatsApp ordering is automatic: opening the message auto-addresses the owner's number with full item list, quantities, and total pre-filled; number stored in international format.
- Admin panel lives at the hidden route `/admin2000` (owner's choice — no separate public admin link). Used to add products and toggle availability; catalog is database-backed so the shop updates automatically. Order flow stays WhatsApp-based.
- Admin scope decided: products/catalog management (add products, change availability). No separate email/password admin login needed beyond the hidden route.
- Authentication/access control for the admin route should use secure/auth storage for any secret — never hardcode credentials in source or config.
- UI must clearly reflect unavailability both on the storefront and in the admin list.

## Open questions & assumptions

- Assumes 0675002908 is a Moroccan mobile number (+212 country code); user should verify the message lands correctly.
- No auth mechanism yet decided for `/admin2000` (currently a hidden URL only) — may need protection before launch.
- Build/compile verified, but no live click-through testing was done — user should manually test cart → WhatsApp flow, scrolling, availability toggling in admin, and grayed-out display on the shop.