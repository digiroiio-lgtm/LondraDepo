import { createHash, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { PANEL_COOKIE, verifySession } from "@/lib/panel/auth";
import { field, FORMSPREE_FORM, type Submission } from "@/lib/panel/formspree";
import { kv, kvConfigured } from "@/lib/panel/kv";
import { Card, Table } from "@/components/panel/PanelShell";
import { openDeal, parseDeal, totals, type Deal } from "./deals";
import Editor from "./Editor";

const key = "crm:v1:" + FORMSPREE_FORM;
const path = "/panel/talepler";
const money = (n: number) => (n/100).toLocaleString("en-GB",{style:"currency",currency:"GBP"});

export function identity(s: Submission) {
  const stamp = field(s, "_date", "created_at", "date");
  const ref = field(s, "_id", "submission_id") || (stamp && [stamp, field(s,"email","_replyto","eposta"), field(s,"phone","telefon"),field(s,"notes","message","mesaj")]);
  const id = ref ? createHash("sha256").update(JSON.stringify([FORMSPREE_FORM,ref])).digest("hex") : "";
  const label = [field(s,"company","firma","sirket","name","ad","email"),field(s,"service","services","hizmetler"),stamp].filter(Boolean).join(" · ").slice(0,200);
  return {id,label:label || "Talep " + id.slice(0,8)};
}

// Compare versions atomically so an older browser tab cannot overwrite a colleague's edit.
const update = `
 local old = redis.call('HGET',KEYS[1],ARGV[1])
 if old then
   if cjson.decode(old).version ~= ARGV[2] then return 0 end
 elseif ARGV[2] ~= '' then return 0 end
 redis.call('HSET',KEYS[1],ARGV[1],ARGV[3])
 return 1`;

async function save(id: string, label: string, version: string, _previous: string, data: FormData) {
  "use server";
  if (!await verifySession((await cookies()).get(PANEL_COOKIE)?.value) || !/^[a-f0-9]{64}$/.test(id)) return "Oturumu yenileyin.";
  let deal: Deal;
  try { deal = parseDeal(data,id,label,randomUUID()); }
  catch { return "Aşama, sorumlu, tarih ve tutarları kontrol edin."; }
  try {
    if (await kv<number>("EVAL", update, 1, key, id, version, JSON.stringify(deal)) !== 1)
      return "Kayıt değişmiş. Sayfayı yenileyip tekrar deneyin.";
  } catch { return "Kayıt yapılamadı. Veritabanı bağlantısını kontrol edin."; }
  redirect(path + "?saved=1");
}

export default async function Board({ sources, edit, saved }: {
  sources: Submission[]; edit?: string; saved?: string;
}) {
  if (!kvConfigured()) return <Card>Satış takibi için panelin Upstash bağlantısını etkinleştirin.</Card>;
  let list: Deal[];
  try {
    const raw = await kv<string[]>("HVALS",key);
    list = raw.map(v => JSON.parse(v) as Deal);
  } catch { return <Card>Satış kayıtları okunamadı. Talep listesi aşağıda.</Card>; }
  const today = new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/London"}).format(new Date());
  const t = totals(list,today);
  const source = edit && sources.map(identity).find(s => s.id === edit);
  const deal = list.find(d => d.id === edit) ?? (source ? { ...source, owner:"", stage:"Yeni", due:today,
    note:"", rate:0, cost:0, revenue:0, basis:"Ciro", version:"" } : null);
  list.sort((a,b) => (a.due || "z").localeCompare(b.due || "z"));
  return <Card>
    <h2 className="font-semibold">Satış takibi · Londra · {today}</h2>
    {saved === "1" && <p role="status">Fırsat kaydedildi.</p>}
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 my-4">
      {Object.entries({"Geciken":t.overdue,"Bugün":t.today,"Açık teklifler ve fırsatlar":money(t.pipeline),
        "Kazanılan ciro":money(t.revenue),"Brüt kâr":money(t.profit),"Komisyon":money(t.share)}).map(([name,value]) =>
        <div key={name} className="rounded-lg border p-3 text-sm">{name}<strong className="block text-lg">{value}</strong></div>)}
    </div>
    <p className="text-xs">Tüm kayıtlı fırsatlar · Aylık tahminler. Kâr ve komisyon yalnızca kazanılan işlerden hesaplanır. Tek seferlik ücretleri dahil etmeyin.</p>
    {deal ? <Editor key={deal.id + deal.version} deal={deal} save={save.bind(null,deal.id,deal.label,deal.version)}/> :
      edit ? <p>Bu talep bulunamadı.</p> : null}
    {edit && <Link href={path} className="underline">Düzenlemeyi kapat</Link>}
    <Table head={["Takip","Fırsat","Sorumlu","Aşama","Aylık ciro","Not"]} empty="Aşağıdaki taleplerden Takip et seçeneğiyle başlayın."
      rows={list.map(d => [openDeal(d) ? (d.due < today ? "Gecikti · " + d.due : d.due === today ? "Bugün" : d.due) : "Kapalı",
        <Link key={d.id} className="underline" href={path+"?edit="+d.id}>{d.label}</Link>,d.owner,d.stage,money(d.revenue),d.note])}/>
  </Card>;
}
