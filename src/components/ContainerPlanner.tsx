"use client";

import Emoji from "@/components/visual/Emoji";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { trackCtaClick, trackFormStart, trackWhatsappClick, waVariant } from "@/lib/gtag";
import { quoteLink } from "@/lib/quote-params";

/**
 * Container arrival planner. Produces a suggested planning timeline from the ETA.
 * Uses only published facts: road distances from SS6 7FY, the import steps in the UK
 * importing guide, the unloading process and the £3.50 + VAT pallet storage rate.
 * Planning dates are suggestions, not operational commitments.
 */

type Port = "gateway" | "tilbury" | "felixstowe" | "other";
type Box = "20" | "40" | "40hc" | "lcl";
type Load = "pallets" | "loose";
type Customs = "arca" | "own" | "unsure";
type Next = "store" | "crossdock" | "both";

const ROUTE: Record<Exclude<Port, "other">, { miles: number; km: number; mins: { en: string; tr: string; pl: string; de: string; fr: string } }> = {
  gateway: { miles: 13, km: 21, mins: { en: "~20 minutes", tr: "~20 dakika", pl: "ok. 20 minut", de: "ca. 20 Minuten", fr: "environ 20 minutes" } },
  tilbury: { miles: 16, km: 26, mins: { en: "~20 minutes", tr: "~20 dakika", pl: "ok. 20 minut", de: "ca. 20 Minuten", fr: "environ 20 minutes" } },
  felixstowe: { miles: 62, km: 99, mins: { en: "~1¼ hours", tr: "~1 saat 15 dakika", pl: "ok. 1 godz. 15 min", de: "ca. 1¼ Stunden", fr: "environ 1 h 15" } },
};

/** Floor positions for standard UK pallets (1200 × 1000 mm), single-stacked: a common rule of thumb. */
const DEFAULT_PALLETS: Record<Box, number> = { "20": 10, "40": 20, "40hc": 20, lcl: 4 };
const RATE = 3.5;

const QUOTE_PATH = { en: "/en/request-a-quote", pl: "/pl/zapytanie-ofertowe", de: "/de/angebot-anfordern", fr: "/fr/demande-de-devis" } as const;
const FROM_PATH = { en: "/en/container-arrival-planner", pl: "/pl/planer-przyjecia-kontenera", de: "/de/container-ankunftsplaner", fr: "/fr/planificateur-arrivee-conteneur" } as const;
const PALLETS_WORD = { en: "pallets", tr: "palet", pl: "palet", de: "Paletten", fr: "palettes" } as const;
const WA_INTRO = {
  en: "Hello, I'd like to plan a container delivery: ",
  tr: "Merhaba, konteyner teslimatı planlamak istiyorum: ",
  pl: "Dzień dobry, chcę zaplanować dostawę kontenera: ",
  de: "Guten Tag, ich möchte eine Containerlieferung planen: ",
  fr: "Bonjour, je souhaite planifier une livraison de conteneur : ",
} as const;

