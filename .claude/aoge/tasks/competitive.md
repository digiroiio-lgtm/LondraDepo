# LondraDepo — Competitive & International Trade Intelligence (task slug: `competitive`)

Website: https://www.londradepo.com · Repo: digiroiio-lgtm/LondraDepo · GSC: `sc-domain:londradepo.com`
Cadence: every 14 days, Saturday 09:00 Europe/Istanbul (anchor 2026-12-05) · Primary model: Sonnet (medium effort) · Subagents: Haiku

## Objective
Find profitable international B2B warehousing, fulfilment and distribution opportunities through competitor, trade, industry and
search-demand research; decide which countries, industries and services to prioritise.

## Subagents (haiku, max 3 parallel)
competitor-collector · competitor-page-inventory · trade-stats-collector · content-classifier (industry) · serp-observer · content-gap-extractor

## Competitors (`competitor-universe.json`)
UK warehousing providers · Essex & Greater London warehouses · 3PLs · pallet storage · UK fulfilment · UK distribution ·
logistics firms targeting EU exporters · cross-border e-commerce fulfilment · international manufacturer logistics specialists.
Classify direct vs large logistics vs references; discover new ones; 5–10 priority competitors per run, rotate the rest.
Audit: services, target countries/industries, landing pages, keywords, languages, published pricing, quote process, calculators,
lead gen, value props, local SEO, trust signals, public backlinks, AI citations, content architecture. Never invent traffic, capacity, pricing or revenue.

## Trade intelligence
Sources: HMRC UK Trade Info, ONS, Department for Business and Trade, Eurostat, national statistics offices, port/freight statistics,
logistics publications. UK-bound goods from TR, PL, DE, NL, IT, FR, BE, CZ, RO, HU, SK and others. Goods vs services separated;
exclude/flag categories unsuitable for the actual warehouse; consider re-exports/transit. Reuse stats until a new official release exists.

## Country score 0–100 (`country-scores.json`)
Relevant UK-bound goods trade 20% · addressable industry mix 20% · warehousing/distribution suitability 20% · logistics/geographic
relevance 15% · search demand & competition 15% · commercial accessibility 10%. Document method, evidence, data dates, confidence.
Not all UK imports are potential customers.

## Industry score (`industry-scores.json`)
Packaging, furniture, homeware, textiles, consumer goods, e-commerce, industrial, automotive components, other non-food: export activity,
storage needs, pallet suitability, recurring volume, distribution complexity, contract value, competition, service compatibility.

## Ports & location
Felixstowe, London Gateway, Tilbury, Harwich, Dover, others — relative to the verified warehouse location. No invented transit times, costs or access arrangements.

## GSC competitive opportunities & content gaps
Connect actual search demand with competitor findings: new service, country, industry and language queries. Candidate pages: exporter-country,
industry warehousing, UK market-entry guides, port guides, cost/fulfilment comparisons, industry quote tools — verified capabilities only.

## Partnerships
Export associations, chambers of commerce, freight forwarders, trade consultants, manufacturer associations, e-commerce organisations,
UK market-entry consultants, international business networks. Recommendations only — no outreach or commitments.

## Output rule
**No code changes.** Add prioritised items to `growth/backlog.json` and `shared-backlog.json`.

## Memory (`seo-intelligence/competitive/`)
competitor-universe.json · country-scores.json · industry-scores.json · trade-intelligence.json · content-gaps.json ·
partnership-opportunities.json · reports/

## Final Turkish report
Rekabet Fırsat Skoru /100 · önemli rakip değişiklikleri · ülke fırsatları ve skorları (kanıtla) · sektör fırsatları ve skorları ·
yeni anahtar kelime boşlukları · önerilen diller ve sayfalar · liman/konum bulguları · ortaklık fırsatları ·
öncelikli 5 ticari aksiyon · veri sınırlamaları ve kaynak tarihleri.
