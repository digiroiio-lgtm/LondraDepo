/**
 * First-touch / last-touch acquisition attribution for quote and checklist forms.
 *
 * A "touch" is recorded when a visit starts (new session, or a new UTM/gclid/external referrer arrives):
 * source (utm_source, external referrer host or "direct"), medium, campaign, term, content, gclid, external referrer
 * host, landing path and date. No personal data.
 *
 * Storage: sessionStorage always (the form only needs the current visit's landing page). The first touch is also
 * kept in localStorage, but only once the visitor has granted analytics consent, so it survives across visits.
 */
import { STORAGE_KEY as CONSENT_KEY } from "@/lib/consent-script";

type Touch = {
  source: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  gclid?: string;
  /** External referrer host (e.g. "google.com"), if the visit came from another site. */
  referrer?: string;
  /** True when source/medium came from real utm_* parameters (not inferred from referrer/gclid). */
  utm?: boolean;
  landing: string;
  date: string;
};

const FT = "ld_ft";
const LT = "ld_lt";

/** Market-entry hub pages and the source market each one targets (used to tag leads by origin market). */
const MARKET_PAGES: Record<string, string> = {
  "/en/uk-market-entry": "hub",
  "/turkiyeden-ingiltereye-satis": "hub",
  "/pl/wejscie-na-rynek-brytyjski": "hub",
  "/de/markteintritt-grossbritannien": "hub",
  "/en/uk-warehousing-for-turkish-exporters": "TR",
  "/turk-sirketleri-icin-ingiltere-depo": "TR",
  "/turkiyeden-ingiltereye-depolama": "TR",
  "/turkiye-ingiltere-lojistik": "TR",
};

function consented(): boolean {
  try {
    const p = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
    return Boolean(p && p.decided && p.analytics);
  } catch {
    return false;
  }
}

function read(store: Storage | undefined, key: string): Touch | null {
  try {
    const raw = store?.getItem(key);
    return raw ? (JSON.parse(raw) as Touch) : null;
  } catch {
    return null;
  }
}

function write(store: Storage | undefined, key: string, t: Touch) {
  try {
    store?.setItem(key, JSON.stringify(t));
  } catch {
    // storage blocked: attribution is best-effort
  }
}

function externalHost(ref: string): string | null {
  try {
    const u = new URL(ref);
    return u.host && u.host !== window.location.host ? u.host.replace(/^www\./, "") : null;
  } catch {
    return null;
  }
}

/** Call on every client navigation. Records a new touch only at the start of a visit or campaign. */
export function recordTouch(): void {
  if (typeof window === "undefined") return;
  const q = new URLSearchParams(window.location.search);
  const utm = q.get("utm_source");
  const gclid = q.get("gclid");
  const ref = externalHost(document.referrer);
  const current = read(window.sessionStorage, LT);
  const campaignSignal = Boolean(utm || gclid || ref);
  if (current && !campaignSignal) return;
  const touch: Touch = {
    source: (utm || (gclid ? "google-ads" : ref) || "direct").slice(0, 80),
    medium: (q.get("utm_medium") || (gclid ? "cpc" : ref ? "referral" : "none")).slice(0, 40),
    campaign: q.get("utm_campaign")?.slice(0, 80) || undefined,
    term: q.get("utm_term")?.slice(0, 100) || undefined,
    content: q.get("utm_content")?.slice(0, 100) || undefined,
    gclid: gclid?.slice(0, 200) || undefined,
    referrer: ref?.slice(0, 100) || undefined,
    utm: Boolean(utm) || undefined,
    landing: window.location.pathname.slice(0, 200),
    date: new Date().toISOString().slice(0, 10),
  };
  // Same referrer host within a visit (e.g. coming back from the same search) is not a new touch.
  if (current && !utm && !gclid && current.source === touch.source) return;
  write(window.sessionStorage, LT, touch);
  if (!read(window.sessionStorage, FT)) write(window.sessionStorage, FT, read(window.localStorage, FT) ?? touch);
  if (consented() && !read(window.localStorage, FT)) write(window.localStorage, FT, read(window.sessionStorage, FT) ?? touch);
}

/** Flat hidden fields for a form submission (empty object on the server or when nothing is recorded). */
export function attributionFields(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const ft = read(window.localStorage, FT) ?? read(window.sessionStorage, FT);
  const lt = read(window.sessionStorage, LT);
  const out: Record<string, string> = {};
  const put = (prefix: string, t: Touch | null) => {
    if (!t) return;
    out[`${prefix}_source`] = t.source;
    if (t.medium) out[`${prefix}_medium`] = t.medium;
    if (t.campaign) out[`${prefix}_campaign`] = t.campaign;
    if (t.term) out[`${prefix}_term`] = t.term;
    if (t.content) out[`${prefix}_content`] = t.content;
    if (t.gclid) out[`${prefix}_gclid`] = t.gclid;
    if (t.referrer) out[`${prefix}_referrer`] = t.referrer;
    out[`${prefix}_landing`] = t.landing;
    out[`${prefix}_date`] = t.date;
  };
  put("first_touch", ft);
  put("last_touch", lt);
  // Plain utm_* / gclid fields (latest campaign wins, first touch as fallback). The form's own URL
  // parameters are spread after this object, so they still take precedence on the quote page itself.
  const utmTouch = [lt, ft].find((t) => t?.utm);
  if (utmTouch) {
    out.utm_source = utmTouch.source;
    if (utmTouch.medium) out.utm_medium = utmTouch.medium;
    if (utmTouch.campaign) out.utm_campaign = utmTouch.campaign;
    if (utmTouch.term) out.utm_term = utmTouch.term;
    if (utmTouch.content) out.utm_content = utmTouch.content;
  }
  const gclid = lt?.gclid || ft?.gclid;
  if (gclid) out.gclid = gclid;
  const extRef = ft?.referrer || lt?.referrer;
  if (extRef) out.external_referrer = extRef;
  const market = (lt && MARKET_PAGES[lt.landing]) || (ft && MARKET_PAGES[ft.landing]);
  if (market) out.origin_market_page = market;
  return out;
}
