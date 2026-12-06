"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { dismissNews, runScan } from "@/lib/panel/scans";
import { deleteKey, getSettings, saveKey, saveSettings, testConnection } from "@/lib/panel/tavily";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const back = (msg: string): never => {
  revalidatePath("/panel/tavily");
  redirect(`/panel/tavily?m=${encodeURIComponent(msg)}`);
};
const err = (e: unknown) => (e instanceof Error ? e.message : "hata");

export async function saveTavilyKey(f: FormData) {
  let msg = "ok:Anahtar kaydedildi.";
  try {
    await saveKey(s(f, "key"));
  } catch (e) {
    msg = err(e);
  }
  back(msg);
}

export async function removeTavilyKey() {
  let msg = "ok:Anahtar silindi. Taramalar durdu.";
  try {
    await deleteKey();
  } catch (e) {
    msg = err(e);
  }
  back(msg);
}

export async function testTavily() {
  let msg: string;
  try {
    await testConnection();
    msg = "ok:Bağlantı çalışıyor (1 kredi kullanıldı).";
  } catch (e) {
    msg = err(e);
  }
  back(msg);
}

export async function updateTavilySettings(f: FormData) {
  let msg = "ok:Ayarlar kaydedildi.";
  try {
    const cur = await getSettings();
    await saveSettings({
      weekly: f.get("weekly") === "on",
      maxSearches: Number(s(f, "maxSearches")) || cur.maxSearches,
      monthlyCap: Number(s(f, "monthlyCap")) || cur.monthlyCap,
      depth: s(f, "depth") === "advanced" ? "advanced" : "basic",
    });
  } catch (e) {
    msg = err(e);
  }
  back(msg);
}

export async function scanNow() {
  let msg: string;
  try {
    const r = await runScan("manual");
    msg = `ok:Tarama bitti: ${r.searches} arama, ${r.signals} yeni sinyal, ${r.news} haber${r.errors.length ? `, ${r.errors.length} hata (aşağıda)` : ""}.`;
  } catch (e) {
    msg = err(e);
  }
  back(msg);
}

export async function removeNews(f: FormData) {
  await dismissNews(s(f, "id"));
  back("ok:Haber listeden kaldırıldı.");
}