const T = {
  en: {
    port: "Arrival port", ports: { gateway: "DP World London Gateway", tilbury: "Port of Tilbury", felixstowe: "Port of Felixstowe", other: "Other / not sure" },
    box: "Container", boxes: { "20": "20ft FCL", "40": "40ft FCL", "40hc": "40ft high-cube FCL", lcl: "LCL / part load" },
    load: "How is it loaded?", loads: { pallets: "Palletised", loose: "Loose-loaded (floor-loaded cartons)" },
    eta: "Estimated arrival at port (ETA)",
    customs: "Who handles UK customs?", customsOpts: { arca: "Arca Trade Group (our parent company)", own: "My own forwarder or customs agent", unsure: "Not sure yet" },
    next: "After unloading", nexts: { store: "Store in the warehouse", crossdock: "Send straight on (cross-dock)", both: "Store part, send part on" },
    pallets: "Expected pallets",
    palletsHint: "Rule of thumb: about 10 standard UK pallets fit on the floor of a 20ft container and about 20 in a 40ft. Change it to your real number.",
    plan: "Your container arrival plan",
    route: (p: string, mi: number, km: number, t: string) => `${p} → Rayleigh, Essex: ${mi} miles / ${km} km, ${t} by road (free-flow).`,
    routeOther: "Tell us the arrival port and we will plan the haulage to Rayleigh, Essex.",
    by: "By", onArrival: "On arrival", afterRelease: "After customs release",
    steps: {
      importer: "Confirm the importer of record has a GB EORI number and the commodity code for every product.",
      docsArca: "Send the commercial invoice, packing list and transport document to Arca Trade Group's customs team.",
      docsOwn: "Confirm your forwarder or customs agent will lodge the import declaration in CDS, and share the documents with them.",
      docsUnsure: "Decide who lodges the import declaration in CDS. Arca Trade Group can do this for you.",
      preadvice: "Send pre-advice to LondraDepo: container number, ETA, packing list and carton counts per SKU.",
      preadviceLoose: "Flag that the cartons are loose-loaded so palletising and labelling can be planned and quoted before arrival.",
      slot: "Confirm haulage from the port (Arca Trade Group or your forwarder) and agree the delivery slot at Rayleigh.",
      arrive: "Declaration lodged before or on arrival. Customs duty is paid on release; import VAT is paid or accounted for (postponed VAT accounting if VAT-registered).",
      haul: "Container hauled to Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY.",
      unload: "Unloaded, counted against the packing list, visible damage photographed and discrepancies reported.",
      palletise: "Loose cartons palletised, labelled and sorted by SKU.",
      wms: "Stock booked into Mintsoft WMS.",
      store: "Stored and released as orders arrive.",
      crossdock: "Sent on to your UK customers or to Amazon.",
      both: "Part stored, part sent straight on to customers or Amazon.",
    },
    storage: (n: number, w: string) => `Storage for ${n} pallets starts from ${w} + VAT per week (£3.50 + VAT per pallet per week).`,
    note: "Suggested planning dates, not guaranteed timings. Port release, customs checks and haulage availability can change them.",
    quote: "Get an unloading quote with this plan", wa: "Send this plan on WhatsApp", print: "Print or save as PDF",
    locale: "en-GB",
  },
  tr: {
    port: "Varış limanı", ports: { gateway: "DP World London Gateway", tilbury: "Tilbury Limanı", felixstowe: "Felixstowe Limanı", other: "Diğer / emin değilim" },
    box: "Konteyner", boxes: { "20": "20ft FCL", "40": "40ft FCL", "40hc": "40ft high-cube FCL", lcl: "LCL / parsiyel yük" },
    load: "Yükleme şekli", loads: { pallets: "Paletli", loose: "Dökme (paletsiz koliler)" },
    eta: "Limana tahmini varış (ETA)",
    customs: "UK gümrüklemesini kim yapacak?", customsOpts: { arca: "Arca Trade Group (bağlı olduğumuz şirket)", own: "Kendi nakliyecim veya gümrük müşavirim", unsure: "Henüz belli değil" },
    next: "Boşaltmadan sonra", nexts: { store: "Depoda stoklansın", crossdock: "Doğrudan sevk edilsin (cross-dock)", both: "Bir kısmı stok, bir kısmı sevk" },
    pallets: "Tahmini palet sayısı",
    palletsHint: "Genel kural: 20ft konteynerin tabanına yaklaşık 10, 40ft konteynere yaklaşık 20 standart UK paleti sığar. Gerçek sayınızı girin.",
    plan: "Konteyner varış planınız",
    route: (p: string, mi: number, km: number, t: string) => `${p} → Rayleigh, Essex: ${mi} mil / ${km} km, karayoluyla ${t} (trafiksiz).`,
    routeOther: "Varış limanını yazın, Rayleigh, Essex'e taşımayı birlikte planlayalım.",
    by: "En geç", onArrival: "Varışta", afterRelease: "Gümrükten çekildikten sonra",
    steps: {
      importer: "İthalatçının GB EORI numarası olduğunu ve her ürünün UK gümrük tarife kodunu (commodity code) teyit edin.",
      docsArca: "Ticari fatura, ambalaj listesi ve taşıma belgesini Arca Trade Group gümrük ekibine gönderin.",
      docsOwn: "Nakliyecinizin veya gümrük müşavirinizin ithalat beyannamesini CDS'te vereceğini teyit edin ve belgeleri paylaşın.",
      docsUnsure: "İthalat beyannamesini CDS'te kimin vereceğine karar verin. Arca Trade Group bunu sizin için yapabilir.",
      preadvice: "LondraDepo'ya ön bildirim gönderin: konteyner numarası, ETA, ambalaj listesi ve SKU başına koli sayısı.",
      preadviceLoose: "Kolilerin dökme yüklendiğini belirtin; paletleme ve etiketleme varıştan önce planlansın ve fiyatlansın.",
      slot: "Limandan taşımayı (Arca Trade Group veya nakliyeciniz) teyit edin ve Rayleigh'deki teslim saatini netleştirin.",
      arrive: "Beyanname varıştan önce veya varışta verilir. Gümrük vergisi tahliyede ödenir; ithalat KDV'si ödenir veya beyan edilir (KDV kayıtlıysanız ertelenmiş KDV muhasebesi).",
      haul: "Konteyner Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY adresine taşınır.",
      unload: "Boşaltılır, ambalaj listesiyle karşılaştırılarak sayılır, görünür hasar fotoğraflanır ve farklar bildirilir.",
      palletise: "Dökme koliler paletlenir, etiketlenir ve SKU'ya göre ayrılır.",
      wms: "Stok Mintsoft WMS'e kaydedilir.",
      store: "Depolanır ve siparişler geldikçe sevk edilir.",
      crossdock: "UK müşterilerinize veya Amazon'a sevk edilir.",
      both: "Bir kısmı depolanır, bir kısmı doğrudan müşterilere veya Amazon'a sevk edilir.",
    },
    storage: (n: number, w: string) => `${n} palet için depolama haftalık ${w} + KDV'den başlar (palet başına haftalık £3,50 + KDV).`,
    note: "Önerilen planlama tarihleridir, garanti edilen süreler değildir. Liman tahliyesi, gümrük kontrolleri ve taşıma müsaitliği bunları değiştirebilir.",
    quote: "Bu planla boşaltma teklifi iste", wa: "Planı WhatsApp'tan gönder", print: "Yazdır veya PDF olarak kaydet",
    locale: "tr-TR",
  },
  pl: {
    port: "Port docelowy", ports: { gateway: "DP World London Gateway", tilbury: "Port Tilbury", felixstowe: "Port Felixstowe", other: "Inny / nie wiem" },
    box: "Kontener", boxes: { "20": "20ft FCL", "40": "40ft FCL", "40hc": "40ft high-cube FCL", lcl: "LCL / ładunek częściowy" },
    load: "Sposób załadunku", loads: { pallets: "Na paletach", loose: "Luzem (kartony ładowane na podłogę)" },
    eta: "Przewidywane przybycie do portu (ETA)",
    customs: "Kto obsługuje odprawę celną w UK?", customsOpts: { arca: "Arca Trade Group (nasza firma matka)", own: "Mój spedytor lub agent celny", unsure: "Jeszcze nie wiem" },
    next: "Po rozładunku", nexts: { store: "Składować w magazynie", crossdock: "Wysłać od razu dalej (cross-dock)", both: "Część składować, część wysłać dalej" },
    pallets: "Oczekiwana liczba palet",
    palletsHint: "Zasada praktyczna: na podłodze kontenera 20ft mieści się ok. 10 standardowych palet brytyjskich, a w 40ft ok. 20. Wpisz swoją rzeczywistą liczbę.",
    plan: "Twój plan przyjęcia kontenera",
    route: (p: string, mi: number, km: number, t: string) => `${p} → Rayleigh, Essex: ${mi} mil / ${km} km, ${t} drogą (bez korków).`,
    routeOther: "Podaj port docelowy, a zaplanujemy transport do Rayleigh w Essex.",
    by: "Do", onArrival: "W dniu przybycia", afterRelease: "Po zwolnieniu przez urząd celny",
    steps: {
      importer: "Upewnij się, że importer ma numer GB EORI oraz kod towarowy (commodity code) dla każdego produktu.",
      docsArca: "Wyślij fakturę handlową, listę pakunkową i dokument przewozowy do zespołu celnego Arca Trade Group.",
      docsOwn: "Potwierdź, że Twój spedytor lub agent celny złoży zgłoszenie importowe w systemie CDS, i przekaż mu dokumenty.",
      docsUnsure: "Ustal, kto złoży zgłoszenie importowe w CDS. Może to zrobić Arca Trade Group.",
      preadvice: "Wyślij awizację do LondraDepo: numer kontenera, ETA, lista pakunkowa i liczba kartonów dla każdego SKU.",
      preadviceLoose: "Zaznacz, że kartony są załadowane luzem, aby paletyzację i etykietowanie zaplanować i wycenić przed przybyciem.",
      slot: "Potwierdź transport z portu (Arca Trade Group lub Twój spedytor) i uzgodnij termin dostawy do Rayleigh.",
      arrive: "Zgłoszenie złożone przed przybyciem lub w dniu przybycia. Cło płaci się przy zwolnieniu towaru; VAT importowy jest opłacany lub rozliczany (odroczone rozliczenie VAT, jeśli jesteś płatnikiem VAT).",
      haul: "Kontener jedzie do Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY.",
      unload: "Rozładunek, liczenie według listy pakunkowej, zdjęcia widocznych uszkodzeń i zgłoszenie rozbieżności.",
      palletise: "Luźne kartony układamy na paletach, etykietujemy i sortujemy według SKU.",
      wms: "Stan towaru rejestrujemy w systemie Mintsoft WMS.",
      store: "Towar jest składowany i wydawany w miarę napływu zamówień.",
      crossdock: "Wysyłka dalej do Twoich klientów w UK lub do Amazon.",
      both: "Część towaru jest składowana, a część wysyłana od razu do klientów lub do Amazon.",
    },
    storage: (n: number, w: string) => `Składowanie ${n} palet zaczyna się od ${w} + VAT tygodniowo (3,50 £ + VAT za paletę tygodniowo).`,
    note: "Proponowane daty planistyczne, nie gwarantowane terminy. Zwolnienie w porcie, kontrole celne i dostępność transportu mogą je zmienić.",
    quote: "Poproś o wycenę rozładunku z tym planem", wa: "Wyślij plan przez WhatsApp", print: "Drukuj lub zapisz jako PDF",
    locale: "pl-PL",
  },
  de: {
    port: "Ankunftshafen", ports: { gateway: "DP World London Gateway", tilbury: "Hafen Tilbury", felixstowe: "Hafen Felixstowe", other: "Anderer / unsicher" },
    box: "Container", boxes: { "20": "20ft FCL", "40": "40ft FCL", "40hc": "40ft High-Cube FCL", lcl: "LCL / Teilladung" },
    load: "Wie ist die Ware verladen?", loads: { pallets: "Palettiert", loose: "Lose (Kartons auf dem Boden verladen)" },
    eta: "Voraussichtliche Ankunft im Hafen (ETA)",
    customs: "Wer übernimmt die britische Zollabfertigung?", customsOpts: { arca: "Arca Trade Group (unsere Muttergesellschaft)", own: "Mein eigener Spediteur oder Zollagent", unsure: "Noch unklar" },
    next: "Nach dem Entladen", nexts: { store: "Im Lager einlagern", crossdock: "Direkt weiterversenden (Cross-Dock)", both: "Teils einlagern, teils weiterversenden" },
    pallets: "Erwartete Paletten",
    palletsHint: "Faustregel: Auf den Boden eines 20ft-Containers passen etwa 10 britische Standardpaletten, in einen 40ft-Container etwa 20. Tragen Sie Ihre tatsächliche Zahl ein.",
    plan: "Ihr Plan für die Containerankunft",
    route: (p: string, mi: number, km: number, t: string) => `${p} → Rayleigh, Essex: ${mi} Meilen / ${km} km, ${t} auf der Straße (ohne Verkehr).`,
    routeOther: "Nennen Sie uns den Ankunftshafen, dann planen wir den Transport nach Rayleigh, Essex.",
    by: "Bis", onArrival: "Bei Ankunft", afterRelease: "Nach der Zollfreigabe",
    steps: {
      importer: "Prüfen Sie, dass der Importeur eine GB-EORI-Nummer und für jedes Produkt den Warentarifcode (Commodity Code) hat.",
      docsArca: "Senden Sie Handelsrechnung, Packliste und Transportdokument an das Zollteam der Arca Trade Group.",
      docsOwn: "Bestätigen Sie, dass Ihr Spediteur oder Zollagent die Importanmeldung im CDS abgibt, und geben Sie ihm die Dokumente.",
      docsUnsure: "Klären Sie, wer die Importanmeldung im CDS abgibt. Die Arca Trade Group kann das für Sie übernehmen.",
      preadvice: "Senden Sie die Voranmeldung an LondraDepo: Containernummer, ETA, Packliste und Kartonanzahl je SKU.",
      preadviceLoose: "Weisen Sie darauf hin, dass die Kartons lose verladen sind, damit Palettierung und Etikettierung vor der Ankunft geplant und kalkuliert werden können.",
      slot: "Bestätigen Sie den Transport ab Hafen (Arca Trade Group oder Ihr Spediteur) und vereinbaren Sie den Anlieferzeitpunkt in Rayleigh.",
      arrive: "Anmeldung vor oder bei Ankunft abgegeben. Zoll wird bei Freigabe gezahlt; die Einfuhrumsatzsteuer wird gezahlt oder verrechnet (aufgeschobene Verrechnung, wenn Sie umsatzsteuerlich registriert sind).",
      haul: "Container wird nach Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY gefahren.",
      unload: "Entladen, anhand der Packliste gezählt, sichtbare Schäden fotografiert und Abweichungen gemeldet.",
      palletise: "Lose Kartons werden palettiert, etikettiert und nach SKU sortiert.",
      wms: "Bestand wird im Mintsoft WMS gebucht.",
      store: "Eingelagert und bei Bestelleingang ausgeliefert.",
      crossdock: "Weiterversand an Ihre Kunden in UK oder an Amazon.",
      both: "Teils eingelagert, teils direkt an Kunden oder Amazon weiterversendet.",
    },
    storage: (n: number, w: string) => `Lagerung für ${n} Paletten beginnt bei ${w} zzgl. MwSt. pro Woche (3,50 £ zzgl. MwSt. pro Palette und Woche).`,
    note: "Vorgeschlagene Planungsdaten, keine garantierten Zeiten. Hafenfreigabe, Zollkontrollen und Transportverfügbarkeit können sie verändern.",
    quote: "Angebot für die Entladung mit diesem Plan anfordern", wa: "Plan per WhatsApp senden", print: "Drucken oder als PDF speichern",
    locale: "de-DE",
  },
  fr: {
    port: "Port d'arrivée", ports: { gateway: "DP World London Gateway", tilbury: "Port de Tilbury", felixstowe: "Port de Felixstowe", other: "Autre / je ne sais pas" },
    box: "Conteneur", boxes: { "20": "20ft FCL", "40": "40ft FCL", "40hc": "40ft high-cube FCL", lcl: "LCL / lot partiel" },
    load: "Comment la marchandise est-elle chargée ?", loads: { pallets: "Palettisée", loose: "En vrac (cartons chargés au sol)" },
    eta: "Arrivée estimée au port (ETA)",
    customs: "Qui gère le dédouanement britannique ?", customsOpts: { arca: "Arca Trade Group (notre maison mère)", own: "Mon propre transitaire ou déclarant en douane", unsure: "Pas encore défini" },
    next: "Après le déchargement", nexts: { store: "Stocker dans l'entrepôt", crossdock: "Réexpédier directement (cross-dock)", both: "Stocker une partie, réexpédier le reste" },
    pallets: "Nombre de palettes attendu",
    palletsHint: "Règle empirique : environ 10 palettes britanniques standard tiennent au sol d'un conteneur 20ft et environ 20 dans un 40ft. Indiquez votre nombre réel.",
    plan: "Votre plan d'arrivée de conteneur",
    route: (p: string, mi: number, km: number, t: string) => `${p} → Rayleigh, Essex : ${mi} miles / ${km} km, ${t} par la route (hors circulation dense).`,
    routeOther: "Indiquez-nous le port d'arrivée et nous planifierons le transport jusqu'à Rayleigh, dans l'Essex.",
    by: "Avant le", onArrival: "À l'arrivée", afterRelease: "Après la mainlevée douanière",
    steps: {
      importer: "Vérifiez que l'importateur dispose d'un numéro GB EORI et du code marchandise (commodity code) de chaque produit.",
      docsArca: "Envoyez la facture commerciale, la liste de colisage et le document de transport à l'équipe douane d'Arca Trade Group.",
      docsOwn: "Confirmez que votre transitaire ou déclarant en douane déposera la déclaration d'importation dans le CDS, et transmettez-lui les documents.",
      docsUnsure: "Décidez qui dépose la déclaration d'importation dans le CDS. Arca Trade Group peut s'en charger pour vous.",
      preadvice: "Envoyez le préavis à LondraDepo : numéro de conteneur, ETA, liste de colisage et nombre de cartons par référence.",
      preadviceLoose: "Signalez que les cartons sont chargés en vrac afin que la palettisation et l'étiquetage soient planifiés et chiffrés avant l'arrivée.",
      slot: "Confirmez le transport depuis le port (Arca Trade Group ou votre transitaire) et convenez du créneau de livraison à Rayleigh.",
      arrive: "Déclaration déposée avant ou à l'arrivée. Les droits de douane sont payés à la mainlevée ; la TVA à l'importation est payée ou autoliquidée (autoliquidation différée si vous êtes assujetti à la TVA).",
      haul: "Conteneur acheminé à Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY.",
      unload: "Déchargé, compté d'après la liste de colisage, dommages visibles photographiés et écarts signalés.",
      palletise: "Cartons en vrac palettisés, étiquetés et triés par référence.",
      wms: "Stock enregistré dans Mintsoft WMS.",
      store: "Stocké puis expédié au fil des commandes.",
      crossdock: "Réexpédié vers vos clients au Royaume-Uni ou vers Amazon.",
      both: "Une partie stockée, une partie réexpédiée directement aux clients ou à Amazon.",
    },
    storage: (n: number, w: string) => `Le stockage de ${n} palettes commence à ${w} HT par semaine (3,50 £ HT par palette et par semaine).`,
    note: "Dates de planification suggérées, et non délais garantis. La mainlevée au port, les contrôles douaniers et la disponibilité du transport peuvent les modifier.",
    quote: "Demander un devis de déchargement avec ce plan", wa: "Envoyer ce plan sur WhatsApp", print: "Imprimer ou enregistrer en PDF",
    locale: "fr-FR",
  },
} as const;

