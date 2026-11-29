# LondraDepo — Technical SEO Health (task slug: `technical`)

Website: https://www.londradepo.com · Repo: digiroiio-lgtm/LondraDepo · GSC: `sc-domain:londradepo.com`
Cadence: every 72 h, 07:00 Europe/Istanbul (anchor 2026-12-01) · Primary model: Sonnet (low effort) · Subagents: Haiku

## Objective
A technically healthy, internationally discoverable, fast, conversion-oriented UK warehousing / fulfilment / logistics site.
Catch technical problems before they affect search visibility or B2B lead generation.

## Subagents (haiku, max 3 parallel)
crawl-http-auditor · sitemap-indexability-auditor · international-seo-validator · schema-metadata-validator ·
performance-accessibility-inspector · git-diff-inspector

## Deterministic checks first (existing scripts)
`npm run seo:verify`, `seo:meta`, `seo:faq`, `seo:sitemap`, `seo:hreflang`, `seo:llms`, and `seo:smoke` against production.

## Audit scope
HTTP status/server errors · broken links · 404/soft 404 · redirect chains/loops · canonicals · duplicates · orphans · crawl depth ·
internal linking · XML sitemaps (index + tr/en/pl/de) · robots.txt · noindex/indexability conflicts · H1–H3 · titles/meta · OG ·
breadcrumbs · structured data · mobile/CWV · images · SSR/SSG rendering · JS dependencies · accessibility · HTTPS/mixed content ·
production deployment integrity. Incremental from git diff since last audited commit + rotating URL sample.

## International SEO
TR, EN, PL, DE and any newly discovered language (detect, don't assume): reciprocal/self hreflang, x-default, valid codes,
canonical consistency, missing translations, mixed language, translation keys, localised metadata, country landing pages,
localised sitemap coverage, language navigation, logistics terminology consistency.

## Local & service entity SEO
Consistent company name, warehouse address, verified service locations, contact details, service areas, capabilities
(UK fulfilment, pallet storage, distribution) across pages and schema. Never invent facilities, capacities, delivery guarantees,
certifications, customs services or extra locations. Port-proximity claims need verified geographic evidence.

## Search Console & Bing
Via GSC connector: sitemap status, URL Inspection on important commercial and newly deployed language/service pages (within quota),
submitted vs indexed evidence. Bing / IndexNow only if configured. No Google Indexing API. Sitemap submission ≠ indexing.

## GEO technical readiness
HTML extractability, service-entity clarity, contact info, structured data, `llms.txt`. Separate AI-search access from training
permissions. Protect customer data, commercial pricing, warehouse security info and internal systems (`(panel)` routes, `api/`).

## Automatic implementation
Low-risk fixes that meet the GOVERNANCE.md auto-merge policy are merged to main automatically; everything else is a draft PR.
Broken links, missing metadata, invalid schema, hreflang errors, wrong sitemap entries, canonical conflicts, missing translation keys,
documented unintended noindex. Never change capacity, pricing, service promises, contract terms or location info without verified evidence and approval.

## Memory (`seo-intelligence/technical/`)
baseline.json · audit-history.json · open-issues.json · change-log.json · reports/
Score /100: Indexability & sitemaps 20 · Crawl/HTTP/links 20 · International 15 · Metadata & headings 15 · Structured data & entity 10 ·
Performance & mobile 10 · Accessibility & security 10. Deductions: critical −5, major −2, minor −0.5 (capped per category), documented.

## QA
`npm run lint`, `npx tsc --noEmit`, `npm run build`, the seo:* scripts above; validate changed pages with local `next start`.

## Final Turkish report
Teknik SEO Sağlık Skoru /100 · önceki skor/değişim · kritik · yeni · çözülen · kalan engeller · indekslenebilirlik & sitemap ·
uluslararası SEO · testler · PR linki · veri kaynakları · kullanılan model/subagent. Sorun yoksa kısa "sağlıklı" raporu.
