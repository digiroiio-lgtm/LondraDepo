import PanelShell, { Card, ErrorBox, NotConnected, Stat } from "@/components/panel/PanelShell";
import { kvConfigured } from "@/lib/panel/kv";
import { band, listProspects, listRuns, SCORE_LABELS, SCORE_WEIGHTS, STATUS_LABELS, STATUSES, total, type Prospect, type ScoreKey } from "@/lib/panel/radar";
import { fmtDate, safe } from "@/lib/panel/safe";
import { importProspects, updateProspect } from "./actions";

export const dynamic = "force-dynamic";

const TONE: Record<string, string> = {
  high: "bg-[#d3f9d8] text-[#1b6b3a]",
  qualified: "bg-[#dbe4ff] text-[#1c3d8f]",
  nurture: "bg-[#fff3bf] text-[#7a5a00]",
  low: "bg-[#f1f3f5] text-[#495057]",
};

type Q = { country?: string; sector?: string; band?: string; status?: string; m?: string };

export default async function RadarPage({ searchParams }: { searchParams: Promise<Q> }) {
  const q = await searchParams;
  if (!kvConfigured()) return <PanelShell active="/panel/radar" title="Prospect Radar"><NotConnected what="Veritabanı (Upstash)" vars={["KV_REST_API_URL", "KV_REST_API_TOKEN"]} /></PanelShell>;
  const [res, runs] = await Promise.all([safe(() => listProspects()), safe(listRuns)]);
  const all: Prospect[] = res.ok ? res.data : [];
  const countries = [...new Set(all.map((p) => p.country).filter(Boolean))].sort();
  const sectors = [...new Set(all.map((p) => p.sector).filter(Boolean))].sort();
  const list = all.filter(
    (p) =>
      (!q.country || p.country === q.country) &&
      (!q.sector || p.sector === q.sector) &&
      (!q.band || band(total(p)).tone === q.band) &&
      (q.status ? p.status === q.status : p.status !== "rejected"),
  );
  const back = new URLSearchParams(Object.entries({ country: q.country, sector: q.sector, band: q.band, status: q.status }).filter(([, v]) => v) as [string, string][]).toString();
  const count = (t: string) => all.filter((p) => p.status !== "rejected" && band(total(p)).tone === t).length;

  return (
    <PanelShell active="/panel/radar" title="Prospect Radar">
      {q.m && (q.m === "ok" || q.m.startsWith("ok:") || q.m.startsWith("İçe aktarıldı") ? <p role="status" className="mb-4 rounded-2xl bg-[var(--pnl-success-soft)] border border-[#b2f2bb] text-[#1b6b3a] text-sm p-3">{q.m === "ok" ? "Kaydedildi." : q.m.replace(/^ok:/, "İçe aktarıldı: ")}</p> : <ErrorBox message={q.m} />)}
      {!res.ok && <ErrorBox message={res.error} />}
      <p className="text-sm text-[var(--pnl-muted)] mb-5 max-w-3xl">
        UK&apos;de depo, fulfillment veya dağıtım ihtiyacı olabilecek şirketler. Her kayıt açık bir kaynağa dayanır; puanlar iç önceliklendirmedir, dönüşüm olasılığı değildir.
        Kayıtlar yalnızca bu panelde tutulur; otomatik e-posta veya temas yapılmaz.
      </p>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mb-6">
        <Stat label="Yüksek öncelik (80+)" value={count("high")} />
        <Stat label="Nitelikli (65–79)" value={count("qualified")} />
        <Stat label="Takip et (45–64)" value={count("nurture")} />
        <Stat label="Toplam aktif kayıt" value={all.filter((p) => p.status !== "rejected").length} hint={runs.ok && runs.data[0] ? `Son tarama: ${fmtDate(runs.data[0].at)}` : undefined} />
      </div>

      <details className="pnl-card p-5 sm:p-6 mb-6" open={!all.length}>
        <summary className="pnl-card-title cursor-pointer">JSON içe aktar</summary>
        <p className="text-sm text-[var(--pnl-muted)] mt-3 mb-3">Claude&apos;un hazırladığı araştırma dosyasını (.json) seçin veya içeriğini yapıştırın. Aynı web sitesine sahip kayıtlar güncellenir; durum ve notlarınız korunur. Kaynağı veya puan gerekçesi olmayan kayıtlar reddedilir.</p>
        <form action={importProspects} className="grid gap-3">
          <label className="text-sm">Dosya<input type="file" name="file" accept="application/json,.json" className="pnl-input" /></label>
          <label className="text-sm">veya JSON yapıştırın<textarea name="json" rows={4} className="pnl-input font-mono text-xs" placeholder='{"run": "…", "prospects": [ … ]}' /></label>
          <div><button className="pnl-btn-primary">İçe aktar</button></div>
        </form>
      </details>

      <Card title="Filtre">
        <form className="grid gap-3 sm:grid-cols-5 items-end">
          <label className="text-sm">Ülke<select name="country" defaultValue={q.country ?? ""} className="pnl-input"><option value="">Tümü</option>{countries.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="text-sm">Sektör<select name="sector" defaultValue={q.sector ?? ""} className="pnl-input"><option value="">Tümü</option>{sectors.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="text-sm">Öncelik<select name="band" defaultValue={q.band ?? ""} className="pnl-input"><option value="">Tümü</option><option value="high">80+</option><option value="qualified">65–79</option><option value="nurture">45–64</option><option value="low">45 altı</option></select></label>
          <label className="text-sm">Durum<select name="status" defaultValue={q.status ?? ""} className="pnl-input"><option value="">Aktif (elenenler hariç)</option>{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}</select></label>
          <button className="pnl-btn-primary">Uygula</button>
        </form>
      </Card>

      {!list.length && <Card><p className="text-sm text-[var(--pnl-muted)]">Kayıt yok. Claude&apos;un hazırladığı araştırma dosyasını yukarıdaki &quot;JSON içe aktar&quot; kutusuyla yükleyin.</p></Card>}

      {list.map((p) => {
        const sc = total(p);
        const b = band(sc);
        return (
          <Card key={p.domain}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="pnl-card-title">{p.company}</h2>
                <p className="text-sm text-[var(--pnl-muted)]">
                  {p.country} · {p.sector}{p.products ? ` · ${p.products}` : ""} · <a href={p.website} target="_blank" rel="noopener noreferrer" className="underline">{p.domain}</a>
                </p>
              </div>
              <div className="text-right">
                <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${TONE[b.tone]}`}>{sc}/100 · {b.label}</span>
                <div className="text-xs text-[var(--pnl-muted)] mt-1">Güven: {p.confidence} · {STATUS_LABELS[p.status]} · bulundu {fmtDate(p.found_at)}</div>
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-2 mt-4 text-sm">
              <div>
                <h3 className="font-semibold mb-1">Sinyal</h3>
                <p>{p.signal}</p>
                <h3 className="font-semibold mt-3 mb-1">Olası lojistik ihtiyaç (çıkarım)</h3>
                <p>{p.need || "—"}</p>
                {p.services.length > 0 && <p className="mt-2 text-[var(--pnl-muted)]">Uygun hizmetler: {p.services.join(", ")}</p>}
                <h3 className="font-semibold mt-3 mb-1">Önerilen sonraki adım</h3>
                <p>{p.next_action || "—"}</p>
                {p.contact_channel && <p className="mt-2 text-[var(--pnl-muted)]">Yayımlanmış iletişim kanalı: {p.contact_channel}</p>}
              </div>
              <div>
                <h3 className="font-semibold mb-1">Puan gerekçesi</h3>
                <ul className="space-y-1">
                  {(Object.keys(SCORE_WEIGHTS) as ScoreKey[]).map((k) => (
                    <li key={k}><strong>{SCORE_LABELS[k]}: {p.scores[k]?.points ?? 0}/{SCORE_WEIGHTS[k]}</strong> · {p.scores[k]?.reason}</li>
                  ))}
                </ul>
                <h3 className="font-semibold mt-3 mb-1">Kaynaklar</h3>
                <ul className="space-y-1">
                  {p.evidence.map((e) => (
                    <li key={e.url}>
                      <a href={e.url} target="_blank" rel="noopener noreferrer" className="underline break-all">{e.title || e.url}</a>
                      {e.published && <span className="text-[var(--pnl-muted)]"> · {e.published}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <form action={updateProspect} className="mt-4 flex flex-wrap items-end gap-3">
              <input type="hidden" name="domain" value={p.domain} />
              <input type="hidden" name="back" value={back} />
              <label className="text-sm">Durum<select name="status" defaultValue={p.status} className="pnl-input">{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}</select></label>
              <label className="text-sm flex-1 min-w-[14rem]">Not<input name="note" defaultValue={p.note ?? ""} className="pnl-input" /></label>
              <button className="pnl-btn-primary">Kaydet</button>
            </form>
          </Card>
        );
      })}

      {runs.ok && runs.data.length > 0 && (
        <Card title="Son araştırma çalışmaları">
          <ul className="text-sm space-y-1">
            {runs.data.map((r) => (
              <li key={r.at}>{fmtDate(r.at)} · {r.run}: {r.received} alındı, {r.added} yeni, {r.updated} güncellendi{r.rejected.length ? `, ${r.rejected.length} reddedildi (${r.rejected.slice(0, 3).join("; ")})` : ""}</li>
            ))}
          </ul>
        </Card>
      )}
    </PanelShell>
  );
}
