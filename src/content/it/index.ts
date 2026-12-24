import type { EnPage } from "../en/types";
import { itLegalPages, itPages } from "./pages";
import { itServices } from "./services";
import { PAGE_SETS } from "@/lib/i18n-pairs";
import { imprintPage } from "../imprint";

/** Italian pages (wave 1) rendered by EnPageView. The quote page has its own route (/it/richiesta-preventivo). */
export const IT_PAGES: EnPage[] = [...itPages, ...itServices, ...itLegalPages, imprintPage("it")];

const bySlug = new Map(IT_PAGES.map((p) => [p.slug, p]));

export function getItPage(slug: string): EnPage | undefined {
  return bySlug.get(slug);
}

// Build-time guard: every IT path in the page sets must be a real IT page, and slugs must be unique.
{
  const STANDALONE = new Set(["/it/richiesta-preventivo"]);
  const missing = PAGE_SETS.map((s) => s.it).filter((p): p is string => Boolean(p) && !STANDALONE.has(p as string) && !bySlug.has(p as string));
  if (missing.length) throw new Error(`i18n-pairs.ts lists IT pages that do not exist: ${missing.join(", ")}`);
  if (bySlug.size !== IT_PAGES.length) throw new Error("Duplicate IT page slug");
}
