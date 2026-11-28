import type { EnPage } from "../en/types";

/** German pages (wave 2). Facts limited to what the site already states; see src/content/de/pages.ts. */
const MODIFIED = "2026-11-28";

export const deBlogB: EnPage[] = [
  {
    slug: "/de/blog/import-nach-grossbritannien-leitfaden",
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 9, section: "Import" },
    modified: MODIFIED,
    title: "Waren nach Großbritannien importieren: Leitfaden",
    description:
      "Import nach Großbritannien: GB-EORI, Warennummern, britischer Zolltarif, Zollanmeldung in CDS, Zoll und Einfuhrumsatzsteuer, Ursprungsregeln und Lager.",
    label: "Leitfaden Import nach UK",
    h1: "Waren nach Großbritannien importieren: ein praktischer Leitfaden",
    lead:
      "Für die Einfuhr von Waren nach Großbritannien braucht der Importeur eine GB-EORI-Nummer, die richtige Warennummer für jedes Produkt, eine Zollanmeldung im Customs Declaration Service (CDS) der britischen Steuer- und Zollbehörde HMRC sowie die Zahlung oder Verbuchung von Zoll und Einfuhrumsatzsteuer. Unternehmen aus dem Ausland arbeiten in der Regel mit einem Spediteur oder Zollagenten und einem Lager in UK zusammen, das die verzollte Ware annimmt.",
    sections: [
      {
        type: "steps",
        h2: "Der Import Schritt für Schritt",
        items: [
          { title: "Importeur festlegen", text: "Der Importeur (Importer of Record) ist für Zollanmeldung, Zoll und Einfuhrumsatzsteuer verantwortlich. Das kann Ihr eigenes Unternehmen, eine britische Tochtergesellschaft oder Ihr Abnehmer sein, je nach vereinbartem Incoterm." },
          { title: "GB-EORI-Nummer beantragen", text: "Der Importeur benötigt eine EORI-Nummer mit dem Präfix GB, um Waren nach Großbritannien einzuführen. Der Antrag wird auf GOV.UK gestellt." },
          { title: "Produkte einreihen", text: "Ermitteln Sie für jedes Produkt die Warennummer im britischen Online-Zolltarif (UK Integrated Online Tariff). Sie bestimmt den Zollsatz und mögliche Einfuhrbeschränkungen." },
          { title: "Ursprung und Präferenzen prüfen", text: "Waren, die die Ursprungsregeln eines britischen Handelsabkommens erfüllen, etwa des Abkommens mit der EU, können mit dem passenden Ursprungsnachweis zu einem ermäßigten Zollsatz oder zollfrei eingeführt werden." },
          { title: "Transport buchen und Zollanmeldung abgeben", text: "Ihr Spediteur oder Zollagent organisiert den Transport und gibt die Einfuhranmeldung vor oder bei Ankunft der Ware in CDS ab." },
          { title: "Zoll und Einfuhrumsatzsteuer zahlen oder verbuchen", text: "Der Zoll wird bei der Überlassung der Ware fällig. Die Einfuhrumsatzsteuer wird in der Regel zum Normalsatz auf den Wert einschließlich Zoll erhoben; umsatzsteuerlich registrierte Importeure können oft die aufgeschobene Verbuchung (Postponed VAT Accounting) nutzen." },
          { title: "Ware ins Lager in UK liefern", text: "Die verzollte Ware wird ins Lager gebracht, entladen, gezählt und in den Bestand gebucht und steht dann für Aufträge bereit." },
        ],
      },
      {
        type: "table",
        h2: "Wichtige Begriffe erklärt",
        head: ["Begriff", "Bedeutung"],
        rows: [
          ["EORI", "Economic Operators Registration and Identification: Registrierungsnummer für Wirtschaftsbeteiligte, nötig für Einfuhren nach Großbritannien"],
          ["Warennummer", "Die Einreihung des Produkts, die im britischen Zolltarif (UK Global Tariff) Zollsatz und Beschränkungen festlegt"],
          ["CDS", "Customs Declaration Service, das System von HMRC, in dem Einfuhranmeldungen abgegeben werden"],
          ["Importer of Record", "Die Partei, die rechtlich für die Einfuhr, den Zoll und die Einfuhrumsatzsteuer verantwortlich ist"],
          ["Postponed VAT Accounting", "Aufgeschobene Verbuchung: Umsatzsteuerlich registrierte Importeure erfassen die Einfuhrumsatzsteuer in ihrer Umsatzsteuererklärung, statt sie an der Grenze zu zahlen"],
          ["DAP / DDP", "Incoterms: Bei DAP übernimmt der Käufer die Einfuhrabfertigung, bei DDP der Verkäufer, der dafür eine britische USt-Registrierung brauchen kann"],
        ],
      },
      {
        type: "list",
        h2: "Diese Dokumente brauchen Sie in der Regel",
        items: [
          "Handelsrechnung mit Warenwert, Währung und Incoterm",
          "Packliste mit Kartons, Gewichten und Maßen",
          "Transportdokument: Konnossement (Bill of Lading), CMR-Frachtbrief oder Luftfrachtbrief",
          "Ursprungsnachweis, wenn Sie einen Präferenzzollsatz in Anspruch nehmen",
          "Produktzertifikate oder Lizenzen, sofern Ihre Ware sie erfordert",
        ],
      },
      {
        type: "text",
        h2: "Produktvorschriften, die Sie vor dem Versand prüfen sollten",
        paras: [
          "Manche Waren benötigen eine britische Konformitätskennzeichnung (UKCA oder CE, soweit noch anerkannt), eine Kennzeichnung nach britischen Vorgaben oder Lizenzen. Lebensmittel, Pflanzen und tierische Erzeugnisse können Gesundheitszeugnisse und eine Voranmeldung im System IPAFFS erfordern. Prüfen Sie vor der ersten Sendung die Vorschriften für Ihre Produktkategorie auf GOV.UK, denn Ware, die die Anforderungen nicht erfüllt, kann an der Grenze festgehalten werden.",
          "Zoll und Einfuhrumsatzsteuer sind von den Logistikkosten getrennt. Die Lagerung bei LondraDepo beginnt bei 3,50 £ zzgl. MwSt. pro Palette und Woche; Transport und Zollabfertigung bietet unser Betreiber Arca Trade Group an.",
        ],
      },
    ],
    faqs: [
      { q: "Welche EORI-Nummer brauche ich für den Import nach Großbritannien?", a: "Der Importeur benötigt eine EORI-Nummer mit dem Präfix GB. Ohne sie kann keine Einfuhranmeldung für Waren nach Großbritannien abgegeben werden, deshalb sollten Sie den Antrag auf GOV.UK vor der ersten Lieferung stellen." },
      { q: "Wie hoch ist die Einfuhrumsatzsteuer in Großbritannien?", a: "Die Einfuhrumsatzsteuer wird in der Regel zum britischen Normalsatz auf den Warenwert einschließlich Zoll und Transportkosten bis UK erhoben; für manche Waren gelten ermäßigte Sätze. Umsatzsteuerlich registrierte Unternehmen können oft die aufgeschobene Verbuchung nutzen." },
      { q: "Kann ein ausländisches Unternehmen Importeur in UK sein?", a: "Ja. Ein ausländisches Unternehmen mit GB-EORI-Nummer kann als Importeur auftreten, die umsatzsteuerlichen und steuerlichen Pflichten hängen aber davon ab, wie Sie in Großbritannien verkaufen. Lassen Sie sich vor der ersten Sendung fachlich beraten." },
      { q: "Wer kann die britische Zollanmeldung für mich abgeben?", a: "In der Regel gibt ein Zollagent oder Spediteur die Einfuhranmeldung ab. Arca Trade Group, der Betreiber von LondraDepo, erstellt Einfuhranmeldungen im Auftrag von Kunden; Sie können aber auch Ihren eigenen Zollagenten beauftragen." },
      { q: "Kann LondraDepo den gesamten Import übernehmen?", a: "Ja. Arca Trade Group, der Betreiber von LondraDepo, kann den Transport organisieren und die britische Zollanmeldung abgeben, und LondraDepo entlädt, lagert und versendet die Ware aus Essex. Sie können auch Ihren eigenen Spediteur nutzen." },
    ],
    related: ["/de/import-nach-grossbritannien", "/de/zollabfertigung-uk", "/de/containerentladung", "/de/standorte/hafen-zu-lager-logistik", "/de/markteintritt-grossbritannien"],
    quote: { label: "Angebot für Import und Verzollung anfordern", service: "freight-customs" },
  },
  {
    slug: "/de/blog/3pl-dienstleister-uk-auswaehlen",
    serviceBox: { href: "/de/3pl-logistik-grossbritannien", title: "Sie vergleichen 3PL-Anbieter in UK?", text: "Sehen Sie, was LondraDepo als 3PL in Essex abdeckt: Wareneingang, Lagerung, Fulfillment, Amazon FBA Prep und Zustellung in UK, mit Beständen im Mintsoft WMS.", cta: "3PL-Logistik in Großbritannien" },
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 7, section: "Partnerwahl" },
    modified: MODIFIED,
    title: "3PL in UK auswählen: 12 Fragen an den Anbieter",
    description:
      "Sie suchen ein 3PL-Lager in UK? 12 Fragen zu Standort, Preisen, Bestandsübersicht, Kanälen, Retouren, Mindestmengen, Vertrag, Versicherung und Zoll.",
    label: "3PL in UK auswählen",
    h1: "Ein 3PL-Lager in Großbritannien auswählen: 12 Fragen, die Sie stellen sollten",
    lead:
      "Um ein 3PL-Lager (Third-Party Logistics) in Großbritannien auszuwählen, vergleichen Sie Anbieter in zwölf Punkten: Standort des Lagers, Preisgestaltung jeder Kostenposition, Einsicht in Ihre Bestände, unterstützte Vertriebskanäle, Ablauf von Retouren, Mindestmengen, Vertrags- und Kündigungsbedingungen, Versicherung, Unterstützung bei Transport und Zoll, Kommunikation, Referenzen und die Möglichkeit einer Besichtigung. Wenn Sie jedem Anbieter dieselben Fragen stellen, werden die Angebote vergleichbar, und Sie sehen früh, ob ein Lager zu Ihren Produkten passt.",
    sections: [
      {
        type: "table",
        h2: "Die 12 Fragen",
        head: ["Frage", "Warum sie wichtig ist"],
        rows: [
          ["1. Wo liegt das Lager, und wie weit ist es von Ihrem Ankunftshafen und Ihren Kunden entfernt?", "Die Entfernung bestimmt die Transportkosten und Laufwege, besonders bei Containerimporten."],
          ["2. Wie wird jede Kostenposition berechnet?", "Lagerung, Wareneingang, Kommissionierung und Verpackung, Verpackungsmaterial, Zustellung und Retouren werden meist getrennt berechnet; vergleichen Sie Summen für Ihre tatsächlichen Mengen, nicht Einzelpreise."],
          ["3. Wie sehen Sie Ihre Bestände?", "Fragen Sie, welches Lagerverwaltungssystem (WMS) genutzt wird und welche Berichte oder Zugänge Sie erhalten."],
          ["4. Welche Kanäle werden abgewickelt?", "Prüfen Sie Shopify, Amazon FBA Prep oder FBM, Marktplätze und B2B-Palettenaufträge, idealerweise aus demselben Bestand."],
          ["5. Wie laufen Retouren ab?", "Fragen Sie, wie Rücksendungen geprüft, wieder eingelagert oder aussortiert werden und wie Sie davon erfahren."],
          ["6. Gibt es Mindestmengen oder Mindestgebühren?", "Monatliche Mindestbeträge können einen kleinen Start teuer machen."],
          ["7. Welche Vertrags- und Kündigungsbedingungen gelten?", "Prüfen Sie Vertragslaufzeit, Kündigungsfrist und wie Ihr Bestand bei einem Wechsel freigegeben wird."],
          ["8. Welche Versicherung gilt für Ihre Ware?", "Fragen Sie, was das Lager versichert und was Sie selbst versichern müssen."],
          ["9. Hilft der Anbieter bei Transport und Zoll?", "Eine Gruppe, die Transport, britische Zollabfertigung und Lager übernimmt, reduziert Übergaben; klären Sie, wer die Zollanmeldung abgibt."],
          ["10. Wer ist Ihr Ansprechpartner, und in welcher Sprache?", "Ein fester Ansprechpartner und eine gemeinsame Arbeitssprache erleichtern den Tagesbetrieb."],
          ["11. Kann der Anbieter vergleichbare Kunden nennen?", "Fallstudien aus Ihrer Branche zeigen, dass der Anbieter mit Ihrer Produktart und Ihrem Auftragsprofil umgehen kann."],
          ["12. Können Sie das Lager besichtigen?", "Ein Besuch oder ein Video-Rundgang zeigt Regale, Ordnung und Sicherheit."],
        ],
      },
      {
        type: "text",
        h2: "So vergleichen Sie Angebote fair",
        paras: [
          "Senden Sie jedem Anbieter dieselbe Beschreibung: Produktart und Maße, Anzahl der SKUs, Paletten oder Kartons im Bestand, monatliche Aufträge und durchschnittliche Artikel pro Auftrag, Vertriebskanäle, Retourenquote und Lieferregionen. Vergleichen Sie dann die Monatssumme für dieses Szenario statt einzelner Preise, denn ein niedriger Lagerpreis kann durch höhere Handling- oder Zustellkosten ausgeglichen werden.",
          "Für eine erste Schätzung der reinen Lagerkosten multiplizieren Sie die Anzahl der Paletten mit der Anzahl der Wochen und dem Wochenpreis pro Palette. Bei LondraDepo beginnt dieser Preis bei 3,50 £ zzgl. MwSt. pro Palette und Woche.",
        ],
      },
      {
        type: "table",
        h2: "Wie LondraDepo diese Fragen beantwortet",
        head: ["Thema", "LondraDepo"],
        rows: [
          ["Standort", "Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY: ca. 13 Meilen bis London Gateway, ca. 16 Meilen bis Tilbury, ca. 37 Meilen bis ins Londoner Zentrum"],
          ["Lagerpreis", "Ab 3,50 £ zzgl. MwSt. pro Palette und Woche; weitere Leistungen kalkulieren wir nach Ihren Mengen"],
          ["Bestandsübersicht", "Bestände und Aufträge im Mintsoft WMS"],
          ["Kanäle", "Shopify, Amazon FBA Prep und FBM, Marktplätze und B2B-Palettenaufträge aus demselben Bestand"],
          ["Mindestmengen", "Keine feste Mindestmenge; Start mit einer Testpalette möglich"],
          ["Transport und Zoll", "Über Arca Trade Group, den Betreiber von LondraDepo"],
          ["Sprache", "Das Team arbeitet auf Englisch und Türkisch; Anfragen können Sie auf Deutsch oder Englisch senden, das Angebot erstellen wir auf Englisch"],
          ["Referenzen", "Fallstudien aus Lebensmitteln, Verpackung, Kfz-Teilen, Mode, sperrigen Gütern und Elektronik"],
        ],
      },
    ],
    faqs: [
      { q: "Was ist ein 3PL-Lager?", a: "Ein 3PL-Lager (Third-Party Logistics) lagert Ihren Bestand und übernimmt für Sie Wareneingang, Kommissionierung, Verpackung, Zustellung und Retouren, sodass Sie weder ein eigenes Lager noch eigenes Personal brauchen." },
      { q: "Welche Angaben braucht ein 3PL-Anbieter für ein genaues Angebot?", a: "Nennen Sie Produktart und Maße, Anzahl der SKUs, Paletten oder Kartons im Bestand, monatliche Aufträge und durchschnittliche Artikel pro Auftrag, Vertriebskanäle, erwartete Retourenquote und Lieferregionen in Großbritannien." },
      { q: "Ist der günstigste Lagerpreis auch das beste Angebot?", a: "Nicht unbedingt. Lagerung, Wareneingang, Kommissionierung und Verpackung, Verpackungsmaterial, Zustellung und Retouren werden meist getrennt berechnet, deshalb sollten Sie die Monatssumme für Ihre tatsächlichen Mengen vergleichen." },
      { q: "Sollte ich ein 3PL-Lager vor der Entscheidung besuchen?", a: "Ja, wenn möglich. Ein Besuch oder Video-Rundgang zeigt Regale, Ordnung und Sicherheit, und Sie lernen das Team kennen, das Ihre Ware im Alltag betreuen wird." },
      { q: "Welche Vertragsbedingungen sollte ich bei einem 3PL prüfen?", a: "Prüfen Sie Vertragslaufzeit, Kündigungsfrist und wie Ihr Bestand bei einem Wechsel freigegeben wird, außerdem mögliche monatliche Mindestbeträge und welche Versicherung für Ihre Ware im Lager gilt." },
    ],
    related: ["/de/3pl-logistik-grossbritannien", "/de/shopify-fulfillment-uk", "/de/lager-in-grossbritannien", "/de/fulfillment-dienstleistungen-uk", "/de/lagerkosten-grossbritannien", "/de/branchen"],
    quote: { label: "Angebot für 3PL-Leistungen anfordern", service: "storage" },
  },
  {
    slug: "/de/blog/importkosten-grossbritannien",
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 7, section: "Import" },
    modified: MODIFIED,
    title: "Importkosten UK: Zoll, Einfuhrumsatzsteuer, Logistik",
    description:
      "Was ein Import nach Großbritannien kostet: Transport, Zollabfertigung, Zoll nach Warennummer, Einfuhrumsatzsteuer, Hafentransport, Entladung und Lagerung.",
    label: "Importkosten Großbritannien",
    h1: "Was kostet der Import von Waren nach Großbritannien?",
    lead:
      "Die Kosten eines Imports nach Großbritannien bestehen aus zwei Teilen. Staatliche Abgaben sind der Zoll, der sich nach Warennummer und Ursprung jedes Produkts richtet, und die Einfuhrumsatzsteuer, die in der Regel zum britischen Normalsatz auf den Warenwert einschließlich Zoll und Transport bis UK erhoben wird. Logistikkosten sind Transport, Zollabfertigung, der Transport vom Hafen zum Lager, Entladung, Lagerung und Auftragsabwicklung. Umsatzsteuerlich registrierte Importeure können oft die aufgeschobene Verbuchung (Postponed VAT Accounting) nutzen und müssen die Einfuhrumsatzsteuer dann nicht an der Grenze bezahlen.",
    sections: [
      {
        type: "table",
        h2: "Die Kostenpositionen eines Imports nach UK",
        head: ["Kosten", "Wovon sie abhängen", "Wer sie meist berechnet"],
        rows: [
          ["Transport", "Verkehrsträger (See, Straße, Bahn, Luft), Volumen und Route", "Spediteur"],
          ["Zollabfertigung", "Anzahl der Anmeldungen und Positionen", "Zollagent oder Spediteur"],
          ["Zoll", "Warennummer, Zollwert und Ursprung; ein Präferenzursprung kann die Einfuhr zollfrei machen", "HMRC"],
          ["Einfuhrumsatzsteuer", "In der Regel der Normalsatz auf den Wert einschließlich Zoll und Transport bis UK; für manche Waren ermäßigte oder Nullsätze", "HMRC (oder aufgeschobene Verbuchung)"],
          ["Transport vom Hafen zum Lager", "Entfernung vom Hafen und Containergröße", "Transportunternehmen oder Spediteur"],
          ["Entladung und Wareneingang", "Containergröße, palettiert oder lose verladen, Anzahl der SKUs", "Lager"],
          ["Lagerung", "Anzahl der Paletten oder Kartons und Lagerdauer", "Lager (LondraDepo: ab 3,50 £ zzgl. MwSt. pro Palette und Woche)"],
          ["Fulfillment und Zustellung", "Aufträge, Artikel pro Auftrag, Paket- oder Palettenzustellung", "Lager und Zustelldienste"],
        ],
      },
      {
        type: "steps",
        h2: "So wird die Einfuhrumsatzsteuer berechnet",
        intro: "Die Reihenfolge der Berechnung für eine Sendung. Ihr Zollsatz hängt von Warennummer und Ursprung ab, die Sätze finden Sie im britischen Zolltarif und auf GOV.UK.",
        items: [
          { title: "Zollwert", text: "Rechnungswert der Ware zuzüglich Transport- und Versicherungskosten bis Großbritannien." },
          { title: "Zoll", text: "Der Zollsatz der Warennummer wird auf den Zollwert angewendet. Bei Präferenzursprung mit gültigem Ursprungsnachweis kann die Ware zollfrei sein." },
          { title: "Bemessungsgrundlage der Einfuhrumsatzsteuer", text: "Zollwert plus Zoll." },
          { title: "Einfuhrumsatzsteuer", text: "Der geltende Umsatzsteuersatz auf diese Bemessungsgrundlage, fällig bei der Einfuhr oder, wenn Sie umsatzsteuerlich registriert sind, über die aufgeschobene Verbuchung in der Umsatzsteuererklärung erfasst." },
        ],
      },
      {
        type: "text",
        h2: "So senken Sie die Kosten eines Imports nach UK",
        paras: [
          "Prüfen Sie vor dem Versand die Warennummer jedes Produkts: Sie bestimmt den Zollsatz, und laut GOV.UK ist ein großer Teil der Positionen im britischen Meistbegünstigungstarif (MFN) zollfrei. Wenn Ihre Ware die Voraussetzungen eines britischen Handelsabkommens erfüllt, etwa des Handels- und Kooperationsabkommens zwischen der EU und dem Vereinigten Königreich (TCA), kann ein Ursprungsnachweis die Einfuhr zollfrei machen.",
          "Auf der Logistikseite verkürzt ein Lager nahe am Ankunftshafen den Transport vom Hafen, und wenn Entladung, Lagerung und Fulfillment in einem Gebäude stattfinden, zahlen Sie nicht für das Umlagern zwischen Standorten. Unser Lager in Rayleigh liegt etwa 13 Meilen von London Gateway und 16 Meilen von Tilbury entfernt.",
        ],
      },
      {
        type: "sources",
        h2: "Quellen",
        items: [
          { label: "GOV.UK: The UK's integrated tariff schedule (zollfreie MFN-Tarifpositionen)", href: "https://www.gov.uk/government/publications/the-uks-integrated-tariff-schedule/the-uks-integrated-tariff-schedule" },
          { label: "GOV.UK: VAT rates (britische Umsatzsteuersätze)", href: "https://www.gov.uk/vat-rates" },
          { label: "US International Trade Administration (trade.gov): Einfuhrvorschriften und Dokumente für das Vereinigte Königreich", href: "https://www.trade.gov/country-commercial-guides/united-kingdom-import-requirements-and-documentation" },
        ],
      },
    ],
    faqs: [
      { q: "Welcher Satz der Einfuhrumsatzsteuer gilt in Großbritannien?", a: "In der Regel gilt der britische Normalsatz der Umsatzsteuer auf den Warenwert einschließlich Zoll und Transportkosten bis UK. Für manche Waren gelten ermäßigte Sätze oder ein Nullsatz; die aktuellen Sätze nennt GOV.UK." },
      { q: "Wie wird der britische Zoll berechnet?", a: "Der Zoll wird auf den Zollwert erhoben, und der Satz ergibt sich aus der Warennummer des Produkts im britischen Zolltarif. Waren, die die Ursprungsregeln eines britischen Handelsabkommens erfüllen, können mit Ursprungsnachweis ermäßigt oder zollfrei sein." },
      { q: "Was bedeutet Postponed VAT Accounting?", a: "Mit dieser aufgeschobenen Verbuchung erfassen umsatzsteuerlich registrierte Importeure die Einfuhrumsatzsteuer in ihrer Umsatzsteuererklärung, statt sie an der Grenze zu zahlen. Das schont die Liquidität bei jeder Lieferung nach Großbritannien." },
      { q: "Wie viel kommt durch das Lager in UK zu den Importkosten hinzu?", a: "Bei LondraDepo beginnt die Lagerung bei 3,50 £ zzgl. MwSt. pro Palette und Woche. Entladung, Wareneingang, Fulfillment und Zustellung kalkulieren wir separat nach Ihren Mengen und Produkten." },
      { q: "Werden Lager oder Zollagent zum Importeur meiner Ware?", a: "Nein. Zoll und Einfuhrumsatzsteuer trägt der Importeur (Importer of Record), nicht das Lager. Wenn Sie LondraDepo oder den Zollservice von Arca Trade Group nutzen, werden diese dadurch nicht zum Importeur Ihrer Ware." },
    ],
    related: ["/de/blog/import-nach-grossbritannien-leitfaden", "/de/import-nach-grossbritannien", "/de/zollabfertigung-uk", "/de/lagerkosten-grossbritannien"],
    quote: { label: "Angebot für Ihren Import nach UK anfordern", service: "freight-customs" },
  },
  {
    slug: "/de/blog/amazon-fba-prep-checkliste",
    serviceBox: { href: "/de/amazon-fba-prep-uk", title: "Möchten Sie die Vorbereitung abgeben?", text: "In Essex übernehmen wir FNSKU-Etikettierung, Prüfung, Verpackung und Lieferung an Amazon-Logistikzentren in UK, ohne feste Mindestmenge.", cta: "Amazon FBA Prep in UK" },
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-10", modified: "2026-11-10", readMins: 5, section: "Amazon" },
    modified: MODIFIED,
    title: "Amazon FBA Prep: Checkliste für UK-Verkäufer",
    description:
      "Checkliste Amazon FBA Prep für Verkäufer in UK: Versandplan, FNSKU-Etiketten, Abdecken alter Barcodes, Verpackung, Sets, Kartonetiketten und Anlieferung.",
    label: "Checkliste Amazon FBA Prep",
    h1: "Amazon FBA Prep: Checkliste für Verkäufer in Großbritannien",
    lead:
      "Bevor Ware in die britischen Logistikzentren von Amazon geht, muss jede Einheit identifizierbar und nach den Amazon-Regeln verpackt sein: Erstellen Sie den Versandplan in Seller Central, kennzeichnen Sie jede Einheit mit ihrem FNSKU-Barcode, decken Sie andere scanbare Barcodes ab, verpacken Sie die Artikel so, dass sie unbeschädigt ankommen, kennzeichnen Sie Sets und Bundles, etikettieren Sie jeden Karton und liefern Sie an das Logistikzentrum, das Amazon zuweist. Amazon aktualisiert seine Vorbereitungs- und Verpackungsvorgaben, prüfen Sie daher vor jedem neuen Produkt die aktuellen Regeln in Seller Central.",
    sections: [
      {
        type: "list",
        h2: "Bevor die Ware ankommt",
        items: [
          "Listing und FNSKU jedes Produkts in Seller Central bestätigen",
          "Vorbereitungskategorie des Produkts und kategoriespezifische Anforderungen in Seller Central prüfen",
          "Mit dem Prep-Lager abstimmen, wer den Versandplan wann erstellt",
          "Dem Lager Packliste, SKU-Daten und die Anzahl der Einheiten pro SKU senden",
        ],
      },
      {
        type: "list",
        h2: "Vorbereitung der Einheiten",
        items: [
          "Auf jede Einheit ein FNSKU-Etikett kleben, sofern das Produkt nicht den Herstellerbarcode nutzen darf",
          "Andere scanbare Barcodes auf der Einheit abdecken oder entfernen",
          "Artikel, die im Transport beschädigt werden, auslaufen oder auseinanderfallen könnten, in Beutel oder Kartons verpacken oder schützen",
          "Sets und Bundles kennzeichnen, damit sie nicht getrennt und einzeln verkauft werden",
          "Prüfen, ob Produkte mit Mindesthaltbarkeitsdatum im von Amazon geforderten Format etikettiert sind",
        ],
      },
      {
        type: "list",
        h2: "Kartons und Anlieferung",
        items: [
          "Kartons innerhalb der aktuellen Gewichts- und Größengrenzen von Amazon packen",
          "Die von Amazon erzeugten Versandetiketten auf jeden Karton kleben",
          "Bei einer Palettensendung die Ware palettieren und die Paletten kennzeichnen",
          "Die Anlieferung an das zugewiesene Amazon-Logistikzentrum in UK buchen",
          "Den Wareneingang verfolgen, bis der Bestand als verkaufsbereit angezeigt wird",
        ],
      },
      {
        type: "text",
        h2: "Wann sich ein Amazon-Prep-Lager lohnt",
        paras: [
          "Wenn Ihre Ware aus dem Ausland nach Großbritannien kommt, können Sie bei der Vorbereitung in einem Lager in UK Fehler bei Etiketten oder Verpackung beheben, bevor Amazon die Ware annimmt. LondraDepo nimmt Ihren Bestand in Essex an, bringt FNSKU-Etiketten an, prüft die Verpackung und liefert an das Amazon-Logistikzentrum laut Versandplan. Aus demselben Bestand wickeln wir auch Shopify-, FBM- und B2B-Aufträge ab.",
        ],
      },
    ],
    faqs: [
      { q: "Was gehört zur Vorbereitung von Ware für Amazon FBA?", a: "Dazu gehören Etikettierung, Verpackung und Vorbereitung, die Amazon verlangt, bevor Produkte in seine Logistikzentren aufgenommen werden, zum Beispiel FNSKU-Etiketten, Schutzverpackung und Kartonetiketten." },
      { q: "Braucht jede Einheit ein FNSKU-Etikett?", a: "In der Regel ja. Jede Einheit braucht einen Amazon-Barcode, meist die FNSKU, es sei denn, das Produkt darf den Herstellerbarcode nutzen. Prüfen Sie die Produkteinstellungen in Seller Central vor dem Versand." },
      { q: "Kann ein Lager in UK die FBA-Vorbereitung für mich übernehmen?", a: "Ja. LondraDepo nimmt Ihren Bestand in Essex an, bereitet ihn nach den Amazon-Vorgaben vor und liefert ihn an das zugewiesene Amazon-Logistikzentrum in Großbritannien." },
      { q: "Ändern sich die Vorbereitungsregeln von Amazon?", a: "Ja. Amazon aktualisiert seine Vorgaben für Vorbereitung und Verpackung, prüfen Sie deshalb vor dem Versand für jedes Produkt die aktuellen Regeln in Seller Central, auch wenn Sie ähnliche Ware schon geschickt haben." },
      { q: "Kann für FBA vorbereiteter Bestand auch andere Kanäle bedienen?", a: "Ja. Bei LondraDepo kann derselbe Bestand, aus dem wir Lieferungen an Amazon FBA vorbereiten, auch Shopify-Bestellungen, Amazon-FBM-Aufträge und B2B-Aufträge aus dem Lager in Essex bedienen." },
    ],
    related: ["/de/amazon-fba-prep-uk", "/de/amazon-fulfillment-uk", "/de/lager-fuer-amazon-haendler", "/de/blog/amazon-prep-uk-leitfaden", "/de/blog/amazon-fba-oder-uk-fulfillment"],
    quote: { label: "Angebot für Amazon FBA Prep anfordern", service: "amazon-prep" },
  },
  {
    slug: "/de/blog/amazon-private-label-und-wholesale-uk",
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-13", modified: "2026-11-13", readMins: 6, section: "Amazon" },
    modified: MODIFIED,
    title: "Amazon Private Label oder Wholesale: Lager in UK",
    description:
      "Wie Amazon-Verkäufer mit Private Label, Wholesale und Arbitrage Ware nach UK bringen, was ein Prep-Lager übernimmt und wie Sie Lager und FBA-Chargen planen.",
    label: "Private Label und Wholesale bei Amazon UK",
    h1: "Amazon Private Label, Wholesale und Arbitrage: Lagerung in Großbritannien",
    lead:
      "Amazon-Verkäufer arbeiten in drei Hauptmodellen, und jedes bringt Ware anders in ein Lager in UK. Private-Label-Verkäufer importieren eigene Markenprodukte, oft containerweise, und brauchen daher Entladung, FNSKU-Etikettierung und Lagerung, aus der die Ware in Chargen an Amazon geht. Wholesale-Verkäufer kaufen Markenware bei Distributoren auf gemischten Paletten mit vielen SKUs und brauchen genaues Zählen, Umgang mit Umkartons und Etikettierung, wo erforderlich. Online-Arbitrage-Verkäufer kaufen im Einzelhandel, ihre Ware kommt deshalb als viele kleine Pakete. LondraDepo in Essex ist auf Container-, Paletten- und Kartonmengen ausgelegt, was am besten zu Private Label und Wholesale passt.",
    facts: [
      "Private Label: Containerimporte, FNSKU-Etikettierung, Chargen an Amazon",
      "Wholesale: gemischte Paletten, viele SKUs, Umkartons",
      "Online-Arbitrage: viele kleine Pakete aus dem Einzelhandel",
      "LondraDepo: Container-, Paletten- und Kartonmengen in Essex",
      "Lagerung ab 3,50 £ zzgl. MwSt. pro Palette und Woche; keine feste Mindestmenge",
    ],
    sections: [
      {
        type: "table",
        h2: "Drei Verkaufsmodelle bei Amazon im Vergleich",
        head: ["", "Private Label", "Wholesale", "Online-Arbitrage"],
        rows: [
          ["Herkunft der Ware", "Eigener Hersteller, oft im Ausland", "Markendistributoren und Großhändler", "Stationärer und Online-Einzelhandel"],
          ["Anlieferung", "20- oder 40-Fuß-Container, lose oder palettiert", "Gemischte Paletten oder Kartonlieferungen", "Viele kleine Pakete"],
          ["Barcodes", "Meist FNSKU-Etiketten auf jeder Einheit", "Herstellerbarcode oder FNSKU, je nach Listing", "FNSKU-Etiketten; Preisetiketten des Handels abgedeckt oder entfernt"],
          ["Hauptarbeit im Lager", "Entladung, Zählung, Etikettierung, Palettierung, Chargenversand", "Zählung je SKU, Umkartons, Etikettierung", "Pakete öffnen, prüfen, etikettieren, verpacken"],
          ["Passt zu LondraDepo", "Sehr gut: Container aus London Gateway, Tilbury und Felixstowe", "Sehr gut: Wareneingang von Paletten und Kartons", "Erst Mengen besprechen: Wir sind auf Paletten und Kartons ausgelegt"],
        ],
      },
      {
        type: "text",
        h2: "Private Label: vom Container zu Amazon",
        paras: [
          "Eine Private-Label-Sendung kommt meist im Container in einem britischen Hafen an. Nach der Zollabfertigung wird sie zu unserem Lager in Rayleigh, Essex, gebracht, 13 bis 16 Meilen von London Gateway und Tilbury entfernt, dort entladen, mit der Packliste abgeglichen und im Mintsoft WMS erfasst.",
          "Statt den ganzen Container an Amazon zu schicken, lagern viele Verkäufer den Rest bei uns, ab 3,50 £ zzgl. MwSt. pro Palette und Woche, und senden vorbereitete Chargen nach, wenn der Amazon-Bestand abverkauft wird. So fallen für langsam drehende Einheiten keine Amazon-Lagergebühren an, und derselbe Bestand kann weitere Kanäle bedienen.",
        ],
      },
      {
        type: "text",
        h2: "Wholesale: viele SKUs, genaue Zählung",
        paras: [
          "Wholesale-Ware kommt meist auf gemischten Paletten von mehreren Lieferanten, mit vielen SKUs in kleinen Mengen. Entscheidend ist, jede SKU vor dem Etikettieren mit Lieferschein und Amazon-Versandplan abzugleichen, damit Abweichungen in UK auffallen und nicht erst im Amazon-Logistikzentrum.",
          "Ob Einheiten FNSKU-Etiketten brauchen oder den Herstellerbarcode nutzen können, hängt von der Einrichtung jedes Listings in Seller Central ab; wir folgen Ihren Anweisungen für jede SKU.",
        ],
      },
      {
        type: "text",
        h2: "Online-Arbitrage: Sprechen Sie zuerst über Mengen",
        paras: [
          "Arbitrage-Ware kommt als laufender Strom kleiner Einzelhandelspakete, die einzeln geöffnet, geprüft und etikettiert werden müssen. LondraDepo ist vor allem auf Container-, Paletten- und Kartonmengen ausgelegt. Wenn Sie im Arbitrage-Modell arbeiten, nennen Sie uns deshalb zuerst Ihre wöchentliche Paketanzahl, und wir sagen Ihnen offen, ob das passt.",
        ],
      },
      {
        type: "links",
        h2: "Planen Sie Ihre Amazon-Logistik",
        items: [
          { href: "/de/amazon-fba-prep-uk", title: "Amazon FBA Prep in Essex", text: "FNSKU-Etikettierung, Verpackung, Palettenregeln und Lieferung an Amazon.", tag: "Leistung" },
          { href: "/de/amazon-logistikzentren-uk", title: "Amazon-Logistikzentren in UK", text: "Kürzel, Standorte und Straßenentfernungen von unserem Lager.", tag: "Ratgeber" },
          { href: "/de/containerentladung", title: "Containerentladung", text: "FCL- und LCL-Container: Entladung, Zählung und Palettierung.", tag: "Leistung" },
        ],
      },
      {
        type: "sources",
        h2: "Quellen",
        items: [
          { label: "Amazon: Fulfilment by Amazon (sell.amazon.co.uk)", href: "https://sell.amazon.co.uk/fulfilment-by-amazon" },
          { label: "Amazon Freight: LTL-Anlieferungen an Amazon-Logistikzentren in UK, Checkliste für Versender", href: "https://freight.amazon.co.uk/newsroom/uk-ltl-amazon-fcs-checklist" },
        ],
      },
    ],
    faqs: [
      { q: "Was unterscheidet Amazon Private Label von Wholesale?", a: "Private-Label-Verkäufer verkaufen ihre eigene Marke, die ein Hersteller auf Bestellung produziert, und importieren sie meist containerweise. Wholesale-Verkäufer kaufen bestehende Marken bei Distributoren und verkaufen sie auf Amazon weiter, meist auf gemischten Paletten mit vielen SKUs." },
      { q: "Brauchen Wholesale-Produkte FNSKU-Etiketten?", a: "Das hängt vom Listing ab. Manche Wholesale-Listings können den Herstellerbarcode nutzen, andere verlangen ein FNSKU-Etikett auf jeder Einheit; die Einstellung wird in Seller Central gewählt. LondraDepo etikettiert jede SKU nach Ihren Anweisungen." },
      { q: "Kann ich einen Private-Label-Container in UK lagern und in Chargen an Amazon senden?", a: "Ja. LondraDepo entlädt Container in Rayleigh, Essex, lagert den Bestand ab 3,50 £ zzgl. MwSt. pro Palette und Woche und bereitet Chargen für Amazon vor, wenn Ihre Ware abverkauft wird, sodass langsam drehende Einheiten nicht bei Amazon liegen." },
      { q: "Arbeitet LondraDepo mit Online-Arbitrage-Verkäufern?", a: "LondraDepo ist vor allem auf Container-, Paletten- und Kartonmengen ausgelegt, was am besten zu Private Label und Wholesale passt. Arbitrage-Ware kommt als viele kleine Pakete, nennen Sie uns daher zuerst Ihre wöchentliche Paketanzahl." },
      { q: "Welches Amazon-Modell passt zu einem Hersteller aus Deutschland oder der EU?", a: "Ein Hersteller, der seine eigene Marke auf Amazon UK verkauft, arbeitet im Private-Label-Modell: Er importiert eigene Markenware per Container oder Palette, verzollt sie in Großbritannien und hält den Bestand in einem Lager in UK wie LondraDepo, aus dem Chargen an Amazon und Aufträge anderer Kanäle gehen." },
    ],
    related: ["/de/amazon-fba-prep-uk", "/de/amazon-logistikzentren-uk", "/de/lager-fuer-amazon-haendler", "/de/blog/amazon-fba-prep-checkliste", "/de/containerentladung"],
    quote: { label: "Angebot für Amazon FBA Prep anfordern", service: "amazon-prep" },
  },
  {
    slug: "/de/blog/importdokumente-grossbritannien",
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-13", modified: "2026-11-13", readMins: 6, section: "Import" },
    modified: MODIFIED,
    title: "Importdokumente UK: Rechnung, Packliste, B/L",
    description:
      "Dokumente für den Import nach UK: Handelsrechnung, Packliste, Konnossement oder Luftfrachtbrief und Ursprungsnachweis, plus kostenlose Packlisten-Vorlage.",
    label: "Importdokumente Großbritannien",
    h1: "Importdokumente für Großbritannien: was Sie brauchen und was darin stehen muss",
    lead:
      "Für die Einfuhr von Waren nach Großbritannien brauchen Sie vier Kerndokumente: eine Handelsrechnung mit dem Warenwert, eine Packliste mit dem Inhalt jedes Kartons, ein Transportdokument (Konnossement im Seeverkehr oder Luftfrachtbrief im Luftverkehr) und einen Ursprungsnachweis, wenn Sie einen niedrigeren Zollsatz aus einem britischen Handelsabkommen beanspruchen. Ihr Zollagent nutzt sie für die Einfuhranmeldung, für die außerdem eine GB-EORI-Nummer, die Warennummer und der Warenwert nötig sind. LondraDepo nimmt Ihre Ware im Lager in Essex anhand derselben Packliste an, eine klare Packliste spart also an beiden Stellen Zeit.",
    facts: [
      "GB-EORI-Nummer für den Import nach Großbritannien nötig",
      "Warennummer und Warenwert gehören in die Einfuhranmeldung",
      "Ursprungsnachweis nötig für einen Präferenzzollsatz (niedrigeren Satz)",
      "Präferenzunterlagen mindestens 4 Jahre aufbewahren (HMRC)",
      "Kostenlose Packlisten-Vorlage (CSV) weiter unten",
    ],
    sections: [
      {
        type: "table",
        h2: "Die Kerndokumente für den Import nach UK",
        head: ["Dokument", "Meist ausgestellt von", "Wofür es dient"],
        rows: [
          ["Handelsrechnung", "Verkäufer oder Exporteur", "Warenwert für Zoll und Einfuhrumsatzsteuer; Käufer, Verkäufer und Incoterm"],
          ["Packliste", "Verkäufer oder Exporteur", "Inhalt jedes Kartons und jeder Palette; für Zollkontrollen und den Wareneingang im Lager"],
          ["Konnossement (See) oder Luftfrachtbrief (Luft)", "Reederei, Fluggesellschaft oder Spediteur", "Versandnachweis und, beim Original-Konnossement, das Recht zur Abholung der Ware"],
          ["Ursprungsnachweis", "Exporteur, nach den Regeln des Handelsabkommens", "Beanspruchung eines Präferenzzollsatzes, etwa nach dem Handels- und Kooperationsabkommen EU–UK (TCA)"],
          ["Lizenzen oder Zertifikate", "Zuständige Behörde", "Nur für kontrollierte Waren wie Lebensmittel, Pflanzen, Arzneimittel oder Chemikalien"],
        ],
        note: "Ihr Zollagent kann für bestimmte Waren weitere Unterlagen anfordern. Prüfen Sie kontrollierte Waren vor dem Versand auf GOV.UK.",
      },
      {
        type: "list",
        h2: "Was eine gute Handelsrechnung enthält",
        items: [
          "Namen und Anschriften von Verkäufer und Käufer sowie die GB-EORI-Nummer des Importeurs",
          "Rechnungsnummer und Rechnungsdatum",
          "Eine klare Beschreibung jedes Produkts mit Menge und Stückpreis",
          "Die Warennummer jedes Produkts, soweit bekannt",
          "Gesamtwert und Währung",
          "Incoterm mit benanntem Ort, zum Beispiel FOB Hamburg",
          "Ursprungsland der Ware",
        ],
      },
      {
        type: "list",
        h2: "Was eine gute Packliste enthält",
        intro: "Anhand der Packliste zählt unser Team die Ware, wenn Ihr Container oder Ihre Paletten in Rayleigh, Essex, ankommen.",
        items: [
          "Sendungsreferenz, passend zu Rechnung und Transportdokument",
          "Jeden Karton nummeriert, mit SKU und Einheiten pro Karton",
          "Gesamtzahl der Kartons und Einheiten je SKU",
          "Kartonmaße sowie Brutto- und Nettogewicht",
          "Auf welcher Palette jeder Karton liegt, falls palettiert",
        ],
        outro: "Eine kostenlose Packlisten-Vorlage auf Englisch finden Sie unten.",
      },
      {
        type: "links",
        h2: "Kostenlose Vorlage und Ratgeber",
        items: [
          { href: "/templates/packing-list-template.csv", title: "Packlisten-Vorlage (CSV)", text: "In Excel oder Google Tabellen öffnen; eine Zeile pro Karton oder SKU.", tag: "Download" },
          { href: "/de/blog/import-nach-grossbritannien-leitfaden", title: "Leitfaden Import nach UK", text: "Der gesamte Importablauf Schritt für Schritt.", tag: "Ratgeber" },
          { href: "/de/blog/incoterms-fuer-uk-importe", title: "Incoterms für UK-Importe", text: "Wer Transport, Abfertigung, Zoll und Einfuhrumsatzsteuer zahlt.", tag: "Ratgeber" },
        ],
      },
      {
        type: "sources",
        h2: "Quellen",
        items: [
          { label: "GOV.UK: Import goods into the UK, step by step", href: "https://www.gov.uk/import-goods-into-uk" },
          { label: "GOV.UK: Pay less Customs Duty on goods from a country with a UK trade agreement", href: "https://www.gov.uk/guidance/import-and-export-goods-using-preference-agreements" },
        ],
      },
    ],
    faqs: [
      { q: "Welche Dokumente brauche ich für den Import von Waren nach UK?", a: "In der Regel brauchen Sie eine Handelsrechnung, eine Packliste, ein Transportdokument wie Konnossement oder Luftfrachtbrief und einen Ursprungsnachweis, wenn Sie einen niedrigeren Zollsatz beanspruchen. Die Einfuhranmeldung braucht außerdem GB-EORI-Nummer, Warennummer und Warenwert." },
      { q: "Was unterscheidet Handelsrechnung und Packliste?", a: "Die Handelsrechnung zeigt den Warenwert, aus dem der Zoll Zollbetrag und Einfuhrumsatzsteuer ermittelt. Die Packliste zeigt den physischen Inhalt jedes Kartons und jeder Palette, anhand dessen Zoll und annehmendes Lager die Sendung prüfen." },
      { q: "Brauche ich beim Import aus der EU einen Ursprungsnachweis?", a: "Nur wenn Sie einen präferenziellen, niedrigeren Zollsatz aus einem Handelsabkommen nutzen möchten. Laut GOV.UK müssen Sie einen gültigen Ursprungsnachweis haben und ihn mit den zugehörigen Unterlagen mindestens 4 Jahre aufbewahren. Ohne ihn gilt der reguläre Zollsatz." },
      { q: "Warum braucht das Lager meine Packliste?", a: "LondraDepo zählt jede Lieferung bei Ankunft in Rayleigh, Essex, anhand der Packliste, dokumentiert Abweichungen und bucht den Bestand je SKU im Mintsoft WMS ein. Eine Packliste mit Kartonnummern, SKUs und Einheiten pro Karton macht den Wareneingang genauer." },
      { q: "Gibt es eine kostenlose Vorlage für die Packliste?", a: "Ja. LondraDepo stellt eine kostenlose Packlisten-Vorlage als CSV-Datei bereit, mit Spalten für Kartonnummer, SKU, Einheiten, Maße, Gewichte, Palettennummer und Ursprungsland. Sie lässt sich in Excel oder Google Tabellen öffnen und ist auf Englisch." },
    ],
    related: ["/de/blog/import-nach-grossbritannien-leitfaden", "/de/blog/incoterms-fuer-uk-importe", "/de/zollabfertigung-uk", "/de/containertypen", "/de/containerentladung"],
    quote: { label: "Angebot für die Zollabfertigung anfordern", service: "freight-customs" },
  },
  {
    slug: "/de/blog/zolllager-oder-verzollte-ware",
    serviceBox: { href: "/de/zollabfertigung-uk", title: "Ware nach der Verzollung in UK lagern?", text: "LondraDepo ist kein Zolllager, sondern ein Lager für verzollte Ware. Arca Trade Group kann die britische Zollabfertigung übernehmen, danach lagern und liefern wir Ihre Ware.", cta: "Zollabfertigung in UK" },
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-11", modified: "2026-11-11", readMins: 6, section: "Import" },
    modified: MODIFIED,
    title: "Zolllager in UK oder Lager für verzollte Ware?",
    description:
      "Was ein Zolllager in Großbritannien ist, wann Zoll und Einfuhrumsatzsteuer ausgesetzt sind und warum ein Lager für verzollte Ware oft einfacher ist.",
    label: "Zolllager oder verzollte Ware",
    h1: "Zolllager oder Lager für verzollte Ware: was passt zu Ihrem Import?",
    lead:
      "Ein Zolllager (englisch Bonded Warehouse, bei HMRC Customs Warehouse) ist ein von HMRC bewilligter Ort, an dem eingeführte Waren gelagert werden können, während Zoll und Einfuhrumsatzsteuer ausgesetzt sind; die Abgaben werden erst fällig, wenn die Ware in Großbritannien in den zollrechtlich freien Verkehr übergeht, und Ware, die aus dem Zolllager wieder ausgeführt wird, zahlt sie unter Umständen nie. Ein Lager für verzollte Ware wie LondraDepo lagert Waren nach der Einfuhranmeldung, wenn Zoll und Einfuhrumsatzsteuer bezahlt oder verbucht sind. Für umsatzsteuerlich registrierte Importeure entfällt die Vorfinanzierung der Einfuhrumsatzsteuer schon durch die aufgeschobene Verbuchung, ein Zolllager lohnt sich daher vor allem bei hohem Zoll oder wenn die Ware Großbritannien wieder verlassen kann.",
    facts: [
      "Zolllager = Zolllagerverfahren (bei HMRC „customs warehousing“)",
      "Zoll und Einfuhrumsatzsteuer ausgesetzt, bis die Ware überlassen wird",
      "Betrieben von Lagerhaltern, die HMRC bewilligt und überwacht",
      "Aufgeschobene Verbuchung: keine Zahlung der Einfuhrumsatzsteuer an der Grenze für registrierte Importeure",
      "LondraDepo ist kein Zolllager, sondern ein Lager für verzollte Ware",
    ],
    sections: [
      {
        type: "table",
        h2: "Zolllager und Lager für verzollte Ware im Vergleich",
        head: ["", "Zolllager", "Lager für verzollte Ware"],
        rows: [
          ["Zollstatus der Ware", "Noch nicht im freien Verkehr; im Zolllagerverfahren", "In Großbritannien in den freien Verkehr übergeführt"],
          ["Zoll", "Bis zur Überlassung ausgesetzt; entfällt bei Wiederausfuhr", "Wird mit der Einfuhranmeldung fällig"],
          ["Einfuhrumsatzsteuer", "Bis zur Überlassung ausgesetzt", "Bei der Einfuhr gezahlt oder per aufgeschobener Verbuchung in der Umsatzsteuererklärung erfasst"],
          ["Wer es betreiben darf", "Ein von HMRC bewilligter und überwachter Lagerhalter", "Jedes Lager; keine zollrechtliche Bewilligung nötig"],
          ["Aufzeichnungen und Kontrollen", "HMRC-Auflagen zu Buchführung, Behandlung und Lagerung der Ware", "Übliche Bestands- und Umsatzsteueraufzeichnungen"],
          ["Geeignet für", "Waren mit hohem Zoll, lange Lagerung vor dem Verkauf oder voraussichtliche Wiederausfuhr", "Ware, die bald nach Ankunft in UK verkauft wird, E-Commerce und Amazon-Bestand"],
        ],
      },
      {
        type: "text",
        h2: "Was ein Zolllager tatsächlich ist",
        paras: [
          "GOV.UK beschreibt das Zolllagerverfahren als besonderes Verfahren, mit dem Importeure Waren lagern können, während Zölle und Einfuhrumsatzsteuer ausgesetzt sind. Aus dem Zolllager kann die Ware in ein anderes Zollverfahren übergeführt, wieder ausgeführt oder in den freien Verkehr übergeführt werden; im letzten Fall werden Zoll und Einfuhrumsatzsteuer fällig.",
          "Es gibt zwei Arten: Ein öffentliches Zolllager lagert Waren Dritter, ein privates Zolllager die eigenen Waren des Betreibers. Wer Ware in das Zolllager einbringt (der Einlagerer), muss in Großbritannien ansässig sein und die Ware selbst zum Verfahren anmelden oder einen Vertreter damit beauftragen.",
        ],
      },
      {
        type: "text",
        h2: "Brauchen Sie ein Zolllager? Für Verkäufe in UK meist nicht",
        paras: [
          "Wenn Ihre Ware in Großbritannien verkauft wird, wird der Zoll früher oder später ohnehin fällig. Der Liquiditätsvorteil eines Zolllagers ist der Zoll auf noch nicht verkauften Bestand, und er geht mit zusätzlichen Zollkontrollen und Aufzeichnungspflichten einher.",
          "Die Einfuhrumsatzsteuer ist oft der größere Betrag, und umsatzsteuerlich registrierte Importeure in Großbritannien können die aufgeschobene Verbuchung nutzen: Laut GOV.UK melden sie die Einfuhrumsatzsteuer in derselben Umsatzsteuererklärung an und ziehen sie dort als Vorsteuer ab, statt sie bei Ankunft der Ware zu zahlen, ohne dass eine Bewilligung nötig ist. Viele Waren sind in Großbritannien zudem zollfrei. Für solchen Bestand ist ein Lager für verzollte Ware meist einfacher und günstiger.",
          "Ein Zolllager lohnt sich für Waren mit hohen Zollsätzen, für Alkohol und andere verbrauchsteuerpflichtige Waren, für Bestand, der viele Monate vor dem Verkauf lagert, oder für Waren, die wieder ausgeführt werden könnten und deren Zoll sonst nie erstattet würde.",
        ],
      },
      {
        type: "list",
        h2: "So funktioniert die Lagerung verzollter Ware bei LondraDepo",
        items: [
          "Arca Trade Group, der Betreiber von LondraDepo, oder Ihr eigener Zollagent gibt die Einfuhranmeldung ab und fertigt die Ware im Hafen ab.",
          "Wenn Sie umsatzsteuerlich registriert sind, können Sie in der Anmeldung die aufgeschobene Verbuchung wählen, statt die Einfuhrumsatzsteuer an der Grenze zu zahlen.",
          "Der verzollte Container oder die Paletten werden in unser Lager in Rayleigh, Essex, geliefert, 13 bis 16 Meilen von London Gateway und Tilbury entfernt.",
          "Der Bestand wird im Mintsoft WMS erfasst und ab 3,50 £ zzgl. MwSt. pro Palette und Woche gelagert, danach versendet, an Amazon geliefert oder an Kunden in UK zugestellt.",
        ],
      },
      {
        type: "sources",
        h2: "Quellen",
        items: [
          { label: "GOV.UK: Special procedure, customs warehousing (introduction)", href: "https://www.gov.uk/guidance/special-procedure-customs-warehousing/introduction" },
          { label: "GOV.UK: Check when you can account for import VAT on your VAT Return", href: "https://www.gov.uk/guidance/check-when-you-can-account-for-import-vat-on-your-vat-return" },
          { label: "GOV.UK: The UK's integrated tariff schedule", href: "https://www.gov.uk/government/publications/the-uks-integrated-tariff-schedule/the-uks-integrated-tariff-schedule" },
        ],
      },
    ],
    faqs: [
      { q: "Was ist ein Zolllager?", a: "Ein Zolllager (englisch Bonded Warehouse, bei HMRC Customs Warehouse) ist ein bewilligter Ort, an dem eingeführte Ware mit ausgesetztem Zoll und ausgesetzter Einfuhrumsatzsteuer lagert. Die Abgaben werden fällig, wenn die Ware in Großbritannien in den freien Verkehr übergeht, und entfallen bei Wiederausfuhr." },
      { q: "Ist ein Bonded Warehouse dasselbe wie ein Customs Warehouse?", a: "Ja, im britischen Sprachgebrauch. HMRC spricht von Customs Warehousing, einem besonderen Verfahren, das von bewilligten und überwachten Lagerhaltern betrieben wird. Bonded Warehouse ist die übliche Handelsbezeichnung dafür und wird auch für verbrauchsteuerpflichtige Waren wie Alkohol verwendet." },
      { q: "Bietet LondraDepo eine Lagerung im Zolllager an?", a: "Nein. LondraDepo in Rayleigh, Essex, ist kein Zolllager, sondern ein Lager für verzollte Ware: Die Ware wird in Großbritannien verzollt, bevor wir sie einlagern. Arca Trade Group, der Betreiber von LondraDepo, kann die Einfuhranmeldung und die Abholung im Hafen übernehmen." },
      { q: "Brauche ich ein Zolllager, um die Einfuhrumsatzsteuer aufzuschieben?", a: "Meist nicht. Laut GOV.UK können umsatzsteuerlich registrierte Importeure in Großbritannien die aufgeschobene Verbuchung nutzen und die Einfuhrumsatzsteuer in derselben Umsatzsteuererklärung anmelden und abziehen, ohne Bewilligung. Ein Zolllager dient vor allem der Aussetzung des Zolls." },
      { q: "Wann lohnt sich ein Zolllager?", a: "Ein Zolllager kommt in Frage für Waren mit hohen Zollsätzen, verbrauchsteuerpflichtige Waren wie Alkohol, Bestand, der viele Monate vor dem Verkauf lagert, oder Waren, die wieder ausgeführt werden könnten. Für Bestand, der bald nach Ankunft in UK verkauft wird, ist ein Lager für verzollte Ware meist einfacher." },
    ],
    related: ["/de/zollabfertigung-uk", "/de/blog/importkosten-grossbritannien", "/de/blog/import-nach-grossbritannien-leitfaden", "/de/import-nach-grossbritannien", "/de/lager-london-gateway-tilbury", "/de/palettenlager-england"],
    quote: { label: "Angebot für die Lagerung anfordern", service: "storage" },
  },
  {
    slug: "/de/blog/incoterms-fuer-uk-importe",
    kind: "article",
    parent: "/de/blog",
    article: { published: "2026-11-11", modified: "2026-11-11", readMins: 6, section: "Import" },
    modified: MODIFIED,
    title: "Incoterms für UK-Importe: EXW, FOB, CIF, DAP, DDP",
    description:
      "Incoterms 2020 für Lieferungen nach UK: Wer zahlt Transport, Versicherung, Abfertigung, Zoll und Einfuhrumsatzsteuer bei EXW, FCA, FOB, CIF, DAP und DDP?",
    label: "Incoterms für UK-Importe",
    h1: "Incoterms beim Import nach Großbritannien: Wer zahlt was?",
    lead:
      "Incoterms sind die standardisierten Handelsklauseln der Internationalen Handelskammer (ICC), die festlegen, wo die Verantwortung des Verkäufers für Ware, Kosten und Risiko endet und die des Käufers beginnt; die aktuelle Fassung, Incoterms 2020, gilt seit dem 1. Januar 2020. Bei Lieferungen nach Großbritannien entscheidet die Klausel, wer den Transport bucht, wer ihn versichert und wer die Ware in UK verzollt. Bei EXW, FCA, FOB und CIF übernimmt der britische Käufer die Einfuhrabfertigung und zahlt Zoll und Einfuhrumsatzsteuer; auch bei DAP verzollt der Käufer; nur bei DDP zahlt der Verkäufer britischen Zoll und Einfuhrumsatzsteuer.",
    facts: [
      "Incoterms 2020: 11 Klauseln, in Kraft seit 1. Januar 2020",
      "FOB, FAS, CFR und CIF nur für See- und Binnenschiffstransport",
      "EXW, FCA, CPT, CIP, DAP, DPU und DDP für jede Transportart",
      "Nur bei DDP trägt der Verkäufer britischen Zoll und Einfuhrumsatzsteuer",
      "Incoterms regeln weder Zahlungsbedingungen noch Eigentumsübergang",
    ],
    sections: [
      {
        type: "table",
        h2: "Die gängigen Incoterms für Lieferungen nach UK",
        head: ["Klausel", "Pflichten des Verkäufers enden", "Haupttransport zahlt", "Zollabfertigung, Zoll und Einfuhrumsatzsteuer in UK"],
        rows: [
          ["EXW (Ex Works)", "Ware bereitgestellt auf dem Gelände des Verkäufers", "Käufer", "Käufer"],
          ["FCA (Free Carrier)", "Ware an den Frachtführer des Käufers übergeben, exportabgefertigt", "Käufer", "Käufer"],
          ["FOB (Free On Board)", "Ware im Abgangshafen an Bord des Schiffes verladen", "Käufer", "Käufer"],
          ["CIF (Cost, Insurance and Freight)", "Ware an Bord verladen; Verkäufer zahlt Seefracht und Mindestversicherung bis zum britischen Hafen", "Verkäufer", "Käufer"],
          ["DAP (Delivered At Place)", "Ware am benannten Ort in UK entladebereit angekommen", "Verkäufer", "Käufer"],
          ["DDP (Delivered Duty Paid)", "Ware am benannten Ort in UK angekommen, zur Einfuhr abgefertigt", "Verkäufer", "Verkäufer"],
        ],
        note: "Zusammenfassung der ICC-Regeln Incoterms 2020. Nennen Sie nach der Klausel immer einen genauen Ort, zum Beispiel „FOB Hamburg“ oder „DAP Rayleigh SS6 7FY“.",
      },
      {
        type: "text",
        h2: "Welche Klausel passt zu einem Importeur in UK?",
        paras: [
          "FOB und FCA sind bei Importeuren in UK beliebt, weil der Käufer den Haupttransport und die britische Seite steuert: Sie wählen Spediteur, Ankunftshafen und Zollagenten und sehen die vollständigen Kosten bis zur Ankunft (Landed Cost). Bei CIF bucht der Lieferant die Seefracht, was bequem sein kann, Ihnen aber weniger Einfluss auf Schiff, Ankunftstermin und Kosten im Bestimmungshafen lässt.",
          "DDP wirkt am einfachsten, doch der Verkäufer muss als Importeur in UK auftreten oder einen Importeur benennen und Zoll sowie Einfuhrumsatzsteuer zahlen. Ein Verkäufer außerhalb Großbritanniens kann diese Steuer oft nicht so leicht zurückholen wie ein umsatzsteuerlich registrierter britischer Importeur mit aufgeschobener Verbuchung, und die Kosten fließen meist in den Preis ein.",
        ],
      },
      {
        type: "list",
        h2: "Incoterms-Checkliste vor der Bestellung",
        items: [
          "Verwenden Sie die Bezeichnung nach Incoterms 2020 und einen genauen Ort, etwa FOB Hamburg oder DAP Rayleigh SS6 7FY.",
          "Verwenden Sie FOB, FAS, CFR oder CIF nur für Seefracht; für Container, die an einem Terminal übergeben werden, passt FCA oft besser.",
          "Vereinbaren Sie, wer die Entladung im Lager in UK bucht und bezahlt; bei DAP entlädt der Käufer.",
          "Klären Sie, wer Importeur (Importer of Record) ist und die GB-EORI-Nummer für die britische Einfuhranmeldung hat.",
          "Denken Sie daran, dass Incoterms weder Zahlungsbedingungen noch den Zeitpunkt des Eigentumsübergangs regeln; diese gehören in den Kaufvertrag.",
        ],
      },
      {
        type: "text",
        h2: "Wie LondraDepo zu jeder Klausel passt",
        paras: [
          "Bei EXW, FCA oder FOB kann Arca Trade Group, der Betreiber von LondraDepo, den Haupttransport, die britische Zollabfertigung und den Transport vom Hafen zu unserem Lager in Rayleigh, Essex, organisieren. Bei CIF oder DAP bringt der Spediteur Ihres Lieferanten die Ware bis zum britischen Hafen oder bis vor unsere Tür, und wir können trotzdem Abfertigung und Entladung übernehmen. Bei DDP nehmen wir die verzollte Ware an und lagern sie ab 3,50 £ zzgl. MwSt. pro Palette und Woche.",
        ],
      },
      {
        type: "sources",
        h2: "Quellen",
        items: [
          { label: "Internationale Handelskammer (ICC): Incoterms rules (Incoterms 2020)", href: "https://iccwbo.org/business-solutions/incoterms-rules/" },
          { label: "GOV.UK: Check when you can account for import VAT on your VAT Return", href: "https://www.gov.uk/guidance/check-when-you-can-account-for-import-vat-on-your-vat-return" },
        ],
      },
    ],
    faqs: [
      { q: "Was sind Incoterms?", a: "Incoterms sind die standardisierten Handelsklauseln der Internationalen Handelskammer (ICC), die festlegen, wo die Verantwortung des Verkäufers für Lieferung, Kosten und Risiko endet und die des Käufers beginnt. Die aktuelle Fassung, Incoterms 2020, gilt seit dem 1. Januar 2020." },
      { q: "Wer zahlt britischen Zoll und Einfuhrumsatzsteuer bei FOB oder CIF?", a: "Der Käufer. Bei FOB und CIF enden die Pflichten des Verkäufers mit der Verladung an Bord im Abgangshafen, daher verzollt der britische Käufer die Ware und zahlt Zoll und Einfuhrumsatzsteuer oder nutzt als registrierter Unternehmer die aufgeschobene Verbuchung." },
      { q: "Was ist der Unterschied zwischen DAP und DDP?", a: "Bei DAP und DDP liefert der Verkäufer an einen benannten Ort in Großbritannien. Bei DAP übernimmt der Käufer die Einfuhrabfertigung und zahlt Zoll und Einfuhrumsatzsteuer; bei DDP erledigt der Verkäufer beides und tritt selbst als Importeur in UK auf oder benennt einen." },
      { q: "Welcher Incoterm eignet sich am besten für den Import nach UK?", a: "Viele Importeure in UK bevorzugen FOB für Seefracht oder FCA für Container, die an einem Terminal übergeben werden, weil sie dann Haupttransport, Ankunftshafen und Zollagenten selbst bestimmen. Arca Trade Group, der Betreiber von LondraDepo, kann Transport und Abfertigung zu diesen Bedingungen organisieren." },
      { q: "Kann ich FOB für Luft- oder Straßentransport verwenden?", a: "Nein. Nach den ICC-Regeln Incoterms 2020 sind FOB, FAS, CFR und CIF nur für den See- und Binnenschiffstransport gedacht. Für Luft- oder Straßentransport verwenden Sie zum Beispiel FCA, CPT, CIP, DAP oder DDP." },
    ],
    related: ["/de/blog/importdokumente-grossbritannien", "/de/blog/import-nach-grossbritannien-leitfaden", "/de/blog/importkosten-grossbritannien", "/de/blog/zolllager-oder-verzollte-ware", "/de/zollabfertigung-uk", "/de/import-nach-grossbritannien"],
    quote: { label: "Angebot für Transport und Verzollung anfordern", service: "freight-customs" },
  },
];
