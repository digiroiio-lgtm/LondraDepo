import { safeEqual } from "@/lib/panel/auth";
import { kvConfigured } from "@/lib/panel/kv";
import { runScan } from "@/lib/panel/scans";
import { getSettings, keyInfo } from "@/lib/panel/tavily";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

const H = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };

/**
 * Weekly Tavily scan, called by Vercel Cron (vercel.json). Vercel sends "Authorization: Bearer <CRON_SECRET>"
 * when the CRON_SECRET environment variable is set. Uses the owner's Tavily key saved on /panel/tavily.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET || "";
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (secret.length < 16 || !safeEqual(given, secret)) return Response.json({ error: "Unauthorized" }, { status: 401, headers: H });
  if (!kvConfigured()) return Response.json({ skipped: "Veritabanı bağlı değil" }, { headers: H });
  const [settings, key] = await Promise.all([getSettings(), keyInfo()]);
  if (!key) return Response.json({ skipped: "Tavily anahtarı yok" }, { headers: H });
  if (!settings.weekly) return Response.json({ skipped: "Haftalık tarama kapalı" }, { headers: H });
  const run = await runScan("cron");
  return Response.json({ ok: true, searches: run.searches, signals: run.signals, news: run.news, errors: run.errors.length }, { headers: H });
}
