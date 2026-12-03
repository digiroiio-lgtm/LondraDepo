import type { EnPage } from "../en/types";

/** German pages (wave 2). Facts limited to what the site already states; see src/content/de/pages.ts. */
const MODIFIED = "2026-11-28";

export const deBlogA: EnPage[] = [
  {
    slug: "/de/blog/lagerung-grossbritannien-leitfaden",
    serviceBox: { href: "/de/lager-in-grossbritannien", title: "Sie suchen ein Lager in Großbritannien?", text: "Wir nehmen Ware an, lagern sie, wickeln Aufträge ab und liefern aus unserem Lager in Essex, 13 Meilen von London Gateway und ca. 37 Meilen vom Londoner Zentrum.", cta: "Lager in Großbritannien" },
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 6, section: "Lagerung" },
    modified: MODIFIED,
    title: "Lagerung in Großbritannien: So funktioniert es",
    description:
      "Lagerlogistik in UK für Firmen aus dem Ausland: was Lagerdienstleistungen umfassen, für wen sie sich eignen, wie sie ablaufen und wie Sie den Partner wählen.",
    label: "Leitfaden Lagerung in UK",
    h1: "Lagerung in Großbritannien: ein Leitfaden für Unternehmen aus dem Ausland",
    lead:
      "Lagerdienstleistungen in Großbritannien bedeuten, dass Ihre Ware nach der Ankunft in UK sicher eingelagert und bei Bedarf für den Versand an Kunden oder Vertriebskanäle vorbereitet wird. Die meisten Anbieter verbinden Lagerung und Logistik (Wareneingang, Lagerung, Fulfillment und Zustellung) in einem einzigen Vertrag. Ein physischer Bestand in UK verkürzt die Wege zum Kunden, vereinfacht den Import und erleichtert den Verkauf über Marktplätze wie Amazon und Etsy. Dieser Leitfaden erklärt, wie das funktioniert und wie Sie einen Partner auswählen.",
    sections: [
      {
        type: "list",
        h2: "Wer braucht ein Lager in Großbritannien?",
        items: [
          "Marken, die regelmäßig Container nach Großbritannien verschiffen",
          "Online-Händler auf Amazon UK, Etsy oder Shopify",
          "Importeure, die an britische Groß- und Einzelhändler verkaufen",
          "Hersteller aus den Bereichen Lebensmittel, Textilien, Wohnen und Elektronik",
          "Kleine und mittlere Unternehmen, die den britischen Markt testen möchten",
        ],
      },
      {
        type: "steps",
        h2: "So funktioniert die Lagerung in UK",
        items: [
          { title: "Transport", text: "Die Ware kommt per FCL- oder LCL-Container, auf Paletten oder als Paket nach Großbritannien, meist über Ihren Spediteur." },
          { title: "Zoll und Import", text: "Die Ware wird mit der richtigen Warennummer und Einfuhranmeldung in Großbritannien verzollt." },
          { title: "Wareneingang", text: "Im Lager wird die Ware gezählt, geprüft und in den Bestand gebucht." },
          { title: "Lagerung", text: "Die Ware wird je nach Bedarf auf Paletten oder in Fachbodenregalen gelagert." },
          { title: "Auftragsvorbereitung", text: "Aufträge werden kommissioniert, verpackt und für den Versand vorbereitet." },
          { title: "Distribution", text: "Die Aufträge gehen an Ihre Kunden oder an Plattformen wie Amazon." },
        ],
      },
      {
        type: "text",
        h2: "Warum der Standort zählt",
        paras: [
          "Essex gehört zu den praktischsten Lagerregionen Großbritanniens: Die Grafschaft liegt nah an London und hat direkten Zugang zu den Häfen London Gateway, Tilbury und Felixstowe. Unser Lager in Rayleigh liegt 13 Meilen von London Gateway, 16 Meilen von Tilbury und ca. 62 Meilen von Felixstowe entfernt; das Amazon-Logistikzentrum LCY2 erreichen Sie nach ca. 16 Meilen.",
        ],
      },
      {
        type: "list",
        h2: "Worauf Sie bei der Wahl eines Lagerpartners achten sollten",
        items: [
          "Klare, verlässliche Kommunikation, besonders in den ersten Monaten der Zusammenarbeit",
          "Flexible Lagerung mit Abrechnung pro Palette",
          "Fulfillment und Amazon FBA Prep aus einer Hand",
          "Transparente Wochenpreise",
          "Ein System für Bestandsführung und Berichte",
          "Kapazität für die Annahme von Containern",
        ],
      },
    ],
    faqs: [
      { q: "Für wen eignet sich ein Lagerdienstleister in Großbritannien?", a: "Für exportierende Marken, Online-Händler, Großhändler, Lebensmittelhersteller und Importeure, die einen Warenbestand direkt in Großbritannien benötigen, um ihre Kunden dort zu beliefern." },
      { q: "Nehmen Sie palettierte Ware an?", a: "Ja. LondraDepo bietet Palettenlagerung für Unternehmen, die sie benötigen, ab 4,50 £ zzgl. MwSt. pro Palette und Woche, ohne feste Mindestmenge." },
      { q: "Lagern Sie die Ware nur oder verteilen Sie sie auch?", a: "Beides. Neben der Lagerung übernimmt LondraDepo Kommissionierung und Verpackung, E-Commerce-Fulfillment, Amazon FBA Prep und die Distribution von Paketen und Paletten in UK, alles aus demselben Lager in Rayleigh, Essex." },
      { q: "Was kostet die Lagerung in Großbritannien typischerweise?", a: "Bei LondraDepo beginnt die Standard-Palettenlagerung bei 4,50 £ zzgl. MwSt. pro Palette und Woche; 10 Paletten über 4 Wochen ergeben also 40 Palettenwochen zu diesem Satz. Wareneingang, Fulfillment und Zustellung werden separat kalkuliert." },
      { q: "Wie wähle ich einen Lagerpartner in Großbritannien aus?", a: "Vergleichen Sie Anbieter nach Standort, Preisgestaltung jeder Kostenposition, Bestandsübersicht, Vertriebskanälen, Retouren, Mindestmengen, Vertragsbedingungen, Versicherung, Zollunterstützung und Referenzen. Unser 3PL-Ratgeber nennt 12 Fragen, die Sie stellen sollten." },
    ],
    related: [
      "/de/3pl-logistik-grossbritannien",
      "/de/blog/lagerkosten-grossbritannien-2026",
      "/de/blog/transitlager-grossbritannien",
      "/de/blog/was-ist-fulfillment-in-grossbritannien",
      "/de/lager-in-grossbritannien",
      "/de/palettenlager-england",
      "/de/lagerkosten-grossbritannien",
      "/de/lager-essex",
      "/de/fulfillment-dienstleistungen-uk",
    ],
    quote: { label: "Lagerangebot anfordern", service: "storage" },
  },
  {
    slug: "/de/blog/was-ist-fulfillment-in-grossbritannien",
    serviceBox: { href: "/de/fulfillment-dienstleistungen-uk", title: "Sie suchen Fulfillment in Großbritannien?", text: "Wir kommissionieren, verpacken und versenden Online-, Einzelhandels- und B2B-Aufträge aus Ihrem Bestand in unserem Lager in Essex, geführt im Mintsoft WMS.", cta: "Fulfillment in UK" },
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 5, section: "Fulfillment" },
    modified: MODIFIED,
    title: "Fulfillment in Großbritannien einfach erklärt",
    description:
      "Was Fulfillment-Dienstleister in UK leisten, warum Händler aus einem Lager in UK versenden, wie sich 3PL von Amazon FBA abgrenzt und welche Waren passen.",
    label: "Was ist Fulfillment in UK?",
    h1: "Fulfillment in Großbritannien: was es ist und wie es funktioniert",
    lead:
      "Fulfillment ist der gesamte operative Ablauf vom Eingang einer Online-Bestellung bis zur Zustellung beim Kunden: Auftragserfassung, Entnahme des Produkts aus dem Lager, Verpackung und Versand. Fulfillment-Dienstleistungen in UK erbringt ein Fulfillment-Center in Großbritannien, meist betrieben von einem externen Logistikdienstleister (3PL). So erhalten Ihre Kunden ihre Sendungen aus einem inländischen Bestand, ohne dass Sie selbst ein Lager betreiben.",
    sections: [
      {
        type: "text",
        h2: "Was ist 3PL-Fulfillment?",
        paras: [
          "3PL (Third-Party Logistics) bedeutet, dass Sie Ihre Logistik an einen externen Dienstleister übergeben, statt ein eigenes Lager zu betreiben. In Großbritannien ist 3PL-Fulfillment besonders für Marken aus dem Ausland nützlich, die noch kein Lager in UK haben.",
        ],
      },
      {
        type: "list",
        h2: "Vorteile von Fulfillment in Großbritannien",
        items: [
          "Kürzere Wege: Bestand in UK ermöglicht inländischen Versand statt grenzüberschreitender Pakete",
          "Geringere Fixkosten: Sie zahlen nach Nutzung, statt ein Lager anzumieten",
          "Skalierbarkeit: Die Kapazität wächst und schrumpft mit Ihrem Auftragsvolumen",
          "Prime-Optionen: Außerhalb von FBA kann Seller Fulfilled Prime für Händler möglich sein, die die Leistungsanforderungen von Amazon erfüllen",
          "Lokale Retouren: Rücksendungen britischer Kunden werden in Großbritannien bearbeitet",
        ],
      },
      {
        type: "text",
        h2: "Amazon FBA oder 3PL-Fulfillment",
        paras: [
          "Bei Amazon FBA senden Sie Ihre Produkte an ein Amazon-Lager, und Amazon wickelt die Bestellungen ab. Beim 3PL-Fulfillment übernimmt ein unabhängiger Lagerbetreiber diese Arbeit, was Ihnen mehr Spielraum bei den Preisen und Kontrolle über Vertriebskanäle außerhalb von Amazon gibt.",
        ],
      },
      {
        type: "list",
        h2: "Welche Produkte eignen sich für Fulfillment?",
        items: ["Bekleidung und Textilien", "Wohnen und Dekoration", "Körperpflege und Kosmetik", "Elektronikzubehör", "Konsumgüter außerhalb von Lebensmitteln"],
      },
    ],
    faqs: [
      { q: "Was ist ein Fulfillment-Dienstleister in Großbritannien?", a: "Fulfillment umfasst Kommissionierung, Verpackung und Versand von Kundenaufträgen aus einem Lager. Ein Fulfillment-Dienstleister in UK lagert Ihre Produkte in Großbritannien und versendet die Bestellungen an Ihre Kunden." },
      { q: "Unterstützt LondraDepo Amazon FBA?", a: "Ja. Mit unserem Amazon-Prep-Service machen wir Produkte FBA-konform, etikettieren sie und liefern sie an das von Amazon zugewiesene Logistikzentrum in Großbritannien." },
      { q: "Wickeln Sie Shopify- und Etsy-Bestellungen ab?", a: "Ja. Bestellungen aus Shopify, Etsy und anderen E-Commerce-Plattformen können in unseren Fulfillment-Prozess im Lager in Essex eingebunden werden." },
      { q: "Aus welchen Positionen setzen sich die Fulfillment-Kosten in UK zusammen?", a: "Die Lagerung beginnt bei LondraDepo bei 4,50 £ zzgl. MwSt. pro Palette und Woche. Kommissionierung und Verpackung, Material, Zustellung und Retouren werden pro Auftrag und Artikel nach Ihren Produkten und Monatsmengen kalkuliert." },
      { q: "Worin unterscheiden sich Fulfillment und Lagerung?", a: "Lagerung bedeutet Annahme und Aufbewahrung des Bestands. Fulfillment ergänzt, was nach einer Kundenbestellung geschieht: Kommissionierung, Verpackung, Etikettierung, Versand und Retouren. LondraDepo bietet beides aus demselben Lager in Essex." },
    ],
    related: [
      "/de/3pl-logistik-grossbritannien",
      "/de/shopify-fulfillment-uk",
      "/de/blog/lagerung-grossbritannien-leitfaden",
      "/de/blog/amazon-fba-oder-uk-fulfillment",
      "/de/blog/amazon-prep-uk-leitfaden",
      "/de/fulfillment-dienstleistungen-uk",
    ],
    quote: { label: "Fulfillment-Angebot anfordern", service: "fulfilment" },
  },
  {
    slug: "/de/blog/amazon-prep-uk-leitfaden",
    serviceBox: { href: "/de/amazon-fba-prep-uk", title: "Sie brauchen ein Amazon-Prep-Center in UK?", text: "Wir etikettieren, prüfen, verpacken und liefern FBA-Ware aus Essex, ca. 16 Meilen vom Amazon-Standort LCY2, ohne feste Mindestmenge.", cta: "Amazon FBA Prep UK" },
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 7, section: "Amazon" },
    modified: MODIFIED,
    title: "Amazon Prep in UK: Schritt-für-Schritt-Leitfaden",
    description:
      "Amazon FBA Prep in UK Schritt für Schritt: warum Prep nötig ist, die sieben Etappen vom Wareneingang bis zur Einbuchung, FNSKU-Etiketten und Preise.",
    label: "Leitfaden Amazon Prep UK",
    h1: "Amazon Prep in Großbritannien: ein Leitfaden Schritt für Schritt",
    lead:
      "Amazon Prep umfasst die Vorbereitungsschritte, die Ihre Produkte durchlaufen müssen, bevor ein Amazon-Logistikzentrum in Großbritannien sie annimmt: Prüfung, FNSKU-Etikettierung, Kontrolle der Verpackung, Versandplanung und Anlieferung. Ein Prep-Partner in UK senkt das Risiko, dass Lieferungen abgelehnt oder mit Zusatzgebühren belegt werden.",
    sections: [
      {
        type: "text",
        h2: "Was ist Amazon FBA?",
        paras: [
          "FBA (Fulfilment by Amazon) ist das Programm, bei dem Amazon Ihre Produkte lagert, Bestellungen vorbereitet und an Kunden ausliefert, sobald Sie Bestand an ein Amazon-Lager gesendet haben. FBA-Angebote sind in der Regel Prime-berechtigt und profitieren vom Logistiknetz von Amazon.",
        ],
      },
      {
        type: "text",
        h2: "Warum ist Prep notwendig?",
        paras: [
          "Amazon verlangt, dass Produkte, die an seine Lager gesendet werden, bestimmte physische und Etikettierungsstandards erfüllen. Nicht konforme Produkte können abgelehnt oder mit Zusatzkosten belegt werden. Amazon aktualisiert seine Prep-Regeln häufig; ein Partner in UK, der die aktuellen Anforderungen verfolgt, verringert kostspielige Ablehnungen.",
        ],
      },
      {
        type: "steps",
        h2: "Der Ablauf von Amazon Prep",
        items: [
          { title: "Ankunft in UK", text: "Die Ware wird in unserem Lager in Essex angenommen." },
          { title: "Prüfung", text: "Die Produkte werden auf Schäden geprüft; fehlende oder fehlerhafte Artikel werden gemeldet." },
          { title: "FNSKU-Etikettierung", text: "Jede Einheit erhält den von Amazon verlangten FNSKU-Barcode." },
          { title: "Verpackungskontrolle", text: "Wir prüfen, ob die Amazon-Regeln für Verpackungen und Kartons eingehalten sind." },
          { title: "Versandplan", text: "In Seller Central wird ein Versandplan erstellt, und Amazon weist das Ziellager zu." },
          { title: "Anlieferung bei Amazon", text: "Die vorbereitete Ware wird an das zugewiesene Amazon-Logistikzentrum in UK geliefert." },
          { title: "Einbuchung verfolgen", text: "Wir verfolgen die Annahme bei Amazon, bis der Bestand zum Verkauf verfügbar ist." },
        ],
      },
      {
        type: "text",
        h2: "Was ist FNSKU-Etikettierung?",
        paras: [
          "Die FNSKU (Fulfilment Network Stock Keeping Unit) ist die eindeutige Kennung, die Amazon jedem Produkt zuweist, um in seinen Lagern zu erkennen, welchem Verkäufer eine Einheit gehört. Jede Einheit braucht entweder ein FNSKU-Etikett, das den ursprünglichen Barcode abdeckt, oder eine Verpackung, die die FNSKU bereits trägt.",
        ],
      },
      {
        type: "text",
        h2: "Was kostet Amazon Prep?",
        paras: [
          "Die Prep-Kosten hängen von der Stückzahl, den Etikettierungsanforderungen und dem Zustand der Verpackung ab. Einen pauschalen Stückpreis nennen wir deshalb nicht: Den genauen Preis bestätigen wir nach Produktart, Menge und Leistungsumfang, sobald Sie uns Ihre Artikeldaten senden.",
        ],
      },
    ],
    faqs: [
      { q: "Kann ich Ware direkt aus meiner Fabrik an Ihr Lager in UK senden?", a: "Ja. Sie können Ihre Produkte direkt an unser Lager in Großbritannien liefern lassen; wir übernehmen das Prep und senden den Bestand anschließend an das Amazon-Logistikzentrum weiter." },
      { q: "Helfen Sie bei Versandplänen für Amazon?", a: "Ja. Wir begleiten Sie beim Anlegen von Versandplänen in Amazon Seller Central und stimmen ab, wer welchen Plan erstellt, damit die etikettierte Ware an das von Amazon zugewiesene Logistikzentrum in UK geht." },
      { q: "Gibt es für Amazon Prep eine Mindeststückzahl?", a: "Es gibt keine feste Mindestmenge. Wir arbeiten sowohl mit kleinen Partien als auch mit kompletten Containern, die in unserem Lager in Essex angenommen werden." },
      { q: "Was passiert, wenn Ware nicht nach Amazon-Regeln vorbereitet ist?", a: "Amazon kann Ware ablehnen, die seine Etikettierungs- und Verpackungsanforderungen nicht erfüllt, oder für die Nachbesserung zusätzliche Gebühren berechnen. Die Vorbereitung in einem Lager in UK vor der Anlieferung erlaubt es, Probleme zu beheben, bevor Amazon die Ware erhält." },
      { q: "Wie kalkuliert LondraDepo Amazon Prep?", a: "Amazon FBA Prep kalkulieren wir für Ihre Produkte, Mengen und die nötigen Arbeitsschritte wie FNSKU-Etikettierung, Schutzverpackung und Kartonvorbereitung. Senden Sie uns Ihre SKUs und Mengen für ein Angebot." },
    ],
    related: [
      "/de/amazon-fba-prep-uk",
      "/de/blog/amazon-fba-oder-uk-fulfillment",
      "/de/blog/was-ist-fulfillment-in-grossbritannien",
      "/de/blog/lagerkosten-grossbritannien-2026",
    ],
    quote: { label: "Angebot für Amazon FBA Prep anfordern", service: "amazon-prep" },
  },
  {
    slug: "/de/blog/transitlager-grossbritannien",
    serviceBox: { href: "/de/lager-in-grossbritannien", title: "Sie brauchen ein Lager für eingehende Ware in UK?", text: "Wir nehmen Container und Paletten nach der Zollabfertigung an, lagern sie in Essex und liefern in ganz Großbritannien aus.", cta: "Lager in Großbritannien" },
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 5, section: "Lagerung" },
    modified: MODIFIED,
    title: "Transitlager in UK: was ist Cross-Docking?",
    description:
      "Was ein Transitlager (Cross-Dock) in Großbritannien ist, wie es sich von der normalen Lagerung unterscheidet, wie der Ablauf aussieht und wem es nützt.",
    label: "Transitlager in UK",
    h1: "Was ist ein Transitlager in Großbritannien und für wen eignet es sich?",
    lead:
      "Ein Transitlager, auch Cross-Dock genannt, ist ein Logistikpunkt, an dem Ware nur kurz verweilt, bevor sie aufgeteilt und an verschiedene Ziele weitergeschickt wird, statt langfristig eingelagert zu werden. Bei einer Transitabwicklung in UK kommt die Ware im Lager an, wird sortiert und etikettiert und dann an Kunden in Großbritannien, an andere Lager oder an Amazon versendet.",
    sections: [
      {
        type: "table",
        h2: "Transitlager und Standardlager im Vergleich",
        head: ["", "Transitlager", "Standardlager"],
        rows: [
          ["Lagerdauer", "Kurzfristig", "Langfristig"],
          ["Zweck", "Schnelle Weiterverteilung", "Auftragsbezogenes Fulfillment und Bestandshaltung"],
          ["Typischer Nutzer", "Importeure, die große Sendungen aufteilen", "Händler mit laufendem Bestand in UK"],
        ],
        note: "Das Transitmodell passt zu Unternehmen, die von großen Sammelsendungen auf eine auftragsbezogene Distribution umstellen, weil es Kosten für langfristige Lagerung vermeidet.",
      },
      {
        type: "steps",
        h2: "So läuft eine Transitabwicklung in UK ab",
        items: [
          { title: "Ankunft des Containers", text: "Die Ware wird in unserem Lager in Essex angenommen." },
          { title: "Zählung und Prüfung", text: "Alles wird gezählt und auf Schäden geprüft." },
          { title: "Sortierung und Verpackung", text: "Die Ware wird nach Auftrag oder Verteilplan vorbereitet." },
          { title: "Distribution", text: "Die Ware geht an Empfänger in UK, an andere Lager oder an Amazon." },
        ],
      },
      {
        type: "list",
        h2: "Für wen eignet sich ein Transitlager?",
        items: [
          "Unternehmen, die regelmäßig Container verschiffen und an mehrere Standorte in UK liefern",
          "Marken, die Saisonware vorübergehend in Großbritannien lagern",
          "Händler, die Ware vor einer Sammellieferung an Amazon FBA vorbereiten",
          "Exporteure ohne eigenes Lager in UK, die schnell in den britischen Markt einsteigen möchten",
          "Lieferanten mit regelmäßigen Lieferungen an britische Großhändler oder Vertragshändler",
        ],
      },
    ],
    faqs: [
      { q: "Worin unterscheidet sich ein Transitlager von einem Standardlager?", a: "Ein Transitlager hält Ware nur vorübergehend, bevor sie an ein weiteres Ziel geht. Ein Standardlager hält den Bestand langfristig und liefert ihn Auftrag für Auftrag aus." },
      { q: "Lässt sich die Transitabwicklung mit Amazon Prep kombinieren?", a: "Ja. Sobald die Ware in unserem Lager in Essex eintrifft, können Transitabwicklung und Vorbereitung für Amazon in einem einzigen Arbeitsgang erledigt werden." },
      { q: "Was ist ein Transitlager in Großbritannien?", a: "Ein Transit- oder Cross-Dock-Lager in UK hält Ware kurz an, sortiert und etikettiert sie und schickt sie dann an Kunden in Großbritannien, an andere Lager oder an Amazon, statt sie langfristig zu lagern. LondraDepo bietet das in Essex an." },
      { q: "Für wen lohnt sich ein Transitlager?", a: "Ein Transitlager passt zu Unternehmen, die große Sendungen nach Großbritannien bringen, aber in kleineren Mengen oder an mehrere Empfänger verkaufen und die Ware schnell aufteilen und weiterschicken möchten, statt sie zu lagern." },
      { q: "Kann ein Teil der Transitware bei Bedarf eingelagert werden?", a: "Ja. Bei LondraDepo kann ein Teil der Lieferung direkt im Cross-Docking weiterlaufen, während der Rest ab 4,50 £ zzgl. MwSt. pro Palette und Woche gelagert und nach Eingang der Aufträge ausgeliefert wird." },
    ],
    related: [
      "/de/lagerdienstleistungen",
      "/de/blog/lagerung-grossbritannien-leitfaden",
      "/de/blog/kosten-palettenlagerung-uk",
      "/de/lager-essex",
      "/de/lager-in-grossbritannien",
      "/de/containerentladung",
      "/de/palettenlager-england",
      "/de/standorte/hafen-zu-lager-logistik",
    ],
    quote: { label: "Transitabwicklung anfragen", service: "storage" },
  },
  {
    slug: "/de/blog/lagerkosten-grossbritannien-2026",
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 7, section: "Lagerung" },
    modified: MODIFIED,
    title: "Lagerkosten in UK 2026: der vollständige Überblick",
    description:
      "Lager- und Fulfillmentkosten in UK 2026: Paletten ab 4,50 £ zzgl. MwSt. pro Woche, Kommissionierung, Verpackung, Versand, Wareneingang und Amazon Prep.",
    label: "Lagerkosten in UK 2026",
    h1: "Lagerkosten in Großbritannien 2026: ein vollständiger Kostenüberblick",
    lead:
      "Die Lagerkosten in Großbritannien hängen von Volumen und Gewicht Ihrer Ware ab, von der Dauer im Bestand, vom Standort des Lagers, von Zusatzleistungen und davon, wie oft auf den Bestand zugegriffen wird. Bei LondraDepo beginnt die Standard-Palettenlagerung bei 4,50 £ zzgl. MwSt. pro Palette und Woche; Fulfillment, Wareneingang, Verpackung und Zustellung werden zusätzlich kalkuliert.",
    sections: [
      {
        type: "list",
        h2: "Woraus sich die Fulfillmentkosten in UK zusammensetzen",
        items: [
          "Lagerung: Wochenpreis pro Palette oder pro Quadratmeter",
          "Kommissionierung und Verpackung (Pick and Pack): kalkuliert nach Auftragsvolumen, Artikeln pro Auftrag und Handling",
          "Verpackungsmaterial: kalkuliert nach den verwendeten Kartons und Materialien",
          "Zustellung: abhängig vom Paket- oder Palettennetz in UK, von Zielzonen und Sendungsprofil",
          "Wareneingang: kalkuliert nach Fahrzeug, Ladung, Entladung und Handlingbedarf",
        ],
      },
      {
        type: "text",
        h2: "Amazon Prep und Transport ins Lager",
        paras: [
          "Produkte, die für Amazon FBA vorbereitet werden müssen, verursachen Prep-Kosten für Etikettierung, Anpassung der Verpackung und Einschweißen in Polybeutel, kalkuliert nach Produkt und Leistungsumfang.",
          "Die Kosten für den Transport der Ware in ein Lager in UK hängen von Route, Verkehrsträger, Ladungseigenschaften, Zollabfertigung und Lieferbedingungen ab. Bitten Sie Ihren Spediteur um ein FCL- oder LCL-Angebot für Ihre konkrete Sendung.",
        ],
      },
      {
        type: "table",
        h2: "Rechenbeispiel: 10 Paletten, 4 Wochen, 200 Aufträge",
        head: ["Kostenposition", "Betrag"],
        rows: [
          ["Lagerung: 10 Paletten × 4 Wochen", "40 Palettenwochen à 4,50 £ zzgl. MwSt. (Startpreis)"],
          ["Kommissionierung und Verpackung von 200 Aufträgen", "Individuelles Angebot"],
          ["Verpackungsmaterial für 200 Aufträge", "Individuelles Angebot"],
          ["Zustellung", "Nach Zielzonen und Sendungsprofil"],
        ],
        note: "Bekannte Startposition ist die Lagerung zum veröffentlichten Wochensatz. Die gesamten Betriebskosten hängen von den Zusatzleistungen ab.",
      },
      {
        type: "list",
        h2: "So halten Sie die Kosten niedrig",
        items: [
          "Sendungen bündeln, um die Transportkosten pro Einheit zu senken",
          "Schnelldreher auf Lager halten und für Langsamdreher ein schlankeres Modell nutzen",
          "Fulfillment und Amazon Prep bei einem Anbieter bündeln, um doppeltes Handling zu vermeiden",
          "Einen Partner wählen, der klar und präzise kommuniziert, um Fehler und Verzögerungen zu vermeiden",
        ],
      },
    ],
    faqs: [
      { q: "Was kostet die Lagerung einer einzelnen Palette in UK?", a: "Die Standard-Palettenlagerung bei LondraDepo beginnt bei 4,50 £ zzgl. MwSt. pro Palette und Woche. Zusatzleistungen wie Handling, Verladung und Zollkoordination werden separat kalkuliert." },
      { q: "Wie werden die Fulfillmentkosten in UK berechnet?", a: "Die Fulfillmentkosten sind die Summe aus Lagerung, Kommissionierung und Verpackung pro Auftrag, Verpackungsmaterial und Zustellung an den Kunden; jede dieser Positionen wird einzeln kalkuliert." },
      { q: "Kann ich Amazon Prep und Fulfillment zusammen nutzen?", a: "Ja. LondraDepo bietet Amazon Prep und 3PL-Fulfillment in einem gemeinsamen Ablauf an, sodass Sie nicht für doppeltes Handling derselben Ware bezahlen." },
      { q: "Was ist im Preis für die Palettenlagerung nicht enthalten?", a: "Der Lagerpreis deckt nur die Lagerung ab. Wareneingang, Containerentladung, Neupalettierung, Etikettierung, Kommissionierung und Verpackung, Material, Zustellung, Retouren und Zollabfertigung werden für Ihren Ablauf separat kalkuliert." },
      { q: "Wie schätze ich meine monatlichen Lagerkosten ab?", a: "Multiplizieren Sie die Anzahl Ihrer Paletten mit der Zahl der Wochen und dem Wochenpreis pro Palette und addieren Sie dann die Positionen für Handling und Zustellung, die sich aus Ihrem Auftragsprofil ergeben." },
    ],
    related: [
      "/de/lagerkosten-grossbritannien",
      "/de/blog/kosten-palettenlagerung-uk",
      "/de/blog/amazon-fba-oder-uk-fulfillment",
      "/de/palettenlager-england",
    ],
    quote: { label: "Lagerangebot anfordern", service: "storage" },
  },
  {
    slug: "/de/blog/kosten-palettenlagerung-uk",
    serviceBox: { href: "/de/palettenlager-england", title: "Sie suchen Palettenlagerung in Großbritannien?", text: "LondraDepo lagert Paletten in Rayleigh, Essex, nahe London, ab 4,50 £ zzgl. MwSt. pro Palette und Woche, ohne feste Mindestmenge.", cta: "Palettenlager England" },
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 5, section: "Lagerung" },
    modified: MODIFIED,
    title: "Palettenlagerung in UK: Kosten pro Palette 2026",
    description:
      "Palettenlagerung in UK 2026: ab 4,50 £ zzgl. MwSt. pro Palette und Woche, was den Preis beeinflusst, ein Rechenbeispiel für 10 Paletten und Spartipps.",
    label: "Kosten der Palettenlagerung in UK",
    h1: "Palettenlagerung in Großbritannien: was eine Palette 2026 kostet",
    lead:
      "Palettenlagerung in Großbritannien wird meist pro Palette und Woche abgerechnet. Bei LondraDepo liegt der Startpreis für eine Standardpalette bei 4,50 £ zzgl. MwSt. pro Woche und deckt nur die Lagerung ab; Wareneingang, Handling sowie Kommissionierung und Verpackung werden separat berechnet. Größe und Gewicht der Palette, Warenart, Lagerdauer und Zugriffshäufigkeit bestimmen den Endpreis.",
    sections: [
      {
        type: "list",
        h2: "Was den Preis der Palettenlagerung beeinflusst",
        items: [
          "Größe und Gewicht der Palette: übergroße oder schwere Paletten können mehr kosten",
          "Warenart: zerbrechliche, hochwertige, temperaturgeführte Ware oder Lebensmittel brauchen besondere Bedingungen",
          "Lagerdauer: bei langfristiger Lagerung kann der Satz niedriger ausfallen",
          "Zugriffshäufigkeit: sehr häufiger (täglicher) Zugriff kann zusätzliche Handlingkosten verursachen",
          "Standort: Die Preise unterscheiden sich zwischen Essex, dem Großraum London und anderen Regionen",
          "Zusatzleistungen: Kommissionierung und Verpackung, Umpacken und Etikettierung erhöhen die Gesamtkosten",
        ],
        outro: "Nur nach dem wöchentlichen Palettenpreis zu fragen, reicht nicht. Um die tatsächlichen Kosten zu kennen, beziehen Sie Wareneingang, Kommissionierung und Verpackung sowie alle Zusatzleistungen ein.",
      },
      {
        type: "table",
        h2: "Rechenbeispiel: 10 Paletten für 4 Wochen",
        head: ["Kostenposition", "Betrag"],
        rows: [
          ["10 Standardpaletten × 4 Wochen", "40 Palettenwochen à 4,50 £ zzgl. MwSt."],
          ["Wareneingang, Entladung und Handling", "Kalkuliert pro Sendung"],
          ["Kommissionierung und Verpackung im Warenausgang", "Abgerechnet pro Auftrag"],
        ],
        note: "Startbetrag nur für die Lagerung: 40 Palettenwochen zum Wochensatz, ohne weitere Tätigkeiten.",
      },
      {
        type: "list",
        h2: "So optimieren Sie die Kosten der Palettenlagerung",
        items: [
          "Lieferungen bündeln, um die Frachtkosten pro Einheit zu senken",
          "Bei Langsamdrehern nur Mindestbestände halten",
          "Lagerung und Fulfillment bei einem Anbieter bündeln, um doppeltes Handling zu vermeiden",
          "Bei langfristigen Lagerverträgen über die Sätze verhandeln",
        ],
      },
    ],
    faqs: [
      { q: "Wie hoch sind die wöchentlichen Kosten für eine Palette in UK?", a: "Bei LondraDepo beginnt die Standard-Palettenlagerung bei 4,50 £ zzgl. MwSt. pro Palette und Woche. Der Satz deckt nur die Lagerung ab; Handling, Verladung, Entladung, Neupalettierung und Zollkoordination werden separat kalkuliert." },
      { q: "Wovon hängt der Preis der Palettenlagerung ab?", a: "Der Preis hängt von Größe und Gewicht der Palette, der Warenart, der Lagerdauer, der Zugriffshäufigkeit, dem Standort des Lagers und möglichen Zusatzleistungen wie Umpacken oder Etikettierung ab." },
      { q: "Gilt für die Palettenlagerung in UK eine Mindestmenge?", a: "Bei LondraDepo gibt es keine feste Mindestmenge, Sie können mit einer Testpalette beginnen. Die Annahmebedingungen bestätigen wir im Angebot auf Basis Ihrer Produkte und Ihres Bedarfs." },
      { q: "Was kostet es, 10 Paletten einen Monat lang zu lagern?", a: "Bei LondraDepo ergeben 10 Standardpaletten über 4 Wochen 40 Palettenwochen zum veröffentlichten Satz von 4,50 £ zzgl. MwSt. pro Palette und Woche; die britische Mehrwertsteuer kommt hinzu." },
      { q: "Fällt auf die Palettenlagerung Mehrwertsteuer an?", a: "Ja. Unsere Preise verstehen sich zzgl. MwSt., die britische Mehrwertsteuer wird zum Regelsatz aufgeschlagen. In UK umsatzsteuerlich registrierte Unternehmen können sie in der Regel als Vorsteuer zurückfordern." },
    ],
    related: [
      "/de/palettenlager-england",
      "/de/lagerkosten-grossbritannien",
      "/de/blog/lagerkosten-grossbritannien-2026",
      "/de/blog/transitlager-grossbritannien",
    ],
    quote: { label: "Angebot für Palettenlagerung anfordern", service: "storage" },
  },
  {
    slug: "/de/blog/amazon-fba-oder-uk-fulfillment",
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-11", readMins: 9, section: "Fulfillment" },
    modified: MODIFIED,
    title: "Amazon FBA oder 3PL-Fulfillment in UK?",
    description:
      "Amazon FBA und unabhängiges 3PL-Fulfillment in Großbritannien im Vergleich: Kosten, Kanäle, Verpackung, Kontrolle, Prime und wann sich ein Hybridmodell lohnt.",
    label: "Amazon FBA oder UK-Fulfillment",
    h1: "Amazon FBA oder 3PL-Fulfillment in Großbritannien: was passt besser?",
    lead:
      "Amazon FBA ist am stärksten für Händler, die sich auf den Kanal Amazon konzentrieren, Prime wollen und möglichst wenig operativen Aufwand haben möchten. Unabhängiges 3PL-Fulfillment in UK ist flexibler für Marken, die über mehrere Kanäle verkaufen und Bestand, Verpackung und Kosten selbst steuern wollen. Viele wachsende Marken nutzen beides in einem Hybridmodell.",
    sections: [
      {
        type: "table",
        h2: "FBA und 3PL auf einen Blick",
        head: ["", "Amazon FBA", "3PL-Fulfillment in UK"],
        rows: [
          ["Kosten", "Lager-, Fulfillment- und Versandgebühren legt Amazon nach Produktgröße fest; Gebühren für Langzeitlagerung können bei Langsamdrehern hoch sein", "Wöchentlicher Palettenpreis plus Kommissionierung und Verpackung pro Auftrag; meist besser planbar"],
          ["Kanäle", "Nur Amazon (Multi-Channel möglich, aber aufwendig)", "Amazon, Shopify, Etsy, eigener Shop und B2B aus einem Lager"],
          ["Verpackung und Marke", "Standardverpackung von Amazon, begrenztes Markenerlebnis", "Gebrandete Verpackung, Beilagen und Geschenkverpackung möglich"],
          ["Kontrolle", "Amazon kann nicht konforme Ware ablehnen; eingeschränkter Zugriff auf den Bestand", "Volle Kontrolle über den Bestand, direkter Zugriff, flexible Retouren"],
          ["Prime", "Prime-Berechtigung standardmäßig", "Möglich über Seller Fulfilled Prime, sofern die Leistungsanforderungen erfüllt sind"],
        ],
      },
      {
        type: "table",
        h2: "Gleichzeitig in UK und in der EU verkaufen",
        intro: "Seit Großbritannien den EU-Binnenmarkt verlassen hat, sind Bestände in UK und Bestände in der EU zollrechtlich getrennte Bestände.",
        head: ["", "Bestand in einem Lager in UK", "Bestand in einem Lager in der EU"],
        rows: [
          ["Bedient", "Amazon.co.uk, Shop- und B2B-Aufträge in UK", "Die EU-Marktplätze von Amazon und Kunden in der EU"],
          ["Grenzübertritt", "Ausfuhr aus Großbritannien plus Einfuhranmeldung, Zoll und Einfuhrumsatzsteuer im EU-Land", "Ausfuhr aus der EU plus britische Einfuhranmeldung, Zoll und Einfuhrumsatzsteuer"],
          ["Registrierung", "GB-EORI-Nummer; britische Umsatzsteuer, wo erforderlich", "EU-EORI-Nummer und Umsatzsteuer dort, wo der Bestand lagert"],
          ["Typisches Modell", "Einmal nach UK importieren, dann FBM abwickeln oder für FBA vorbereiten", "Separat in die EU importieren, oft mit einem lokalen Fulfillment-Partner in der EU"],
        ],
        note: "GOV.UK: Exporteure, die Ware von Großbritannien in die EU bringen, folgen dem Ausfuhrverfahren und benötigen eine GB-EORI-Nummer. Die Regeln auf EU-Seite klären Sie bitte mit Ihrem Zollagenten in der EU.",
      },
      {
        type: "list",
        h2: "So treffen Sie die Entscheidung",
        items: [
          "Wählen Sie Amazon FBA, wenn Sie nur auf Amazon verkaufen, Prime entscheidend ist und Sie sich nicht um operative Abläufe kümmern möchten.",
          "Wählen Sie 3PL-Fulfillment in UK, wenn Sie außerhalb von Amazon verkaufen, Ihnen das Markenerlebnis wichtig ist, Sie Kostenflexibilität wünschen oder B2B-Kunden haben.",
          "Wählen Sie ein Hybridmodell, wenn ein Teil Ihres Amazon-Sortiments in FBA liegen soll, während Shop- und B2B-Aufträge über einen 3PL laufen.",
        ],
      },
      {
        type: "sources",
        h2: "Quellen",
        items: [
          { label: "GOV.UK: Export goods from the UK, step by step (auch in die EU)", href: "https://www.gov.uk/export-goods" },
          { label: "Amazon: Verkaufs- und FBA-Gebühren (sell.amazon.co.uk/pricing)", href: "https://sell.amazon.co.uk/pricing" },
        ],
      },
    ],
    faqs: [
      { q: "Wie hoch sind die Amazon-FBA-Gebühren in Großbritannien?", a: "Amazon veröffentlicht die FBA-Gebühren für UK auf seiner Preisseite: eine Fulfillment-Gebühr pro Einheit nach Größe und Gewicht, monatliche Lagergebühren, mögliche Gebühren für Langzeitlagerung und eine Verkaufsprovision. Amazon ändert sie regelmäßig; prüfen Sie daher die aktuelle Seite und vergleichen Sie mit der 3PL-Lagerung bei LondraDepo ab 4,50 £ zzgl. MwSt. pro Palette und Woche." },
      { q: "Kann Bestand aus einem Amazon-Lager in UK auf den EU-Marktplätzen verkauft werden?", a: "Nicht ohne eine Zollgrenze zu überqueren. Ware von Großbritannien in die EU zu bringen, ist eine Ausfuhr aus UK und eine Einfuhr in die EU, mit Anmeldungen, Zoll und Einfuhrumsatzsteuer. Die meisten Händler halten getrennte Bestände in UK und in der EU; LondraDepo übernimmt die britische Seite aus Essex." },
      { q: "Welchen Vorteil hat 3PL-Fulfillment gegenüber Amazon FBA?", a: "Mit 3PL-Fulfillment können Sie Kanäle außerhalb von Amazon, etwa Ihren eigenen Shop, Etsy und B2B-Kunden, aus einem Lager bedienen, die Verpackung anpassen und die Amazon-Gebühren für Langzeitlagerung vermeiden." },
      { q: "Lassen sich Amazon FBA und ein 3PL in UK gemeinsam nutzen?", a: "Ja. Im Hybridmodell liegt ein Teil der Produkte in FBA, während ein 3PL andere Produkte abwickelt; das kann sowohl bei den Kosten als auch bei der Reichweite helfen." },
      { q: "Übernimmt LondraDepo neben dem Fulfillment auch Amazon Prep?", a: "Ja. FBA Prep (Etikettierung, Verpackung, Einschweißen in Polybeutel und ähnliche Arbeiten) bieten wir zusammen mit unserem 3PL-Fulfillment im Lager in Essex an." },
      { q: "Wann ist Amazon FBA die bessere Wahl?", a: "Amazon FBA ist stark, wenn Sie überwiegend auf Amazon verkaufen und Prime über das eigene Netz von Amazon nutzen möchten. Die Ware muss vor dem Versand nach den Amazon-Regeln vorbereitet sein." },
      { q: "Wann ist ein 3PL in UK die bessere Wahl?", a: "Ein 3PL in UK passt zu Händlern mit mehreren Kanälen wie eigenem Shop, Marktplätzen und Großhandel, weil ein einziger Bestand in einem Lager in UK alle bedienen kann und Sie die Kontrolle über Verpackung und Retouren behalten." },
    ],
    related: [
      "/de/lager-fuer-amazon-haendler",
      "/de/amazon-fba-prep-uk",
      "/de/blog/was-ist-fulfillment-in-grossbritannien",
      "/de/blog/lagerkosten-grossbritannien-2026",
    ],
    quote: { label: "Fulfillment-Angebot anfordern", service: "fulfilment" },
  },
  {
    slug: "/de/blog",
    kind: "hub",
    modified: MODIFIED,
    title: "Ratgeber: Lager, Fulfillment und Import in UK",
    description:
      "Praxisratgeber für den Verkauf in UK: Lager- und Palettenkosten, Fulfillment, Amazon FBA Prep, Import, Zoll und Einfuhrumsatzsteuer und die Wahl eines 3PL.",
    label: "Ratgeber",
    eyebrow: "Wissen",
    h1: "Ratgeber: Lagerung, Fulfillment und Import in Großbritannien",
    lead:
      "Diese Ratgeber beantworten die Fragen, die Unternehmen aus dem Ausland stellen, bevor sie Ware in Großbritannien lagern: wie Lagerung in UK funktioniert und was sie kostet, wie Fulfillment und Amazon FBA Prep ablaufen, wie Sie Ware importieren und Zoll sowie Einfuhrumsatzsteuer abrechnen und wie Sie einen 3PL in UK auswählen. Jeder Ratgeber beruht auf der Erfahrung aus dem Betrieb unseres Lagers in Rayleigh, Essex, und verweist auf die passende Leistung.",
    facts: [
      "15 Praxisratgeber, aktualisiert im November 2026",
      "Themen: Lagerkosten, Fulfillment, Amazon, Import, Wahl eines 3PL",
      "Palettenlagerung ab 4,50 £ zzgl. MwSt. pro Palette und Woche",
      "Lager: Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
    ],
    sections: [
      {
        type: "links",
        h2: "Hier starten",
        intro: "Neu bei der Lagerung in UK? Diese drei Ratgeber behandeln die Grundlagen, die Kosten und den Vergleich von Anbietern.",
        items: [
          { href: "/de/blog/lagerung-grossbritannien-leitfaden", title: "Lagerung in Großbritannien: ein Leitfaden für Unternehmen aus dem Ausland", text: "Was Lagerdienstleistungen in UK umfassen, für wen sie sich eignen, wie sie ablaufen und wie Sie einen Partner wählen.", tag: "Lagerung" },
          { href: "/de/blog/lagerkosten-grossbritannien-2026", title: "Lagerkosten in Großbritannien 2026", text: "Paletten ab 4,50 £ zzgl. MwSt. pro Woche, Kommissionierung, Verpackung, Zustellung, Wareneingang und Amazon Prep.", tag: "Lagerung" },
          { href: "/de/blog/3pl-dienstleister-uk-auswaehlen", title: "Einen 3PL in UK auswählen: 12 Fragen", text: "Standort, Preise, Bestandsübersicht, Kanäle, Retouren, Mindestmengen, Vertrag, Versicherung und Zollunterstützung.", tag: "Partnerwahl" },
        ],
      },
      {
        type: "links",
        h2: "Lagerung und Lagerkosten",
        items: [
          { href: "/de/blog/kosten-palettenlagerung-uk", title: "Palettenlagerung in Großbritannien: was eine Palette 2026 kostet", text: "Ab 4,50 £ zzgl. MwSt. pro Palette und Woche, was den Preis beeinflusst, ein Rechenbeispiel für 10 Paletten und Spartipps.", tag: "Lagerung" },
          { href: "/de/blog/transitlager-grossbritannien", title: "Was ist ein Transitlager in Großbritannien?", text: "Cross-Docking und normale Lagerung im Vergleich: wie der Ablauf aussieht und wem er nützt.", tag: "Lagerung" },
        ],
      },
      {
        type: "links",
        h2: "Fulfillment",
        items: [
          { href: "/de/blog/was-ist-fulfillment-in-grossbritannien", title: "Fulfillment in Großbritannien: was es ist und wie es funktioniert", text: "Was ein Fulfillment-Center leistet, wie sich 3PL von Amazon FBA unterscheidet und welche Produkte passen.", tag: "Fulfillment" },
          { href: "/de/blog/amazon-fba-oder-uk-fulfillment", title: "Amazon FBA oder 3PL-Fulfillment in Großbritannien?", text: "Kosten, Kanäle, Verpackung, Kontrolle und Prime im Vergleich und wann sich ein Hybridmodell lohnt.", tag: "Fulfillment" },
        ],
      },
      {
        type: "links",
        h2: "Für Amazon-Verkäufer",
        items: [
          { href: "/de/blog/amazon-prep-uk-leitfaden", title: "Amazon Prep in Großbritannien Schritt für Schritt", text: "Sieben Etappen vom Wareneingang bis zur Einbuchung bei Amazon, FNSKU-Etiketten und wie Prep kalkuliert wird.", tag: "Amazon" },
          { href: "/de/blog/amazon-fba-prep-checkliste", title: "Amazon FBA Prep: Checkliste für Verkäufer in UK", text: "Versandplan, FNSKU-Etiketten, Abdecken alter Barcodes, Verpackung, Sets, Kartonetiketten und Anlieferung bei Amazon UK.", tag: "Amazon" },
          { href: "/de/blog/amazon-private-label-und-wholesale-uk", title: "Amazon Private Label, Wholesale und Arbitrage: Lager in UK", text: "Wie jedes Verkaufsmodell Ware nach UK bringt, was ein Prep-Lager dafür leistet und wie Sie FBA-Partien planen.", tag: "Amazon" },
        ],
      },
      {
        type: "links",
        h2: "Import nach Großbritannien",
        items: [
          { href: "/de/blog/import-nach-grossbritannien-leitfaden", title: "Waren nach Großbritannien importieren", text: "GB-EORI, Warennummern, britischer Zolltarif, Zollanmeldungen, Zoll und Einfuhrumsatzsteuer, Ursprungsregeln.", tag: "Import" },
          { href: "/de/blog/importkosten-grossbritannien", title: "Was kostet der Import nach Großbritannien?", text: "Fracht, Zollabfertigung, Zoll nach Warennummer, Einfuhrumsatzsteuer, Transport vom Hafen, Entladung und Lagerung.", tag: "Import" },
          { href: "/de/blog/importdokumente-grossbritannien", title: "Importdokumente für Großbritannien: was Sie brauchen", text: "Handelsrechnung, Packliste, Konnossement oder Luftfrachtbrief und Ursprungsnachweis.", tag: "Import" },
          { href: "/de/blog/incoterms-fuer-uk-importe", title: "Incoterms beim Import nach UK: Wer zahlt was?", text: "Incoterms 2020 für Sendungen nach UK: Fracht, Versicherung, Abfertigung, Zoll und Einfuhrumsatzsteuer bei EXW, FCA, FOB, CIF, DAP und DDP.", tag: "Import" },
          { href: "/de/blog/zolllager-oder-verzollte-ware", title: "Zolllager oder Lagerung verzollter Ware?", text: "Wann Zoll und Einfuhrumsatzsteuer ausgesetzt sind und wann ein Lager für verzollte Ware mit aufgeschobener Einfuhrumsatzsteuer einfacher ist.", tag: "Import" },
        ],
      },
    ],
    faqs: [
      { q: "Mit welchem Ratgeber sollte ich beginnen, wenn Lagerung in UK neu für mich ist?", a: "Beginnen Sie mit dem Leitfaden zur Lagerung in Großbritannien, der den Ablauf erklärt, lesen Sie dann den Ratgeber zu den Lagerkosten 2026 und zuletzt den Ratgeber zur Wahl eines 3PL mit den Fragen an mögliche Anbieter." },
      { q: "Welcher Ratgeber erklärt Zoll und Einfuhrumsatzsteuer?", a: "Der Ratgeber zu den Importkosten erklärt Zoll, die Einfuhrumsatzsteuer auf den Warenwert einschließlich Zoll und Transport sowie die aufgeschobene Verbuchung der Einfuhrumsatzsteuer. Der Import-Leitfaden behandelt GB-EORI, Warennummern und Zollanmeldungen." },
      { q: "Welcher Ratgeber beschreibt die Vorbereitung für Amazon FBA?", a: "Der Leitfaden zu Amazon Prep beschreibt den Ablauf Schritt für Schritt, und die Checkliste für Amazon FBA Prep behandelt die Vorbereitung der Einheiten, Kartonetiketten und die Anlieferung an Amazon-Logistikzentren in Großbritannien." },
      { q: "Wer schreibt die Ratgeber von LondraDepo?", a: "Die Ratgeber entstehen aus der Erfahrung mit dem Betrieb des LondraDepo-Lagers in Rayleigh, Essex. Autor ist Sertaç Yılmaz, Gründer und Mitgründer von Arca Trade Group; geprüft werden sie von Operations Manager Yusuf Barış." },
      { q: "Welcher Ratgeber hilft beim Vergleich von Preisen für die Palettenlagerung?", a: "Der Ratgeber zu den Kosten der Palettenlagerung in UK erklärt, woraus sich der Preis zusammensetzt; LondraDepo lagert ab 4,50 £ zzgl. MwSt. pro Palette und Woche ohne feste Mindestmenge. Wareneingang und Versand werden separat kalkuliert." },
    ],
    related: ["/de/lager-in-grossbritannien", "/de/fulfillment-dienstleistungen-uk", "/de/import-nach-grossbritannien", "/de/amazon-fba-prep-uk", "/de/fallstudien"],
    cta: { h2: "Möchten Sie über Ihre Produkte sprechen?", text: "Schreiben Sie uns, was Sie verkaufen, welche Mengen und Vertriebskanäle Sie haben, und wir schlagen Ihnen eine Lösung in Großbritannien vor." },
    quote: { label: "Angebot anfordern", service: "other" },
  },
];
