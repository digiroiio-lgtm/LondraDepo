import type { EnPage } from "../en/types";

/** German pages (wave 2). Facts limited to what the site already states; see src/content/de/pages.ts. */
const MODIFIED = "2026-11-28";

export const deCases: EnPage[] = [
  {
    slug: "/de/fallstudien",
    kind: "hub",
    modified: MODIFIED,
    title: "Fallstudien: Lager und Fulfillment in UK",
    description:
      "Laufende Lager-, Fulfillment- und Distributionsprojekte in UK aus unserem Lager in Essex: Lebensmittel, Verpackung, Kfz, Mode, Sperrgut und Elektronik.",
    label: "Fallstudien",
    eyebrow: "Echte Projekte",
    h1: "Fallstudien: Lager und Fulfillment in Großbritannien",
    lead:
      "Diese Fallstudien beschreiben laufende Projekte, die LondraDepo aus seinem Lager in Rayleigh in Essex für Marken mit Absatz in Großbritannien betreibt. Jede zeigt die Ausgangslage, wie Lagerung, Fulfillment und Distribution aufgebaut wurden und was sich verändert hat: vom Lebensmittelhersteller, der mit einer einzigen Testpalette begann und heute sechs 40-Fuß-High-Cube-Container pro Monat liefert, bis zur Modemarke, die ihre UK-Bestellungen aus den Niederlanden nach Essex verlagert hat.",
    sections: [
      {
        type: "stats",
        h2: "Ergebnisse aus diesen Projekten",
        items: [
          { value: "7", label: "laufende Projekte in UK" },
          { value: "1 → 6×40HC", label: "Tortilla-Hersteller: von der Testpalette zu Containern pro Monat" },
          { value: "~80%", label: "schnellere Zustellung in UK für Cruyff nach der Umstellung" },
          { value: "Am selben Tag", label: "Bearbeitung von Online- und Werkstattaufträgen (Sitzbezüge)" },
        ],
      },
      {
        type: "links",
        h2: "Lebensmittel, Verpackung und B2B-Distribution",
        items: [
          { href: "/de/fallstudien/tortilla-distribution-uk", title: "Tortilla-Marke: von 1 Palette zu 6 Containern im Monat", text: "Ein türkischer Tortilla-Hersteller startete in UK mit einer Palette und wuchs mit Lager und Distribution auf sechs 40-Fuß-Container pro Monat.", tag: "Lebensmittel und FMCG" },
          { href: "/de/fallstudien/pizzakartons-distribution-uk", title: "Pizzakartons: B2B-Distribution an Restaurants in UK", text: "Wie ein Pizzakarton-Hersteller Palettenlagerung in UK und feste B2B-Lieferpläne für Restaurants aufbaute, mit Chargenverfolgung und Bestandswarnungen.", tag: "B2B-Distribution" },
        ],
      },
      {
        type: "links",
        h2: "Kfz-Teile und Polsterung",
        items: [
          { href: "/de/fallstudien/kfz-teile-lager-uk", title: "OEM- und Aftermarket-Kfz-Teile: Lager in UK", text: "OEM- und Aftermarket-Teile: Bestand in UK, Schadenskontrolle mit Fotos, Schutzverpackung und Folgetag-Optionen für Händler und Werkstätten.", tag: "Automobil" },
          { href: "/de/fallstudien/autositzbezuege-lager-uk", title: "Autositzbezüge und Kunstleder: Lager in Großbritannien", text: "Ein Autopolsterei-Hersteller lagert Kunstleder und Sitzbezüge in UK, bearbeitet eBay- und Amazon-Aufträge am selben Tag und beliefert Werkstätten.", tag: "Automobil und Polsterung" },
        ],
      },
      {
        type: "links",
        h2: "E-Commerce, Sperrgut und Elektronik",
        items: [
          { href: "/de/fallstudien/cruyff-fulfillment-uk", title: "Cruyff: Aufbau des Mode-Fulfillments in Großbritannien", text: "Wie die Modemarke Cruyff den Versand ihrer UK-Bestellungen aus den Niederlanden nach Essex verlagerte: Umverpackung, Hängeetiketten und Fulfillment.", tag: "Mode und Premium-Bekleidung" },
          { href: "/de/fallstudien/walking-pad-distribution-uk", title: "Walking-Laufbänder: Online-Handel und Filialbelieferung in UK", text: "Wie Walking-Laufbänder für ältere Nutzer und Reha aus einem Lager in Essex gelagert, online versendet und an Discounter in UK geliefert werden.", tag: "Gesundheit und E-Commerce" },
          { href: "/de/fallstudien/powerstation-logistik-uk", title: "Tragbare Powerstations: Technik und Logistik in UK", text: "Wie tragbare Powerstations in unserem Lager in Essex geprüft, mit britischen SIM-Karten ausgestattet, geladen und an Endkunden in UK versendet werden.", tag: "Elektronik und Smart Devices" },
        ],
      },
      {
        type: "steps",
        h2: "So beginnen diese Projekte in der Regel",
        items: [
          { title: "Produkt und Plan beschreiben", text: "Warenart, erwartete Paletten oder Kartons, Aufträge pro Monat und Vertriebskanäle." },
          { title: "Testsendung", text: "Sie können klein anfangen, wie der Tortilla-Hersteller mit einer einzigen Palette, um den britischen Markt und den Ablauf zu prüfen." },
          { title: "Einrichtung", text: "Wareneingang, Bestandsführung im Mintsoft WMS, Etikettierung und Auftragsfluss werden abgestimmt." },
          { title: "Ausbau", text: "Volumen, Kanäle und Lieferprogramme wachsen aus demselben Bestand in Essex." },
        ],
      },
    ],
    faqs: [
      { q: "Kann ich wie in diesen Fallstudien mit kleinem Volumen anfangen?", a: "Ja. Es gibt keine feste Mindestmenge. Der Tortilla-Hersteller aus diesen Fallstudien startete in Großbritannien mit einer einzigen Testpalette und liefert heute sechs 40-Fuß-High-Cube-Container pro Monat." },
      { q: "Mit welchen Branchen arbeiten Sie?", a: "Die laufenden Projekte umfassen Lebensmittel und FMCG, B2B-Verpackungen, Kfz-Teile und Polsterung, Mode, Sperrgut wie Walking-Laufbänder sowie Unterhaltungselektronik. Mehr dazu finden Sie auf der Seite zu den Branchen." },
      { q: "Kann derselbe Bestand Online- und B2B-Kunden bedienen?", a: "Ja. Mehrere dieser Projekte wickeln E-Commerce-Bestellungen sowie Großhandels- und Geschäftskundenlieferungen aus demselben Bestand in unserem Lager in Essex ab." },
      { q: "Handelt es sich um echte Projekte?", a: "Ja. Jede Fallstudie beschreibt ein laufendes Projekt aus dem Lager von LondraDepo in Rayleigh, Essex: die Ausgangslage, den Aufbau von Lagerung, Fulfillment und Distribution und die Ergebnisse." },
      { q: "Wie starte ich ein vergleichbares Projekt?", a: "Beschreiben Sie Produkt, erwartete Volumen und Vertriebskanäle im Anfrageformular, auf Deutsch oder Englisch; das Angebot erstellen wir auf Englisch. Sie können mit einer Testpalette beginnen, und das Team plant mit Ihnen Wareneingang, Lagerung und Auftragsfluss." },
    ],
    related: ["/de/branchen", "/de/markteintritt-grossbritannien", "/de/import-nach-grossbritannien", "/de/fulfillment-dienstleistungen-uk", "/de/palettenlager-england", "/de/ueber-uns"],
    cta: { h2: "Planen Sie ein Projekt in Großbritannien?", text: "Beschreiben Sie Ihr Geschäftsmodell, und wir planen mit Ihnen Lager und Logistik in UK." },
    quote: { label: "Angebot für Ihr UK-Projekt anfordern", service: "other" },
  },
  {
    slug: "/de/fallstudien/cruyff-fulfillment-uk",
    kind: "case",
    parent: "/de/fallstudien",
    modified: MODIFIED,
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 4, section: "Mode und Premium-Bekleidung" },
    title: "Cruyff: Mode-Fulfillment in UK – Fallstudie",
    description:
      "Wie die Modemarke Cruyff den Versand ihrer UK-Bestellungen aus den Niederlanden nach Essex verlagerte: Umverpackung, Hängeetiketten und Fulfillment.",
    label: "Cruyff – Mode-Fulfillment in UK",
    eyebrow: "Fallstudie · Mode und Premium-Bekleidung",
    h1: "Cruyff: Aufbau des Mode-Fulfillments in Großbritannien",
    lead:
      "Cruyff, die Modemarke, die das Erbe von Johan Cruyff weiterträgt, versendet die Bestellungen britischer Online-Kunden nicht mehr aus den Niederlanden, sondern aus dem Lager von LondraDepo in Essex. Lagerung, Umverpackung, Bestandsführung und E-Commerce-Fulfillment laufen heute an einem Standort in UK, mit Zustelloptionen am nächsten Tag oder in 2 Tagen; nach der Umstellung verkürzten sich die Lieferzeiten um rund 80%.",
    facts: [
      "Branche: Mode und Premium-Bekleidung",
      "Herkunft: Niederlande",
      "Zustellung in UK: Optionen für den nächsten Tag oder 2 Tage",
      "Rund 80% schnellere Zustellung in UK nach der Umstellung",
    ],
    sections: [
      {
        type: "list",
        h2: "Die Herausforderung",
        intro:
          "Der direkte Versand britischer Bestellungen aus den Niederlanden verlängerte die Lieferzeiten, erhöhte die Kosten und verschlechterte das Kundenerlebnis. Ohne physischen Bestand in UK war ein lokales Fulfillment nicht möglich.",
        items: [
          "Bedarf an schneller Auftragsabwicklung in UK",
          "Kein physischer Bestand in Großbritannien",
          "Infrastruktur für Online-Bestellungen erforderlich",
          "Umverpackung passend für Modeartikel",
          "Keine Anbindung an britische Versanddienstleister",
          "Bedarf an zentraler Bestandsführung",
        ],
      },
      {
        type: "cards",
        h2: "Die Lösung von LondraDepo",
        items: [
          { title: "Modelager in UK", text: "Sichere Lagerfläche für Bekleidung an unserem Standort in Essex." },
          { title: "Umverpackung und Hängeetiketten", text: "Umverpacken, Etikettieren und Austausch der Hängeetiketten nach den Markenstandards von Cruyff." },
          { title: "E-Commerce-Fulfillment", text: "Online-Bestellungen laufen direkt in Kommissionierung, Verpackung und Versand." },
          { title: "Distribution in ganz UK", text: "Anbindung an britische Versanddienstleister mit Optionen für den nächsten Tag oder 2 Tage." },
          { title: "Bestandsführung", text: "Regelmäßige Bestands- und Bewegungsberichte sowie Bestandsverfolgung auf Kollektionsebene." },
          { title: "Zweisprachige Abwicklung", text: "Koordination durchgehend auf Englisch und Türkisch." },
        ],
      },
      {
        type: "steps",
        h2: "So läuft das Projekt ab",
        items: [
          { title: "Sendung aus den Niederlanden", text: "Die Kollektion wurde an unser Lager in Essex geschickt und angenommen." },
          { title: "Wareneingang und Qualitätskontrolle", text: "Jeder Artikel wurde gezählt, auf Qualität und Schäden geprüft und erfasst." },
          { title: "Umverpackung und Neuetikettierung", text: "Hängeetiketten, Etiketten und Verpackungen wurden an die Markenstandards angepasst." },
          { title: "E-Commerce-Anbindung", text: "Bestellungen aus dem Webshop und von Marktplätzen wurden in den Ablauf eingebunden." },
          { title: "Kommissionierung und Verpackung", text: "Jede Bestellung wurde kommissioniert und in Cruyff-Verpackung mit Versandetikett verpackt." },
          { title: "Zustellung in UK", text: "Die Bestellungen wurden über das britische Netz der Versanddienstleister am nächsten Tag oder in 2 Tagen zugestellt." },
        ],
      },
      {
        type: "stats",
        h2: "Ergebnisse",
        items: [
          { value: "~80%", label: "schnellere Zustellung in UK" },
          { value: "Lokal", label: "Fulfillment aus Großbritannien" },
          { value: "1 Standort", label: "Abdeckung von ganz UK" },
        ],
      },
    ],
    faqs: [
      { q: "Was bedeutet Mode-Fulfillment in Großbritannien?", a: "Mode-Fulfillment in UK heißt, Bekleidung in einem britischen Lager zu lagern, sie umzuverpacken und zu etikettieren und Online-Bestellungen für die Zustellung an die Kunden vorzubereiten." },
      { q: "Bieten Sie das Umverpacken von Bekleidung an?", a: "Ja. Wir übernehmen das vollständige Umverpacken und Neuetikettieren, einschließlich markenspezifischer Verpackung, Austausch der Hängeetiketten und Aktualisierung der Produktetiketten." },
      { q: "Welche Zustelloptionen nutzt Cruyff in Großbritannien?", a: "In diesem Projekt werden die Bestellungen aus dem Lager in Essex über britische Versanddienstleister zugestellt, mit Optionen für den nächsten Tag oder für 2 Tage im ganzen Land." },
      { q: "Warum hat Cruyff das UK-Fulfillment in ein britisches Lager verlagert?", a: "Der Versand britischer Bestellungen aus den Niederlanden verlängerte die Lieferzeiten und erhöhte die Kosten. Seit der Verlagerung in das Lager von LondraDepo in Essex gibt es Optionen für den nächsten Tag oder 2 Tage, und die Zustellung in UK ist rund 80% schneller." },
      { q: "Wie wird der Bestand der Cruyff-Kollektionen kontrolliert?", a: "Jeder Artikel wird beim Wareneingang gezählt und geprüft, und die Marke erhält regelmäßige Bestands- und Bewegungsberichte mit einer Bestandsverfolgung auf Ebene der einzelnen Kollektionen." },
    ],
    related: ["/de/shopify-fulfillment-uk", "/de/fulfillment-dienstleistungen-uk", "/de/fulfillment-grossbritannien", "/de/fallstudien/kfz-teile-lager-uk"],
    quote: { label: "Fulfillment-Angebot anfordern", service: "fulfilment" },
  },
  {
    slug: "/de/fallstudien/pizzakartons-distribution-uk",
    kind: "case",
    parent: "/de/fallstudien",
    modified: MODIFIED,
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 3, section: "B2B-Distribution" },
    title: "Pizzakartons: B2B-Distribution in UK",
    description:
      "Wie ein Pizzakarton-Hersteller Palettenlagerung in UK und feste B2B-Lieferpläne für Restaurants aufbaute, mit Chargenverfolgung und Bestandswarnungen.",
    label: "Pizzakartons – B2B-Distribution in UK",
    eyebrow: "Fallstudie · B2B-Distribution",
    h1: "Pizzakartons: B2B-Distribution an Restaurants in UK",
    lead:
      "Ein Hersteller von Pizzakartons mit Sitz in der Türkei brauchte zuverlässige, regelmäßige Lieferungen an Restaurants in Großbritannien. Statt für jede Bestellung aus der Türkei zu versenden, hält er heute palettierten Bestand in unserem Lager in Essex und beliefert die Restaurants nach einem festen Lieferplan, mit Warnungen bei niedrigem Bestand, bevor Nachschub nötig wird.",
    facts: [
      "Modell: palettierte Lagerung und B2B-Distribution",
      "Abdeckung: ganz Großbritannien",
      "Feste wöchentliche oder monatliche Lieferpläne",
    ],
    sections: [
      {
        type: "list",
        h2: "Die Herausforderung",
        items: [
          "Eigene Kosten und Wartezeit für jede Sendung aus der Türkei",
          "Restaurants, die eine gleichmäßige, planbare Versorgung brauchen",
          "Lagerbedarf für große Mengen palettierter Ware",
          "Kein physischer Betriebsstandort in Großbritannien",
          "Risiko von Fehlbeständen und verlorenen Kunden",
        ],
      },
      {
        type: "cards",
        h2: "Die Lösung von LondraDepo",
        items: [
          { title: "Palettenlagerung", text: "Große Mengen Verpackung im Palettenregal, geordnet und gut zugänglich." },
          { title: "Lieferplan", text: "Festes wöchentliches oder monatliches Lieferprogramm für jedes Restaurant." },
          { title: "Bestandsüberwachung", text: "Laufende Bestandskontrolle mit Warnung beim Erreichen eines Mindestbestands." },
          { title: "B2B-Distribution in UK", text: "Paletten- und Kartonlieferungen an Restaurants, Ketten und Unternehmen in ganz Großbritannien." },
          { title: "Chargenverfolgung", text: "Bestandsnachweis auf Chargenebene, vorbereitet für den Fall eines Rückrufs." },
        ],
      },
      {
        type: "stats",
        h2: "Ergebnisse",
        items: [
          { value: "Fest", label: "Lieferplan" },
          { value: "Paletten+", label: "Kapazität für große Mengen" },
          { value: "Proaktiv", label: "Warnungen bei niedrigem Bestand" },
        ],
      },
    ],
    faqs: [
      { q: "Worin unterscheidet sich B2B- von B2C-Fulfillment?", a: "B2B-Fulfillment umfasst Großaufträge für Unternehmen, mit Palettensendungen, festen Lieferplänen und Abrechnung auf Rechnung. B2C konzentriert sich auf Einzelbestellungen von Privatkunden." },
      { q: "Können Sie regelmäßige Lieferungen an Restaurants organisieren?", a: "Ja. Wir erstellen wöchentliche oder monatliche Lieferprogramme auf Grundlage der Kundenliste und der vereinbarten Häufigkeit und stellen die Aufträge aus dem Bestand in Essex zusammen." },
      { q: "Lagern Sie palettierte Verpackungsprodukte?", a: "Ja. Voluminöse Produkte wie Pizzakartons und Verpackungsmaterial lagern wir auf Paletten, führen sie im Bestand und bereiten sie je Auftrag für die Distribution vor." },
      { q: "Was hat sich im Projekt mit den Pizzakartons verändert?", a: "Der Hersteller ist von Einzelsendungen für jede Bestellung auf palettierten Bestand in Essex und planmäßige Lieferungen an Restaurants umgestiegen, was den Kunden eine gleichmäßige und planbare Versorgung gibt." },
      { q: "Wie vermeiden Sie Fehlbestände bei B2B-Kunden?", a: "Die Bestände werden laufend kontrolliert, und sobald ein vereinbarter Mindestbestand unterschritten wird, erhält der Kunde eine Warnung und kann den Nachschub planen, bevor die Ware ausgeht." },
    ],
    related: ["/de/branchen/lebensmittel-und-verpackung", "/de/palettenlager-england", "/de/distribution-grossbritannien", "/de/fallstudien/tortilla-distribution-uk"],
    quote: { label: "Distributionsangebot anfordern", service: "distribution" },
  },
  {
    slug: "/de/fallstudien/tortilla-distribution-uk",
    kind: "case",
    parent: "/de/fallstudien",
    modified: MODIFIED,
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 4, section: "Lebensmittel und FMCG" },
    title: "Tortillas: Lager und Distribution in UK",
    description:
      "Ein türkischer Tortilla-Hersteller startete in UK mit einer Palette und wuchs mit Lager und Distribution auf sechs 40-Fuß-Container pro Monat.",
    label: "Tortilla-Marke – Distribution in UK",
    eyebrow: "Fallstudie · Lebensmittel und FMCG",
    h1: "Tortilla-Marke: von 1 Palette zu 6 Containern im Monat",
    lead:
      "Ein Hersteller von Tortillas, Lavash und Fladenbrot aus Ankara trat mit einer einzigen Testpalette in den britischen Markt ein. Mit der Unterstützung von LondraDepo bei Zolltarifnummern, britischer Etikettierung, Lagerung, Fulfillment und Distribution ist das Projekt auf sechs 40-Fuß-High-Cube-Container (40HC) pro Monat gewachsen.",
    facts: [
      "Startvolumen: 1 Palette",
      "Aktuelles Volumen: 6 × 40HC-Container pro Monat",
      "Kanäle: B2B und B2C",
      "Kommunikation: Englisch und Türkisch",
    ],
    sections: [
      {
        type: "list",
        h2: "Die Herausforderung",
        intro: "Der Hersteller wollte einen risikoarmen Test, deshalb begann der Plan mit einer Palette. Unterwegs ergaben sich mehrere betriebliche Anforderungen:",
        items: [
          "Aufbau eines Lebensmittelimports nach Großbritannien",
          "Einreihung von Tortillas und Fladenbrot in die Zolltarifnummern",
          "Lebensmittelkennzeichnung nach britischen Vorgaben",
          "Infrastruktur für das Lebensmittel-Fulfillment",
          "Zugang zur Distribution in Großbritannien",
          "Ein Modell, das sich skalieren lässt",
        ],
      },
      {
        type: "steps",
        h2: "So ist das Projekt gewachsen",
        items: [
          { title: "Prüfung von Produkt und Tarifnummer", text: "Einreihung in die Zolltarifnummern und Bewertung des UK-Imports für das Sortiment." },
          { title: "Hinweise zur Etikettierung", text: "Die Anforderungen des britischen Marktes an Etikettierung und Verpackung wurden ermittelt." },
          { title: "Erste Palette", text: "Eine Testsendung mit einer Palette wurde geplant und geliefert." },
          { title: "Wareneingang in Essex", text: "Annahme, Zählung und Qualitätskontrolle in unserem Lager." },
          { title: "Distribution in UK", text: "Die Ware ging über das britische Netz in B2B- und B2C-Kanäle." },
          { title: "Wachstum zu Containern", text: "Nach dem erfolgreichen Test erreichte das regelmäßige Modell 6 × 40HC pro Monat." },
        ],
      },
      {
        type: "stats",
        h2: "Ergebnisse",
        items: [
          { value: "1 Palette", label: "Startvolumen" },
          { value: "6 × 40HC", label: "pro Monat heute" },
          { value: "B2B + B2C", label: "Kanäle in UK" },
        ],
      },
    ],
    faqs: [
      { q: "Kann eine Lebensmittelmarke in UK mit kleinem Volumen starten?", a: "Ja. Dieser Hersteller begann mit einer einzigen Palette und stieg mit wachsender Nachfrage auf Containervolumen um, ohne feste Mindestmenge zu Beginn." },
      { q: "Helfen Sie bei der Lebensmittelkennzeichnung für den britischen Markt?", a: "Ja. Wir geben Hinweise und operative Unterstützung zu den britischen Kennzeichnungsvorgaben. Für die rechtliche Konformität des Etiketts bleibt jedoch der Hersteller verantwortlich." },
      { q: "Unterstützen Sie bei der Einreihung in Zolltarifnummern?", a: "Ja. Wir beraten bei der Zuordnung der Produkte zur richtigen Zolltarifnummer, die die Grundlage des UK-Imports bildet. Die endgültige Einreihung liegt in der Verantwortung des Importeurs." },
      { q: "Wie ist der Tortilla-Hersteller in Großbritannien gewachsen?", a: "Der Hersteller aus Ankara trat mit einer einzigen Testpalette in den britischen Markt ein. Nachdem Zolltarifnummern, Etikettierung, Fulfillment und Distribution geregelt waren, wuchs das Projekt auf sechs 40-Fuß-High-Cube-Container pro Monat." },
      { q: "Über welche Kanäle erreichen die Tortillas Kunden in UK?", a: "Aus dem Lager in Essex geht die Ware über das britische Distributionsnetz sowohl in B2B- als auch in B2C-Kanäle, und jede Anlieferung wird angenommen, gezählt und auf Qualität geprüft." },
    ],
    related: ["/de/markteintritt-grossbritannien", "/de/containerentladung", "/de/palettenlager-england", "/de/fallstudien/pizzakartons-distribution-uk", "/de/sammelversand-und-distribution-uk"],
    quote: { label: "Angebot für Lager und Distribution anfordern", service: "distribution" },
  },
  {
    slug: "/de/fallstudien/kfz-teile-lager-uk",
    kind: "case",
    parent: "/de/fallstudien",
    modified: MODIFIED,
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 3, section: "Automobil" },
    title: "OEM-Kfz-Teile: Lager in UK – Fallstudie",
    description:
      "OEM- und Aftermarket-Teile: Bestand in UK, Schadenskontrolle mit Fotos, Schutzverpackung und Folgetag-Optionen für Händler und Werkstätten.",
    label: "OEM-Kfz-Teile – Lager in UK",
    eyebrow: "Fallstudie · Automobil",
    h1: "OEM- und Aftermarket-Kfz-Teile: Lager in UK",
    lead:
      "Ein Hersteller von OEM- und Aftermarket-Teilen für Luxusfahrzeuge versandte jede britische Bestellung aus der Türkei. Heute hält er Bestand in unserem Lager in Essex, mit fotodokumentierter Schadenskontrolle bei Wareneingang und Versand, und beliefert britische Händler, Werkstätten und Online-Kunden mit Zustellung am nächsten Tag oder in 2 Tagen.",
    facts: [
      "Lagerung: Paletten und Fachbodenregale",
      "100% fotodokumentierte Schadensverfolgung",
      "Zustellung an Händler in UK am nächsten Tag oder in 2 Tagen",
    ],
    sections: [
      {
        type: "cards",
        h2: "Die Lösung von LondraDepo",
        items: [
          { title: "Palettenlagerung", text: "Sperrige Stoßfänger und Verkleidungsteile auf Paletten gelagert." },
          { title: "Schadenskontrollverfahren", text: "Fotos bei Wareneingang und Versand sowie ein Schadensprotokoll für jedes Teil." },
          { title: "Bestand auf SKU-Ebene", text: "OEM- und Aftermarket-Artikel getrennt nach SKU im Regal." },
          { title: "Schutzverpackung", text: "Lackierte und empfindliche Oberflächen mit Schaumstoff und Luftpolsterfolie geschützt." },
          { title: "Händlerdistribution in UK", text: "Optionen für den nächsten Tag für Werkstätten, Händler und Online-Bestellungen." },
          { title: "Bestandsberichte", text: "Regelmäßige Bestandsberichte und Warnungen bei niedrigem Bestand." },
        ],
      },
      {
        type: "stats",
        h2: "Ergebnisse",
        items: [
          { value: "Nächster Tag", label: "Zustellung an Händler in UK" },
          { value: "100%", label: "Schadensverfolgung" },
          { value: "EN + TR", label: "zweisprachige Betreuung" },
        ],
      },
    ],
    faqs: [
      { q: "Können Sie sperrige Kfz-Teile wie Stoßfänger und Verkleidungen lagern?", a: "Ja. Wir lagern Fahrzeugteile jeder Größe, darunter vordere und hintere Stoßfänger sowie Türverkleidungen, auf Paletten und in Fachbodenregalen." },
      { q: "Prüfen Sie die Teile auf Schäden?", a: "Ja. Jedes Teil wird beim Wareneingang in Augenschein genommen, fotografiert und im System erfasst. Über jeden festgestellten Schaden informieren wir den Kunden." },
      { q: "Können Sie Kfz-Teile in ganz Großbritannien verteilen?", a: "Ja. Aus dem Lager in Essex gehen die Teile an Händler, Werkstätten und Online-Kunden in ganz UK, in diesem Projekt mit Optionen für den nächsten Tag oder 2 Tage und mit Schutzverpackung für lackierte und empfindliche Oberflächen." },
      { q: "Wie dokumentieren Sie den Zustand der Teile?", a: "Jedes Teil wird bei Wareneingang und Versand geprüft und fotografiert und erhält so eine eigene Zustandshistorie. Diese fotodokumentierte Schadensverfolgung erleichtert Reklamationen und schützt lackierte Oberflächen." },
      { q: "Wie trennen Sie OEM- und Aftermarket-Teile im Lager?", a: "OEM- und Aftermarket-Teile werden getrennt nach SKU gelagert, und der Kunde erhält regelmäßige Bestandsberichte sowie Warnungen, sobald der Bestand eines Artikels niedrig wird." },
    ],
    related: ["/de/branchen/kfz-teile", "/de/palettenlager-england", "/de/distribution-grossbritannien", "/de/fallstudien/autositzbezuege-lager-uk"],
    quote: { label: "Lagerangebot anfordern", service: "storage" },
  },
  {
    slug: "/de/fallstudien/walking-pad-distribution-uk",
    kind: "case",
    parent: "/de/fallstudien",
    modified: MODIFIED,
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 4, section: "Gesundheit und E-Commerce" },
    title: "Walking-Laufbänder: Distribution in UK",
    description:
      "Wie Walking-Laufbänder für ältere Nutzer und Reha aus einem Lager in Essex gelagert, online versendet und an Discounter in UK geliefert werden.",
    label: "Walking-Laufbänder – Distribution in UK",
    eyebrow: "Fallstudie · Gesundheit und E-Commerce",
    h1: "Walking-Laufbänder: Online-Handel und Filialbelieferung in UK",
    lead:
      "Walking-Laufbänder für ältere Menschen, Reha-Patienten und das Training zu Hause sind sperrig, brauchen eine sorgfältige Handhabung und werden über zwei sehr unterschiedliche Kanäle verkauft. LondraDepo bedient beide aus einem Lager in Essex: Online-Bestellungen werden kommissioniert, verpackt und per Paketdienst versendet, während Palettensendungen an Discounter und Handelsketten in ganz Großbritannien gehen.",
    facts: [
      "Lagerung und Handling von Sperrgut",
      "Online-Fulfillment und Belieferung von Discountern",
      "Koordination von Paket- und Frachtsendungen in ganz UK",
    ],
    sections: [
      {
        type: "cards",
        h2: "Die Lösung von LondraDepo",
        items: [
          { title: "Lagerung von Sperrgut", text: "Fläche und Verladung passend für große Laufbandeinheiten." },
          { title: "Online-Fulfillment", text: "Kommissionierung, Verpackung und Paketversand für E-Commerce-Bestellungen." },
          { title: "Lieferungen an Discounter", text: "Palettensendungen in großen Mengen an Discount- und Handelsketten." },
          { title: "Handelsdistribution in UK", text: "Koordination von Fracht- und Paketsendungen für B2C- und B2B-Lieferungen." },
          { title: "Qualitätskontrolle", text: "Zählung, Schadensprüfung und SKU-Abgleich für jede eingehende Sendung." },
          { title: "Bestandsführung", text: "Bestandsverfolgung, Warnungen bei niedrigem Bestand und regelmäßige Berichte." },
        ],
      },
    ],
    faqs: [
      { q: "Wickeln Sie Fulfillment für sperrige Produkte ab?", a: "Ja. Für große, schwere Produkte wie Walking-Laufbänder stellen wir eigene Lagerfläche, passende Abläufe im Wareneingang und das Fulfillment der Bestellungen bereit." },
      { q: "Beliefern Sie Discounter?", a: "Ja. Wir organisieren Großsendungen und die Distribution an Discounter und Einzelhandelsketten in ganz Großbritannien, aus dem Bestand in unserem Lager in Essex." },
      { q: "Liefern Sie in alle Regionen Großbritanniens?", a: "Ja. Aus unserem Lager in Essex beliefern wir alle Regionen Großbritanniens, indem wir Paketsendungen und Palettentransporte für jeden Auftrag koordinieren." },
      { q: "Welche Kanäle bedient das Laufband-Projekt?", a: "Das Projekt mit den Walking-Laufbändern bedient den Online-Verkauf und die Handelsdistribution in ganz UK aus demselben Bestand in Essex, einschließlich Großlieferungen an Discounter und Handelsketten." },
      { q: "Wie werden die Laufband-Anlieferungen im Lager geprüft?", a: "Jede Anlieferung wird gezählt, auf Schäden geprüft und nach SKU abgeglichen, und die Bestände werden mit Warnungen bei niedrigem Bestand und regelmäßigen Berichten geführt." },
    ],
    related: ["/de/fulfillment-grossbritannien", "/de/distribution-grossbritannien", "/de/fallstudien/powerstation-logistik-uk"],
    quote: { label: "Fulfillment-Angebot anfordern", service: "fulfilment" },
  },
  {
    slug: "/de/fallstudien/autositzbezuege-lager-uk",
    kind: "case",
    parent: "/de/fallstudien",
    modified: MODIFIED,
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 3, section: "Automobil und Polsterung" },
    title: "Autositzbezüge: Lager in UK – Fallstudie",
    description:
      "Ein Autopolsterei-Hersteller lagert Kunstleder und Sitzbezüge in UK, bearbeitet eBay- und Amazon-Aufträge am selben Tag und beliefert Werkstätten.",
    label: "Autositzbezüge – Lager in UK",
    eyebrow: "Fallstudie · Automobil und Polsterung",
    h1: "Autositzbezüge und Kunstleder: Lager in Großbritannien",
    lead:
      "Ein Hersteller von Autositzbezügen und Kunstleder konnte die Nachfrage britischer Werkstätten und Händler nicht mehr bedienen, solange er alles aus der Türkei versandte. Sein Bestand liegt heute nach Materialart sortiert in unserem Lager in Essex; Online-Bestellungen über eBay, Amazon und die eigene Website sowie B2B-Aufträge von Händlern werden am selben Tag bearbeitet und in ganz Großbritannien versendet.",
    facts: [
      "Lagerung: Paletten und Regale für Rollen und Zuschnitte",
      "Kanäle: eBay, Amazon, eigene Website, B2B-Händler",
      "Bearbeitung der Aufträge am selben Tag",
    ],
    sections: [
      {
        type: "cards",
        h2: "Die Lösung von LondraDepo",
        items: [
          { title: "Paletten- und Regallagerung", text: "Rollen und Zuschnitte ordentlich und ohne Beschädigung gelagert." },
          { title: "Zählung und Qualitätskontrolle", text: "Menge und Zustand werden bei jeder Anlieferung geprüft, Fehlmengen gemeldet." },
          { title: "Online-Fulfillment", text: "Bestellungen über eBay, Amazon und die Website werden am selben oder nächsten Tag versendet." },
          { title: "B2B-Distribution", text: "Großlieferungen an Kfz-Werkstätten und Polsterhändler in ganz UK." },
          { title: "Schutzverpackung", text: "Materialien nach Art und Größe verpackt, um ihre Qualität beim Transport zu schützen." },
        ],
      },
      {
        type: "stats",
        h2: "Ergebnisse",
        items: [
          { value: "Am selben Tag", label: "Auftragsbearbeitung" },
          { value: "Online + B2B", label: "aus einem Lager" },
        ],
      },
    ],
    faqs: [
      { q: "Können Sie Rollen und großformatige Materialien lagern?", a: "Ja. Kunstlederrollen und große Zuschnitte werden fachgerecht auf Paletten gestapelt, um das Risiko von Beschädigungen bei Lagerung und Handling möglichst gering zu halten." },
      { q: "Beliefern Sie Werkstätten in Großbritannien im B2B-Geschäft?", a: "Ja. Von Essex aus beliefern wir Werkstätten, Händler und Polsterer in ganz Großbritannien, wahlweise palettenweise oder in Einzelstücken." },
      { q: "Können Sie Bestellungen aus Online-Kanälen abwickeln?", a: "Ja. Wir wickeln Einzelbestellungen über eBay, Amazon und Ihren eigenen Online-Shop ab; in diesem Projekt erfolgt der Versand am selben oder am nächsten Tag." },
      { q: "Wie schnell werden die Aufträge für Sitzbezüge bearbeitet?", a: "In diesem laufenden Projekt werden Aufträge über eBay, Amazon und von B2B-Werkstätten am selben Tag aus dem Lager in Essex bearbeitet, während Rollen und großformatige Materialien auf Paletten lagern." },
      { q: "Was passiert, wenn in einer Materiallieferung Ware fehlt?", a: "Bei jeder Anlieferung prüfen wir Menge und Zustand der Materialien und melden festgestellte Fehlmengen dem Kunden, bevor die Ware in den Lagerbestand übernommen wird." },
    ],
    related: ["/de/branchen/kfz-teile", "/de/palettenlager-england", "/de/fulfillment-grossbritannien", "/de/fallstudien/kfz-teile-lager-uk"],
    quote: { label: "Fulfillment-Angebot anfordern", service: "fulfilment" },
  },
  {
    slug: "/de/fallstudien/powerstation-logistik-uk",
    kind: "case",
    parent: "/de/fallstudien",
    modified: MODIFIED,
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 3, section: "Elektronik und Smart Devices" },
    title: "Tragbare Powerstations: Logistik in UK",
    description:
      "Wie tragbare Powerstations in unserem Lager in Essex geprüft, mit britischen SIM-Karten ausgestattet, geladen und an Endkunden in UK versendet werden.",
    label: "Powerstations – Logistik in UK",
    eyebrow: "Fallstudie · Elektronik und Smart Devices",
    h1: "Tragbare Powerstations: Technik und Logistik in UK",
    lead:
      "Ein Hersteller tragbarer Powerstations brauchte für den Eintritt in den britischen Markt mehr als nur Lagerung: Jedes Gerät musste vor dem Versand elektrisch geprüft, mit einer aktivierten britischen SIM-Karte versehen und geladen werden. LondraDepo erledigt diese Schritte in seinem Lager in Essex und versendet einsatzbereite Geräte mit Zustellung am nächsten Tag an Endkunden in Großbritannien.",
    facts: [
      "Technische Vorbereitung: elektrische Prüfung, SIM-Aktivierung, Laden",
      "7 Schritte vom Wareneingang bis zur Zustellung beim Endkunden",
      "Zustellung in UK am nächsten Tag",
    ],
    sections: [
      {
        type: "steps",
        h2: "Ablauf des Projekts",
        items: [
          { title: "Wareneingang", text: "Die Geräte werden angenommen und auf Menge und unbeschädigte Verpackung geprüft." },
          { title: "Zählung und Sichtprüfung", text: "Jedes Gerät wird gezählt, in Augenschein genommen und erfasst." },
          { title: "Elektrische Prüfung", text: "Elektrischer Anschluss und Ladekapazität werden getestet; fehlerhafte Geräte werden aussortiert." },
          { title: "SIM-Aktivierung", text: "In jedes Gerät wird eine britische SIM-Karte eingesetzt und aktiviert, jede Aktivierung wird protokolliert." },
          { title: "Laden", text: "Die Geräte werden vor dem Versand auf den vereinbarten Ladestand gebracht." },
          { title: "Versandvorbereitung", text: "Die Geräte werden etikettiert, verpackt und beim Versanddienstleister angemeldet." },
          { title: "Zustellung beim Endkunden", text: "Zustellung am nächsten Tag an Endkunden in ganz UK." },
        ],
      },
    ],
    faqs: [
      { q: "Übernehmen Sie technische Arbeiten an Elektronik?", a: "Ja. Wir übernehmen die Aktivierung von SIM-Karten, Ladekontrollen und die technische Vorbereitung vor dem Versand. Jedes Gerät durchläuft die vereinbarten Prüfungen, bevor es das Lager verlässt." },
      { q: "Können SIM-Karten im Lager in UK aktiviert werden?", a: "Ja. Die Aktivierung britischer SIM-Karten erfolgt in unserem Lager, und jede Aktivierung wird protokolliert und dem Kunden gemeldet." },
      { q: "Versenden Sie die Geräte direkt an Endkunden?", a: "Ja. Die vorbereiteten Geräte gehen an Endkunden in ganz Großbritannien; in diesem Projekt werden Zustelloptionen für den nächsten Tag oder 2 Tage genutzt." },
      { q: "Welche technische Vorbereitung erfolgt vor dem Versand?", a: "Die tragbaren Powerstations werden in Essex gelagert und vor dem Versand elektrisch geprüft, mit einer SIM-Karte aktiviert und geladen, bevor sie an Endkunden in ganz UK gehen." },
      { q: "Was passiert mit Geräten, die die Prüfung nicht bestehen?", a: "Bei der elektrischen Prüfung kontrollieren wir Anschluss und Ladekapazität jeder Powerstation und sortieren fehlerhafte Geräte aus, damit sie nicht an Endkunden versendet werden." },
    ],
    related: ["/de/warenumschlag", "/de/fulfillment-grossbritannien", "/de/fallstudien/walking-pad-distribution-uk"],
    quote: { label: "Fulfillment-Angebot anfordern", service: "fulfilment" },
  },
];
