import "server-only";
import { kv, kvConfigured, kvPipeline } from "@/lib/panel/kv";

/**
 * LondraDepo Prospect Radar: companies with public, source-backed signals that they may need UK warehousing,
 * fulfilment or distribution. Records are written by Claude's research runs (Tavily) through
 * POST /api/panel/radar and live only in the panel's private Redis, never in the public repository.
 *
 * Only company-level business data: name, website, a published business contact channel. No personal data.
 * Scores are internal prioritisation, not conversion probabilities; every point needs a written reason.
 */

export const SCORE_WEIGHTS = { fit: 25, evidence: 25, need: 20, geo: 15, timing: 15 } as const;
export type ScoreKey = keyof typeof SCORE_WEIGHTS;
export const SCORE_LABELS: Record<ScoreKey, string> = {
  fit: "Hizmet uyumu",
  evidence: "UK genişleme / talep kanıtı",
  need: "Depolama ve fulfillment ihtiyacı",
  geo: "Coğrafi ve lojistik uyum",
  timing: "Ticari hazırlık ve zamanlama",
};

export const STATUSES = ["new", "qualified", "contacted", "rejected"] as const;
export type Status = (typeof STATUSES)[number];
export const STATUS_LABELS: Record<Status, string> = { new: "Yeni", qualified: "Nitelikli", contacted: "Temas kuruldu", rejected: "Elendi" };

export type Evidence = { url: string; title?: string; published?: string; quote?: string };

export type Prospect = {
  /** Registrable domain, lower case, used as the id (duplicate detection). */
  domain: string;
  company: string;
  website: string;
  country: string;
  sector: string;
  products?: string;
  /** What the company is doing in or towards the UK, in one or two sentences, backed by `evidence`. */
  signal: string;
  /** Likely logistics requirement inferred from the signal (labelled as an inference). */
  need: string;
  /** LondraDepo services that fit. */
  services: string[];
  evidence: Evidence[];
  confidence: "high" | "medium" | "low";
  scores: Record<ScoreKey, { points: number; reason: string }>;
  next_action: string;
  /** Published business contact channel (company contact page or generic sales address), optional. */
  contact_channel?: string;
  found_at: string;
  updated_at: string;
  run?: string;
  status: Status;
  note?: string;
};

export type ProspectInput = Omit<Prospect, "domain" | "found_at" | "updated_at" | "status"> & { status?: Status };

const PKEY = (d: string) => `radar:p:${d}`;
const INDEX = "radar:index";
const RUNS = "radar:runs";
const ERRORS = "radar:errors";

export const total = (p: Pick<Prospect, "scores">) => (Object.keys(SCORE_WEIGHTS) as ScoreKey[]).reduce((s, k) => s + (p.scores[k]?.points ?? 0), 0);

export function band(score: number): { label: string; tone: "high" | "qualified" | "nurture" | "low" } {
  if (score >= 80) return { label: "Yüksek öncelik", tone: "high" };
  if (score >= 65) return { label: "Nitelikli aday", tone: "qualified" };
  if (score >= 45) return { label: "Takip et / araştır", tone: "nurture" };
  return { label: "Düşük öncelik", tone: "low" };
}

export function domainOf(website: string): string | null {
  try {
    const u = new URL(/^https?:\/\//i.test(website) ? website : `https://${website}`);
    return u.hostname.toLowerCase().replace(/^www\./, "") || null;
  } catch {
    return null;
  }
}

const str = (v: unknown, max = 600) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isUrl = (v: unknown) => typeof v === "string" && /^https?:\/\/[^\s]+$/i.test(v);
const PERSONAL_EMAIL = /@(gmail|hotmail|outlook|yahoo|icloud|wp\.pl|onet\.pl|o2\.pl|interia\.pl|gmx|web\.de|yandex|mail\.ru)\./i;

/** Validate one incoming record. Returns the cleaned input or an error message. */
export function validate(raw: unknown): { ok: true; value: ProspectInput & { domain: string } } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "kayıt nesne değil" };
  const r = raw as Record<string, unknown>;
  const company = str(r.company, 160);
  const website = str(r.website, 300);
  const domain = domainOf(website);
  if (!company) return { ok: false, error: "company eksik" };
  if (!domain) return { ok: false, error: `${company}: website geçersiz` };
  const evidence = Array.isArray(r.evidence) ? (r.evidence as Record<string, unknown>[]).filter((e) => e && isUrl(e.url)).slice(0, 6) : [];
  if (!evidence.length) return { ok: false, error: `${company}: kaynak (evidence.url) yok` };
  const signal = str(r.signal, 800);
  if (!signal) return { ok: false, error: `${company}: signal eksik` };
  const scoresIn = (r.scores ?? {}) as Record<string, { points?: unknown; reason?: unknown }>;
  const scores = {} as Prospect["scores"];
  for (const k of Object.keys(SCORE_WEIGHTS) as ScoreKey[]) {
    const pts = Number(scoresIn[k]?.points);
    const reason = str(scoresIn[k]?.reason, 400);
    if (!Number.isFinite(pts) || pts < 0 || pts > SCORE_WEIGHTS[k]) return { ok: false, error: `${company}: ${k} puanı 0–${SCORE_WEIGHTS[k]} olmalı` };
    if (!reason) return { ok: false, error: `${company}: ${k} için gerekçe yok` };
    scores[k] = { points: Math.round(pts), reason };
  }
  const contact = str(r.contact_channel, 200);
  if (contact && PERSONAL_EMAIL.test(contact)) return { ok: false, error: `${company}: kişisel e-posta saklanmaz` };
  const conf = r.confidence === "high" || r.confidence === "medium" || r.confidence === "low" ? r.confidence : "low";
  return {
    ok: true,
    value: {
      domain,
      company,
      website: /^https?:\/\//i.test(website) ? website : `https://${website}`,
      country: str(r.country, 60),
      sector: str(r.sector, 80),
      products: str(r.products, 300) || undefined,
      signal,
      need: str(r.need, 600),
      services: Array.isArray(r.services) ? (r.services as unknown[]).map((s) => str(s, 60)).filter(Boolean).slice(0, 8) : [],
      evidence: evidence.map((e) => ({ url: String(e.url), title: str(e.title, 200) || undefined, published: str(e.published, 20) || undefined, quote: str(e.quote, 400) || undefined })),
      confidence: conf,
      scores,
      next_action: str(r.next_action, 400),
      contact_channel: contact || undefined,
      run: str(r.run, 60) || undefined,
    },
  };
}

