# JS Roofing – Price Guide Funnel (2-page)

Built to the **MASTER META-PROMPT – Two-Stage** spec. Plain HTML/CSS/vanilla JS, bundled with Vite for static export.

| Page | Path | Purpose | Nav CTA |
|---|---|---|---|
| 1 | `/` (`index.html`) | Opt-in. Hero copy + 4 trust badges (left), GHL survey (right) | **Get Your Free Price Guide** → `#form` |
| 2 | `/price-guide` (`price-guide/index.html`) | 4 guide-price cards + always-visible 15-min call calendar | **Book My Call** → `#calendar` |

Shared styles: `src/styles.css` · Images: `public/images/` · Page 2 script: `src/price-guide.js`

**Non-negotiables built in:** the nav holds only the logo and CTA. There are no phone numbers, emails, addresses or tel:/mailto: links. Every clickable element on Page 1 scrolls to `#form`. Page 1 has no prices. Footers are plain text with no links. The logo has been cropped so the phone number and URL from the original artwork don't appear.

## Find-and-replace before launch
Search the two HTML files for `PLACEHOLDER` and `VERIFY`:
- `[XX] Five-Star Reviews`: the real review count and platform
- `[X]-Year Workmanship Guarantee`: the real guarantee length, or swap in another verified promise
- `£XXX`, `£X,XXX`, `£XX,XXX`: the guide price for each tier (Page 2)
- `[X]% of our customers…`: the sales-data line for each tier (Page 2)
- "Most popular" flag: move it to the real best-seller
- `[COVERAGE AREA]`: towns/regions, in both footers
- Optional current offer line in the Page 1 hero

## Deploy (per SOP)
1. **GitHub:** create the repo `jsroofing-website` and push (`git remote add origin … && git push -u origin main`). Or import into Bolt and use Bolt's GitHub sync.
2. **Bolt:** Import from GitHub → `jsroofing-website`.
3. **Cloudflare → Workers & Pages → Create → Import an existing Git repository**
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Custom domain:** `price-guide.<domain>`
5. **GoHighLevel:** set the survey's redirect to `https://price-guide.<domain>/price-guide`
6. Test `/` and `/price-guide` on mobile and desktop.

(`wrangler.jsonc` is only used if you deploy as a Worker with `npm run deploy`. The Pages Git import ignores it.)

## Local
```bash
npm install
npm run dev
```
