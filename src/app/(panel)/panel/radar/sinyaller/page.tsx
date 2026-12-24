import Link from "next/link";
import PanelShell, { Card, ErrorBox, NotConnected } from "@/components/panel/PanelShell";
import { kvConfigured } from "@/lib/panel/kv";
import { SCORE_LABELS, SCORE_WEIGHTS, type ScoreKey } from "@/lib/panel/radar";
import { fmtDate, safe } from "@/lib/panel/safe";
import { listSignals } from "@/lib/panel/scans";
import { dismiss, promote } from "./actions";

export const dynamic = "force-dynamic";

export default async function SignalsPage({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const q = await searchParams;
  if (!kvConfigured()) return <PanelShell active="/panel/radar" title="Yeni sinyaller"><NotConnected what="Veritabanı (Upstash)" vars={["KV_REST_API_URL", "KV_REST_API_TOKEN"]} /></PanelShell>;
  const res = await safe(() => listSignals());
  const list = res.ok ? res.data : [];

  return (
    <PanelShell active="/panel/radar" title="Yeni sinyaller">
      {q.m && (q.m.startsWith("ok:") ? <p role="status" className="mb-4 rounded-2xl bg-[var(--pnl-success-soft)] border border-[#b2f2bb] text-[#1b6b3a] text-sm p-3">{q.m.slice(3)}</p> : <ErrorBox message={q.m} />)}
      {!res.ok && <ErrorBox message={res.error} />}
      <p className="text-sm text-[var(--pnl-muted)] mb-5 max-w-3xl">
        Haftalık Tavily taramasının bulduğu sayfalar. “Ön puan” kelime kurallarıyla verilir; kanıt puanı değildir. Kaynağı açıp okuyun:
        gerçekten UK&apos;ye açılan bir şirketse <strong>Radara ekle</strong>, değilse <strong>Ele</strong>. Radara yalnızca incelenmiş kayıt girer.
      </p>
      <div className="flex flex-wrap gap-3 mb-6">
        <Link href="/panel/radar" className="pnl-btn">← Prospect Radar</Link>
        <Link href="/panel/tavily" className="pnl-btn">Tavily ayarları</Link>
        {list.length > 0 && <a href="/api/panel/radar/queue" className="pnl-btn">Kuyruğu JSON indir (Claude&apos;a puanlatmak için)</a>}
      </div>

      {!list.length && <Card><p className="text-sm text-[var(--pnl-muted)]">Kuyruk boş. Tavily ayarlarından “Şimdi tara” ile başlatabilirsiniz.</p></Card>}

      {list.map((g) => (
        <Card key={g.id}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <a href={g.url} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold underline break-words">{g.title || g.url}</a>
              <div className="text-xs text-[var(--pnl-muted)] mt-1">{g.domain} · {g.market} · {g.sector}{g.published ? ` · ${g.published.slice(0, 16)}` : ""} · bulundu {fmtDate(g.found_at)}</div>
            </div>
            <span className="rounded-full bg-[#f1f3f5] text-[#495057] text-xs font-semibold px-3 py-1 whitespace-nowrap">Ön puan {g.pre_score}</span>
          </div>
          <p className="text-sm mt-3 break-words">{g.excerpt}</p>
          <p className="text-xs text-[var(--pnl-muted)] mt-2">{g.hits.join(" · ")}</p>

          <div className="flex flex-wrap gap-3 mt-4 items-start">
            <form action={dismiss}><input type="hidden" name="id" value={g.id} /><button className="pnl-btn">Ele</button></form>
            <details className="grow min-w-[16rem]">
              <summary className="pnl-btn-primary inline-block cursor-pointer">Radara ekle</summary>
              <form action={promote} className="grid gap-3 sm:grid-cols-2 mt-4">
                <input type="hidden" name="id" value={g.id} />
                <label className="text-sm">Şirket adı<input name="company" required className="pnl-input w-full" /></label>
                <label className="text-sm">Şirket web sitesi<input name="website" required placeholder="https://" className="pnl-input w-full" /></label>
                <label className="text-sm sm:col-span-2">Sinyal (kaynak ne diyor?)<textarea name="signal" required rows={2} defaultValue={g.excerpt.slice(0, 300)} className="pnl-input w-full" /></label>
                <label className="text-sm sm:col-span-2">Olası ihtiyaç (tahmin)<input name="need" className="pnl-input w-full" /></label>
                <label className="text-sm">Uyan hizmetler (virgülle)<input name="services" defaultValue="pallet storage, B2B distribution" className="pnl-input w-full" /></label>
                <label className="text-sm">Güven<select name="confidence" defaultValue="medium" className="pnl-input w-full"><option value="high">Yüksek</option><option value="medium">Orta</option><option value="low">Düşük</option></select></label>
                {(Object.keys(SCORE_WEIGHTS) as ScoreKey[]).map((k) => (
                  <div key={k} className="grid grid-cols-[5rem_1fr] gap-2 sm:col-span-2 items-end">
                    <label className="text-sm">{`0–${SCORE_WEIGHTS[k]}`}<input name={`p_${k}`} type="number" min={0} max={SCORE_WEIGHTS[k]} required className="pnl-input w-full" /></label>
                    <label className="text-sm">{SCORE_LABELS[k]}: gerekçe<input name={`r_${k}`} required className="pnl-input w-full" /></label>
                  </div>
                ))}
                <label className="text-sm sm:col-span-2">Sonraki adım<input name="next_action" className="pnl-input w-full" /></label>
                <button className="pnl-btn-primary sm:col-span-2">Radara kaydet</button>
              </form>
            </details>
          </div>
        </Card>
      ))}
    </PanelShell>
  );
}
