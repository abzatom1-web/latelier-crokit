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
- Verify nav anchor targets actually correspond to rendered sections (a "Créations" section previously existed in code but was never rendered).

## Decisions, constraints & rationale

- WhatsApp ordering is automatic: opening the message auto-addresses the owner's number with full item list, quantities, and total pre-filled; number stored in international format.
- Admin feature added: protected admin login (email + password) for the owner only, plus an admin panel to add/edit/remove products and change prices. Catalog moves from hardcoded data to the database so the shop page updates automatically; order flow stays WhatsApp-based.
- Authentication required for the admin area; credentials belong in secure/auth storage only — never hardcode them in source or config.
- Pending user input: choice of admin email/password (account creation) and scope confirmation (catalog only vs. also Créations gallery).

## Open questions & assumptions

- Assumes 0675002908 is a Moroccan mobile number (+212 country code); user should verify the message lands correctly.
- Awaiting user answers on admin login credentials and admin scope (catalog only, or also gallery items).
- Build/compile verified, but no live click-through testing was done — user should manually test cart → WhatsApp flow, scrolling, and later the admin CRUD flow.