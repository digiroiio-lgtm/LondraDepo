import "server-only";
import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from "node:crypto";
import { kv, kvConfigured } from "@/lib/panel/kv";

/**
 * The owner's own Tavily API key, entered on /panel/tavily. Stored only in the panel's Redis, encrypted with
 * AES-256-GCM under a key derived from PANEL_SECRET; never rendered back (only the last 4 characters), never logged.
 * Every call is counted per month so scans stop at the owner's credit cap.
 */

const KEY = "tavily:key";
const SETTINGS = "tavily:settings";
const USAGE = (month: string) => `tavily:usage:${month}`;
const API = process.env.TAVILY_API_URL || "https://api.tavily.com";

export type TavilySettings = { weekly: boolean; maxSearches: number; monthlyCap: number; depth: "basic" | "advanced" };
export const DEFAULT_SETTINGS: TavilySettings = { weekly: true, maxSearches: 30, monthlyCap: 800, depth: "basic" };

function cryptoKey(): Buffer {
  const secret = process.env.PANEL_SECRET || "";
  if (secret.length < 16) throw new Error("PANEL_SECRET tanımlı değil");
  return Buffer.from(hkdfSync("sha256", secret, "londradepo-tavily", "tavily-api-key-v1", 32));
}

function encrypt(plain: string): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", cryptoKey(), iv);
  const data = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  return [iv, c.getAuthTag(), data].map((b) => b.toString("base64")).join(".");
}

function decrypt(stored: string): string {
  const [iv, tag, data] = stored.split(".").map((p) => Buffer.from(p, "base64"));
  const d = createDecipheriv("aes-256-gcm", cryptoKey(), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]).toString("utf8");
}

export async function saveKey(apiKey: string): Promise<void> {
  const k = apiKey.trim();
  if (!/^tvly-[A-Za-z0-9_-]{10,200}$/.test(k)) throw new Error("Anahtar 'tvly-' ile başlamalı");
  await kv("SET", KEY, JSON.stringify({ enc: encrypt(k), last4: k.slice(-4), saved_at: new Date().toISOString() }));
}

export async function deleteKey(): Promise<void> {
  await kv("DEL", KEY);
}

/** Masked info for the screen; never the key itself. */
export async function keyInfo(): Promise<{ last4: string; saved_at: string } | null> {
  if (!kvConfigured()) return null;
  const raw = await kv<string | null>("GET", KEY);
  if (!raw) return null;
  const j = JSON.parse(raw) as { last4: string; saved_at: string };
  return { last4: j.last4, saved_at: j.saved_at };
}

async function apiKey(): Promise<string> {
  const raw = await kv<string | null>("GET", KEY);
  if (!raw) throw new Error("Tavily anahtarı kayıtlı değil");
  return decrypt((JSON.parse(raw) as { enc: string }).enc);
}

export async function getSettings(): Promise<TavilySettings> {
  if (!kvConfigured()) return DEFAULT_SETTINGS;
  const raw = await kv<string | null>("GET", SETTINGS);
  return raw ? { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<TavilySettings>) } : DEFAULT_SETTINGS;
}

export async function saveSettings(s: TavilySettings): Promise<void> {
  const clean: TavilySettings = {
    weekly: Boolean(s.weekly),
    maxSearches: Math.min(100, Math.max(1, Math.round(s.maxSearches) || DEFAULT_SETTINGS.maxSearches)),
    monthlyCap: Math.min(100000, Math.max(10, Math.round(s.monthlyCap) || DEFAULT_SETTINGS.monthlyCap)),
    depth: s.depth === "advanced" ? "advanced" : "basic",
  };
  await kv("SET", SETTINGS, JSON.stringify(clean));
}

export const month = () => new Date().toISOString().slice(0, 7);

export async function usedThisMonth(): Promise<number> {
  if (!kvConfigured()) return 0;
  return Number((await kv<string | null>("GET", USAGE(month()))) ?? 0);
}

async function spend(credits: number) {
  await kv("INCRBY", USAGE(month()), credits);
  await kv("EXPIRE", USAGE(month()), 60 * 60 * 24 * 100);
}

export type SearchResult = { title: string; url: string; content: string; published_date?: string; score?: number };

/** One Tavily search. Throws when the monthly cap would be exceeded. */
export async function search(
  query: string,
  opts: { depth?: "basic" | "advanced"; max_results?: number; time_range?: "day" | "week" | "month" | "year"; topic?: "general" | "news"; exclude_domains?: string[] } = {},
): Promise<SearchResult[]> {
  const settings = await getSettings();
  const depth = opts.depth ?? settings.depth;
  const cost = depth === "advanced" ? 2 : 1;
  if ((await usedThisMonth()) + cost > settings.monthlyCap) throw new Error(`Aylık kredi sınırı (${settings.monthlyCap}) doldu`);
  const res = await fetch(`${API}/search`, {
    method: "POST",
    headers: { Authorization: `Bearer ${await apiKey()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, search_depth: depth, max_results: opts.max_results ?? 8, time_range: opts.time_range, topic: opts.topic ?? "general", exclude_domains: opts.exclude_domains }),
    cache: "no-store",
  });
  await spend(cost);
  const json = (await res.json().catch(() => ({}))) as { results?: SearchResult[]; detail?: { error?: string } | string };
  if (!res.ok) {
    const d = json.detail;
    throw new Error(`Tavily ${res.status}${typeof d === "string" ? `: ${d}` : d?.error ? `: ${d.error}` : ""}`);
  }
  return json.results ?? [];
}

/** Connection test: one basic search (1 credit). */
export async function testConnection(): Promise<number> {
  const r = await search("UK warehouse Essex", { depth: "basic", max_results: 1 });
  return r.length;
}
