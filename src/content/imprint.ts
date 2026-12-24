import type { EnPage } from "./en/types";
import { COMPANY, warehouseRows, type FactLang } from "@/lib/warehouse";

/** Imprint (Impressum / Künye / Dane firmy): who runs the site, how to reach them, and the warehouse specification. */
export const IMPRINT_PATHS: Record<FactLang, string> = { tr: "/kunye", en: "/en/imprint", pl: "/pl/dane-firmy", de: "/de/impressum", fr: "/fr/mentions-legales", it: "/it/note-legali" };

const MODIFIED = "2026-11-28";

const T = {
  tr: {
    title: "Künye: Arca Trade Group Ltd ve LondraDepo", h1: "Künye",
    description: "LondraDepo.com'u işleten Arca Trade Group Ltd'nin şirket bilgileri: kayıtlı adres, şirket numarası, KDV numarası, yönetici, iletişim ve depo teknik bilgileri.",
    lead: "LondraDepo.com, İngiltere ve Galler'de kayıtlı Arca Trade Group Ltd tarafından işletilir. Şirket bilgileri, iletişim kanalları ve Rayleigh, Essex'teki deponun teknik özellikleri aşağıdadır.",
    company: "Şirket bilgileri", warehouse: "Depo teknik bilgileri", sources: "Kayıtları kendiniz doğrulayın",
    warehouseNote: "Ölçüler bina broşüründeki brüt iç alanlardır.",
    rows: ["Şirket unvanı", "Marka", "Kayıtlı adres ve depo", "Kayıt yeri", "Şirket numarası", "Kuruluş tarihi", "KDV numarası", "Yönetici (Director)", "Operasyon müdürü", "Ofis telefonu", "Mobil / WhatsApp", "Satış e-postası", "Destek e-postası", "Üyelik", "Çalışma saatleri", "İçerikten sorumlu"],
    registered: "İngiltere ve Galler", incorporated: "5 Mart 2021", hours: "Pazartesi–Cuma 07:45–17:30 (İngiltere saati)", member: "BIFA (British International Freight Association) üyesi",
    head: ["Bilgi", "Değer"], updated: "28 Kasım 2026",
    ch: "Companies House şirket kaydı (13247691)", bifa: "BIFA üye kaydı",
  },
  en: {
    title: "Imprint: Arca Trade Group Ltd, LondraDepo", h1: "Imprint",
    description: "Company details of Arca Trade Group Ltd, operator of LondraDepo.com: registered office, company and VAT numbers, director, contact details and warehouse specification.",
    lead: "LondraDepo.com is operated by Arca Trade Group Ltd, registered in England and Wales. Below are the company details, how to reach us and the specification of our warehouse in Rayleigh, Essex.",
    company: "Company details", warehouse: "Warehouse specification", sources: "Verify our registrations",
    warehouseNote: "Areas are gross internal areas from the building's letting brochure.",
    rows: ["Operator", "Trading name", "Registered office and warehouse", "Registered in", "Company number", "Incorporated", "VAT number", "Director", "Operations manager", "Office phone", "Mobile / WhatsApp", "Sales email", "Support email", "Membership", "Office hours", "Responsible for content"],
    registered: "England and Wales", incorporated: "5 March 2021", hours: "Monday–Friday 07:45–17:30 UK time", member: "Member of BIFA (British International Freight Association)",
    head: ["Item", "Details"], updated: "28 November 2026",
    ch: "Companies House record (13247691)", bifa: "BIFA member listing",
  },
  pl: {
    title: "Dane firmy: Arca Trade Group Ltd i LondraDepo", h1: "Dane firmy",
    description: "Dane firmy Arca Trade Group Ltd, operatora LondraDepo.com: adres siedziby, numer spółki i VAT, dyrektor, dane kontaktowe oraz parametry techniczne magazynu.",
    lead: "LondraDepo.com prowadzi Arca Trade Group Ltd, spółka zarejestrowana w Anglii i Walii. Poniżej znajdziesz dane firmy, dane kontaktowe i parametry techniczne magazynu w Rayleigh w Essex.",
    company: "Dane spółki", warehouse: "Parametry techniczne magazynu", sources: "Sprawdź nasze rejestracje",
    warehouseNote: "Powierzchnie to powierzchnie wewnętrzne brutto według prospektu budynku.",
    rows: ["Operator", "Marka", "Siedziba i magazyn", "Rejestracja", "Numer spółki", "Data założenia", "Numer VAT", "Dyrektor (Director)", "Kierownik operacyjny", "Telefon biura", "Telefon / WhatsApp", "E-mail sprzedaży", "E-mail wsparcia", "Członkostwo", "Godziny pracy", "Odpowiedzialny za treść"],
    registered: "Anglia i Walia", incorporated: "5 marca 2021", hours: "Poniedziałek–piątek 07:45–17:30 czasu UK", member: "Członek BIFA (British International Freight Association)",
    head: ["Pozycja", "Dane"], updated: "28 listopada 2026",
    ch: "Rejestr Companies House (13247691)", bifa: "Wpis w rejestrze członków BIFA",
  },
  de: {
    title: "Impressum: Arca Trade Group Ltd und LondraDepo", h1: "Impressum",
    description: "Impressum von LondraDepo.com: Arca Trade Group Ltd, Sitz, Handelsregister- und USt-Nummer, Geschäftsführer, Kontaktdaten und technische Daten des Lagers in Essex.",
    lead: "LondraDepo.com wird von der Arca Trade Group Ltd betrieben, eingetragen in England und Wales. Hier finden Sie die Angaben zum Unternehmen, die Kontaktdaten und die technischen Daten unseres Lagers in Rayleigh, Essex.",
    company: "Angaben zum Unternehmen", warehouse: "Technische Daten des Lagers", sources: "Registereinträge selbst prüfen",
    warehouseNote: "Flächenangaben sind Brutto-Innenflächen laut Vermietungsbroschüre des Gebäudes.",
    rows: ["Betreiber", "Marke", "Sitz und Lager", "Registriert in", "Handelsregisternummer (Companies House)", "Gegründet", "USt-IdNr. (UK VAT)", "Geschäftsführer (Director)", "Betriebsleiter", "Telefon Büro", "Mobil / WhatsApp", "E-Mail Vertrieb", "E-Mail Support", "Mitgliedschaft", "Bürozeiten", "Verantwortlich für den Inhalt"],
    registered: "England und Wales", incorporated: "5. März 2021", hours: "Montag–Freitag 07:45–17:30 Uhr britischer Zeit", member: "Mitglied der BIFA (British International Freight Association)",
    head: ["Angabe", "Wert"], updated: "28. November 2026",
    ch: "Eintrag bei Companies House (13247691)", bifa: "Eintrag im BIFA-Mitgliederverzeichnis",
  },
  fr: {
    title: "Mentions légales : Arca Trade Group Ltd", h1: "Mentions légales",
    description: "Mentions légales de LondraDepo.com : Arca Trade Group Ltd, siège, numéros d'immatriculation et de TVA, dirigeant, coordonnées et entrepôt dans l'Essex.",
    lead: "LondraDepo.com est exploité par Arca Trade Group Ltd, société enregistrée en Angleterre et au Pays de Galles. Vous trouverez ci-dessous les informations sur l'entreprise, nos coordonnées et les caractéristiques de notre entrepôt de Rayleigh, dans l'Essex.",
    company: "Informations sur l'entreprise", warehouse: "Caractéristiques techniques de l'entrepôt", sources: "Vérifier nos immatriculations",
    warehouseNote: "Les surfaces sont des surfaces intérieures brutes, d'après la brochure de location du bâtiment.",
    rows: ["Exploitant", "Nom commercial", "Siège et entrepôt", "Immatriculée en", "Numéro d'immatriculation (Companies House)", "Date de création", "N° de TVA (UK VAT)", "Dirigeant (Director)", "Responsable des opérations", "Téléphone du bureau", "Mobile / WhatsApp", "E-mail commercial", "E-mail support", "Adhésion", "Heures de bureau", "Responsable du contenu"],
    registered: "Angleterre et Pays de Galles", incorporated: "5 mars 2021", hours: "Du lundi au vendredi, 07h45–17h30 (heure du Royaume-Uni)", member: "Membre de la BIFA (British International Freight Association)",
    head: ["Information", "Détail"], updated: "28 novembre 2026",
    ch: "Fiche Companies House (13247691)", bifa: "Fiche de membre BIFA",
  },
  it: {
    title: "Note legali: Arca Trade Group Ltd", h1: "Note legali",
    description: "Note legali di LondraDepo.com: Arca Trade Group Ltd, sede, numero di registrazione e partita IVA, amministratore, contatti e magazzino nell'Essex.",
    lead: "LondraDepo.com è gestito da Arca Trade Group Ltd, società registrata in Inghilterra e Galles. Di seguito trovi i dati societari, i nostri contatti e le caratteristiche tecniche del magazzino di Rayleigh, nell'Essex.",
    company: "Dati societari", warehouse: "Caratteristiche tecniche del magazzino", sources: "Verifica le nostre registrazioni",
    warehouseNote: "Le superfici sono superfici interne lorde, secondo la brochure di locazione dell'edificio.",
    rows: ["Gestore", "Nome commerciale", "Sede e magazzino", "Registrata in", "Numero di registrazione (Companies House)", "Data di costituzione", "Partita IVA (UK VAT)", "Amministratore (Director)", "Responsabile operativo", "Telefono dell'ufficio", "Cellulare / WhatsApp", "E-mail commerciale", "E-mail assistenza", "Associazione", "Orari d'ufficio", "Responsabile dei contenuti"],
    registered: "Inghilterra e Galles", incorporated: "5 marzo 2021", hours: "Dal lunedì al venerdì, 07:45–17:30 (ora del Regno Unito)", member: "Membro della BIFA (British International Freight Association)",
    head: ["Voce", "Dettaglio"], updated: "28 novembre 2026",
    ch: "Scheda Companies House (13247691)", bifa: "Scheda socio BIFA",
  },
} as const;

