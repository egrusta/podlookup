# PodLookup — 1-Day Buyer Handover Checklist

This runbook lets a buyer take over PodLookup (podlookup.co.uk) in one working day.
It contains no passwords, tokens, API keys or account credentials. Every credential is
handed over separately through the agreed escrow / transfer process, never inside the repository.

Status of this document: prepared locally on branch `fix/seo-legal-monetization-pack`. Nothing here has been deployed, pushed or transferred.

Legend: `[PLACEHOLDER]` = a real value the seller must supply at transfer. `UNKNOWN` = not established in the repository.

## 0. Before the day (seller)

- [ ] Confirm the exact branch/commit being sold: `[PLACEHOLDER_COMMIT]`.
- [ ] Confirm the GitHub repository to transfer: `https://github.com/egrusta/podlookup` (confirm with seller: `[PLACEHOLDER_CONFIRM]`).
- [ ] Confirm who holds the domain registrar account for `podlookup.co.uk`: `[PLACEHOLDER_REGISTRAR]`.
- [ ] Confirm who holds the Cloudflare account that hosts the site: `[PLACEHOLDER_CLOUDFLARE_ACCOUNT]`.
- [ ] Agree the escrow provider and release conditions (for example Escrow.com): `[PLACEHOLDER_ESCROW]`.
- [ ] Run the local checks in section 5 and share the results.

## 1. GitHub repository transfer

- [ ] Seller opens the repository on GitHub → **Settings** → **General** → **Danger Zone** → **Transfer ownership**.
- [ ] Seller enters the buyer's GitHub username or organisation: `[PLACEHOLDER_BUYER_GITHUB]`.
- [ ] Buyer accepts the transfer invitation.
- [ ] Buyer confirms that all branches, tags and commit history arrived (`git clone`, then `git branch -a`, `git log --oneline | head`).
- [ ] Buyer confirms the default branch and that `functions/`, `data/`, `index.html`, `_headers`, `_routes.json`, `sitemap.xml`, `robots.txt` and `llms.txt` are present.
- [ ] Seller removes their own collaborator access only after the buyer confirms receipt.

## 2. Cloudflare Pages deploy (buyer's account)

- [ ] Buyer creates or uses their own Cloudflare account. Do not reuse the seller's login.
- [ ] Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → select the transferred repository.
- [ ] Production branch: `[PLACEHOLDER_PRODUCTION_BRANCH]` (the repository default branch unless agreed otherwise).
- [ ] Build command: leave empty. Build output directory: `/` (repository root). The route pages are pre-generated in `data/route-pages.json`, and `functions/index.js` renders them with HTMLRewriter.
- [ ] Deploy and open the `*.pages.dev` preview URL.
- [ ] Check on the preview URL: homepage loads, `/?p=devices`, `/?p=finder`, `/?p=b2b-widget`, `/?p=privacy`, `/data/compatibility-export.json`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`.
- [ ] Check that an unknown route such as `/?p=does-not-exist` returns HTTP 404.
- [ ] Optional analytics (off by default): see section 6.

## 3. Domain and DNS transfer

- [ ] Seller unlocks `podlookup.co.uk` at the registrar and provides the transfer method agreed for .uk domains (registrar change / IPS tag or auth code), delivered through escrow, not through the repository.
- [ ] Buyer accepts the domain into their own registrar account.
- [ ] Buyer adds `podlookup.co.uk` as a **Custom domain** on the new Pages project.
- [ ] If DNS stays outside Cloudflare, buyer points the apex and `www` records to the new Pages project as Cloudflare instructs: `[PLACEHOLDER_DNS_RECORDS]`.
- [ ] Wait for the domain status to become **Active** and for HTTPS to be issued.
- [ ] Check `https://podlookup.co.uk/` loads from the buyer's deployment, and that `https://www.podlookup.co.uk/` redirects to `https://podlookup.co.uk/` (handled by `functions/index.js`).
- [ ] Buyer updates Google Search Console ownership / users if the property is transferred: `[PLACEHOLDER_GSC]`.
- [ ] Seller's old Pages project is removed or disconnected only after the buyer confirms the live domain works.

## 4. Enabling retailer links (`data/affiliates.json`)

The file ships disabled: `"enabled": false`, every retailer `"active": false`, and every URL is `PLACEHOLDER_AFFILIATE_URL`. While that is true, the site shows inactive, non-clickable slots and makes no outbound retailer link.

- [ ] Replace each placeholder `name` with the buyer's own shop or programme name.
- [ ] Replace each `PLACEHOLDER_AFFILIATE_URL` with a real `https://` URL.
- [ ] Set each used retailer to `"active": true`.
- [ ] Set `"enabled": true`.
- [ ] Copy the same configuration into the embedded `var AFFILIATES = {...}` line in `index.html` (the page reads the embedded copy).
- [ ] Keep the disclosure text factual and non-promotional, and keep the link to `?p=affiliate-disclosure`.
- [ ] UK solicitor review before activating affiliate links (UK advertising rules, ASA/CAP, CMA, and the Tobacco and Vapes Act 2026).
- [ ] Run `npm run generate:routes` if page output changes, then run the checks in section 5.

## 5. Local checks (buyer or seller, any computer)

Requirements: Node.js (CI uses Node 20) and npm.

```bash
npm install
npx playwright install chromium
npm run test:static      # static sitemap and compatibility reference checks
npm run check:routes     # confirms data/route-pages.json matches index.html
npm run test:e2e         # Playwright browser tests (also runs check:routes first)
node --test tests/unit/query-routing.cjs
```

Optional, to test the real Cloudflare Pages runtime locally (no deploy):

```bash
npx wrangler pages dev .
```

- [ ] All checks pass before and after any configuration change.
- [ ] If `index.html` changes, regenerate route pages with `npm run generate:routes` and commit the updated `data/route-pages.json`.

## 6. Optional: analytics config hook (`data/analytics.json`)

- [ ] Default: `"enabled": false`, `"provider": "none"`, tokens `"[PLACEHOLDER]"`. No analytics script is injected and no external tracking request is made.
- [ ] To enable Cloudflare Web Analytics: set `"provider": "cloudflare"`, replace `cloudflareWebAnalyticsToken` with the real token, set `"enabled": true`.
- [ ] To enable GA4: set `"provider": "ga4"`, replace `ga4MeasurementId` with the real `G-...` ID, set `"enabled": true`.
- [ ] Before enabling, update the Privacy Policy (it currently states that no analytics is used) and review PECR / UK GDPR consent requirements.
- [ ] Commit and redeploy through the buyer's own Pages project.

## 7. Data export and B2B widget

- [ ] `data/compatibility-export.json` is a static export of the compatibility dataset embedded in `index.html`. Regenerate it whenever that dataset changes.
- [ ] `/?p=b2b-widget` shows the widget preview and copy-ready embed snippet examples.
- [ ] Embedding on another domain: the site sends `X-Frame-Options: SAMEORIGIN`, so the iframe example cannot be framed by other domains without a header change; the JSON example needs cross-origin access or a copy of the JSON on the shop's own site.

## 8. Handover complete

- [ ] Buyer confirms: repository, deployment, domain, HTTPS, checks passing.
- [ ] Escrow released under the agreed conditions.
- [ ] Post-sale support period: `[PLACEHOLDER_SUPPORT_DAYS]` days.
- [ ] Read `IP-AND-ASSETS.md` for what is and is not transferred.
