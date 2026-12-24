"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ingest, setStatus, STATUSES, type Status } from "@/lib/panel/radar";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function updateProspect(f: FormData) {
  let msg = "ok";
  try {
    const status = s(f, "status") as Status;
    if (!STATUSES.includes(status)) throw new Error("Geçersiz durum");
    await setStatus(s(f, "domain"), status, s(f, "note"));
  } catch (e) {
    msg = e instanceof Error ? e.message : "hata";
  }
  revalidatePath("/panel/radar");
  redirect(`/panel/radar?m=${encodeURIComponent(msg)}${s(f, "back") ? `&${s(f, "back")}` : ""}`);
}

/** Import a research batch pasted or uploaded in the panel (behind the panel login, no API token needed). */
export async function importProspects(f: FormData) {
  let msg = "ok";
  try {
    const file = f.get("file");
    let text = String(f.get("json") ?? "").trim();
    if (!text && file instanceof File && file.size > 0) {
      if (file.size > 500_000) throw new Error("Dosya çok büyük (en fazla 500 KB)");
      text = (await file.text()).trim();
    }
    if (!text) throw new Error("JSON yapıştırın veya bir .json dosyası seçin");
    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      throw new Error("Geçersiz JSON");
    }
    const r = await ingest(body);
    msg = r.rejected.length
      ? `İçe aktarıldı: ${r.added} yeni, ${r.updated} güncellendi. ${r.rejected.length} kayıt reddedildi: ${r.rejected.slice(0, 5).join("; ")}`
      : `ok:${r.added} yeni, ${r.updated} güncellendi`;
  } catch (e) {
    msg = e instanceof Error ? e.message : "hata";
  }
  revalidatePath("/panel/radar");
  redirect(`/panel/radar?m=${encodeURIComponent(msg)}`);
}
