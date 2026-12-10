# PodLookup — Sale Readiness Dossier

**Prepared:** 9 December 2026  
**Repository:** https://github.com/egrusta/podlookup  
**Default branch reviewed:** `main`  
**Latest reviewed commit:** `062b525e314afe4adde25b687b784811ddb893e6`  
**Purpose:** internal evidence pack for assessing whether PodLookup is ready to be marketed as a digital asset. This is not a valuation or a claim that the asset is commercially operational.

## 1. Executive status

PodLookup is an information-first UK reference website for refillable pod-device compatibility. It covers Vaporesso XROS, OXVA XLIM and UWELL Caliburn device families. It includes a device catalogue, compatibility records, platform pages, technical guides, a Finder interface, source/methodology information and a demonstration storefront.

**Current sale-readiness assessment: technically developed digital asset; not yet a verified revenue-producing business.**

The public storefront explicitly says it is a demonstration, does not place orders and does not process payments. No live checkout, payment processing, age-verification flow, confirmed fulfilment operation, verified sales, or verified traffic baseline has been established by this review.

Do not market the asset as a functioning vape shop, profitable store, established revenue business, or compliant ready-to-trade retailer.

## 2. Verified repository evidence

The following are repository/code-level facts observed on 9 December 2026:

- Public GitHub repository: `egrusta/podlookup`; default branch `main`; repository visibility is public.
- Latest commit found in the repository commit search: `062b525e314afe4adde25b687b784811ddb893e6`, dated 6 December 2026, titled "Render complete content for five priority reference routes (#79)".
- The latest commit has three associated GitHub Actions workflows reported as completed successfully: Static reference integrity, PodLookup mobile Chromium regression, and PodLookup browser regression.
- The static-integrity source asserts 57 unique static device records and 142 unique sitemap URLs.
- The current repository `sitemap.xml` contains 142 unique canonical URLs when counted directly from the fetched file.
- The generated `data/route-pages.json` contains 141 reference page entries, plus legacy aliases and a missing-route record.
- PR #78 was merged and records manufacturer-evidence review for 57 device records, plus changes to distinguish replaceable coils from integrated-cartridge resistance and to keep full-catalogue audits off the visitor startup path.
- PR #77 was merged and added canonical reference-page handling, route metadata and real 404/noindex behavior for unknown query routes.
- PR #79 was merged and added static HTML body content for five priority routes: Finder, XROS 6 vs XROS 5, Caliburn G4 vs G5, Methodology and About.
- PR #76 was merged and corrected UNKNOWN compatibility direct-answer behaviour and narrow mobile Finder layout.
- The repository contains `package.json` scripts for static integrity, route generation/checking and Playwright end-to-end tests.

Relevant records:
- PR #76: https://github.com/egrusta/podlookup/pull/76
- PR #77: https://github.com/egrusta/podlookup/pull/77
- PR #78: https://github.com/egrusta/podlookup/pull/78
- PR #79: https://github.com/egrusta/podlookup/pull/79
- Latest reviewed commit: https://github.com/egrusta/podlookup/commit/062b525e314afe4adde25b687b784811ddb893e6

## 3. Live-site spot-check

A public-page fetch on 9 December 2026 successfully retrieved the homepage, Finder route, XROS comparison guide, robots.txt and sitemap.xml.

Observed live page metadata:
- Homepage title: "PodLookup | XROS, XLIM & Caliburn Pod Compatibility Reference".
- Finder title: "Pod Finder — which pods fit your device? | PodLookup".
- XROS comparison title: "Vaporesso XROS 6 vs XROS 5 | PodLookup".
- Finder content extraction included route-specific headings and explanatory copy, alongside the shared application content.
- robots.txt was retrievable and contained a canonical sitemap declaration and explicit crawler groups.

**Deployment verification limitation:** the exact Cloudflare Pages deployment commit and deployed asset hash were not independently confirmed in this review. The GitHub workflow successes prove the repository checks for the commit, not by themselves which commit is currently serving production. A separate Cloudflare dashboard or deployment record check is required before sale.

