"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { setStatus, STATUSES, type Status } from "@/lib/panel/radar";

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
