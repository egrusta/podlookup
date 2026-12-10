# First-users launch runbook — 9 December 2026

This runbook separates launch readiness from audience acquisition. It is an internal operating plan, not a claim that any product has already acquired users.

## Operating rules

- No paid spend, paid subscriptions, paid APIs, new hosting commitments or supplier commitments.
- No production deploy, domain/DNS change, PR merge, public post, direct message or email sent without the owner's explicit approval.
- Count real people only. Exclude bots, uptime checks, staff tests and duplicate sessions where the analytics platform permits.
- Record the source, date, method and evidence for every user/traffic claim.
- Do not collect personal data unless necessary, disclosed and lawfully handled.
- Keep each project's audience and data separate.

## Launch order

1. PodLookup: public information site already exists; focus on factual search discoverability and measurement, not vape-product promotion or retail.
2. BearBox: closed adult-led usability pilot first; do not invite children until privacy, safeguarding, age-rating and target-platform checks are complete.
3. LUMEN: owner-only private technical trial; do not market as public SaaS until Cloudflare Access, dedicated D1, quota, deployment and inference checks pass.

## PodLookup — first 30 days

### Gate before measuring
- Confirm the exact Production Pages deployment commit and custom-domain ownership in Cloudflare.
- Verify the raw live sitemap and reconcile it against repository sitemap.
- Verify Google Search Console property and sitemap submission.
- Enable Cloudflare Web Analytics only after owner confirms the dashboard action; verify beacon and first events.
- Record a dated baseline. Until verified, traffic and indexing are unknown.

### Acquisition work
- Improve factual answers on existing device and compatibility pages, using manufacturer-backed evidence and retaining UNKNOWN when evidence is absent.
- Improve internal links between the Finder, device records, platform pages and technical guides.
- Check Search Console queries weekly and improve only pages that genuinely answer the query.
- Keep pages accessible without account creation, purchase or email signup.
- Avoid paid search/social, influencer placements, affiliate promotions, giveaways, discount campaigns, promotional email and algorithmically distributed promotional social posts for vape products.
- Do not use health, safety, cessation, superiority, best-in-market or unsupported comparative claims.
- Treat any borderline content as requiring specialist UK advertising/legal review before publication.

### Evidence to retain weekly
- Search Console clicks, impressions, CTR, query and landing-page exports.
- Cloudflare Web Analytics unique visitors and page views, with date range and definitions.
- Sitemap/indexing status and production commit SHA.
- Top landing pages and genuine Finder interactions, if measured.

## BearBox — closed pilot

### Gate before external testers
- Retrieve and review the exact current Phase 24 source archive.
- Run the complete regression suite and independently smoke-test the standalone HTML5 export on the intended host.
- Verify the live privacy-policy URL and data flows, including leaderboard name handling.
- Decide and implement an appropriate profanity/moderation policy for public player names.
- Verify Inter font provenance and include the applicable OFL licence text if required.
- Complete IP provenance: code, art, logo, audio, text, templates, AI tools and any third-party contributions.
- Complete child-privacy, age-rating and safeguarding review before any child-facing pilot.

### Pilot design
- Start with a small group of adult parents, educators or specialist reviewers.
- Obtain informed consent; use test accounts/names; do not request children's names, photos, diagnoses or contact details.
- Give testers a short task list: start game, use touch controls, change sensory settings, save/load a build, complete one adventure, report a crash or confusing control.
- Collect only structured usability feedback and essential technical diagnostics.
- Do not publish testimonials or participant details without separate permission.

## LUMEN — private owner trial

- Keep the Worker disarmed until Access owner-only policy, exact origin/audience, dedicated empty D1 identity and actual AI quota are verified.
- Confirm signed-out and wrong-owner denial before any inference.
- The single D1 slot is lifetime-only; do not reset or recreate it to retry.
- Only after all checks and explicit owner approval, perform the one permitted private generation and record the result.
- Do not invite external users or describe LUMEN as a public service until multi-user security, privacy, quota, cost and abuse controls are designed and tested.

## Weekly scorecard

| Project | Real users | Repeat use | Quality signal | Readiness gate |
|---|---:|---:|---|---|
| PodLookup | Unknown until analytics verified | Unknown | Search Console and Finder evidence | Production SHA, sitemap, analytics, content compliance |
| BearBox | 0 external pilot users verified | Unknown | Adult reviewer task completion and bug reports | Phase 24 archive, privacy, export, IP, child-safety review |
| LUMEN | Owner-only trial not yet verified | Not applicable | Access denial and one-shot trial evidence | Access, D1, quota and deployment verification |

Never replace unknown values with estimates. Update this scorecard only from dated evidence.
