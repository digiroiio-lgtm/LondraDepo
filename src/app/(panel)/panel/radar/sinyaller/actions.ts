"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { SCORE_WEIGHTS, upsert, validate, type ScoreKey } from "@/lib/panel/radar";
import { dismissSignal, getSignal } from "@/lib/panel/scans";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const back = (msg: string): never => {
  revalidatePath("/panel/radar/sinyaller");
  revalidatePath("/panel/radar");
  redirect(`/panel/radar/sinyaller?m=${encodeURIComponent(msg)}`);
};

export async function dismiss(f: FormData) {
  await dismissSignal(s(f, "id"));
  back("ok:Sinyal elendi; bir daha gelmez.");
}

/** Reviewed signal → Prospect Radar record. Same validation as the API (source URL and a reason for every score). */
export async function promote(f: FormData) {
  let msg = "ok:Radara eklendi.";
  try {
    const sig = await getSignal(s(f, "id"));
    if (!sig) throw new Error("Sinyal bulunamadı");
    const scores = Object.fromEntries(
      (Object.keys(SCORE_WEIGHTS) as ScoreKey[]).map((k) => [k, { points: Number(s(f, `p_${k}`)), reason: s(f, `r_${k}`) }]),
    );
    const v = validate({
      company: s(f, "company"),
      website: s(f, "website"),
      country: sig.market,
      sector: sig.sector,
      signal: s(f, "signal"),
      need: s(f, "need"),
      services: s(f, "services").split(",").map((x) => x.trim()).filter(Boolean),
      evidence: [{ url: sig.url, title: sig.title, published: sig.published?.slice(0, 10) }],
      confidence: s(f, "confidence"),
      scores,
      next_action: s(f, "next_action"),
      run: `queue-${new Date().toISOString().slice(0, 10)}`,
    });
    if (!v.ok) throw new Error(v.error);
    await upsert([v.value]);
    await dismissSignal(sig.id);
  } catch (e) {
    msg = e instanceof Error ? e.message : "hata";
  }
  back(msg);
}
