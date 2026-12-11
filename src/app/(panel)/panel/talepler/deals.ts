export const stages = ["Yeni", "Görüşme", "Teklif gönderildi", "Müzakere", "Kazanıldı", "Kaybedildi"];
export type Deal = {
  id: string; label: string; stage: string; owner: string; due: string; note: string;
  revenue: number; cost: number; rate: number; basis: string; version: string;
};
export const openDeal = (d: Deal) => !["Kazanıldı", "Kaybedildi"].includes(d.stage);
export const commission = (d: Deal) =>
  Math.round((d.basis === "Ciro" ? d.revenue : Math.max(0, d.revenue - d.cost)) * d.rate / 10000);

export function parseDeal(data: FormData, id: string, label: string, version: string): Deal {
  const read = (key: string) => String(data.get(key) ?? "").trim();
  function amount(key: string) {
    const value = read(key).replace(",", ".");
    if (!/^\d{1,8}(\.\d{1,2})?$/.test(value)) throw Error();
    return Math.round(Number(value) * 100);
  }
  const d = { id, label, version, owner: read("owner"), note: read("note"), stage: read("stage"),
    due: read("due"), revenue: amount("revenue"), cost: amount("cost"), rate: amount("rate"), basis: read("basis") };
  if (!stages.includes(d.stage) || !d.owner || d.owner.length > 80 || d.note.length > 600 ||
      d.rate > 10000 || !["Ciro", "Brüt kâr"].includes(d.basis)) throw Error();
  if (!openDeal(d)) d.due = "";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(d.due) || new Date(d.due).toISOString().slice(0,10) !== d.due) throw Error();
  return d;
}

export function totals(list: Deal[], today: string) {
  const active = list.filter(openDeal);
  const won = list.filter(d => d.stage === "Kazanıldı");
  return {
    overdue: active.filter(d => d.due < today).length,
    today: active.filter(d => d.due === today).length,
    pipeline: active.reduce((n,d) => n + d.revenue, 0),
    revenue: won.reduce((n,d) => n + d.revenue, 0),
    profit: won.reduce((n,d) => n + d.revenue - d.cost, 0),
    share: won.reduce((n,d) => n + commission(d), 0),
  };
}
