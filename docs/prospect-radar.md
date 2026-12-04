# LondraDepo Prospect Radar

A private panel page (`/panel/radar`) listing companies with public, source-backed signals that they may need UK
warehousing, fulfilment or distribution. Records live only in the panel's Upstash Redis (`radar:*` keys), never in
this repository, and are never shown on the public site.

## How records arrive
Claude's research runs (Tavily connector) POST them to `/api/panel/radar`:

```
POST https://www.londradepo.com/api/panel/radar
Authorization: Bearer <RADAR_INGEST_TOKEN, or PANEL_SNAPSHOT_TOKEN when no radar token is set>
Content-Type: application/json

{ "run": "2026-12-04-weekly", "prospects": [ {
  "company": "…", "website": "https://…", "country": "Poland", "sector": "Furniture & homeware",
  "products": "…", "signal": "What the company is doing towards the UK (from the source)",
  "need": "Likely logistics requirement (an inference, say so)",
  "services": ["pallet storage", "B2B distribution"],
  "evidence": [ { "url": "https://…", "title": "…", "published": "2026-11-20", "quote": "short supporting phrase" } ],
  "confidence": "high | medium | low",
  "scores": {
    "fit":      { "points": 0-25, "reason": "…" },
    "evidence": { "points": 0-25, "reason": "…" },
    "need":     { "points": 0-20, "reason": "…" },
    "geo":      { "points": 0-15, "reason": "…" },
    "timing":   { "points": 0-15, "reason": "…" }
  },
  "next_action": "…",
  "contact_channel": "company contact page or generic sales address (optional)"
} ] }
```

Max 50 records per call. Records are keyed by website domain. A second post for the same domain updates the record,
merges evidence and keeps the panel status and note. Rejected records (no source URL, no score reason, score out of
range, a personal e-mail address) are listed in the response and in the run log on the page.

Priority bands: 80–100 high, 65–79 qualified, 45–64 nurture/investigate, below 45 low. These are internal
prioritisation thresholds, not conversion probabilities.

## Research rules
- A company enters the radar only with a public source that states its UK activity or plan (press release, company
  news page, trade press, trade-fair exhibitor list, job ad for a UK role, Companies House registration of a UK
  subsidiary). Search results alone are not evidence. Read the page (Tavily extract) before recording it.
- Record what the source says, and mark logistics needs as an inference.
- Company-level data only. Do not store named individuals, personal e-mail addresses or phone numbers.
- No outreach, e-mails or messages are sent automatically. Contacting a company is the owner's decision.
- Skip large multinationals with their own UK logistics networks and direct competitors (UK 3PLs, forwarders).
- Priority markets: Poland, Türkiye, Germany, Netherlands, France. Priority sectors: furniture & homeware,
  packaging, plastics, food packaging & catering supplies. Other markets and sectors are allowed when evidence is strong.