export function imprintText(lang: FactLang) {
  return T[lang];
}

/** Company rows [label, value] in one language. */
export function companyRows(lang: FactLang): [string, string][] {
  const t = T[lang];
  const values = [
    COMPANY.legalName, COMPANY.brand, COMPANY.address, t.registered, COMPANY.companyNo, t.incorporated, COMPANY.vat,
    COMPANY.director, COMPANY.operationsManager, COMPANY.phoneOffice, COMPANY.phoneMobile, COMPANY.emailSales, COMPANY.emailSupport,
    t.member, t.hours, `${COMPANY.director}, ${COMPANY.address}`,
  ];
  return t.rows.map((label, i) => [label, values[i]]);
}

/** Imprint as an EnPage (EN/PL/DE are rendered by EnPageView). */
export function imprintPage(lang: Exclude<FactLang, "tr">): EnPage {
  const t = T[lang];
  return {
    slug: IMPRINT_PATHS[lang],
    ...(lang === "en" ? { tr: IMPRINT_PATHS.tr } : {}),
    kind: "legal",
    modified: MODIFIED,
    updated: t.updated,
    title: t.title,
    description: t.description,
    label: t.h1,
    h1: t.h1,
    lead: t.lead,
    sections: [
      { type: "table", h2: t.company, head: [...t.head], rows: companyRows(lang) },
      { type: "table", h2: t.warehouse, head: [...t.head], rows: warehouseRows(lang), note: t.warehouseNote },
      { type: "sources", h2: t.sources, items: [{ label: t.ch, href: COMPANY.companiesHouse }, { label: t.bifa, href: COMPANY.bifa }] },
    ],
  };
}
