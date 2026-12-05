/** Offer markup for the published pallet storage rate (£4.50 + VAT per pallet per week), shared by TR and EN pages. */
const NAME = { tr: "Palet depolama", en: "Pallet storage", pl: "Składowanie palet", de: "Palettenlagerung", fr: "Stockage de palettes", it: "Stoccaggio pallet" } as const;
const UNIT = { tr: "palet başına haftalık", en: "pallet per week", pl: "paleta tygodniowo", de: "Palette pro Woche", fr: "palette par semaine", it: "pallet a settimana" } as const;

export function palletOffer(lang: keyof typeof NAME) {
  return {
    "@type": "Offer",
    name: NAME[lang],
    priceCurrency: "GBP",
    price: 4.5,
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: 4.5,
      priceCurrency: "GBP",
      valueAddedTaxIncluded: false,
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitText: UNIT[lang] },
    },
  };
}
