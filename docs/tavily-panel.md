# Tavily in the panel (owner's own API key)

`/panel/tavily` lets the owner paste their own Tavily API key. The site then runs a weekly scan with it.

- **Key storage:** Upstash key `tavily:key`, AES-256-GCM encrypted with a key derived (HKDF) from `PANEL_SECRET`.
  Only the last 4 characters are ever shown. Rotating `PANEL_SECRET` makes the stored key unreadable: re-enter it.
- **Settings** (`tavily:settings`): weekly on/off, max searches per scan (default 30), monthly credit cap (default 800),
  depth basic (1 credit) / advanced (2). Usage is counted per month in `tavily:usage:YYYY-MM`; a scan stops at the cap.
- **Schedule:** Vercel Cron `17 5 * * 1` (Mondays 05:17 UTC) calls `/api/cron/tavily-scan`, which needs `CRON_SECRET`
  in Vercel env (Vercel sends it as a Bearer token). "Şimdi tara" runs the same scan manually.
- **Prospect signals:** 5 markets × 4 sectors, rotated weekly; rule-based "ön puan" (≥40 kept) → `radar:queue`,
  reviewed on `/panel/radar/sinyaller`: "Radara ekle" (same validation as the API) or "Ele" (never returns:
  `scan:seen`). "Kuyruğu JSON indir" exports the queue so Claude can score it in detail.
- **Sector news:** 4 UK news queries → `news:queue`, listed on `/panel/tavily` as notes for guide updates.
- Excerpts are stored with e-mail addresses and phone numbers masked. No outreach; nothing is published automatically.
- Local testing: set `TAVILY_API_URL` to a fake server.
