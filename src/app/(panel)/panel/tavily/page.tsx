import Link from "next/link";
import PanelShell, { Card, ErrorBox, NotConnected, Stat } from "@/components/panel/PanelShell";
import { kvConfigured } from "@/lib/panel/kv";
import { fmtDate, safe } from "@/lib/panel/safe";
import { listNews, listScanRuns } from "@/lib/panel/scans";
import { getSettings, keyInfo, usedThisMonth } from "@/lib/panel/tavily";
import { removeNews, removeTavilyKey, saveTavilyKey, scanNow, testTavily, updateTavilySettings } from "./actions";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

export default async function TavilyPage({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const q = await searchParams;
  if (!kvConfigured()) return <PanelShell active="/panel/tavily" title="Tavily ayarları"><NotConnected what="Veritabanı (Upstash)" vars={["KV_REST_API_URL", "KV_REST_API_TOKEN"]} /></PanelShell>;
  const [key, settings, used, runs, news] = await Promise.all([safe(keyInfo), safe(getSettings), safe(usedThisMonth), safe(listScanRuns), safe(() => listNews())]);
  const k = key.ok ? key.data : null;
  const st = settings.ok ? settings.data : null;
  const last = runs.ok ? runs.data[0] : undefined;

  return (
    <PanelShell active="/panel/tavily" title="Tavily ayarları">
      {q.m && (q.m.startsWith("ok:") ? <p role="status" className="mb-4 rounded-2xl bg-[var(--pnl-success-soft)] border border-[#b2f2bb] text-[#1b6b3a] text-sm p-3">{q.m.slice(3)}</p> : <ErrorBox message={q.m} />)}
      {!key.ok && <ErrorBox message={key.error} />}
      <p className="text-sm text-[var(--pnl-muted)] mb-5 max-w-3xl">
        Kendi Tavily API anahtarınızla site her pazartesi otomatik tarama yapar: müşteri adayı sinyalleri <Link href="/panel/radar/sinyaller" className="underline">Yeni sinyaller</Link> kuyruğuna,
        sektör haberleri bu sayfanın altına düşer. Anahtar şifreli saklanır ve hiçbir yerde gösterilmez; yalnızca son 4 karakteri görünür.
      </p>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mb-6">
        <Stat label="Anahtar" value={k ? `tvly-…${k.last4}` : "Yok"} hint={k ? `Kaydedildi: ${fmtDate(k.saved_at)}` : "Aşağıdan ekleyin"} />
        <Stat label="Bu ay kullanılan kredi" value={used.ok ? used.data : "–"} hint={st ? `Sınır: ${st.monthlyCap}` : undefined} />
        <Stat label="Haftalık tarama" value={st?.weekly ? "Açık" : "Kapalı"} hint="Pazartesi 05:17 (UTC)" />
        <Stat label="Son tarama" value={last ? `${last.signals} sinyal` : "–"} hint={last ? `${fmtDate(last.at)} · ${last.searches} arama · ${last.news} haber` : "Henüz yok"} />
      </div>

      <Card title={k ? "Anahtarı değiştir" : "API anahtarını girin"}>
        <form action={saveTavilyKey} className="flex flex-wrap gap-3 items-end">
          <label className="text-sm grow min-w-[16rem]">Tavily API anahtarı
            <input name="key" type="password" required autoComplete="off" spellCheck={false} placeholder="tvly-..." className="pnl-input w-full" />
          </label>
          <button className="pnl-btn-primary">Kaydet</button>
        </form>
        <p className="text-xs text-[var(--pnl-muted)] mt-3">Anahtarı app.tavily.com → API Keys bölümünden kopyalayın. Kaydettikten sonra “Bağlantıyı test et” ile kontrol edin.</p>
        {k && (
          <div className="flex flex-wrap gap-3 mt-4">
            <form action={testTavily}><button className="pnl-btn-primary">Bağlantıyı test et</button></form>
            <form action={scanNow}><button className="pnl-btn-primary">Şimdi tara</button></form>
            <form action={removeTavilyKey}><button className="pnl-btn">Anahtarı sil</button></form>
          </div>
        )}
      </Card>

      {st && (
        <Card title="Tarama ayarları">
          <form action={updateTavilySettings} className="grid gap-3 sm:grid-cols-5 items-end">
            <label className="text-sm flex items-center gap-2 sm:pb-2"><input type="checkbox" name="weekly" defaultChecked={st.weekly} /> Haftalık otomatik tarama</label>
            <label className="text-sm">Tarama başına en fazla arama<input name="maxSearches" type="number" min={1} max={100} defaultValue={st.maxSearches} className="pnl-input w-full" /></label>
            <label className="text-sm">Aylık kredi sınırı<input name="monthlyCap" type="number" min={10} defaultValue={st.monthlyCap} className="pnl-input w-full" /></label>
            <label className="text-sm">Arama derinliği<select name="depth" defaultValue={st.depth} className="pnl-input w-full"><option value="basic">Basic (1 kredi)</option><option value="advanced">Advanced (2 kredi)</option></select></label>
            <button className="pnl-btn-primary">Kaydet</button>
          </form>
          <p className="text-xs text-[var(--pnl-muted)] mt-3">
            Varsayılan: haftada en fazla 30 arama, yaklaşık 120 kredi/ay. Aylık sınıra ulaşılınca tarama kendiliğinden durur. Tavily ücretsiz plan 1.000 kredi/ay verir.
          </p>
        </Card>
      )}

      <Card title="Son taramalar">
        {runs.ok && runs.data.length ? (
          <ul className="text-sm space-y-2">
            {runs.data.map((r) => (
              <li key={r.at}>
                <strong>{fmtDate(r.at)}</strong> · {r.trigger === "cron" ? "otomatik" : "elle"} · {r.searches} arama · {r.signals} sinyal · {r.news} haber
                {r.errors.length > 0 && <details className="text-xs text-[#a61e1e] mt-1"><summary>{r.errors.length} hata</summary><ul className="list-disc pl-5">{r.errors.map((e, i) => <li key={i}>{e}</li>)}</ul></details>}
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-[var(--pnl-muted)]">Henüz tarama yapılmadı.</p>}
      </Card>

      <Card title="Sektör haberleri (rehber güncellemesi için)">
        {news.ok && news.data.length ? (
          <ul className="space-y-3">
            {news.data.map((n) => (
              <li key={n.id} className="text-sm border-b border-[var(--pnl-line)] pb-3">
                <a href={n.url} target="_blank" rel="noopener noreferrer nofollow" className="font-medium underline break-words">{n.title || n.url}</a>
                <div className="text-xs text-[var(--pnl-muted)]">{n.sector} · {n.domain}{n.published ? ` · ${n.published.slice(0, 16)}` : ""}</div>
                <p className="text-[var(--pnl-muted)] mt-1 break-words">{n.excerpt}</p>
                <form action={removeNews} className="mt-1"><input type="hidden" name="id" value={n.id} /><button className="text-xs underline">Listeden kaldır</button></form>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-[var(--pnl-muted)]">Haber yok. Tarama sonrası burada görünür.</p>}
      </Card>
    </PanelShell>
  );
}
