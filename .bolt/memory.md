# Project memory

## Product intent & audience

- Roofing company website targeting Scottish homeowners.
- Service areas include Fife, Dundee, Perth, Aberdeen.
- Pricing covers residential roof types: terraced, semi-detached, detached, larger/non-standard.
- Lead-generation site; primary CTA is booking a call via calendar (`#calendar`).

## Brand personality & voice

- Local, trusted, expert. Reassuring and straightforward.
- Emphasises no hidden extras, price locked after survey, high-quality materials, durability.
- Local proof lines per card (e.g. "Popular choice across Fife").

## Visual design & UX direction

- No blue in the palette.
- Orange primary buttons ("Book My Call"), beige highlight boxes with orange tick marks.
- Pricing card structure: grey eyebrow label → bold headline → bold tagline → grey description → "GUIDE PRICE" label + large bold price + small "excl. VAT" / tailored subtext → beige highlight box with local-proof line → reassurance line → button.
- Eyebrow labels and descriptions use grey; headlines/taglines/prices use bold.
- Buttons aligned across all cards; most-popular badge used on the Semi-Detached card.
- Built as static HTML files; pages include main/index page and `price-guide.html`.

## Decisions, constraints & rationale

- Only the four existing pricing cards were modified on `/price-guide`; surrounding page structure left untouched.
- Removed legacy job-type text, bullet lists, and "[X]% of customers" placeholders.
- Bespoke/non-standard card uses "Priced at Free Survey" with "tailored to your property" subtext instead of "excl. VAT".
- Pricing ranges: Terraced £6,200–£8,500; Semi-Detached £7,000–£9,000; Detached £7,800–£10,800; Larger/Non-Standard free survey.
- Reassurance line consistent across all cards: "Price won't change on the day — confirmed at survey, no hidden extras."
- Analytics: replaced previous GTM snippet (`GTM-NHMZND8K`) with new snippet using container ID `GTM-N72LRPCS`, added in `<head>` of index.html and price-guide.html so it loads on every page. No other changes permitted in that task.

## Open questions & assumptions

- Prices are guide ranges; final pricing confirmed at survey.
- VAT handling assumes residential domestic work (excl. VAT shown); non-standard work uses tailored quote instead.
- New GTM container (`GTM-N72LRPCS`) must be configured on Google's side for tracking to record real data.