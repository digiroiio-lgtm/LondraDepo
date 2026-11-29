# LondraDepo — SEO & GEO B2B Growth (task slug: `growth`)

Website: https://www.londradepo.com · Repo: digiroiio-lgtm/LondraDepo
GSC: `sc-domain:londradepo.com` · GA4: property 538800744 (LondraDepo)
Cadence: every Thursday 09:00 Europe/Istanbul · Primary model: Sonnet (high effort) · Subagents: Haiku

## Objective
More qualified B2B leads from manufacturers, exporters, distributors, wholesalers, e-commerce brands needing UK warehousing,
fulfilment and distribution. Prioritise recurring contracts and warehouse utilisation. Final KPI: **Qualified UK Warehousing & Fulfilment Leads**.

## Data sources
GSC & GA4 connectors · Bing (if configured) · CRM/lead data (HubSpot connector or the panel's lead store, only via approved credentials) ·
GitHub · production site · previous reports (`docs/` and `seo-intelligence/`) · UK government trade statistics (www.gov.uk) ·
port/logistics statistics · Semrush/NightWatch where available. Report missing integrations explicitly.

## Subagents (haiku, max 3 parallel)
gsc-data-collector · ga4-data-collector · query-classifier (B2B intent) · country-language-classifier · trade-stats-collector ·
content-inventory · lead-aggregator · experiment-history

## GSC intelligence
7d / 28d / 90d vs prior, YoY, up to 12 months seasonality; queries, pages, clicks, impressions, CTR, position, country, device,
branded vs non-branded, language, query→page mapping, new commercial demand. Finalised data first; note anonymised/low-volume limits.

## Opportunities (score commercial potential, confidence, effort, risk)
Pos 4–10 · pos 11–20 · high-impression low-CTR · emerging logistics searches · new country / industry demand · cannibalisation ·
declining pages · internal links · high-traffic low-lead pages · low-volume queries that produce qualified leads. Ignore short-term fluctuations.

## Keyword themes
UK warehousing (for international businesses / exporters / European manufacturers) · UK fulfilment · UK distribution warehouse ·
pallet storage UK (+ costs) · UK 3PL (for European brands) · warehouse near London / Felixstowe · UK fulfilment for Polish companies ·
UK warehouse for Turkish exporters · UK distribution for German manufacturers · UK storage for wholesalers · UK e-commerce fulfilment.
Validate geography and real capabilities before any location claim. Discover more combinations from GSC.

## International & Country × Industry × Service
Countries: TR, PL, UK, DE, NL, IT, FR, BE, CZ, RO, others with evidence — trade volume ≠ addressable demand; document data periods.
Industries: packaging, furniture, textiles, homeware, consumer goods, industrial, automotive components, e-commerce.
Services: warehousing, pallet storage, fulfilment, UK distribution, inventory management, B2B delivery support.
Never claim unsupported products, restricted goods, temperature control or customs capabilities.
Programmatic pages (e.g. /uk-warehousing/polish-exporters, /industries/packaging) only after reviewing existing architecture and only with unique verified value; no doorway pages or mass duplicate translations.

## Semantic, GEO, information gain, tools, conversion
- Clusters: UK warehousing, 3PL, fulfilment, pallet storage, inventory, distribution, EU→UK exports, import logistics, UK ports, supply chain, e-commerce expansion, UK market entry. Correct logistics terminology per language.
- GEO/AEO: multilingual B2B benchmark queries in `ai-visibility.json` (e.g. "Which UK warehouse should a Polish manufacturer use?"); check only accessible AI surfaces; record mentions/citations/cited pages; never invent data.
- Information-gain assets (Warehousing Cost Index, Pallet Storage Benchmark, Exporter UK Logistics Report, Port Accessibility Analysis …) only from verified data; never confidential customer prices.
- Tools: Warehouse / Pallet / Fulfilment / Distribution cost calculators, Space Requirement calculator, Market Entry Assessment, Requirement Builder, 3PL Quote Wizard — documented assumptions; estimates are never binding quotes.
- Conversion: quote CTAs and qualification fields (company, country, industry, product, pallets, duration, monthly volume, SKUs, destination, services, start date, contact) with minimal friction; no personal data in analytics.

## Implementation
3–5 evidence-backed improvements per run in one draft PR; respect 28–56-day measurement windows (`experiments.json`).
No crawls (Technical), no full competitor research (Competitive), no Opus. Tests: lint, type-check, build, seo:* scripts.

## Memory (`seo-intelligence/growth/`)
keyword-opportunities.json · weekly-performance.json · country-intelligence.json · industry-opportunities.json · content-inventory.json ·
experiments.json · ai-visibility.json · lead-performance.json · backlog.json · reports/

## Final Turkish report
Organik Büyüme Skoru /100 · GSC performansı · en iyi B2B ticari kelimeler · yükselen ülke ve sektör fırsatları · dil bazında performans ·
AI görünürlük · nitelikli B2B lead · landing page dönüşümü · önceki deney sonuçları · yapılanlar · PR linkleri · sonraki öncelikler · eksik veri.
