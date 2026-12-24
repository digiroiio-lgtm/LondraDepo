/*
 * Topic of a page, sent to GA4 as the event-scoped custom dimension `page_group`.
 * Rules are plain [group, regex source] pairs so the same table runs in TypeScript (custom events, gtag.ts)
 * and in the inline <head> script (automatic events such as page_view, consent-script.ts). First match wins.
 */
export const PAGE_GROUP_RULES: [string, string][] = [
  ["home", "^/(en|de|pl|fr|it)?/?$"],
  ["amazon", "amazon|fba|private-label"],
  ["shopify", "shopify"],
  ["import", "import|ithalat|gumruk|customs|konteyner|container|incoterms|antrepo|bonded|cbm|liman|port|felixstowe|tilbury"],
  ["fulfilment", "fulfil|e-ticaret|ecommerce|pick|siparis"],
  ["storage", "depo|warehous|storage|pallet|palet"],
  ["quote", "quote|teklif|angebot|devis|preventivo|ofertow|contact|iletisim|kontakt|contatti"],
  ["industries", "industries|sektorler|branchen|branze|settori|secteurs|case-stud|fallstud|studia-przypadkow"],
];

export function pageGroup(path: string): string {
  const p = path.toLowerCase();
  for (const [group, re] of PAGE_GROUP_RULES) if (new RegExp(re).test(p)) return group;
  return "other";
}
