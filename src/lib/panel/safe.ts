/** Run a data loader and return either its value or an error message, so one failing source never breaks a page. */
export async function safe<T>(fn: () => Promise<T>): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  try {
    return { ok: true, data: await fn() };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export const fmtDate = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  const opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" };
  const full = new Intl.DateTimeFormat("tr-TR", opts).format(d);
  // A date stored without a time (shown as 00:00) reads as just the day.
  return / 00:00$/.test(full) ? new Intl.DateTimeFormat("tr-TR", { day: "2-digit", month: "short", year: "numeric", timeZone: "Europe/London" }).format(d) : full;
};
