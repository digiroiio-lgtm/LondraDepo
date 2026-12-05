import "server-only";
import { createHash } from "node:crypto";
import { kv, kvPipeline } from "@/lib/panel/kv";
import { getSettings, search, type SearchResult } from "@/lib/panel/tavily";

/**
 * Weekly Tavily scans run by the site itself with the owner's key (cron or the "Şimdi tara" button).
 * - Prospect signals: public pages that suggest a company in a priority market/sector is moving towards the UK.
 *   They land in a review queue with a rule-based "ön puan"; nothing enters the Prospect Radar without review.
 * - Sector news: recent UK trade news for the sector guides, used only as notes for content updates.
 * Company-level data only; no outreach, nothing published automatically.
 */

export const MARKETS = ["Poland", "Turkey", "Germany", "Netherlands", "France"] as const;
export const SECTORS: { key: string; label: string; query: string; words: RegExp }[] = [
  { key: "furniture", label: "Furniture & homeware", query: "furniture homeware manufacturer", words: /furniture|homeware|sofa|upholster|mattress|kitchen|home d[eé]cor|meble|möbel|mobilya|meubles?|meubel/i },
  { key: "packaging", label: "Packaging", query: "packaging manufacturer", words: /packag|carton|corrugat|cardboard|opakow|verpack|ambalaj|emballage|verpakking/i },
  { key: "plastics", label: "Plastics", query: "plastic products manufacturer", words: /plastic|polymer|film|pet |pp |tworzyw|kunststoff|plastik/i },
  { key: "foodpack", label: "Food packaging & catering", query: "food packaging catering disposables producer", words: /food packaging|catering|takeaway|disposable|pizza box|tableware/i },
];
const NEWS_QUERIES = [
  { sector: "Furniture & homeware", query: "UK furniture imports" },
  { sector: "Furniture & homeware", query: "UK homeware retail suppliers news" },
  { sector: "Packaging", query: "UK packaging market imports news" },
  { sector: "Food packaging & catering", query: "UK foodservice packaging suppliers news" },
];
const EXCLUDE = ["linkedin.com", "facebook.com", "instagram.com", "youtube.com", "x.com", "twitter.com", "tiktok.com", "pinterest.com", "wikipedia.org"];

const QKEY = (id: string) => `radar:q:${id}`;
const QINDEX = "radar:queue";
const NKEY = (id: string) => `news:q:${id}`;
const NINDEX = "news:queue";
const SEEN = "scan:seen";
const RUNS = "scan:runs";

export type Signal = {
  id: string;
  url: string;
  domain: string;
  title: string;
  excerpt: string;
  published?: string;
  market: string;
  sector: string;
  query: string;
  pre_score: number;
  hits: string[];
  found_at: string;
};
export type NewsItem = { id: string; url: string; domain: string; title: string; excerpt: string; published?: string; sector: string; found_at: string };
export type ScanRun = { at: string; trigger: string; searches: number; signals: number; news: number; errors: string[] };

