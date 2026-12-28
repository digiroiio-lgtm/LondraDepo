import { LOCALES, LOCALE_ORDER, localeOf, type Locale } from "@/lib/locales";

/**
 * Equivalent pages across languages. Each set lists the same page in every language it exists in
 * (a new language adds its path to the sets it translates). Kept free of page content so client
 * components (language menu) stay small. `src/content/en/index.ts` checks at build time that every
 * English page matches this list.
 */
export type PageSet = Partial<Record<Locale, string>>;

export const PAGE_SETS: ReadonlyArray<PageSet> = [
  // Quote pages (standalone routes; the TR quote page has no exact counterpart).
  { tr: "/", en: "/en", pl: "/pl", de: "/de", fr: "/fr", it: "/it" },
  { tr: "/hakkimizda", en: "/en/about-us", pl: "/pl/o-nas", de: "/de/ueber-uns", fr: "/fr/a-propos", it: "/it/chi-siamo" },
  { tr: "/iletisim", en: "/en/contact", pl: "/pl/kontakt", de: "/de/kontakt", fr: "/fr/contact", it: "/it/contatti" },
  { tr: "/ingiltere-depo-avantajlari", en: "/en/uk-warehousing-benefits", pl: "/pl/zalety-magazynu-w-uk", de: "/de/vorteile-lager-grossbritannien" },
  { tr: "/ingiltere-depo-fiyatlari", en: "/en/uk-warehousing-pricing", pl: "/pl/cennik-magazynowania", de: "/de/lagerkosten-grossbritannien", fr: "/fr/tarifs-entreposage-royaume-uni", it: "/it/prezzi-magazzino-regno-unito" },
  { tr: "/ingiltere-depo", en: "/en/uk-warehousing", pl: "/pl/magazyn-w-wielkiej-brytanii", de: "/de/lager-in-grossbritannien", fr: "/fr/entrepot-royaume-uni", it: "/it/magazzino-regno-unito" },
  { tr: "/ingiltere-3pl", en: "/en/3pl-uk", pl: "/pl/3pl-wielka-brytania", de: "/de/3pl-logistik-grossbritannien", fr: "/fr/logistique-3pl-royaume-uni", it: "/it/logistica-3pl-regno-unito" },
  { tr: "/ingiltere-stoktan-planli-teslimat", en: "/en/call-off-stock-uk", pl: "/pl/zapasy-buforowe-i-dostawy-uk", de: "/de/konsignationslager-abruflieferung-uk", fr: "/fr/stock-a-la-demande-royaume-uni" },
  { tr: "/ingiltereye-toplu-gonderim-ve-dagitim", en: "/en/bulk-shipping-uk-distribution", pl: "/pl/wysylka-zbiorcza-i-dystrybucja-uk", de: "/de/sammelversand-und-distribution-uk" },
  { tr: "/ingiltere-numune-dagitimi", en: "/en/uk-sample-distribution", pl: "/pl/dystrybucja-probek-uk", de: "/de/musterversand-grossbritannien" },
  { tr: "/kurumsal-hediye-ve-promosyon-dagitimi", en: "/en/corporate-gift-fulfilment-uk", pl: "/pl/fulfillment-prezentow-firmowych-uk", de: "/de/firmengeschenke-fulfillment-uk" },
  { tr: "/nakliyeciler-icin-ingiltere-depo-ortakligi", en: "/en/uk-warehouse-partner-for-freight-forwarders", pl: "/pl/partner-magazynowy-dla-spedytorow-uk", de: "/de/lagerpartner-fuer-spediteure-uk" },
  // Same question, audience-appropriate angle: selling into the UK (TR exporters) ↔ entering the UK market.
  { tr: "/turkiyeden-ingiltereye-satis", en: "/en/uk-market-entry", pl: "/pl/wejscie-na-rynek-brytyjski", de: "/de/markteintritt-grossbritannien", it: "/it/ingresso-mercato-regno-unito", fr: "/fr/implantation-marche-britannique" },
  // Same process from both ends: exporting from Turkey to the UK ↔ importing goods into the UK.
  { tr: "/blog/turkiyeden-ingiltereye-ihracat-rehberi", en: "/en/blog/uk-importing-guide", pl: "/pl/blog/import-do-uk-przewodnik", de: "/de/blog/import-nach-grossbritannien-leitfaden" },
  { tr: "/londra-depo", en: "/en/london-warehousing", pl: "/pl/magazyn-londyn", de: "/de/lager-london", fr: "/fr/entrepot-londres" },
  { tr: "/ingiltere-e-ticaret-lojistigi", en: "/en/uk-ecommerce-logistics", pl: "/pl/logistyka-ecommerce-uk", de: "/de/e-commerce-logistik-uk", fr: "/fr/logistique-ecommerce-royaume-uni" },
  { tr: "/siparis-toplama-paketleme", en: "/en/pick-and-pack", pl: "/pl/pick-and-pack", de: "/de/kommissionierung-und-verpackung", fr: "/fr/preparation-de-commandes" },
  { tr: "/shopify-ingiltere-depo", en: "/en/shopify-fulfilment-uk", pl: "/pl/fulfillment-shopify-uk", de: "/de/shopify-fulfillment-uk", it: "/it/fulfillment-shopify-regno-unito", fr: "/fr/fulfillment-shopify-royaume-uni" },
  { tr: "/amazon-ingiltere-depo", en: "/en/amazon-seller-warehousing-uk", pl: "/pl/magazyn-dla-sprzedawcow-amazon", de: "/de/lager-fuer-amazon-haendler" },
  { tr: "/ingiltere-fulfillment", en: "/en/uk-fulfilment", pl: "/pl/fulfillment-wielka-brytania", de: "/de/fulfillment-dienstleistungen-uk", fr: "/fr/fulfillment-royaume-uni", it: "/it/fulfillment-regno-unito" },
  { tr: "/palet-depolama", en: "/en/pallet-storage", pl: "/pl/skladowanie-palet", de: "/de/palettenlager-england", fr: "/fr/stockage-palettes-royaume-uni", it: "/it/stoccaggio-pallet-regno-unito" },
  { tr: "/amazon-prep-uk", en: "/en/amazon-prep-uk", pl: "/pl/amazon-fba-prep", de: "/de/amazon-fba-prep-uk", fr: "/fr/preparation-amazon-fba-royaume-uni", it: "/it/preparazione-amazon-fba-regno-unito" },
  { tr: "/depolama", en: "/en/storage-services", pl: "/pl/uslugi-magazynowe", de: "/de/lagerdienstleistungen" },
  { tr: "/gumrukleme", en: "/en/uk-customs-clearance", pl: "/pl/odprawa-celna-uk", de: "/de/zollabfertigung-uk", fr: "/fr/dedouanement-royaume-uni" },
  { tr: "/ellecleme", en: "/en/cargo-handling", pl: "/pl/obsluga-ladunkow", de: "/de/warenumschlag", fr: "/fr/manutention-marchandises-royaume-uni" },
  { tr: "/nakliye-dagitim", en: "/en/uk-distribution", pl: "/pl/dystrybucja-uk", de: "/de/distribution-grossbritannien", fr: "/fr/distribution-royaume-uni" },
  { tr: "/e-ticaret-fulfillment", en: "/en/ecommerce-fulfilment", pl: "/pl/fulfillment-ecommerce", de: "/de/fulfillment-grossbritannien" },
  { tr: "/amazon-fulfillment", en: "/en/amazon-fulfilment-uk", pl: "/pl/fulfillment-amazon-uk", de: "/de/amazon-fulfillment-uk", fr: "/fr/fulfillment-amazon-royaume-uni" },
  { tr: "/essex-depo", en: "/en/essex-warehouse", pl: "/pl/magazyn-essex", de: "/de/lager-essex", fr: "/fr/entrepot-essex" },
  { tr: "/case-studies/cruyff-uk-fulfillment", en: "/en/case-studies/cruyff-uk-fulfilment", pl: "/pl/studia-przypadkow/cruyff-fulfillment-uk", de: "/de/fallstudien/cruyff-fulfillment-uk" },
  { tr: "/case-studies/pizza-box-distribution-uk", en: "/en/case-studies/pizza-box-distribution-uk", pl: "/pl/studia-przypadkow/dystrybucja-pudelek-na-pizze", de: "/de/fallstudien/pizzakartons-distribution-uk" },
  { tr: "/case-studies/tortilla-uk-distribution", en: "/en/case-studies/tortilla-uk-distribution", pl: "/pl/studia-przypadkow/dystrybucja-tortilli-uk", de: "/de/fallstudien/tortilla-distribution-uk" },
  { tr: "/case-studies/uk-auto-parts-warehouse", en: "/en/case-studies/uk-auto-parts-warehouse", pl: "/pl/studia-przypadkow/magazyn-czesci-samochodowych", de: "/de/fallstudien/kfz-teile-lager-uk" },
  { tr: "/case-studies/uk-walking-treadmill-distribution", en: "/en/case-studies/uk-walking-treadmill-distribution", pl: "/pl/studia-przypadkow/dystrybucja-biezni-uk", de: "/de/fallstudien/walking-pad-distribution-uk" },
  { tr: "/case-studies/arac-koltuk-kaplama-ingiltere-depo", en: "/en/case-studies/car-seat-cover-uk-warehousing", pl: "/pl/studia-przypadkow/magazyn-pokrowcow-samochodowych", de: "/de/fallstudien/autositzbezuege-lager-uk" },
  { tr: "/case-studies/tasinabilir-sarj-istasyonu-ingiltere-operasyonu", en: "/en/case-studies/portable-power-station-uk-operations", pl: "/pl/studia-przypadkow/stacje-zasilania-uk", de: "/de/fallstudien/powerstation-logistik-uk" },
  { tr: "/case-studies", en: "/en/case-studies", pl: "/pl/studia-przypadkow", de: "/de/fallstudien" },
  { tr: "/blog/ingiltere-depo-rehberi", en: "/en/blog/uk-warehousing-guide", pl: "/pl/blog/przewodnik-magazynowanie-uk", de: "/de/blog/lagerung-grossbritannien-leitfaden" },
  { tr: "/blog/ingiltere-fulfillment-nedir", en: "/en/blog/what-is-uk-fulfilment", pl: "/pl/blog/czym-jest-fulfillment-w-uk", de: "/de/blog/was-ist-fulfillment-in-grossbritannien" },
  { tr: "/blog/amazon-prep-uk-rehberi", en: "/en/blog/amazon-prep-uk-guide", pl: "/pl/blog/amazon-prep-uk-przewodnik", de: "/de/blog/amazon-prep-uk-leitfaden" },
  { tr: "/blog/ingiltere-ara-depo-nedir", en: "/en/blog/what-is-a-uk-transit-warehouse", pl: "/pl/blog/magazyn-tranzytowy-w-uk", de: "/de/blog/transitlager-grossbritannien" },
  { tr: "/blog/ingiltere-depo-fiyatlari-2026", en: "/en/blog/uk-warehousing-prices-2026", pl: "/pl/blog/ceny-magazynowania-uk-2026", de: "/de/blog/lagerkosten-grossbritannien-2026" },
  { tr: "/blog/ingiltere-palet-depolama-maliyetleri", en: "/en/blog/uk-pallet-storage-costs", pl: "/pl/blog/koszty-skladowania-palet-uk", de: "/de/blog/kosten-palettenlagerung-uk" },
  { tr: "/blog/amazon-fba-vs-uk-fulfillment", en: "/en/blog/amazon-fba-vs-uk-fulfilment", pl: "/pl/blog/amazon-fba-czy-fulfillment-uk", de: "/de/blog/amazon-fba-oder-uk-fulfillment" },
  { tr: "/blog", en: "/en/blog", pl: "/pl/blog", de: "/de/blog" },
  { tr: "/mobilya-ev-esyasi-depolama", en: "/en/industries/furniture-homeware", pl: "/pl/branze/meble-i-wyposazenie-domu", de: "/de/branchen/moebel-und-wohnen", it: "/it/settori/arredamento-e-casa" },
  { tr: "/privacy-policy", en: "/en/privacy-policy", pl: "/pl/polityka-prywatnosci", de: "/de/datenschutz", fr: "/fr/politique-de-confidentialite", it: "/it/privacy" },
  { tr: "/cookie-policy", en: "/en/cookie-policy", pl: "/pl/polityka-cookies", de: "/de/cookie-richtlinie", fr: "/fr/politique-de-cookies", it: "/it/cookie-policy" },
  { tr: "/sozlesme-kosullari", en: "/en/terms-and-conditions", pl: "/pl/regulamin", de: "/de/agb", fr: "/fr/conditions-generales", it: "/it/termini-e-condizioni" },
  { tr: "/kunye", en: "/en/imprint", pl: "/pl/dane-firmy", de: "/de/impressum", fr: "/fr/mentions-legales", it: "/it/note-legali" },
  { tr: "/turk-sirketleri-icin-ingiltere-depo", en: "/en/uk-warehousing-for-turkish-exporters" },
  { tr: "/ingiltere-depo-maliyet-hesaplama", en: "/en/uk-storage-cost-calculator", pl: "/pl/kalkulator-kosztow-skladowania", de: "/de/lagerkosten-rechner", fr: "/fr/calculateur-cout-stockage" },
  { tr: "/konteyner-varis-planlayici", en: "/en/container-arrival-planner", pl: "/pl/planer-przyjecia-kontenera", de: "/de/container-ankunftsplaner", fr: "/fr/planificateur-arrivee-conteneur" },
  { tr: "/london-gateway-tilbury-depo", en: "/en/london-gateway-tilbury-warehousing", pl: "/pl/magazyn-london-gateway-tilbury", de: "/de/lager-london-gateway-tilbury", fr: "/fr/entrepot-london-gateway-tilbury" },
  { tr: "/felixstowe-liman-depo", en: "/en/felixstowe-port-warehousing", pl: "/pl/magazyn-port-felixstowe", de: "/de/lager-hafen-felixstowe", fr: "/fr/entrepot-felixstowe" },
  { tr: "/amazon-ingiltere-depo-konumlari", en: "/en/amazon-uk-fulfilment-centres", pl: "/pl/centra-amazon-w-uk", de: "/de/amazon-logistikzentren-uk" },
  { tr: "/blog/antrepo-nedir", en: "/en/blog/bonded-warehouse-vs-duty-paid-storage", pl: "/pl/blog/sklad-celny-czy-towar-oclony", de: "/de/blog/zolllager-oder-verzollte-ware" },
  { tr: "/blog/incoterms-rehberi", en: "/en/blog/incoterms-for-uk-imports", pl: "/pl/blog/incoterms-import-do-uk", de: "/de/blog/incoterms-fuer-uk-importe" },
  { tr: "/cbm-palet-hesaplama", en: "/en/cbm-pallet-calculator", pl: "/pl/kalkulator-cbm-palet", de: "/de/cbm-paletten-rechner", fr: "/fr/calculateur-cbm-palettes" },
  { tr: "/konteyner-tipleri", en: "/en/shipping-container-types", pl: "/pl/rodzaje-kontenerow", de: "/de/containertypen" },
  { tr: "/blog/amazon-private-label-toptan", en: "/en/blog/amazon-private-label-wholesale-uk", pl: "/pl/blog/amazon-private-label-i-wholesale-uk", de: "/de/blog/amazon-private-label-und-wholesale-uk" },
  { tr: "/blog/ithalat-belgeleri", en: "/en/blog/uk-import-documents", pl: "/pl/blog/dokumenty-importowe-uk", de: "/de/blog/importdokumente-grossbritannien" },
  { tr: "/konteyner-bosaltma", en: "/en/container-unloading", pl: "/pl/rozladunek-kontenerow", de: "/de/containerentladung", fr: "/fr/dechargement-conteneur-royaume-uni" },
  { tr: "/otomotiv-yedek-parca-depolama", en: "/en/industries/automotive-parts", pl: "/pl/branze/czesci-samochodowe", de: "/de/branchen/kfz-teile" },
  { tr: "/sektorler", en: "/en/industries", pl: "/pl/branze", de: "/de/branchen" },
  { tr: "/teklif-al", en: "/en/request-a-quote", pl: "/pl/zapytanie-ofertowe", de: "/de/angebot-anfordern", fr: "/fr/demande-de-devis", it: "/it/richiesta-preventivo" },
  { tr: "/ingiltere-ithalat-lojistigi", en: "/en/uk-import-logistics", pl: "/pl/import-do-wielkiej-brytanii", de: "/de/import-nach-grossbritannien", fr: "/fr/logistique-import-royaume-uni" },
  { tr: "/limandan-depoya-lojistik", en: "/en/locations/port-to-warehouse-logistics", pl: "/pl/lokalizacje/logistyka-port-magazyn", de: "/de/standorte/hafen-zu-lager-logistik", fr: "/fr/logistique-port-entrepot-royaume-uni" },
  { tr: "/ambalaj-catering-depolama", en: "/en/industries/food-packaging", pl: "/pl/branze/zywnosc-i-opakowania", de: "/de/branchen/lebensmittel-und-verpackung" },
  { tr: "/blog/ingiltere-3pl-nasil-secilir", en: "/en/blog/how-to-choose-a-uk-3pl", pl: "/pl/blog/jak-wybrac-3pl-w-uk", de: "/de/blog/3pl-dienstleister-uk-auswaehlen" },
  { tr: "/blog/ingiltere-ithalat-maliyetleri", en: "/en/blog/uk-import-costs", pl: "/pl/blog/koszty-importu-do-uk", de: "/de/blog/importkosten-grossbritannien" },
  { tr: "/blog/amazon-fba-prep-kontrol-listesi", en: "/en/blog/amazon-fba-prep-checklist", pl: "/pl/blog/lista-kontrolna-amazon-fba-prep", de: "/de/blog/amazon-fba-prep-checkliste" },
];

