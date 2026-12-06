import { safeEqual } from "@/lib/panel/auth";
import { kvConfigured } from "@/lib/panel/kv";
import { ingest } from "@/lib/panel/radar";

export const dynamic = "force-dynamic";

const H = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };
const MAX_BYTES = 500_000;

/**
 * Receives Prospect Radar records from Claude's research runs (Tavily).
 * Auth: "Authorization: Bearer <token>", where the token is RADAR_INGEST_TOKEN, or PANEL_SNAPSHOT_TOKEN when no
 * separate radar token is set (the same machine-to-machine secret Claude already uses for analytics snapshots).
 * Exempt from the panel session check in middleware. Body: { run: string, prospects: Prospect-like[] } (max 50).
 */
export async function POST(req: Request) {
  const token = process.env.RADAR_INGEST_TOKEN || process.env.PANEL_SNAPSHOT_TOKEN || "";
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (token.length < 32 || !safeEqual(given, token)) return Response.json({ error: "Unauthorized" }, { status: 401, headers: H });
  if (!kvConfigured()) return Response.json({ error: "Veritabanı bağlı değil" }, { status: 503, headers: H });
  const text = await req.text();
  if (text.length > MAX_BYTES) return Response.json({ error: "Çok büyük" }, { status: 413, headers: H });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "Geçersiz JSON" }, { status: 400, headers: H });
  }
  try {
    const res = await ingest(body);
    return Response.json({ ok: true, ...res }, { headers: H });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "hata" }, { status: 400, headers: H });
  }
}
