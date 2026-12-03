import type { EnPage } from "../en/types";

/**
 * Polish versions of the three free tools (CBM calculator, storage cost calculator, container arrival planner),
 * translated from the English pages in src/content/en/growth.ts. Facts are limited to what the EN pages state:
 * the £4.50 + VAT pallet rate, road distances from SS6 7FY, Mintsoft WMS, Arca Trade Group freight and customs.
 * Estimates only, never a quote. Not a bonded warehouse, not at a port.
 */
const MODIFIED = "2026-12-02";

export const plTools: EnPage[] = [
  {
    slug: "/pl/kalkulator-cbm-palet",
    kind: "service",
    serviceType: "Kalkulator CBM i palet",
    modified: MODIFIED,
    title: "Kalkulator CBM: kartony, palety i kontenery",
    description:
      "Darmowy kalkulator CBM: podaj wymiary i liczbę kartonów, a otrzymasz metry sześcienne, wagę, liczbę palet UK lub Euro oraz zapełnienie kontenera 20ft, 40ft lub 40HC.",
    label: "Kalkulator CBM i palet",
    eyebrow: "Darmowe narzędzie",
    h1: "Kalkulator CBM: kartony, palety i kontenery",
    lead:
      "CBM (metry sześcienne) to długość × szerokość × wysokość w metrach, pomnożone przez liczbę kartonów: karton 60 × 40 × 40 cm to 0,096 m³, więc 100 takich kartonów daje 9,6 m³. Podaj wymiary kartonu, ilość i wagę, a kalkulator oszacuje łączną objętość, liczbę palet UK lub Euro przy wybranej maksymalnej wysokości, wagę na paletę oraz jaką część kontenera 20ft, 40ft lub 40ft high-cube zajmie towar. Pokaże też tygodniowy koszt składowania według stawki wyjściowej LondraDepo: 4,50 £ + VAT za paletę.",
    facts: [
      "CBM = długość × szerokość × wysokość (m) × liczba kartonów",
      "Paleta brytyjska 1200 × 1000 mm; paleta Euro 1200 × 800 mm",
      "Typowa pojemność wewnętrzna: 20ft ok. 33 m³, 40ft ok. 67 m³, 40ft HC ok. 76 m³",
      "Centra Amazon w UK zwykle ograniczają wysokość palet do 1,8 m i wagę do ok. 1000 kg",
      "Składowanie od 4,50 £ + VAT za paletę tygodniowo",
    ],
    sections: [
      {
        type: "cbm",
        h2: "Oblicz CBM, palety i zapełnienie kontenera",
        intro: "Zmień dowolną wartość, a wyniki przeliczą się od razu. Nic nie jest wysyłane, dopóki nie poprosisz o wycenę.",
      },
      {
        type: "table",
        h2: "Jak działa kalkulator",
        head: ["Wartość", "Jak jest liczona"],
        rows: [
          ["Łączne CBM", "Długość × szerokość × wysokość kartonu w metrach × liczba kartonów"],
          ["Szacowana liczba palet", "Łączne CBM ÷ użyteczna objętość palety: powierzchnia palety × (maksymalna wysokość − 0,15 m podstawy) × 85% wypełnienia"],
          ["Waga na paletę", "Łączna waga ÷ szacowana liczba palet; ostrzeżenie powyżej typowego limitu 1000 kg"],
          ["Zapełnienie kontenera", "Łączne CBM jako część typowej pojemności wewnętrznej: 20ft ok. 33 m³, 40ft ok. 67 m³, 40ft HC ok. 76 m³"],
          ["Składowanie tygodniowo", "Szacowana liczba palet × 4,50 £ + VAT"],
        ],
        note: "To szacunki do planowania. Rzeczywista liczba palet zależy od dopasowania kartonów, wytrzymałości stosu i zasad dotyczących wysokości palet w miejscu docelowym.",
      },
      {
        type: "text",
        h2: "Dlaczego CBM i liczba palet mają znaczenie przy imporcie do UK",
        paras: [
          "Spedytorzy wyceniają drobnicę morską (LCL) według CBM lub wagi, a pełny kontener rezerwuje się według rozmiaru, więc CBM od razu pokazuje, czy taniej wyjdzie LCL, czy kontener 20ft lub 40ft. Po przyjeździe towaru magazyny zwykle rozliczają składowanie za paletę, więc szacunek liczby palet wyznacza tygodniowy koszt składowania.",
          "Jeśli towar jedzie dalej do Amazon, układaj palety w typowych brytyjskich limitach Amazon Freight: 1,8 metra łącznie z paletą i ok. 1000 kg. Kartony załadowane luzem paletyzujemy w naszym magazynie w Essex po rozładunku kontenera.",
        ],
      },
      {
        type: "links",
        h2: "Następne kroki",
        items: [
          { href: "/pl/kalkulator-kosztow-skladowania", title: "Kalkulator kosztów składowania", text: "Palety × tygodnie po 4,50 £ + VAT, z widocznym VAT.", tag: "Darmowe narzędzie" },
          { href: "/pl/planer-przyjecia-kontenera", title: "Planer przyjęcia kontenera", text: "Plan z datami od portu w UK do naszego magazynu.", tag: "Darmowe narzędzie" },
          { href: "/pl/blog/incoterms-import-do-uk", title: "Incoterms przy imporcie do UK", text: "Kto płaci za fracht, cło i VAT przy FOB, CIF, DAP i DDP.", tag: "Poradnik" },
          { href: "/pl/rodzaje-kontenerow", title: "Rodzaje kontenerów", text: "Porównanie 20ft, 40ft i 40ft HC oraz FCL a LCL.", tag: "Poradnik" },
        ],
      },
      {
        type: "sources",
        h2: "Źródła",
        items: [
          { label: "Amazon Freight: UK LTL to Amazon FCs, shipper's checklist (rozmiary, wysokość i waga palet)", href: "https://freight.amazon.co.uk/newsroom/uk-ltl-amazon-fcs-checklist" },
        ],
      },
    ],
    faqs: [
      { q: "Jak obliczyć CBM przesyłki?", a: "Pomnóż długość, szerokość i wysokość każdego kartonu w metrach, a wynik przez liczbę kartonów. Karton 60 × 40 × 40 cm to 0,6 × 0,4 × 0,4 = 0,096 m³, więc 100 kartonów to 9,6 m³. Kalkulator LondraDepo robi to za Ciebie i dodatkowo szacuje liczbę palet." },
      { q: "Ile CBM mieści się w kontenerze 20ft lub 40ft?", a: "Kontener 20ft ma typową pojemność wewnętrzną ok. 33 m³, 40ft ok. 67 m³, a 40ft high-cube ok. 76 m³. W praktyce da się załadować mniej, bo kartony rzadko wypełniają każdą przerwę." },
      { q: "Ile kartonów mieści się na palecie brytyjskiej?", a: "To zależy od rozmiaru kartonu i limitu wysokości. Paleta brytyjska ma 1200 × 1000 mm; przy 1,8 m łącznie z paletą kalkulator zakłada, że użyteczne jest ok. 85% przestrzeni nad podstawą. Wpisz wymiary kartonu, aby zobaczyć szacunek." },
      { q: "Czym różni się paleta brytyjska od palety Euro?", a: "Standardowa paleta brytyjska ma 1200 × 1000 mm, a paleta Euro 1200 × 800 mm. Według wytycznych Amazon Freight dla UK większość centrów Amazon w Wielkiej Brytanii przyjmuje oba typy, a LondraDepo przyjmuje i składuje oba w Essex." },
      { q: "Czy wynik kalkulatora to wycena?", a: "Nie. To szacunek do planowania. LondraDepo wycenia przyjęcie towaru, paletyzację, składowanie od 4,50 £ + VAT za paletę tygodniowo i dostawę po zapoznaniu się z Twoją listą pakunkową." },
    ],
    related: ["/pl/kalkulator-kosztow-skladowania", "/pl/planer-przyjecia-kontenera", "/pl/rozladunek-kontenerow", "/pl/skladowanie-palet", "/pl/blog/incoterms-import-do-uk", "/pl/import-do-wielkiej-brytanii"],
    cta: { h2: "Zamień swoje CBM w wycenę", text: "Wyślij listę pakunkową, a wycenimy rozładunek, paletyzację, składowanie i dostawę." },
    quote: { label: "Poproś o wycenę składowania", service: "storage" },
  },
  {
    slug: "/pl/kalkulator-kosztow-skladowania",
    kind: "service",
    serviceType: "Kalkulator kosztów składowania w magazynie",
    modified: MODIFIED,
    title: "Kalkulator kosztów składowania palet w UK",
    description:
      "Oblicz koszt składowania palet w UK w kilka sekund: palety × tygodnie po 4,50 £ + VAT za paletę tygodniowo, z widocznym VAT, a potem poproś o pełną wycenę.",
    label: "Kalkulator kosztów składowania",
    eyebrow: "Darmowe narzędzie",
    h1: "Kalkulator kosztów składowania palet w UK",
    lead:
      "Podaj liczbę standardowych palet i liczbę tygodni, a kalkulator pokaże koszt składowania w UK według opublikowanej stawki wyjściowej LondraDepo: 4,50 £ + VAT za paletę tygodniowo. Na przykład 10 palet przez 4 tygodnie to od 180 £ + VAT (216 £ z 20% VAT).",
    facts: [
      "Użyta stawka: 4,50 £ + VAT za standardową paletę tygodniowo",
      "VAT pokazany według brytyjskiej stawki podstawowej 20%",
      "Przyjęcie towaru, obsługa, kompletacja, Amazon prep i dostawa są wyceniane osobno",
      "Magazyn: Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
    ],
    sections: [
      {
        type: "calculator",
        h2: "Oblicz koszt składowania",
        intro: "Zmień liczbę palet i tygodni. Szacunek przelicza się od razu; nic nie jest wysyłane, dopóki nie poprosisz o wycenę.",
      },
      {
        type: "text",
        h2: "Jak liczony jest szacunek?",
        paras: [
          "Kalkulator mnoży liczbę standardowych palet przez liczbę tygodni i przez naszą stawkę wyjściową 4,50 £ + VAT za paletę tygodniowo, a następnie dolicza VAT 20%. Używa wyłącznie opublikowanej stawki, więc wynik to cena wyjściowa, a nie ostateczna wycena.",
          "Rozmiar, wysokość i waga palety, rodzaj towaru, warunki składowania i częstotliwość ruchów mogą zmienić stawkę. Palety ponadgabarytowe lub ciężkie oraz towary wymagające specjalnej obsługi wyceniamy po zapoznaniu się ze szczegółami.",
        ],
      },
      {
        type: "table",
        h2: "Przykładowe koszty składowania",
        head: ["Palety × tygodnie", "Składowanie (bez VAT)", "Z 20% VAT"],
        rows: [
          ["5 × 4 tygodnie", "90,00 £", "108,00 £"],
          ["10 × 4 tygodnie", "180,00 £", "216,00 £"],
          ["20 × 4 tygodnie", "360,00 £", "432,00 £"],
          ["50 × 12 tygodni", "2700,00 £", "3240,00 £"],
        ],
        note: "Przykłady cen wyjściowych dla standardowych palet. Pozostałe usługi są wyceniane osobno.",
      },
      {
        type: "list",
        h2: "Czego kalkulator nie obejmuje",
        intro: "Te usługi zależą od Twoich produktów i profilu zamówień, więc wyceniamy je po zapoznaniu się z wymaganiami:",
        items: [
          "Przyjęcie towaru, rozładunek kontenera i liczenie",
          "Ponowna paletyzacja, etykietowanie i przepakowanie",
          "Kompletacja i pakowanie za zamówienie oraz materiały opakowaniowe",
          "Amazon FBA prep (etykiety FNSKU, pakowanie, dostawa do Amazon)",
          "Transport krajowy w UK, dostawy paletowe i paczkowe",
          "Fracht i odprawa celna (dostępne przez Arca Trade Group)",
        ],
      },
    ],
    faqs: [
      { q: "Ile wynosi koszt składowania jednej palety w UK według kalkulatora?", a: "W LondraDepo składowanie standardowej palety zaczyna się od 4,50 £ + VAT za paletę tygodniowo. Na przykład 10 palet przez 4 tygodnie to od 180 £ + VAT, czyli 216 £ z VAT." },
      { q: "Czy wynik kalkulatora jest ceną ostateczną?", a: "Nie. To szacunek ceny wyjściowej dla standardowych palet. Rozmiar palety, rodzaj towaru, okres składowania i liczba operacji mogą zmienić sumę, a pozostałe usługi są wyceniane osobno." },
      { q: "Czy szacunek obejmuje obsługę i dostawę?", a: "Nie. Przyjęcie towaru, rozładunek, kompletację, Amazon prep i dostawę wyceniamy osobno, gdy poznamy Twoje produkty i wolumeny." },
      { q: "Jak dostać pełną wycenę?", a: "Użyj przycisku pod kalkulatorem. Liczba palet trafia do formularza zapytania, więc dopisujesz tylko dane kontaktowe, produkt i usługi." },
      { q: "Czy kalkulator uwzględnia VAT?", a: "Tak. Kalkulator pokazuje koszt składowania bez VAT i dolicza VAT według brytyjskiej stawki podstawowej 20%, więc widzisz obie kwoty. Na przykład 10 palet przez 4 tygodnie to 180 £ + VAT, czyli 216 £ z VAT." },
    ],
    related: ["/pl/cennik-magazynowania", "/pl/skladowanie-palet", "/pl/blog/koszty-skladowania-palet-uk", "/pl/rozladunek-kontenerow"],
    cta: { h2: "Zamień szacunek w wycenę", text: "Podaj liczbę palet, rodzaj towaru i usługi, a wycenimy składowanie, obsługę i dostawę dla Twojej operacji." },
    quote: { label: "Poproś o pełną wycenę składowania", service: "storage" },
  },
  {
    slug: "/pl/planer-przyjecia-kontenera",
    kind: "service",
    serviceType: "Planowanie przyjęcia kontenera",
    modified: MODIFIED,
    title: "Planer przyjęcia kontenera: port i magazyn w Essex",
    description:
      "Zaplanuj przyjęcie kontenera w UK: wybierz port, rozmiar kontenera, ETA i sposób odprawy celnej, a otrzymasz listę zadań z datami od EORI do rozładunku w Essex.",
    label: "Planer przyjęcia kontenera",
    eyebrow: "Darmowe narzędzie",
    h1: "Planer przyjęcia kontenera",
    lead:
      "Wybierz port docelowy, rozmiar kontenera, sposób załadunku i ETA, a planer przygotuje listę zadań z datami, jak dostarczyć kontener z portu w UK do naszego magazynu w Rayleigh w Essex. Obejmuje numer GB EORI i kody towarowe, zgłoszenie celne, awizację do magazynu, transport, rozładunek, liczenie i rejestrację towaru w Mintsoft WMS.",
    facts: [
      "Odległości drogowe z Rayleigh: London Gateway 13 mil, Tilbury 16 mil, Felixstowe 62 mile",
      "Przyjmujemy kontenery FCL 20ft, 40ft i 40ft high-cube oraz dostawy LCL",
      "Fracht, transport i odprawa celna dostępne przez Arca Trade Group",
      "Składowanie od 4,50 £ + VAT za paletę tygodniowo lub cross-dock do dalszej dostawy",
    ],
    sections: [
      {
        type: "planner",
        h2: "Zaplanuj przyjęcie kontenera",
        intro: "Zmień dowolną opcję, a plan przeliczy się od razu. Nic nie jest wysyłane, dopóki nie poprosisz o wycenę lub nie napiszesz do nas.",
      },
      {
        type: "steps",
        h2: "Co obejmuje plan",
        items: [
          { title: "Przygotowanie celne", text: "Importer potrzebuje numeru GB EORI i kodu towarowego dla każdego produktu, a ktoś musi złożyć zgłoszenie importowe w systemie CDS (Customs Declaration Service) urzędu HMRC." },
          { title: "Awizacja", text: "Magazyn potrzebuje numeru kontenera, ETA, listy pakunkowej i liczby kartonów dla każdego SKU oraz informacji, czy towar jest na paletach czy luzem." },
          { title: "Transport i termin", text: "Transport z portu rezerwuje się przez Arca Trade Group lub Twojego spedytora, a termin dostawy do Rayleigh uzgadnia się z magazynem." },
          { title: "Rozładunek i kontrola", text: "Kontener jest rozładowywany, towar liczony według listy pakunkowej, a widoczne uszkodzenia fotografowane i zgłaszane." },
          { title: "Rejestracja towaru", text: "Luźne kartony są w razie potrzeby paletyzowane i etykietowane, a towar trafia do Mintsoft WMS, po czym jest składowany lub wysyłany dalej." },
        ],
      },
      {
        type: "table",
        h2: "Porty w UK i odległość drogowa do magazynu",
        intro: "Odległości z routingu drogowego z SS6 7FY (listopad 2026). Czasy to przejazd samochodem bez korków.",
        head: ["Port", "Odległość drogowa", "Typowy czas"],
        rows: [
          ["DP World London Gateway", "13 mil / 21 km", "ok. 20 minut"],
          ["Port Tilbury", "16 mil / 26 km", "ok. 20 minut"],
          ["Port Felixstowe", "62 mile / 99 km", "ok. 1¼ godziny"],
        ],
      },
      {
        type: "text",
        h2: "Dlaczego daty to tylko propozycje?",
        paras: [
          "Terminy przybycia statków się zmieniają, porty zwalniają kontenery w różnym tempie, a urząd celny może wybrać towar do kontroli. Planer liczy więc wstecz od Twojego ETA, proponując terminy dla dokumentów i rezerwacji, a wszystko po przybyciu traktuje jako następujące po zwolnieniu kontenera.",
          "Rozpoczęcie formalności celnych ok. trzy tygodnie przed przybyciem i wysłanie awizacji ok. tydzień wcześniej daje czas na uzupełnienie brakujących kodów towarowych lub dokumentów, zanim wstrzymają dostawę.",
        ],
      },
    ],
    faqs: [
      { q: "Jakich informacji magazyn potrzebuje przed przybyciem kontenera?", a: "Numeru kontenera, ETA, listy pakunkowej, liczby kartonów dla każdego SKU oraz informacji, czy towar jest na paletach czy załadowany luzem. Dzięki temu można zaplanować rozładunek i wycenić paletyzację lub etykietowanie przed przybyciem." },
      { q: "Jak daleko jest magazyn od portów kontenerowych w UK?", a: "Drogą z Rayleigh w Essex do DP World London Gateway jest ok. 13 mil, do portu Tilbury ok. 16 mil, a do portu Felixstowe ok. 62 mile." },
      { q: "Czy możecie zorganizować transport i odprawę celną?", a: "Tak. Arca Trade Group, która prowadzi LondraDepo, może zorganizować transport z portu i złożyć zgłoszenie importowe, albo dostawę do magazynu może zrealizować Twój własny spedytor." },
      { q: "Ile palet mieści się w kontenerze?", a: "Zgrubna zasada: na podłodze kontenera 20ft mieści się ok. 10 standardowych palet brytyjskich, a w 40ft ok. 20 przy układaniu w jednej warstwie. Rzeczywista liczba zależy od rozmiaru palet, wysokości i sposobu załadunku." },
      { q: "Czy daty z planera są gwarantowane?", a: "Nie. Planer podaje proponowane terminy liczone wstecz od Twojego ETA. Terminy przybycia statków, zwolnienie w porcie i kontrole celne mogą się zmienić, dlatego kroki po przybyciu są pokazane jako następujące po zwolnieniu kontenera." },
    ],
    related: ["/pl/rozladunek-kontenerow", "/pl/lokalizacje/logistyka-port-magazyn", "/pl/import-do-wielkiej-brytanii", "/pl/blog/import-do-uk-przewodnik", "/pl/kalkulator-kosztow-skladowania"],
    cta: { h2: "Zamień plan w wycenę", text: "Podaj rozmiar kontenera, port, ETA i listę pakunkową, a wycenimy rozładunek, składowanie i dalszą dostawę." },
    quote: { label: "Poproś o wycenę rozładunku", service: "container-unloading" },
  },
];
