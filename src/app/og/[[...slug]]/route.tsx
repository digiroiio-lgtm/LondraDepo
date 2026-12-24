import { ImageResponse } from "next/og";
import { EN_PAGES } from "@/content/en";
import { PL_PAGES } from "@/content/pl";
import { DE_PAGES } from "@/content/de";
import { FR_PAGES } from "@/content/fr";
import { IT_PAGES } from "@/content/it";
import { TR_PAGES } from "@/content/tr-pages";

/**
 * Page-specific 1200x630 share image: /og/<page path> (for example /og/en/pallet-storage). Rendered at build time for
 * every page in the registries; the text comes from the registry (title and section), never from the request.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

type Card = { title: string; section: string; lang: string };

function build(): Map<string, Card> {
  const m = new Map<string, Card>();
  const add = (lang: string, pages: { slug: string; title: string; label?: string; eyebrow?: string }[]) =>
    pages.forEach((p) => m.set(p.slug, { title: p.title, section: p.label || p.eyebrow || "", lang }));
  add("EN", EN_PAGES);
  add("PL", PL_PAGES);
  add("DE", DE_PAGES);
  add("FR", FR_PAGES);
  add("IT", IT_PAGES);
  Object.values(TR_PAGES).forEach((p) => m.set(p.path, { title: p.title, section: p.crumb || p.eyebrow || "", lang: "TR" }));
  return m;
}

const strip = (t: string) => t.replace(/\s*\|\s*LondraDepo(\.com)?\s*$/i, "").trim();
const clip = (t: string, n: number) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);

export function generateStaticParams() {
  return [...build().keys()].filter((p) => p !== "/").map((p) => ({ slug: p.split("/").filter(Boolean) }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const path = "/" + ((await params).slug ?? []).join("/");
  const card = build().get(path);
  if (!card) return new Response("Not found", { status: 404 });
  const title = clip(strip(card.title), 90);
  const size = title.length <= 42 ? 68 : title.length <= 66 ? 58 : 48;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b2545", color: "#ffffff", padding: "64px 80px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
            <span>Londra</span>
            <span style={{ color: "#e63946" }}>Depo</span>
            <span>.com</span>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#cbd5e1", border: "2px solid #475569", borderRadius: 10, padding: "6px 16px" }}>{card.lang}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {card.section ? <div style={{ display: "flex", fontSize: 28, color: "#e63946", fontWeight: 700 }}>{clip(card.section, 60)}</div> : null}
          <div style={{ display: "flex", fontSize: size, fontWeight: 800, lineHeight: 1.12 }}>{title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#94a3b8" }}>Rayleigh, Essex · 13 miles from London Gateway · Arca Trade Group Ltd</div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400" } },
  );
}