function addDays(iso: string, d: number) {
  const dt = new Date(`${iso}T12:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + d);
  return dt;
}

export default function ContainerPlanner({ lang = "en" }: { lang?: "en" | "tr" | "pl" | "de" | "fr" }) {
  const t = T[lang];
  const [port, setPort] = useState<Port>("tilbury");
  const [box, setBox] = useState<Box>("40hc");
  const [load, setLoad] = useState<Load>("pallets");
  const [eta, setEta] = useState("");
  const [customs, setCustoms] = useState<Customs>("arca");
  const [next, setNext] = useState<Next>("store");
  const [pallets, setPallets] = useState(DEFAULT_PALLETS["40hc"]);
  const used = useRef(false);

  // Default ETA three weeks out, set on the client to keep the page static.
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 21);
    setEta(d.toISOString().slice(0, 10));
  }, []);

  const touch = () => {
    if (!used.current) {
      used.current = true;
      trackFormStart(`container_planner_${lang}`);
    }
  };

  const fmt = useMemo(() => new Intl.DateTimeFormat(t.locale, lang === "en" ? { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" } : { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }), [t.locale, lang]);
  const gbp = useMemo(() => new Intl.NumberFormat(t.locale, { style: "currency", currency: "GBP" }), [t.locale]);
  // Deadlines before arrival move back to the previous working day (Friday) if they fall on a weekend.
  const date = (d: number) => {
    if (!eta) return "";
    const dt = addDays(eta, d);
    if (d < 0) while (dt.getUTCDay() === 0 || dt.getUTCDay() === 6) dt.setUTCDate(dt.getUTCDate() - 1);
    return fmt.format(dt);
  };

  const docs = customs === "arca" ? t.steps.docsArca : customs === "own" ? t.steps.docsOwn : t.steps.docsUnsure;
  const before: [string, string[]][] = [
    [`${t.by} ${date(-21)}`, [t.steps.importer, docs]],
    [`${t.by} ${date(-7)}`, load === "loose" ? [t.steps.preadvice, t.steps.preadviceLoose] : [t.steps.preadvice]],
    [`${t.by} ${date(-3)}`, [t.steps.slot]],
    [`${t.onArrival} · ${date(0)}`, [t.steps.arrive]],
  ];
  const after = [t.steps.haul, t.steps.unload, ...(load === "loose" ? [t.steps.palletise] : []), t.steps.wms, t.steps[next]];
  const route = port === "other" ? t.routeOther : t.route(t.ports[port], ROUTE[port].miles, ROUTE[port].km, ROUTE[port].mins[lang]);
  const storeNote = next !== "crossdock" && load === "pallets" ? t.storage(pallets, gbp.format(pallets * RATE)) : "";

  const summary = [
    `${t.boxes[box]}, ${t.loads[load]}, ${t.ports[port]}, ETA ${eta}`,
    `${t.customs} ${t.customsOpts[customs]}`,
    `${t.next}: ${t.nexts[next]}${load === "pallets" ? `, ~${pallets} ${PALLETS_WORD[lang]}` : ""}`,
  ].join(". ");
  const quoteHref =
    lang === "tr"
      ? "#teklif"
      : quoteLink(QUOTE_PATH[lang], { service: "container-unloading", pallets: load === "pallets" && pallets, note: `Container planner: ${summary}.`, from: FROM_PATH[lang] });
  const waHref = `https://wa.me/447554195190?text=${encodeURIComponent(WA_INTRO[lang] + summary + ".")}`;

  const print = () => {
    trackCtaClick("planner_print", `container_planner_${lang}`);
    document.body.classList.add("print-planner");
    window.print();
    document.body.classList.remove("print-planner");
  };

  const field = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0b2545]";
  const label = "block text-sm font-semibold text-slate-700 mb-1.5";
  const id = (k: string) => `planner-${k}-${lang}`;

  return (
    <div className="grid gap-6 lg:grid-cols-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="space-y-4 lg:col-span-2">
        <div>
          <label htmlFor={id("port")} className={label}>{t.port}</label>
          <select id={id("port")} className={field} value={port} onChange={(e) => { touch(); setPort(e.target.value as Port); }}>
            {(Object.keys(t.ports) as Port[]).map((k) => <option key={k} value={k}>{t.ports[k]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("box")} className={label}>{t.box}</label>
          <select id={id("box")} className={field} value={box} onChange={(e) => { touch(); const b = e.target.value as Box; setBox(b); setPallets(DEFAULT_PALLETS[b]); }}>
            {(Object.keys(t.boxes) as Box[]).map((k) => <option key={k} value={k}>{t.boxes[k]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("load")} className={label}>{t.load}</label>
          <select id={id("load")} className={field} value={load} onChange={(e) => { touch(); setLoad(e.target.value as Load); }}>
            {(Object.keys(t.loads) as Load[]).map((k) => <option key={k} value={k}>{t.loads[k]}</option>)}
          </select>
        </div>
        {load === "pallets" && (
          <div>
            <label htmlFor={id("pallets")} className={label}>{t.pallets}</label>
            <input id={id("pallets")} type="number" inputMode="numeric" min={1} max={60} className={field} value={pallets}
              onChange={(e) => { touch(); const n = Math.round(Number(e.target.value)); setPallets(Number.isFinite(n) ? Math.min(60, Math.max(1, n)) : 1); }} />
            <p className="mt-1 text-xs text-slate-500">{t.palletsHint}</p>
          </div>
        )}
        <div>
          <label htmlFor={id("eta")} className={label}>{t.eta}</label>
          <input id={id("eta")} type="date" className={field} value={eta} onChange={(e) => { touch(); if (e.target.value) setEta(e.target.value); }} />
        </div>
        <div>
          <label htmlFor={id("customs")} className={label}>{t.customs}</label>
          <select id={id("customs")} className={field} value={customs} onChange={(e) => { touch(); setCustoms(e.target.value as Customs); }}>
            {(Object.keys(t.customsOpts) as Customs[]).map((k) => <option key={k} value={k}>{t.customsOpts[k]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("next")} className={label}>{t.next}</label>
          <select id={id("next")} className={field} value={next} onChange={(e) => { touch(); setNext(e.target.value as Next); }}>
            {(Object.keys(t.nexts) as Next[]).map((k) => <option key={k} value={k}>{t.nexts[k]}</option>)}
          </select>
        </div>
      </div>

      <div id="planner-print" className="lg:col-span-3 rounded-xl bg-slate-50 border border-slate-200 p-6" aria-live="polite">
        <div className="text-xl font-bold text-[#0b2545] mb-1">{t.plan}</div>
        <div className="text-sm text-slate-600 mb-4">{t.boxes[box]} · {t.loads[load]} · {t.ports[port]}</div>
        <div className="rounded-lg bg-white border border-slate-200 p-3 text-sm text-slate-700 mb-5"><Emoji e="🚚" /> {route}</div>
        {eta && <ol className="space-y-4">
          {before.map(([when, items], i) => (
            <li key={i}>
              <div className="text-sm font-bold text-[#d62839]">{when}</div>
              {items.map((s, j) => <div key={j} className="flex gap-2 text-sm text-slate-700 mt-1"><span aria-hidden="true">☐</span><span>{s}</span></div>)}
            </li>
          ))}
          <li>
            <div className="text-sm font-bold text-[#d62839]">{t.afterRelease}</div>
            {after.map((s, j) => <div key={j} className="flex gap-2 text-sm text-slate-700 mt-1"><span aria-hidden="true">☐</span><span>{s}</span></div>)}
          </li>
        </ol>}
        {storeNote && <div className="mt-5 text-sm font-semibold text-[#0b2545]">{storeNote}</div>}
        <div className="mt-3 text-xs text-slate-500">{t.note}</div>
        <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3 print:hidden">
          <Link href={quoteHref} data-tracked="1" data-cta-source={`container_planner_${lang}`} onClick={() => trackCtaClick(quoteHref, `container_planner_${lang}`)} className="text-center bg-[#d62839] hover:bg-[#c1121f] text-white font-semibold px-6 py-3 rounded-full transition">
            {t.quote}
          </Link>
          <a href={waHref} target="_blank" rel="noopener noreferrer" data-tracked="1" data-cta-source={`container_planner_${lang}`} onClick={() => trackWhatsappClick(`container_planner_${lang}`, waVariant(waHref))} className="text-center bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-full transition">
            {t.wa}
          </a>
          <button type="button" onClick={print} className="text-center border border-slate-300 hover:bg-white text-slate-700 font-semibold px-6 py-3 rounded-full transition">
            {t.print}
          </button>
        </div>
      </div>
    </div>
  );
}