const idOf = (url: string) => createHash("sha256").update(url.replace(/[#?].*$/, "").replace(/\/$/, "").toLowerCase()).digest("hex").slice(0, 16);
const domainOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
};
/** Strip anything that looks like a personal contact detail from stored excerpts. */
const clean = (t: string, max: number) => t.replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[e-posta]").replace(/\+?\d[\d\s().-]{8,}\d/g, "[telefon]").replace(/\s+/g, " ").trim().slice(0, max);

/** Rule-based preliminary score (0–100). Not the Radar's evidence score; a reviewer must confirm. */
export function preScore(r: SearchResult, market: string, sectorWords: RegExp): { score: number; hits: string[] } {
  const t = `${r.title} ${r.content}`;
  const hits: string[] = [];
  let s = 0;
  const add = (cond: boolean, pts: number, label: string) => {
    if (cond) {
      s += pts;
      hits.push(label);
    }
  };
  add(/\b(UK|U\.K\.|United Kingdom|Britain|British|England|London)\b/i.test(t), 30, "UK geçiyor");
  add(/expan|launch|enter(s|ing)? the|new market|opens?|distribut|stockist|retailer|export|subsidiary/i.test(t), 25, "Genişleme / dağıtım dili");
  add(/warehouse|fulfil|logistic|3PL|stock|depot|distribution cent/i.test(t), 15, "Depo / lojistik dili");
  add(sectorWords.test(t), 15, "Sektör eşleşmesi");
  add(new RegExp(market === "Turkey" ? "Turkey|Türkiye|Turkish" : market === "Netherlands" ? "Netherlands|Dutch" : market === "Poland" ? "Poland|Polish" : market === "Germany" ? "Germany|German" : "France|French", "i").test(t), 10, "Pazar ülkesi geçiyor");
  const age = r.published_date ? (Date.now() - new Date(r.published_date).getTime()) / 864e5 : Infinity;
  add(age <= 60, 5, "Son 60 gün");
  return { score: Math.min(100, s), hits };
}

async function seen(ids: string[]): Promise<boolean[]> {
  if (!ids.length) return [];
  const out = (await kvPipeline(ids.map((id) => ["SISMEMBER", SEEN, id]))) as number[];
  return out.map((v) => Number(v) === 1);
}

async function onRadar(domains: string[]): Promise<boolean[]> {
  if (!domains.length) return [];
  const out = (await kvPipeline(domains.map((d) => ["EXISTS", `radar:p:${d}`]))) as number[];
  return out.map((v) => Number(v) === 1);
}

/** Run one scan. `trigger` is "cron" or "manual". Respects the per-run search limit and the monthly credit cap. */
export async function runScan(trigger: string): Promise<ScanRun> {
  const settings = await getSettings();
  const run: ScanRun = { at: new Date().toISOString(), trigger, searches: 0, signals: 0, news: 0, errors: [] };
  // Rotate the prospect queries week by week so a low search limit still covers every market over time.
  const week = Math.floor(Date.now() / (7 * 864e5));
  const prospectJobs = MARKETS.flatMap((m) => SECTORS.map((s) => ({ m, s })));
  const rotated = prospectJobs.map((_, i) => prospectJobs[(i + week) % prospectJobs.length]);
  const budget = settings.maxSearches;

  type Job = { kind: "news"; n: (typeof NEWS_QUERIES)[number] } | { kind: "prospect"; m: string; s: (typeof SECTORS)[number] };
  const jobs: Job[] = [...NEWS_QUERIES.map((n) => ({ kind: "news" as const, n })), ...rotated.map(({ m, s }) => ({ kind: "prospect" as const, m, s }))].slice(0, budget);
  let capped = false;

  const doJob = async (j: Job) => {
    if (capped) return;
    try {
      run.searches++;
      if (j.kind === "news") {
        const res = await search(j.n.query, { topic: "news", time_range: "week", max_results: 6, exclude_domains: EXCLUDE });
        const items = res.map((r) => ({ r, id: idOf(r.url) }));
        const already = await seen(items.map((i) => i.id));
        const cmds: (string | number)[][] = [];
        items.forEach(({ r, id }, k) => {
          if (already[k]) return;
          const item: NewsItem = { id, url: r.url, domain: domainOf(r.url), title: clean(r.title, 200), excerpt: clean(r.content, 400), published: r.published_date, sector: j.n.sector, found_at: run.at };
          cmds.push(["SET", NKEY(id), JSON.stringify(item)], ["ZADD", NINDEX, Date.now(), id], ["SADD", SEEN, id]);
          run.news++;
        });
        if (cmds.length) await kvPipeline(cmds);
        return;
      }
      const { m, s } = j;
      const res = await search(`${s.query} from ${m} expanding to UK distribution`, { time_range: "month", max_results: 8, exclude_domains: EXCLUDE });
      const items = res.map((r) => ({ r, id: idOf(r.url), domain: domainOf(r.url) })).filter((i) => i.domain);
      const [already, radar] = await Promise.all([seen(items.map((i) => i.id)), onRadar(items.map((i) => i.domain))]);
      const cmds: (string | number)[][] = [];
      items.forEach(({ r, id, domain }, k) => {
        if (already[k] || radar[k]) return;
        const { score, hits } = preScore(r, m, s.words);
        if (score < 40) {
          cmds.push(["SADD", SEEN, id]);
          return;
        }
        const sig: Signal = { id, url: r.url, domain, title: clean(r.title, 200), excerpt: clean(r.content, 500), published: r.published_date, market: m, sector: s.label, query: s.query, pre_score: score, hits, found_at: run.at };
        cmds.push(["SET", QKEY(id), JSON.stringify(sig)], ["ZADD", QINDEX, score, id], ["SADD", SEEN, id]);
        run.signals++;
      });
      if (cmds.length) await kvPipeline(cmds);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      run.errors.push(`${j.kind === "news" ? j.n.query : `${j.m}/${j.s.key}`}: ${msg}`);
      if (msg.includes("sınırı") || msg.includes("kayıtlı değil") || msg.startsWith("Tavily 401")) capped = true;
    }
  };

  // Four searches at a time keeps a 30-search run well inside the function time limit.
  for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(doJob));

  await kvPipeline([["LPUSH", RUNS, JSON.stringify(run)], ["LTRIM", RUNS, 0, 29]]);
  return run;
}

export async function listSignals(limit = 200): Promise<Signal[]> {
  const ids = (await kv<string[]>("ZREVRANGE", QINDEX, 0, limit - 1)) ?? [];
  if (!ids.length) return [];
  const raws = (await kvPipeline(ids.map((id) => ["GET", QKEY(id)]))) as (string | null)[];
  return raws.filter(Boolean).map((r) => JSON.parse(r as string) as Signal);
}

export async function getSignal(id: string): Promise<Signal | null> {
  const raw = await kv<string | null>("GET", QKEY(id));
  return raw ? (JSON.parse(raw) as Signal) : null;
}

/** Remove from the queue. The URL stays in the seen set, so it does not come back next week. */
export async function dismissSignal(id: string) {
  await kvPipeline([["DEL", QKEY(id)], ["ZREM", QINDEX, id]]);
}

export async function listNews(limit = 50): Promise<NewsItem[]> {
  const ids = (await kv<string[]>("ZREVRANGE", NINDEX, 0, limit - 1)) ?? [];
  if (!ids.length) return [];
  const raws = (await kvPipeline(ids.map((id) => ["GET", NKEY(id)]))) as (string | null)[];
  return raws.filter(Boolean).map((r) => JSON.parse(r as string) as NewsItem);
}

export async function dismissNews(id: string) {
  await kvPipeline([["DEL", NKEY(id)], ["ZREM", NINDEX, id]]);
}

export async function listScanRuns(): Promise<ScanRun[]> {
  const raws = (await kv<string[]>("LRANGE", RUNS, 0, 9)) ?? [];
  return raws.map((r) => JSON.parse(r) as ScanRun);
}