/** TR ↔ EN pairs (both present), for code that only deals with the two original languages. */
export const PAIRS: ReadonlyArray<readonly [tr: string, en: string]> = PAGE_SETS.filter((s) => s.tr && s.en).map((s) => [s.tr as string, s.en as string] as const);
export const TR_TO_EN = new Map(PAIRS.map(([tr, en]) => [tr, en]));
export const EN_TO_TR = new Map(PAIRS.map(([tr, en]) => [en, tr]));

const BY_PATH = new Map<string, PageSet>();
for (const set of PAGE_SETS) for (const path of Object.values(set)) if (path) BY_PATH.set(path, set);

/** Every language version of a page; a page without a set only has its own language. */
export function pageSet(path: string): PageSet {
  return BY_PATH.get(path) ?? { [localeOf(path)]: path };
}

/** Language menu entries for a page: its counterpart in each other language, or that language's home page. */
export function languageTargets(path: string): { locale: Locale; href: string; exact: boolean }[] {
  const set = pageSet(path);
  const here = localeOf(path);
  return LOCALE_ORDER.filter((l) => l !== here).map((l) => ({ locale: l, href: set[l] ?? LOCALES[l].home, exact: Boolean(set[l]) }));
}

/** Where the two-language switch sends a visitor (first other language). */
export function switchTarget(path: string): { href: string; lang: Locale } {
  const t = languageTargets(path)[0];
  return { href: t.href, lang: t.locale };
}
