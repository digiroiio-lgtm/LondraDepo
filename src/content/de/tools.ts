import type { EnPage } from "../en/types";

/**
 * German versions of the three free tools (CBM calculator, storage cost calculator, container arrival planner),
 * translated from the English pages in src/content/en/growth.ts. Facts are limited to what the EN pages state:
 * the £4.50 + VAT pallet rate, road distances from SS6 7FY, Mintsoft WMS, Arca Trade Group freight and customs.
 * Estimates only, never a quote. Not a bonded warehouse, not at a port.
 */
const MODIFIED = "2026-12-02";

export const deTools: EnPage[] = [
  {
    slug: "/de/cbm-paletten-rechner",
    kind: "service",
    serviceType: "CBM- und Paletten-Rechner",
    modified: MODIFIED,
    title: "CBM-Rechner: Kartons, Paletten und Container",
    description:
      "Kostenloser CBM-Rechner: Kartonmaße und Menge eingeben, Kubikmeter, Gewicht, UK- oder Europaletten und die Auslastung von 20ft-, 40ft- oder 40HC-Containern erhalten.",
    label: "CBM- und Paletten-Rechner",
    eyebrow: "Kostenloses Tool",
    h1: "CBM-Rechner: Kartons, Paletten und Container",
    lead:
      "CBM (Kubikmeter) ist Länge × Breite × Höhe in Metern, multipliziert mit der Kartonanzahl: Ein Karton von 60 × 40 × 40 cm hat 0,096 m³, 100 davon ergeben also 9,6 m³. Geben Sie Kartonmaße, Menge und Gewicht ein, und der Rechner schätzt das Gesamtvolumen, die Zahl der UK- oder Europaletten bei Ihrer maximalen Palettenhöhe, das Gewicht pro Palette und den Anteil eines 20ft-, 40ft- oder 40ft-High-Cube-Containers, den die Ware füllt. Außerdem zeigt er die wöchentlichen Lagerkosten zum Startpreis von LondraDepo: 4,50 £ zzgl. MwSt. pro Palette.",
    facts: [
      "CBM = Länge × Breite × Höhe (m) × Anzahl Kartons",
      "UK-Palette 1200 × 1000 mm; Europalette 1200 × 800 mm",
      "Typisches Innenvolumen: 20ft ca. 33 m³, 40ft ca. 67 m³, 40ft HC ca. 76 m³",
      "Amazon-Logistikzentren in UK begrenzen Paletten meist auf 1,8 m Höhe und ca. 1.000 kg",
      "Lagerung ab 4,50 £ zzgl. MwSt. pro Palette und Woche",
    ],
    sections: [
      {
        type: "cbm",
        h2: "CBM, Paletten und Containerauslastung berechnen",
        intro: "Ändern Sie einen beliebigen Wert, und die Ergebnisse werden sofort neu berechnet. Es wird nichts gesendet, bis Sie ein Angebot anfordern.",
      },
      {
        type: "table",
        h2: "So funktioniert der Rechner",
        head: ["Wert", "So wird er berechnet"],
        rows: [
          ["Gesamt-CBM", "Länge × Breite × Höhe des Kartons in Metern × Anzahl Kartons"],
          ["Geschätzte Paletten", "Gesamt-CBM ÷ nutzbares Palettenvolumen: Palettenfläche × (maximale Höhe − 0,15 m Palettenboden) × 85 % Füllgrad"],
          ["Gewicht pro Palette", "Gesamtgewicht ÷ geschätzte Paletten; Warnhinweis über der üblichen Grenze von 1.000 kg"],
          ["Containerauslastung", "Gesamt-CBM als Anteil des typischen Innenvolumens: 20ft ca. 33 m³, 40ft ca. 67 m³, 40ft HC ca. 76 m³"],
          ["Lagerung pro Woche", "Geschätzte Paletten × 4,50 £ zzgl. MwSt."],
        ],
        note: "Planungsschätzungen. Die tatsächliche Palettenzahl hängt von Kartonmaßen, Stapelfestigkeit und den Höhenvorgaben am Zielort ab.",
      },
      {
        type: "text",
        h2: "Warum CBM und Palettenzahl beim Import nach UK wichtig sind",
        paras: [
          "Spediteure kalkulieren Seefracht-Sammelladungen (LCL) nach CBM oder Gewicht, und ein voller Container wird nach Größe gebucht. Das CBM zeigt Ihnen also früh, ob LCL oder ein 20ft- bzw. 40ft-Container günstiger ist. Nach der Ankunft rechnen Lager die Lagerung meist pro Palette ab, sodass die Palettenschätzung Ihre wöchentlichen Lagerkosten bestimmt.",
          "Geht die Ware weiter zu Amazon, bauen Sie Paletten innerhalb der typischen UK-Grenzen von Amazon Freight: 1,8 Meter inklusive Palette und etwa 1.000 kg. Lose verladene Kartons palettieren wir in unserem Lager in Essex nach der Containerentladung.",
        ],
      },
      {
        type: "links",
        h2: "Nächste Schritte",
        items: [
          { href: "/de/lagerkosten-rechner", title: "Lagerkosten-Rechner", text: "Paletten × Wochen zu 4,50 £ zzgl. MwSt., mit ausgewiesener MwSt.", tag: "Kostenloses Tool" },
          { href: "/de/container-ankunftsplaner", title: "Container-Ankunftsplaner", text: "Eine Checkliste mit Terminen vom britischen Hafen bis zu unserem Lager.", tag: "Kostenloses Tool" },
          { href: "/de/blog/incoterms-fuer-uk-importe", title: "Incoterms für UK-Importe", text: "Wer Fracht, Zoll und MwSt. bei FOB, CIF, DAP und DDP trägt.", tag: "Ratgeber" },
          { href: "/de/containertypen", title: "Containertypen", text: "20ft, 40ft und 40ft HC im Vergleich sowie FCL gegenüber LCL.", tag: "Ratgeber" },
        ],
      },
      {
        type: "sources",
        h2: "Quellen",
        items: [
          { label: "Amazon Freight: UK LTL to Amazon FCs, shipper's checklist (Palettenmaße, Höhe und Gewicht)", href: "https://freight.amazon.co.uk/newsroom/uk-ltl-amazon-fcs-checklist" },
        ],
      },
    ],
    faqs: [
      { q: "Wie berechne ich das CBM einer Sendung?", a: "Multiplizieren Sie Länge, Breite und Höhe jedes Kartons in Metern und danach mit der Kartonanzahl. Ein Karton von 60 × 40 × 40 cm hat 0,6 × 0,4 × 0,4 = 0,096 m³, 100 Kartons ergeben 9,6 m³. Der Rechner von LondraDepo übernimmt das und schätzt zusätzlich die Paletten." },
      { q: "Wie viele CBM passen in einen 20ft- oder 40ft-Container?", a: "Ein 20ft-Container hat typischerweise ein Innenvolumen von etwa 33 m³, ein 40ft-Container etwa 67 m³ und ein 40ft-High-Cube etwa 76 m³. In der Praxis lässt sich weniger verladen, weil Kartons selten jede Lücke füllen." },
      { q: "Wie viele Kartons passen auf eine UK-Palette?", a: "Das hängt von Kartongröße und Höhengrenze ab. Eine UK-Palette misst 1200 × 1000 mm; bei 1,8 m inklusive Palette geht der Rechner von etwa 85 % nutzbarem Raum über dem Palettenboden aus. Geben Sie Ihre Kartonmaße ein, um die Schätzung zu sehen." },
      { q: "Was ist der Unterschied zwischen UK-Palette und Europalette?", a: "Die UK-Standardpalette misst 1200 × 1000 mm, die Europalette 1200 × 800 mm. Nach den UK-Hinweisen von Amazon Freight nehmen die meisten Amazon-Logistikzentren in Großbritannien beide an, und LondraDepo nimmt beide in Essex an und lagert sie ein." },
      { q: "Ist das Ergebnis des Rechners ein Angebot?", a: "Nein. Es ist eine Planungsschätzung. LondraDepo kalkuliert Wareneingang, Palettierung, Lagerung ab 4,50 £ zzgl. MwSt. pro Palette und Woche sowie Zustellung, sobald wir Ihre Packliste kennen." },
    ],
    related: ["/de/lagerkosten-rechner", "/de/container-ankunftsplaner", "/de/containerentladung", "/de/palettenlager-england", "/de/blog/incoterms-fuer-uk-importe", "/de/import-nach-grossbritannien"],
    cta: { h2: "Machen Sie aus Ihrem CBM ein Angebot", text: "Senden Sie uns Ihre Packliste, und wir kalkulieren Entladung, Palettierung, Lagerung und Zustellung." },
    quote: { label: "Angebot für Lagerung anfordern", service: "storage" },
  },
  {
    slug: "/de/lagerkosten-rechner",
    kind: "service",
    serviceType: "Lagerkosten-Rechner",
    modified: MODIFIED,
    title: "Lagerkosten berechnen: Palettenlager-Rechner UK",
    description:
      "Lagerkosten für Paletten in UK in Sekunden berechnen: Paletten × Wochen zu 4,50 £ zzgl. MwSt. pro Palette und Woche, danach ein vollständiges Angebot anfordern.",
    label: "Lagerkosten-Rechner",
    eyebrow: "Kostenloses Tool",
    h1: "Lagerkosten berechnen: Palettenlager-Kostenrechner für UK",
    lead:
      "Geben Sie die Zahl der Standardpaletten und die Wochen ein, und der Rechner zeigt Ihre Lagerkosten in UK zum veröffentlichten Startpreis von LondraDepo: 4,50 £ zzgl. MwSt. pro Palette und Woche. 10 Paletten über 4 Wochen kosten zum Beispiel ab 180 £ zzgl. MwSt. (216 £ inklusive 20 % MwSt.).",
    facts: [
      "Verwendeter Preis: 4,50 £ zzgl. MwSt. pro Standardpalette und Woche",
      "MwSt. nach dem britischen Regelsatz von 20 % ausgewiesen",
      "Wareneingang, Handling, Kommissionierung, Amazon Prep und Zustellung werden separat kalkuliert",
      "Lager: Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
    ],
    sections: [
      {
        type: "calculator",
        h2: "Lagerkosten berechnen",
        intro: "Ändern Sie Paletten und Wochen. Die Schätzung aktualisiert sich sofort; es wird nichts gesendet, bis Sie ein Angebot anfordern.",
      },
      {
        type: "text",
        h2: "Wie wird die Schätzung berechnet?",
        paras: [
          "Der Rechner multipliziert die Zahl der Standardpaletten mit der Zahl der Wochen und mit unserem Startpreis von 4,50 £ zzgl. MwSt. pro Palette und Woche und addiert dann 20 % MwSt. Er verwendet nur unseren veröffentlichten Preis, die Summe ist also ein Startpreis und kein endgültiges Angebot.",
          "Palettengröße, -höhe und -gewicht, Produktart, Lagerbedingungen und die Häufigkeit der Bewegungen können den Preis verändern. Übergroße oder schwere Paletten und Ware mit besonderem Handling kalkulieren wir, sobald wir die Details kennen.",
        ],
      },
      {
        type: "table",
        h2: "Beispiele für Lagerkosten",
        head: ["Paletten × Wochen", "Lagerung (ohne MwSt.)", "Inkl. 20 % MwSt."],
        rows: [
          ["5 × 4 Wochen", "90,00 £", "108,00 £"],
          ["10 × 4 Wochen", "180,00 £", "216,00 £"],
          ["20 × 4 Wochen", "360,00 £", "432,00 £"],
          ["50 × 12 Wochen", "2.700,00 £", "3.240,00 £"],
        ],
        note: "Beispiele für Startpreise bei Standardpaletten. Weitere Leistungen werden separat kalkuliert.",
      },
      {
        type: "list",
        h2: "Was der Rechner nicht enthält",
        intro: "Diese Leistungen hängen von Ihren Produkten und Ihrem Bestellprofil ab, daher kalkulieren wir sie nach Prüfung Ihrer Anforderungen:",
        items: [
          "Wareneingang, Containerentladung und Zählung",
          "Umpalettierung, Etikettierung und Umverpackung",
          "Kommissionierung und Verpackung pro Bestellung sowie Verpackungsmaterial",
          "Amazon FBA Prep (FNSKU-Etiketten, Verpackung, Zustellung an Amazon)",
          "Transport innerhalb von UK, Paletten- und Paketzustellung",
          "Fracht und Zollabfertigung (verfügbar über die Arca Trade Group)",
        ],
      },
    ],
    faqs: [
      { q: "Wie lautet die Formel für Lagerkosten?", a: "Für die reine Palettenlagerung gilt: Anzahl Paletten × Anzahl Wochen × 4,50 £ zzgl. MwSt. 10 Paletten für 4 Wochen kosten also 180 £ netto. Wareneingang, Handling und Zustellung kommen je nach Produkt und Volumen hinzu." },
      { q: "Was kostet die Lagerung einer Palette in UK?", a: "Bei LondraDepo beginnt die Lagerung einer Standardpalette ab 4,50 £ zzgl. MwSt. pro Palette und Woche. 10 Paletten über 4 Wochen kosten zum Beispiel ab 180 £ zzgl. MwSt., also 216 £ inklusive MwSt." },
      { q: "Ist das Ergebnis des Rechners ein Endpreis?", a: "Nein. Es ist eine Schätzung des Startpreises für Standardpaletten. Palettengröße, Produktart, Lagerdauer und Aufwand können die Summe verändern, und weitere Leistungen werden separat kalkuliert." },
      { q: "Enthält die Schätzung Handling und Zustellung?", a: "Nein. Wareneingang, Entladung, Kommissionierung, Amazon Prep und Zustellung kalkulieren wir separat, sobald wir Ihre Produkte und Mengen kennen." },
      { q: "Wie erhalte ich ein vollständiges Angebot?", a: "Nutzen Sie die Schaltfläche unter dem Rechner. Ihre Palettenzahl wird an das Anfrageformular übergeben, Sie ergänzen nur Kontaktdaten, Produkt und Leistungen." },
      { q: "Enthält der Rechner die MwSt.?", a: "Ja. Der Rechner zeigt die Lagerkosten ohne MwSt. und addiert die MwSt. nach dem britischen Regelsatz von 20 %, sodass Sie beide Beträge sehen. 10 Paletten über 4 Wochen kosten zum Beispiel 180 £ zzgl. MwSt., also 216 £ inklusive MwSt." },
    ],
    related: ["/de/lagerkosten-grossbritannien", "/de/palettenlager-england", "/de/blog/kosten-palettenlagerung-uk", "/de/containerentladung"],
    cta: { h2: "Machen Sie aus Ihrer Schätzung ein Angebot", text: "Senden Sie Palettenzahl, Produktart und Leistungen, und wir kalkulieren Lagerung, Handling und Zustellung für Ihren Betrieb." },
    quote: { label: "Vollständiges Lagerangebot anfordern", service: "storage" },
  },
  {
    slug: "/de/container-ankunftsplaner",
    kind: "service",
    serviceType: "Planung der Containerankunft",
    modified: MODIFIED,
    title: "Container-Ankunftsplaner: Hafen bis Lager Essex",
    description:
      "Containerankunft in UK planen: Hafen, Containergröße, ETA und Zollweg wählen und eine Checkliste mit Terminen von der EORI bis zur Entladung in Essex erhalten.",
    label: "Container-Ankunftsplaner",
    eyebrow: "Kostenloses Tool",
    h1: "Container-Ankunftsplaner",
    lead:
      "Wählen Sie Ankunftshafen, Containergröße, Verladeart und ETA, und der Planer erstellt eine Checkliste mit Terminen, wie der Container von einem britischen Hafen zu unserem Lager in Rayleigh, Essex kommt. Sie umfasst GB-EORI-Nummer und Warentarifcodes, Zollanmeldung, Voranmeldung beim Lager, Transport, Entladung, Zählung und die Buchung des Bestands im Mintsoft WMS.",
    facts: [
      "Straßenentfernungen ab Rayleigh: London Gateway 13 Meilen, Tilbury 16 Meilen, Felixstowe 62 Meilen",
      "Wir nehmen FCL-Container mit 20ft, 40ft und 40ft High-Cube sowie LCL-Lieferungen an",
      "Fracht, Transport und Zollabfertigung über die Arca Trade Group verfügbar",
      "Lagerung ab 4,50 £ zzgl. MwSt. pro Palette und Woche oder Cross-Dock zur Weiterlieferung",
    ],
    sections: [
      {
        type: "planner",
        h2: "Containerankunft planen",
        intro: "Ändern Sie eine beliebige Option, und der Plan aktualisiert sich sofort. Es wird nichts gesendet, bis Sie ein Angebot anfordern oder uns schreiben.",
      },
      {
        type: "steps",
        h2: "Was der Plan abdeckt",
        items: [
          { title: "Zollvorbereitung", text: "Der Importeur braucht eine GB-EORI-Nummer und den Warentarifcode für jedes Produkt, und jemand muss die Importanmeldung im Customs Declaration Service (CDS) von HMRC abgeben." },
          { title: "Voranmeldung", text: "Das Lager benötigt Containernummer, ETA, Packliste und Kartonanzahl je SKU sowie die Angabe, ob die Ware palettiert oder lose verladen ist." },
          { title: "Transport und Termin", text: "Der Transport ab Hafen wird über die Arca Trade Group oder Ihren Spediteur gebucht, und mit dem Lager in Rayleigh wird ein Anlieferzeitpunkt vereinbart." },
          { title: "Entladung und Kontrolle", text: "Der Container wird entladen, die Ware anhand der Packliste gezählt, und sichtbare Schäden werden fotografiert und gemeldet." },
          { title: "Bestandsbuchung", text: "Lose Kartons werden bei Bedarf palettiert und etikettiert, der Bestand wird im Mintsoft WMS gebucht und dann eingelagert oder weiterversendet." },
        ],
      },
      {
        type: "table",
        h2: "Britische Häfen und Straßenentfernung zum Lager",
        intro: "Gemessen per Straßenrouting ab SS6 7FY (November 2026). Die Zeiten sind Pkw-Fahrzeiten ohne Verkehr.",
        head: ["Hafen", "Straßenentfernung", "Typische Dauer"],
        rows: [
          ["DP World London Gateway", "13 Meilen / 21 km", "ca. 20 Minuten"],
          ["Hafen Tilbury", "16 Meilen / 26 km", "ca. 20 Minuten"],
          ["Hafen Felixstowe", "62 Meilen / 99 km", "ca. 1¼ Stunden"],
        ],
      },
      {
        type: "text",
        h2: "Warum sind die Termine nur Vorschläge?",
        paras: [
          "Ankunftszeiten von Schiffen verschieben sich, Häfen geben Container unterschiedlich schnell frei, und der Zoll kann Ware zur Kontrolle auswählen. Der Planer rechnet daher von Ihrer ETA rückwärts und schlägt Fristen für Papiere und Buchungen vor; alles nach der Ankunft gilt als Ablauf nach der Freigabe des Containers.",
          "Wer die Zollformalitäten etwa drei Wochen vor der Ankunft beginnt und die Voranmeldung etwa eine Woche vorher sendet, hat Zeit, fehlende Warentarifcodes oder Dokumente zu klären, bevor sie die Lieferung aufhalten.",
        ],
      },
    ],
    faqs: [
      { q: "Welche Angaben braucht das Lager vor der Ankunft eines Containers?", a: "Containernummer, ETA, Packliste, Kartonanzahl je SKU und die Angabe, ob die Ware palettiert oder lose verladen ist. Damit lässt sich die Entladung planen, und Palettierung oder Etikettierung können vor der Ankunft kalkuliert werden." },
      { q: "Wie weit ist das Lager von den britischen Containerhäfen entfernt?", a: "Auf der Straße von Rayleigh, Essex sind es bis DP World London Gateway etwa 13 Meilen, bis zum Hafen Tilbury etwa 16 Meilen und bis zum Hafen Felixstowe etwa 62 Meilen." },
      { q: "Können Sie Transport und Zollabfertigung organisieren?", a: "Ja. Die Arca Trade Group, die LondraDepo betreibt, kann den Transport ab Hafen organisieren und die Importanmeldung abgeben, oder Ihr eigener Spediteur liefert zum Lager." },
      { q: "Wie viele Paletten passen in einen Container?", a: "Faustregel: Auf den Boden eines 20ft-Containers passen etwa 10 britische Standardpaletten, in einen 40ft-Container etwa 20, wenn sie einlagig gestellt werden. Die tatsächliche Zahl hängt von Palettengröße, Höhe und Verladeart ab." },
      { q: "Sind die Termine des Planers garantiert?", a: "Nein. Der Planer gibt vorgeschlagene Fristen, rückwärts von Ihrer ETA gerechnet. Ankunftszeiten der Schiffe, Hafenfreigabe und Zollkontrollen können sich ändern, daher werden die Schritte nach der Ankunft als Ablauf nach der Containerfreigabe dargestellt." },
    ],
    related: ["/de/containerentladung", "/de/standorte/hafen-zu-lager-logistik", "/de/import-nach-grossbritannien", "/de/blog/import-nach-grossbritannien-leitfaden", "/de/lagerkosten-rechner"],
    cta: { h2: "Machen Sie aus Ihrem Plan ein Angebot", text: "Senden Sie Containergröße, Hafen, ETA und Packliste, und wir kalkulieren Entladung, Lagerung und Weiterlieferung." },
    quote: { label: "Angebot für die Entladung anfordern", service: "container-unloading" },
  },
];
