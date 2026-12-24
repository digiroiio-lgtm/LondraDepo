/**
 * Illustrative service-card photos (Unsplash License, see public/images/services/manifest.json).
 * They show the kind of work, not our own building: our own photos are in WarehouseGallery.
 * Alt texts describe what each photo actually shows, per language.
 */
export type ImgLang = "tr" | "en" | "pl" | "de" | "fr" | "it";

type Img = { src: string; alt: Record<ImgLang, string> };

export const SERVICE_IMAGES = {
  fulfilment: {
    src: "/images/services/fulfilment-centre.webp",
    alt: {
      tr: "Sarı kasalar ve kolilerle dolu büyük bir sipariş karşılama deposu",
      en: "Large fulfilment warehouse filled with yellow totes and cartons",
      pl: "Duży magazyn fulfillmentu pełen żółtych pojemników i kartonów",
      de: "Großes Fulfillment-Lager mit gelben Kisten und Kartons",
      fr: "Grand entrepôt de préparation de commandes rempli de bacs jaunes et de cartons",
      it: "Grande magazzino di evasione ordini pieno di cassette gialle e scatole",
    },
  },
  aisle: {
    src: "/images/services/warehouse-aisle.webp",
    alt: {
      tr: "Yüksek raflarında kolili ürünler bulunan uzun bir depo koridoru",
      en: "Long warehouse aisle with boxed goods on high shelving",
      pl: "Długa alejka magazynowa z towarem w kartonach na wysokich regałach",
      de: "Langer Lagergang mit verpackter Ware in hohen Regalen",
      fr: "Longue allée d'entrepôt avec des marchandises en cartons sur de hauts rayonnages",
      it: "Lunga corsia di magazzino con merce in scatole su scaffalature alte",
    },
  },
  pallets: {
    src: "/images/services/pallet-racking.webp",
    alt: {
      tr: "Endüstriyel palet raflarında depolanan paletli ürünler",
      en: "Palletised goods stored on industrial warehouse racks",
      pl: "Towary na paletach składowane na regałach magazynowych",
      de: "Palettierte Waren in industriellen Lagerregalen",
      fr: "Marchandises palettisées stockées sur des rayonnages industriels",
      it: "Merce pallettizzata immagazzinata su scaffalature industriali",
    },
  },
  reachTruck: {
    src: "/images/services/reach-truck-pallets.webp",
    alt: {
      tr: "Palet raflarının arasında duran turuncu bir reach truck forklift",
      en: "Orange reach truck between racks of palletised stock",
      pl: "Pomarańczowy wózek wysokiego składowania między regałami z paletami",
      de: "Orangefarbener Schubmaststapler zwischen Palettenregalen",
      fr: "Chariot rétractable orange entre des rayonnages de palettes",
      it: "Carrello retrattile arancione tra scaffalature di merce pallettizzata",
    },
  },
  cartons: {
    src: "/images/services/carton-storage.webp",
    alt: {
      tr: "Turuncu raflarda düzenli dizilmiş yüzlerce aynı tip koli",
      en: "Hundreds of identical cartons neatly arranged on orange racking",
      pl: "Setki jednakowych kartonów równo ułożonych na pomarańczowych regałach",
      de: "Hunderte gleicher Kartons ordentlich auf orangefarbenen Regalen",
      fr: "Des centaines de cartons identiques rangés sur des rayonnages orange",
      it: "Centinaia di scatole identiche disposte ordinatamente su scaffalature arancioni",
    },
  },
  stock: {
    src: "/images/services/stock-aisle.webp",
    alt: {
      tr: "İki yanında paletli ve kolili stok bulunan aydınlatılmış depo koridoru",
      en: "Lit warehouse aisle lined with palletised and boxed stock",
      pl: "Oświetlona alejka magazynowa z zapasem na paletach i w kartonach",
      de: "Beleuchteter Lagergang mit Paletten- und Kartonware",
      fr: "Allée d'entrepôt éclairée bordée de stock en palettes et en cartons",
      it: "Corsia di magazzino illuminata con merce pallettizzata e in scatole",
    },
  },
  parcel: {
    src: "/images/services/parcel-handover.webp",
    alt: {
      tr: "Etiketli bir kargo kolisinin elden teslim edilmesi",
      en: "A labelled parcel being handed over for delivery",
      pl: "Przekazanie oznakowanej paczki do doręczenia",
      de: "Übergabe eines etikettierten Pakets zur Zustellung",
      fr: "Remise d'un colis étiqueté pour la livraison",
      it: "Un pacco con etichetta consegnato per la spedizione",
    },
  },
  distribution: {
    src: "/images/services/distribution-centre.webp",
    alt: {
      tr: "Yükleme rampasında tırların beklediği bir dağıtım merkezinin havadan görünümü",
      en: "Aerial view of a distribution centre with lorries at the loading bays",
      pl: "Widok z lotu ptaka na centrum dystrybucyjne z ciężarówkami przy rampach",
      de: "Luftaufnahme eines Distributionszentrums mit Lkw an den Laderampen",
      fr: "Vue aérienne d'un centre de distribution avec des camions aux quais",
      it: "Vista aerea di un centro di distribuzione con camion alle baie di carico",
    },
  },
  containers: {
    src: "/images/services/container-terminal.webp",
    alt: {
      tr: "Rengârenk konteynerlerle dolu bir liman konteyner terminali, havadan",
      en: "Aerial view of a port container terminal stacked with containers",
      pl: "Widok z lotu ptaka na terminal kontenerowy w porcie",
      de: "Luftaufnahme eines Containerterminals im Hafen",
      fr: "Vue aérienne d'un terminal à conteneurs portuaire",
      it: "Vista aerea di un terminal portuale con container impilati",
    },
  },
  port: {
    src: "/images/services/container-port.webp",
    alt: {
      tr: "Limanda vinçlerin altında yükleme yapılan bir konteyner gemisi",
      en: "Container ship being loaded under port cranes",
      pl: "Kontenerowiec ładowany pod dźwigami portowymi",
      de: "Containerschiff wird unter Hafenkränen beladen",
      fr: "Porte-conteneurs chargé sous les grues du port",
      it: "Nave portacontainer caricata sotto le gru del porto",
    },
  },
  paperwork: {
    src: "/images/services/paperwork.webp",
    alt: {
      tr: "Masada bir belgeyi kalemle dolduran el",
      en: "Hand filling in a document with a pen on a desk",
      pl: "Dłoń wypełniająca dokument długopisem na biurku",
      de: "Hand füllt am Schreibtisch ein Dokument mit einem Stift aus",
      fr: "Main remplissant un document au stylo sur un bureau",
      it: "Mano che compila un documento con una penna su una scrivania",
    },
  },
  packing: {
    src: "/images/services/carton-packing.webp",
    alt: {
      tr: "Beyaz zemin üzerinde kapağı kapalı sade bir karton kutu",
      en: "Plain closed cardboard box on a white background",
      pl: "Zwykłe zamknięte pudełko kartonowe na białym tle",
      de: "Schlichter geschlossener Karton auf weißem Hintergrund",
      fr: "Simple boîte en carton fermée sur fond blanc",
      it: "Semplice scatola di cartone chiusa su sfondo bianco",
    },
  },
} satisfies Record<string, Img>;

