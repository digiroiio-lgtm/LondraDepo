import RouteMap from "@/components/visual/RouteMap";

type Lang = "tr" | "en" | "pl" | "de" | "fr" | "it";

/**
 * "Road distances from the warehouse": the distance/drive-time table plus the schematic route map, identical in every
 * language. Figures are the road-routing distances from SS6 7FY published on the site (November 2026); car times are
 * free-flow times, as on the English pages.
 */
const T: Record<Lang, { h2: string; intro: string; head: [string, string, string]; rows: [string, string, string][]; note: string }> = {
  en: {
    h2: "Road distances from the warehouse",
    intro: "Measured by road routing from SS6 7FY to each destination postcode (November 2026). Times are free-flow car times.",
    head: ["Destination", "Road distance", "Typical car time"],
    rows: [
      ["DP World London Gateway (SS17)", "13 miles / 21 km", "~20 minutes"],
      ["Port of Tilbury (RM18)", "16 miles / 26 km", "~20 minutes"],
      ["Central London (Charing Cross)", "37 miles / 59 km", "~1 hour"],
      ["Port of Felixstowe (IP11)", "62 miles / 99 km", "~1¼ hours"],
    ],
    note: "Lorries and peak-time journeys take longer.",
  },
  tr: {
    h2: "Depodan karayolu mesafeleri",
    intro: "SS6 7FY'den her varış noktasının posta koduna karayolu rotasıyla ölçülmüştür (Kasım 2026). Süreler trafiksiz araç süreleridir.",
    head: ["Varış noktası", "Karayolu mesafesi", "Ortalama araç süresi"],
    rows: [
      ["DP World London Gateway (SS17)", "13 mil / 21 km", "~20 dakika"],
      ["Tilbury Limanı (RM18)", "16 mil / 26 km", "~20 dakika"],
      ["Londra merkezi (Charing Cross)", "37 mil / 59 km", "~1 saat"],
      ["Felixstowe Limanı (IP11)", "62 mil / 99 km", "~1 saat 15 dakika"],
    ],
    note: "Tır ve yoğun saat yolculukları daha uzun sürer.",
  },
  pl: {
    h2: "Odległości drogowe od magazynu",
    intro: "Zmierzone trasą drogową z SS6 7FY do kodu pocztowego każdego celu (listopad 2026). Czasy to czasy przejazdu samochodem bez korków.",
    head: ["Cel", "Odległość drogowa", "Typowy czas przejazdu"],
    rows: [
      ["DP World London Gateway (SS17)", "13 mil / 21 km", "ok. 20 minut"],
      ["Port Tilbury (RM18)", "16 mil / 26 km", "ok. 20 minut"],
      ["Centrum Londynu (Charing Cross)", "37 mil / 59 km", "ok. 1 godziny"],
      ["Port Felixstowe (IP11)", "62 mile / 99 km", "ok. 1¼ godziny"],
    ],
    note: "Ciężarówki i przejazdy w godzinach szczytu trwają dłużej.",
  },
  de: {
    h2: "Straßenentfernungen vom Lager",
    intro: "Gemessen per Straßenroutenplanung von SS6 7FY bis zur Postleitzahl des jeweiligen Ziels (November 2026). Die Zeiten sind Pkw-Fahrzeiten bei freiem Verkehr.",
    head: ["Ziel", "Straßenentfernung", "Typische Fahrzeit (Pkw)"],
    rows: [
      ["DP World London Gateway (SS17)", "13 Meilen / 21 km", "ca. 20 Minuten"],
      ["Hafen Tilbury (RM18)", "16 Meilen / 26 km", "ca. 20 Minuten"],
      ["Londoner Zentrum (Charing Cross)", "37 Meilen / 59 km", "ca. 1 Stunde"],
      ["Hafen Felixstowe (IP11)", "62 Meilen / 99 km", "ca. 1¼ Stunden"],
    ],
    note: "Lkw und Fahrten zu Stoßzeiten dauern länger.",
  },
  fr: {
    h2: "Distances par la route depuis l'entrepôt",
    intro: "Mesurées par calcul d'itinéraire routier depuis SS6 7FY jusqu'au code postal de chaque destination (novembre 2026). Les durées sont des temps de trajet en voiture, hors circulation dense.",
    head: ["Destination", "Distance par la route", "Durée en voiture"],
    rows: [
      ["DP World London Gateway (SS17)", "13 miles / 21 km", "environ 20 minutes"],
      ["Port de Tilbury (RM18)", "16 miles / 26 km", "environ 20 minutes"],
      ["Centre de Londres (Charing Cross)", "37 miles / 59 km", "environ 1 heure"],
      ["Port de Felixstowe (IP11)", "62 miles / 99 km", "environ 1 h 15"],
    ],
    note: "Les trajets en poids lourd et aux heures de pointe sont plus longs.",
  },
  it: {
    h2: "Distanze stradali dal magazzino",
    intro: "Calcolate con un percorso stradale da SS6 7FY al codice postale di ogni destinazione (novembre 2026). I tempi sono di viaggio in auto, senza traffico intenso.",
    head: ["Destinazione", "Distanza stradale", "Tempo in auto"],
    rows: [
      ["DP World London Gateway (SS17)", "13 miglia / 21 km", "circa 20 minuti"],
      ["Porto di Tilbury (RM18)", "16 miglia / 26 km", "circa 20 minuti"],
      ["Centro di Londra (Charing Cross)", "37 miglia / 59 km", "circa 1 ora"],
      ["Porto di Felixstowe (IP11)", "62 miglia / 99 km", "circa 1 ora e 15"],
    ],
    note: "I viaggi con mezzi pesanti e nelle ore di punta richiedono più tempo.",
  },
};

export default function RoadDistances({ lang, h2 }: { lang: Lang; h2?: string }) {
  const t = T[lang];
  return (
    <section className="mb-12" aria-labelledby={`road-distances-${lang}`}>
      <h2 id={`road-distances-${lang}`} className="text-2xl font-bold text-[#0b2545] mb-3">{h2 ?? t.h2}</h2>
      <p className="text-slate-600 mb-4">{t.intro}</p>
      <div className="overflow-x-auto rounded-xl border border-slate-200 mb-2">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-[#0b2545]">
            <tr>{t.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r[0]} className="border-t border-slate-200">
                <th scope="row" className="px-4 py-3 font-medium text-slate-800">{r[0]}</th>
                <td className="px-4 py-3 text-slate-700">{r[1]}</td>
                <td className="px-4 py-3 text-slate-700">{r[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 mb-6">{t.note}</p>
      <RouteMap lang={lang} className="max-w-3xl" />
    </section>
  );
}
