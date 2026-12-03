import type { EnPage } from "../en/types";
import { frLegalPages, frPages } from "./pages";
import { frServices } from "./services";
import { frTools } from "./tools";
import { PAGE_SETS } from "@/lib/i18n-pairs";
import { imprintPage } from "../imprint";

/** French pages (wave 1) rendered by EnPageView. The quote page has its own route (/fr/demande-de-devis). */
export const FR_PAGES: EnPage[] = [...frPages, ...frServices, ...frTools, ...frLegalPages, imprintPage("fr")];

const bySlug = new Map(FR_PAGES.map((p) => [p.slug, p]));

export function getFrPage(slug: string): EnPage | undefined {
  return bySlug.get(slug);
}

// Build-time guard: every FR path in the page sets must be a real FR page, and slugs must be unique.
{
  const STANDALONE = new Set(["/fr/demande-de-devis"]);
  const missing = PAGE_SETS.map((s) => s.fr).filter((p): p is string => Boolean(p) && !STANDALONE.has(p as string) && !bySlug.has(p as string));
  if (missing.length) throw new Error(`i18n-pairs.ts lists FR pages that do not exist: ${missing.join(", ")}`);
  if (bySlug.size !== FR_PAGES.length) throw new Error("Duplicate FR page slug");
}
