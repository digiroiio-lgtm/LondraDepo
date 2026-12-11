"use client";
import { useActionState, useState, startTransition } from "react";
import { stages, type Deal } from "./deals";

export default function Editor({ deal, save }: {
  deal: Deal; save: (previous: string, data: FormData) => Promise<string>;
}) {
  const [message, action, pending] = useActionState(save, "");
  const [stage, setStage] = useState(deal.stage);
  return <form onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }} className="grid gap-3 sm:grid-cols-3 my-4">
    <strong className="sm:col-span-3">{deal.label}</strong>
    <label>Aşama<select className="pnl-input w-full" name="stage" value={stage} onChange={e => setStage(e.target.value)}>
      {stages.map(s => <option key={s}>{s}</option>)}</select></label>
    <label>Sorumlu<input className="pnl-input w-full" required maxLength={80} name="owner" defaultValue={deal.owner}/></label>
    <label>Sonraki takip<input className="pnl-input w-full" type="date" name="due" required disabled={["Kazanıldı","Kaybedildi"].includes(stage)} defaultValue={deal.due}/></label>
    {([["revenue","Aylık ciro (£)"], ["cost","Aylık maliyet (£)"], ["rate","Komisyon (%)"]] as const).map(([key,title]) =>
      <label key={key}>{title}<input className="pnl-input w-full" name={key} required type="number" step="0.01" min="0" max={key === "rate" ? 100 : 99999999.99} defaultValue={deal[key]/100}/></label>)}
    <label>Komisyon matrahı<select className="pnl-input w-full" name="basis" defaultValue={deal.basis}><option>Ciro</option><option>Brüt kâr</option></select></label>
    <label className="sm:col-span-2">Sonraki adım veya kapanış notu<textarea className="pnl-input w-full" name="note" maxLength={600} defaultValue={deal.note}/></label>
    <button className="pnl-btn-primary" disabled={pending}>{pending ? "Kaydediliyor…" : "Kaydet"}</button>
    <span role="status" className="sm:col-span-2">{message}</span>
  </form>;
}