/** Insert or merge records. Existing status and notes are kept; evidence is merged by URL. */
export async function upsert(items: (ProspectInput & { domain: string })[]): Promise<{ added: number; updated: number }> {
  const now = new Date().toISOString();
  const existing = (await kvPipeline(items.map((i) => ["GET", PKEY(i.domain)]))) as (string | null)[];
  const cmds: (string | number)[][] = [];
  let added = 0;
  let updated = 0;
  items.forEach((i, n) => {
    const prev = existing[n] ? (JSON.parse(existing[n] as string) as Prospect) : null;
    const evidence = [...(prev?.evidence ?? [])];
    for (const e of i.evidence) if (!evidence.some((x) => x.url === e.url)) evidence.push(e);
    const rec: Prospect = { ...prev, ...i, evidence: evidence.slice(-10), status: prev?.status ?? i.status ?? "new", note: prev?.note, found_at: prev?.found_at ?? now, updated_at: now };
    if (prev) updated++;
    else added++;
    cmds.push(["SET", PKEY(i.domain), JSON.stringify(rec)], ["ZADD", INDEX, total(rec), i.domain]);
  });
  await kvPipeline(cmds);
  return { added, updated };
}

export async function logRun(entry: { run: string; received: number; added: number; updated: number; rejected: string[] }) {
  await kvPipeline([
    ["LPUSH", RUNS, JSON.stringify({ ...entry, at: new Date().toISOString() })],
    ["LTRIM", RUNS, 0, 49],
    ...(entry.rejected.length ? [["LPUSH", ERRORS, JSON.stringify({ run: entry.run, at: new Date().toISOString(), errors: entry.rejected.slice(0, 50) })], ["LTRIM", ERRORS, 0, 49]] : []),
  ]);
}

export async function listProspects(limit = 300): Promise<Prospect[]> {
  if (!kvConfigured()) return [];
  const ids = (await kv<string[]>("ZREVRANGE", INDEX, 0, limit - 1)) ?? [];
  if (!ids.length) return [];
  const raws = (await kvPipeline(ids.map((d) => ["GET", PKEY(d)]))) as (string | null)[];
  return raws.filter(Boolean).map((r) => JSON.parse(r as string) as Prospect);
}

export async function listRuns(): Promise<{ run: string; at: string; received: number; added: number; updated: number; rejected: string[] }[]> {
  if (!kvConfigured()) return [];
  const raws = (await kv<string[]>("LRANGE", RUNS, 0, 9)) ?? [];
  return raws.map((r) => JSON.parse(r));
}

export async function setStatus(domain: string, status: Status, note?: string) {
  const raw = await kv<string | null>("GET", PKEY(domain));
  if (!raw) throw new Error("Kayıt bulunamadı");
  const p = JSON.parse(raw) as Prospect;
  p.status = status;
  if (note !== undefined) p.note = note.slice(0, 500);
  p.updated_at = new Date().toISOString();
  await kv("SET", PKEY(domain), JSON.stringify(p));
}

export const MAX_ITEMS = 50;

/** Validate and store one batch ({ run, prospects }), shared by the API endpoint and the panel import form. */
export async function ingest(body: unknown): Promise<{ run: string; added: number; updated: number; rejected: string[] }> {
  const b = (body ?? {}) as { run?: unknown; prospects?: unknown };
  if (!Array.isArray(b.prospects)) throw new Error("prospects dizisi yok");
  if (b.prospects.length > MAX_ITEMS) throw new Error(`En fazla ${MAX_ITEMS} kayıt`);
  const run = typeof b.run === "string" && b.run ? b.run.slice(0, 60) : new Date().toISOString().slice(0, 10);
  const ok: Parameters<typeof upsert>[0] = [];
  const rejected: string[] = [];
  const seen = new Set<string>();
  for (const raw of b.prospects) {
    const v = validate({ ...(raw as object), run });
    if (!v.ok) rejected.push(v.error);
    else if (seen.has(v.value.domain)) rejected.push(`${v.value.company}: aynı çağrıda tekrar`);
    else {
      seen.add(v.value.domain);
      ok.push(v.value);
    }
  }
  const res = ok.length ? await upsert(ok) : { added: 0, updated: 0 };
  await logRun({ run, received: b.prospects.length, ...res, rejected });
  return { run, ...res, rejected };
}