**PR preview evidence (9 December 2026):** the documentation-only sale-dossier branch `4737c747ee4d3be7dd897e3f20fd32fdf29f7a24` received a successful Cloudflare Pages Preview deployment. Preview URLs reported by the deployment bot: `https://2272816b.podlookup.pages.dev` and `https://docs-podlookup-sale-readines.podlookup.pages.dev`. This confirms that the PR branch built and deployed to Preview; it does **not** confirm the Production deployment, production domain ownership, or the deployed production commit.

**Sitemap verification update (10 December 2026):** the raw production XML at `https://podlookup.co.uk/sitemap.xml` was fetched directly and independently counted. It contains 142 unique canonical URLs. The repository `main` sitemap also contains 142 unique canonical URLs, and a URL-set comparison found no live-only or repository-only entries. This resolves the earlier third-party extractor label of "128 URLs"; that label was an extraction/counting discrepancy, not a missing-URL difference. The production sitemap and repository sitemap are aligned by URL set.

## 4. SEO and audience evidence — missing

The repository's organic-growth plan explicitly states that, as of its 5 November 2026 baseline check:
- No GA4, Google Tag Manager, Cloudflare Web Analytics or Zaraz client-side beacon was detected in the inspected production source.
- No verified Search Console or Cloudflare Web Analytics visitor metrics were recorded.
- The plan recommends enabling Cloudflare Web Analytics and verifying Google Search Console ownership and sitemap submission.
- The 100 unique visitors/day objective is a stretch target, not an observed result or forecast.

Before any sale listing claims traffic, request and retain:
1. Google Search Console 28-day and 3-month exports.
2. Cloudflare Web Analytics 28-day and 3-month exports, if enabled.
3. Indexed URL report and sitemap status.
4. Organic queries, clicks, impressions, CTR and landing-page report.
5. A clear statement of analytics measurement definitions and any gaps.

Until then, traffic, rankings, indexed-page counts and audience size must be listed as **not independently verified**.

Reference: https://github.com/egrusta/podlookup/blob/main/docs/organic-growth-30-day-execution-plan.md

## 5. Commercial functionality — not ready

The repository's open issue #4 records that the basket/storefront is front-end demo code and checkout is intentionally disabled. No server-side checkout or order-processing API is present in the described implementation.

Before presenting PodLookup as a trading store, the owner must independently verify:
- A payment provider/acquirer has approved this exact product category and business model in writing.
- Server-side order creation, payment webhooks, idempotency and price/stock validation.
- A working age-assurance/age-verification process.
- Product notification status and UK product-compliance evidence for every listed product.
- Authentic supply, stock, dispatch, delivery, returns/refunds and recall handling.
- Terms, privacy, complaints, contact and customer-service processes.
- End-to-end test orders and failed/cancelled payment cases.

Do not assume Stripe or Shopify Payments can process vape products. The open issue records that these providers have restrictions relevant to e-cigarette products; any alternative provider must be checked directly for the exact product mix.

Reference: https://github.com/egrusta/podlookup/issues/4

## 6. UK regulatory and advertising gate

The repository contains an open pre-launch compliance issue #16. It records age-of-sale, product notification, product limits, packaging/warnings, promotional restrictions and supplier evidence as launch gates.

**Current official guidance checked 9 December 2026:**
- CAP/ASA guidance says nicotine-containing e-cigarettes and components that are not licensed as medicines are prohibited from advertising in most online/electronic media. Factual product information may be presented on a marketer's own website and certain controlled non-paid online spaces, but claims must remain factual rather than promotional. The assessment depends on content and context; there is no safe universal list of phrases. Source: https://www.asa.org.uk/advice-online/electronic-cigarettes-factual-vs-promotional-claims.html and https://www.asa.org.uk/advice-online/electronic-cigarettes-media-prohibitions.html
- CAP/ASA guidance also warns that social posts that can be algorithmically distributed to people who did not specifically seek the information are likely to be prohibited promotional advertising. Do not use paid search, paid social, influencer posts, promotional email or general social posting to acquire PodLookup users by promoting vape products. Source: https://www.asa.org.uk/news/advertising-vaping-products-online.html
- From 29 October 2026, free distribution/giveaways and substantial discounts for vaping/nicotine products or coupons, where intended or effective to promote those products, are prohibited. Source: https://www.gov.uk/guidance/selling-vaping-and-nicotine-products
- The Government has announced that wider advertising and sponsorship restrictions for vaping and nicotine products are intended to commence on 1 June 2027; verify commencement regulations and updated guidance before relying on that date. Source: https://healthmedia.blog.gov.uk/2026/06/01/ending-the-advertising-and-sponsorship-of-vaping-and-nicotine-products-from-1-june-2027/

