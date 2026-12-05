import { kvConfigured } from "@/lib/panel/kv";
import { listSignals } from "@/lib/panel/scans";

export const dynamic = "force-dynamic";

/** Download the review queue as JSON (panel session required by middleware). Used to have Claude score candidates. */
export async function GET() {
  if (!kvConfigured()) return Response.json({ error: "Veritabanı bağlı değil" }, { status: 503 });
  const signals = await listSignals();
  return new Response(JSON.stringify({ exported_at: new Date().toISOString(), signals }, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="radar-queue-${new Date().toISOString().slice(0, 10)}.json"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