export type ServiceImageKey = keyof typeof SERVICE_IMAGES;

/** One photo per card, in card order; keyed by the English slug (translations keep the same cards). */
export const CARD_IMAGES: Record<string, ServiceImageKey[]> = {
  "/en/uk-warehousing": ["reachTruck", "pallets", "cartons", "stock", "fulfilment", "distribution"],
  "/en/3pl-uk": ["containers", "pallets", "fulfilment", "reachTruck", "packing", "distribution"],
  "/en/pick-and-pack": ["fulfilment", "packing", "parcel", "paperwork", "cartons", "stock"],
  "/en/uk-fulfilment": ["fulfilment", "packing", "cartons", "parcel", "aisle", "stock"],
  "/en/pallet-storage": ["reachTruck", "paperwork", "pallets", "stock", "aisle", "distribution"],
  "/en/ecommerce-fulfilment": ["paperwork", "stock", "fulfilment", "parcel", "packing", "distribution", "aisle"],
  // The German page has its own, shorter card list.
  "/de/fulfillment-grossbritannien": ["paperwork", "stock", "fulfilment", "parcel"],
};

/** Photos for a cards section, only when every card has one (otherwise the icon cards stay). */
export function cardImages(slug: string, enSlug: string, count: number): ServiceImageKey[] | undefined {
  const list = CARD_IMAGES[slug] ?? CARD_IMAGES[enSlug];
  return list && list.length === count ? list : undefined;
}

export const PHOTO_NOTE: Record<ImgLang, string> = {
  tr: "Görseller temsilidir (Unsplash).",
  en: "Illustrative photos (Unsplash).",
  pl: "Zdjęcia poglądowe (Unsplash).",
  de: "Symbolbilder (Unsplash).",
  fr: "Photos d'illustration (Unsplash).",
  it: "Foto illustrative (Unsplash).",
};