**Low-risk acquisition direction for this asset:** focus on genuinely useful, non-promotional device-compatibility reference content that users actively search for, with clear sourcing and neutral language. Do not run paid ads, influencer activity, giveaways, discount campaigns or algorithmically distributed promotional social posts. Before publishing or expanding any product-related content, obtain current specialist legal/CAP review; this dossier is not legal advice.

Before a sale or launch, obtain current professional/legal review of the applicable rules and verify all current official guidance.

Reference: https://github.com/egrusta/podlookup/issues/16

## 7. Asset inventory to prepare for buyer due diligence

- Source repository and commit history.
- Current production domain and DNS/hosting ownership evidence.
- Cloudflare Pages project and deployment history.
- All source code, static data, generated routes and tests.
- Device and compatibility dataset with manufacturer/source evidence.
- Sitemap, robots.txt, llms.txt, canonical metadata and structured data.
- Brand assets, logos, image rights and third-party licences.
- Domain registration and renewal details.
- List of all third-party services, accounts, recurring costs and transfer restrictions.
- Analytics and Search Console access/exports, if available.
- Known bugs, open issues and incomplete features.
- UK legal/compliance review and any supplier/payment-provider correspondence.

Never include passwords, API keys, recovery codes, personal account identifiers or private customer data in the public sale pack.

## 8. Outstanding blockers ranked

### P0 — Must resolve before describing it as an operational store
1. Payment provider approval for the exact product category and business model.
2. Age verification and UK compliance sign-off.
3. Genuine supplier, product, stock, dispatch and returns process.
4. Server-side checkout and tested order lifecycle.
5. Exact Cloudflare production deployment and domain ownership verification.

### P1 — Must resolve before making traffic or SEO claims
1. Verify Cloudflare Web Analytics and Google Search Console access.
2. Capture 28-day and 3-month reports.
3. Confirm the Cloudflare Pages Production deployment commit and deployed asset hash.
4. Verify current indexing and route rendering in Google Search Console.
5. Record real operating costs and domain/hosting renewal obligations.

### P2 — Improves buyer confidence and handover quality
1. Complete a clean README and setup/handover guide.
2. Prepare a data dictionary and source-evidence register.
3. Prepare an architecture diagram and test/runbook summary.
4. Prepare a known-limitations and open-issues register.
5. Prepare an asset-transfer checklist.

## 9. Valuation method — no figure assigned

No defensible sale valuation is assigned in this dossier because revenue, verified traffic, conversion, operating costs, buyer demand and transferability have not been established.

A future valuation should distinguish:
- **Asset value:** code, data, domain, design, documentation and reproducible functionality.
- **Traffic value:** verified organic audience and search performance.
- **Earnings value:** documented net profit, if any, over a credible period.
- **Strategic value:** buyer-specific value of the compatibility dataset, niche positioning and existing technical work.

Do not use development hours or hypothetical future revenue as proof of market value. If there is no verified revenue, present the asset as a pre-revenue digital property and justify the asking price with transferable assets and evidence.

## 10. Recommended next actions

1. Obtain the current Cloudflare Pages deployment record and confirm deployed commit SHA matches `062b525e`.
2. Sitemap verification completed: raw live XML and repository XML both contain the same 142 unique canonical URLs.
3. Verify Search Console and Cloudflare Web Analytics without adding paid services.
4. Review open issues #4 and #16 before any commerce work.
5. Build a buyer-facing data room only after the above evidence is assembled.
6. Keep the checkout disabled and preserve the existing information-first presentation until every compliance and payment gate is satisfied.

**Current status:** technically substantial, pre-revenue, demo storefront, traffic unverified, sale valuation not yet supported by evidence.
