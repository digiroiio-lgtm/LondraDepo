import Link from "next/link";
import Board, { identity } from "./Board";
import { kvConfigured } from "@/lib/panel/kv";
import PanelShell, { Card, ErrorBox, NotConnected, Table } from "@/components/panel/PanelShell";
import { field, formspreeConfigured, formspreeSubmissions } from "@/lib/panel/formspree";
import { fmtDate, safe } from "@/lib/panel/safe";

export const dynamic = "force-dynamic";

export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ q?: string; view?: string; edit?: string; saved?: string }> }) {
  const { q = "", view = "", edit, saved } = await searchParams;
  if (!formspreeConfigured() && !kvConfigured()) {
    return <PanelShell active="/panel/talepler" title="Gelen talepler"><NotConnected what="Formspree" vars={["FORMSPREE_API_KEY"]} /></PanelShell>;
  }
  const r = await safe(() => formspreeConfigured() ? formspreeSubmissions(200) : Promise.reject<never>(new Error("Formspree bağlı değil.")));
  const needle = String(q).toLowerCase();
  const subs = r.ok ? r.data.filter((s) => !needle || JSON.stringify(s).toLowerCase().includes(needle)) : [];
  const leads = subs.map((s) => {
    const pallets = field(s, "pallets", "pallet_band", "palet", "palet_sayisi");
    const orders = field(s, "monthly_orders", "orders", "aylik_siparis");
    const notes = field(s, "notes", "message", "notlar", "mesaj");
    // Use only the lower bound. Never infer monthly orders from a pallet band.
    const minimum = (value: string) => Number(value.trim().replace(/(\d),(?=\d{3}\b)/g, "$1").match(/^(\d+)(?=\s|$|[+–—-])/)?.[1] ?? 0);
    const large = minimum(pallets) >= 51 || minimum(orders) >= 1000;
    const recurring = /(?:^|[^a-zÀ-ž])(?:weekly|monthly|regular(?:ly)?|haftalık|aylık|düzenli|co tydzień|co miesiąc|wöchentlich|monatlich|hebdomadaire|mensuel(?:le)?)(?!a-zÀ-ž)/iu.test(notes);
    const signal = [large && "Yüksek hacim", recurring && "Sıklık ifadesi"].filter(Boolean).join(" · ");
    return { ...identity(s), large, recurring, cells: [
      fmtDate(field(s, "_date", "created_at", "date")),
      field(s, "company", "sirket", "firma"),
      signal,
      field(s, "country", "ulke"),
      field(s, "services", "service", "hizmetler"),
      pallets, orders, notes,
      field(s, "name", "ad", "full_name", "adSoyad"),
      field(s, "email", "_replyto", "eposta"),
      field(s, "phone", "telefon", "whatsapp"),
      field(s, "product_category", "category", "kategori"),
      field(s, "page_path", "from", "page", "utm_source"),
      field(s, "form_id", "formId", "_form", "lead_type") || "teklif",
    ] };
  });
  const selected = leads.filter((l) => view === "large" ? l.large : view === "recurring" ? l.recurring : true);
  const head = ["Tarih", "Şirket", "Sinyal", "Ülke", "Hizmet", "Palet", "Sipariş/ay", "Not", "Ad", "E-posta", "Telefon", "Kategori", "Kaynak sayfa", "Form"];
  const csvCell = (value: string) => {
    const safeValue = /^[\s\u0000-\u001f]*[=+@-]/.test(value) ? "'" + value : value;
    return '"' + safeValue.replace(/"/g, '""') + '"';
  };
  const csv = "data:text/csv;charset=utf-8," + encodeURIComponent("\uFEFF" + [head, ...selected.map(l => l.cells)].map(row => row.map(csvCell).join(",")).join("\r\n"));
  const rows = selected.map(({ cells, id }) => [kvConfigured() && id ? <Link key={id} className="underline" href={"/panel/talepler?edit="+id}>Takip et</Link> : '—', ...cells.map((value, i) =>
    i === 7 && value ? <details key="notes" className="w-64 whitespace-pre-wrap break-words"><summary className="cursor-pointer">Notu aç</summary>{value}</details> : value
  )]);
  return (
    <PanelShell active="/panel/talepler" title="Gelen talepler">
      <Board sources={r.ok ? r.data : []} edit={edit} saved={saved}/>
      <Card>
        <form className="flex flex-wrap gap-3 mb-4" role="search">
          <label htmlFor="q" className="sr-only">Ara</label>
          <input id="q" name="q" defaultValue={q} placeholder="Ad, şirket, e-posta, hizmet…" className="pnl-input flex-1 min-w-[12rem]" />
          <select aria-label="Talep filtresi" name="view" defaultValue={view} className="pnl-input">
            <option value="">Tümü ({leads.length})</option>
            <option value="large">Yüksek hacim ({leads.filter(l => l.large).length})</option>
            <option value="recurring">Sıklık ifadesi ({leads.filter(l => l.recurring).length})</option>
          </select>
          <button className="pnl-btn-primary">Ara</button>
          {rows.length > 0 && <a href={csv} download="londradepo-talepler.csv" className="pnl-btn-ghost">CSV indir</a>}
        </form>
        <p className="text-sm mb-3">{rows.length} kayıt · Yüksek hacim için alt sınır 51 palet veya ayda 1000 sipariş. Sıklık filtresi notlarda haftalık, aylık ve benzeri ifadeleri arar. Düzenli sevkiyatı müşteriyle doğrulayın.</p>
        {r.ok ? <Table head={["CRM", ...head]} rows={rows} empty="Bu seçimde talep yok." /> : <ErrorBox message={r.error} />}
        <p className="text-xs text-slate-500 mt-3">Kaynak: Formspree (form {process.env.FORMSPREE_FORM_ID || "xoejvawy"}), son 200 kayıt, 5 dk önbellek.</p>
      </Card>
    </PanelShell>
  );
}
