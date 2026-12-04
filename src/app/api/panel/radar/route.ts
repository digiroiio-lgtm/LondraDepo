import { safeEqual } from "@/lib/panel/auth";
import { kvConfigured } from "@/lib/panel/kv";
import { logRun, upsert, validate } from "@/lib/panel/radar";

export const dynamic = "force-dynamic";

const H = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };
const MAX_BYTES = 500_000;
const MAX_ITEMS = 50;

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
  let body: { run?: unknown; prospects?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "Geçersiz JSON" }, { status: 400, headers: H });
  }
  if (!Array.isArray(body.prospects)) return Response.json({ error: "prospects dizisi yok" }, { status: 400, headers: H });
  if (body.prospects.length > MAX_ITEMS) return Response.json({ error: `En fazla ${MAX_ITEMS} kayıt` }, { status: 413, headers: H });
  const run = typeof body.run === "string" && body.run ? body.run.slice(0, 60) : new Date().toISOString().slice(0, 10);

  const ok: Parameters<typeof upsert>[0] = [];
  const rejected: string[] = [];
  const seen = new Set<string>();
  for (const raw of body.prospects) {
    const v = validate({ ...(raw as object), run });
    if (!v.ok) rejected.push(v.error);
    else if (seen.has(v.value.domain)) rejected.push(`${v.value.company}: aynı çağrıda tekrar`);
    else {
      seen.add(v.value.domain);
      ok.push(v.value);
    }
  }
  const res = ok.length ? await upsert(ok) : { added: 0, updated: 0 };
  await logRun({ run, received: body.prospects.length, ...res, rejected });
  return Response.json({ ok: true, run, ...res, rejected }, { headers: H });
}
