# PodLookup — IP and Assets Register

Purpose: separate what the seller can transfer from third-party rights that belong to manufacturers or other parties.
This is a working description, not legal advice. The final IP transfer wording in any sale agreement needs UK solicitor review.

Status: prepared locally. Nothing has been transferred.

## A. Seller's original assets (intended to be transferred)

| Asset | Location | Notes |
|---|---|---|
| Domain name `podlookup.co.uk` | Registrar: `[PLACEHOLDER_REGISTRAR]` | Transferred by registrar process (see `HANDOVER.md`). |
| Website source code | `index.html`, `404.html`, `functions/index.js`, `scripts/` | Original site code, routing, rendering and checks. |
| Styling and layout | CSS embedded in `index.html` | Original design. |
| Generated route catalogue | `data/route-pages.json` | Generated from `index.html` by `scripts/route-pages.cjs`. |
| Compatibility dataset (selection, structure, wording, evidence status) | `MASTER` dataset embedded in `index.html`; export `data/compatibility-export.json` | The compilation, structure, notes and UNKNOWN/VERIFIED status labelling are the seller's work. Underlying product facts come from manufacturer sources (see C). |
| Original written copy | Page text, guides, methodology, FAQ text in `index.html` | Original explanatory text written for PodLookup. |
| SEO / AI reference files | `sitemap.xml`, `robots.txt`, `llms.txt`, `_headers`, `_routes.json` | Original configuration. |
| Configuration placeholders | `data/affiliates.json`, `data/analytics.json` | Contain placeholders only; no live accounts or credentials. |
| Tests and CI | `tests/`, `playwright.config.js`, `.github/workflows/` | Original test code. |
| Documentation | `docs/`, `HANDOVER.md`, `IP-AND-ASSETS.md` | Original working documents. |
| Source archives | `podlookup-src.zip`, `podlookup-src-v2.zip` | Copies of source snapshots stored in the repository. |

## B. Third-party brand names and trademarks (NOT transferred)

- **Vaporesso**, **XROS**; **OXVA**, **XLIM**; **UWELL**, **Caliburn**, and their product and platform names (for example XROS Pods, XLIM C, Caliburn GPP) are trademarks or product names of their respective owners.
- PodLookup uses these names **descriptively only**, to explain which pods fit which devices. The site footer states: "Brand names are referenced descriptively to explain compatibility."
- No trademark rights, brand licences or endorsements are transferred or claimed. The buyer must not imply affiliation with, or endorsement by, the manufacturers.
- Shopify and WooCommerce are named on the B2B page only to describe where an embed snippet can be pasted. Cloudflare, GitHub and Google are named only as services.

## C. Third-party product photography (NOT owned by the seller)

| File | Subject |
|---|---|
| `src/img/xros-5.jpg` | Vaporesso XROS 5 |
| `src/img/xros-5-mini.jpg` | Vaporesso XROS 5 Mini |
| `src/img/xlim-pro-2.jpg` | OXVA Xlim Pro 2 |
| `src/img/caliburn-g3.jpg` | UWELL Caliburn G3 |
| `src/img/xros-pods.jpg` | Vaporesso XROS pods |
| `src/img/xlim-pods.jpg` | OXVA XLIM pods |
| `src/img/caliburn-pods.jpg` | UWELL Caliburn pods |

- The footer states: "Product photography is used for illustration only and remains the property of the respective brands — Vaporesso, OXVA and Uwell."
- These images are **not** part of the seller's original IP. Whether the buyer may keep using them, and on what basis, is `UNKNOWN` and needs UK solicitor review. The buyer may replace them with images it has rights to.
- The same photographs are also referenced from public copies on `user.uploads.dev` (the `IMG_PUBLIC` map in `index.html`, used for social preview images). Ownership of those copies follows the photographs. Whether that hosting remains available after a sale is `UNKNOWN`.

## D. Third-party factual sources

- Compatibility and specification facts are recorded from manufacturer pages (listed in each record's `source` field and in `docs/DEVICE-SOURCE-REGISTER.md`).
- Facts themselves are not owned by the seller; the seller's contribution is the compilation, checking, structure and wording.
- Manufacturer source URLs are references, not transferred assets.

## E. Third-party services and accounts

| Service | Role | Transfer |
|---|---|---|
| GitHub | Source repository | Repository transfer (see `HANDOVER.md`). |
| Cloudflare Pages | Hosting and Pages Functions | Buyer connects their own Cloudflare account; accounts are not shared. |
| Domain registrar | Domain registration | Registrar transfer. |
| Google Search Console | Search performance data | Ownership/user transfer if available: `[PLACEHOLDER_GSC]`. |
| Analytics | None active (`data/analytics.json` disabled) | Buyer may enable its own. |

No passwords, tokens or keys are stored in this repository.

## F. Open points for solicitor review

- Exact wording of the IP assignment for original code, dataset compilation and copy.
- Position on continued use of manufacturer product photographs.
- Descriptive-use wording for manufacturer trademarks.
- Affiliate and analytics compliance before activation.
