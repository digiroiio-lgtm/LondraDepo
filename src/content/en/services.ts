import type { EnPage } from "./types";

const NOT_PARTNER_SHOPIFY = "LondraDepo is not an official Shopify partner. We provide storage and fulfilment for businesses that sell through Shopify.";
const NOT_PARTNER_AMAZON = "LondraDepo is not an official Amazon partner. We provide independent storage and fulfilment for businesses that sell on Amazon.";

// Amazon inbound rules below are quoted from Amazon Freight's UK guidance (Dec 2025). Carton limits live in
// Seller Central (login only), so no carton figures are stated. Never claim partnered-carrier or Carrier Central status.
const AMAZON_SOURCES = [
  { label: "Amazon Freight: UK LTL to Amazon FCs, shipper's checklist (Dec 2025)", href: "https://freight.amazon.co.uk/newsroom/uk-ltl-amazon-fcs-checklist" },
  { label: "Amazon Freight: pallet and site prep, dimensions, wrapping and labels (Dec 2025)", href: "https://freight.amazon.co.uk/newsroom/pallet-site-prep-dimensions-wrapping-labels-tail-lift-alternatives" },
];

const AMAZON_SHIPMENT_TYPES = {
  type: "table" as const,
  h2: "Parcel, pallet or full truck: getting prepared stock into Amazon UK",
  intro: "Once stock is prepared in Essex it goes to the fulfilment centre named in your shipment plan in one of three ways.",
  head: ["Option", "What it means", "Usually suits"],
  rows: [
    ["Small parcel delivery (SPD)", "Individually labelled cartons sent by a parcel carrier", "A few cartons, or a first test shipment"],
    ["Less-than-truckload (LTL)", "Pallets that share a trailer with other shippers' freight; Amazon Freight describes LTL as usually one to six pallets", "Regular, modest pallet volumes"],
    ["Full truckload (FTL)", "A dedicated trailer to the fulfilment centre", "Loads that consistently fill, or nearly fill, a trailer"],
  ],
  note: "LTL and FTL definitions from Amazon Freight's UK guidance (December 2025). Amazon decides the destination fulfilment centre in the shipment plan.",
};

const AMAZON_PALLET_RULES = {
  type: "list" as const,
  h2: "Amazon UK pallet rules to plan for",
  intro: "Amazon Freight's UK guidance sets out these points for pallet deliveries into Amazon fulfilment centres:",
  items: [
    "Footprint: most Amazon UK fulfilment centres accept the UK standard pallet (1200 × 1000 mm) and the Euro pallet (1200 × 800 mm); confirm with the specific centre.",
    "Height: typically capped at 1.8 metres including the pallet base.",
    "Weight: usually up to 1,000 kg per pallet including the pallet.",
    "Labels: each carton carries its Amazon shipment label and each pallet a visible label with the shipment reference, ideally on two adjacent sides.",
    "Appointment: delivery is booked into a slot, and the load, labels and paperwork must match the booking or a redelivery charge can apply.",
  ],
  outro: "Carton weight and size limits are set in Amazon Seller Central and change from time to time. We check your cartons against the current requirements before anything leaves our warehouse.",
};

const ORDER_STEPS = [
  { title: "Order placed", text: "A customer orders from your online store or marketplace." },
  { title: "Into the WMS", text: "The order is passed to our warehouse management system (Mintsoft)." },
  { title: "Picked", text: "The warehouse team picks the items from stock." },
  { title: "Packed", text: "Items are packed in suitable packaging for transit." },
  { title: "Labelled", text: "A shipping label is created and applied to the parcel." },
  { title: "Dispatched", text: "The parcel is handed to the carrier for delivery to the customer." },
];

export const servicePages: EnPage[] = [
  {
    slug: "/en/uk-warehousing",
    modified: "2026-11-28",
    tr: "/ingiltere-depo",
    kind: "service",
    serviceType: "Warehousing",
    title: "UK Warehouse near London: Storage and Fulfilment",
    description:
      "UK warehousing from Essex: goods-in, pallet and carton storage, Mintsoft WMS stock control, fulfilment and UK distribution. Pallets from £4.50 + VAT a week.",
    label: "UK Warehousing",
    eyebrow: "Essex, near London",
    h1: "UK Warehousing Services: Storage, Fulfilment and Distribution",
    lead:
      "LondraDepo provides UK warehousing services from Rayleigh, Essex: we receive your goods, store them on pallets or as cartons, keep live stock records in Mintsoft WMS, fulfil orders and distribute across the UK. It gives overseas businesses a ready-made UK warehouse without the cost of leasing a site or employing staff.",
    facts: [
      "Goods-in, pallet storage, carton storage, stock control, order fulfilment, UK distribution",
      "Pallet storage from £4.50 + VAT per pallet per week",
      "Short and long-term storage",
      "Ships to London, Birmingham, Manchester and the rest of the UK",
    ],
    sections: [
      {
        type: "cards",
        h2: "Our UK warehouse services",
        items: [
          { title: "Goods-in", text: "Deliveries are counted, checked and booked into the system on arrival." },
          { title: "Pallet storage", text: "Short and long-term storage for palletised goods, with stock levels visible at any time." },
          { title: "Carton storage", text: "Secure storage for cartons and loose stock, managed at product level." },
          { title: "Stock control", text: "Stock is tracked in Mintsoft WMS and low-stock alerts can be set up." },
          { title: "Order fulfilment", text: "When an order arrives we pick, pack, label and dispatch it to your customer." },
          { title: "UK distribution", text: "Goods leave our Essex warehouse for delivery anywhere in the UK." },
        ],
      },
      {
        type: "list",
        h2: "Who uses our UK warehouse",
        items: [
          "Manufacturers producing abroad and selling in the UK",
          "Ecommerce brands selling via Shopify, Amazon or their own website",
          "Amazon.co.uk sellers fulfilling orders by merchant (FBM)",
          "Wholesalers supplying UK retailers in bulk",
          "Importers bringing in goods on a regular basis",
        ],
      },
    ],
    faqs: [
      { q: "Which areas does your UK warehouse serve?", a: "Our Essex warehouse serves the whole of the UK. We coordinate delivery to London, Birmingham, Manchester and every other region." },
      { q: "Can I ship goods from overseas straight to your warehouse?", a: "Yes. Your supplier or freight forwarder can deliver directly to our warehouse address. Freight and customs clearance are also available through our parent company, Arca Trade Group." },
      { q: "What are your UK warehouse prices?", a: "Standard pallet storage starts from £4.50 + VAT per pallet per week. Handling, loading and unloading, re-palletising, customs coordination and distribution are quoted according to the scope of the operation." },
      { q: "Do you only store goods, or fulfil orders too?", a: "Both. We offer storage and full order fulfilment: when an order arrives we pick, pack, label and dispatch it to your UK customer." },
      { q: "How quickly can I start using the UK warehouse?", a: "Once you accept the quote, you can ship goods to Unit 19 Arterial Park, Rayleigh. Send the packing list and SKU details before arrival so goods-in can be planned and stock booked into Mintsoft WMS on arrival." },
    ],
    related: ["/en/3pl-uk", "/en/blog/how-to-choose-a-uk-3pl", "/en/storage-services", "/en/pallet-storage", "/en/container-unloading", "/en/uk-import-logistics", "/en/ecommerce-fulfilment", "/en/essex-warehouse", "/en/uk-warehousing-pricing", "/en/uk-warehousing-benefits", "/en/blog/uk-warehousing-guide", "/en/industries"],
    cta: { h2: "Sell in the UK without your own warehouse", text: "Use our ready-made warehouse and team, and focus on sales." },
  },
  {
    slug: "/en/london-warehousing",
    tr: "/londra-depo",
    kind: "service",
    serviceType: "Warehousing",
    title: "London Warehousing: Essex, 40 Minutes from London",
    description:
      "Warehousing for London and the South East from Rayleigh, Essex: about 40 minutes from east London on the M25 corridor. Pallet storage from £4.50 + VAT a week.",
    label: "London Warehousing",
    eyebrow: "Near London, Essex",
    h1: "London Warehousing on the M25 Corridor",
    lead:
      "Our warehouse is in Rayleigh, Essex, about 37 miles (59 km) by road from central London, around 40 minutes from east London, and 20–30 minutes from the Port of Tilbury. It is not inside London, but its position on the A127 and M25 routes makes it a practical base for storing stock and delivering quickly to London, the South East and the rest of the UK.",
    facts: [
      "Address: Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY",
      "~40 minutes to east London, ~1 hour to central London, 20–30 minutes to Tilbury",
      "Goods-in, pallet and carton storage, Mintsoft WMS, pick and pack, UK delivery",
    ],
    sections: [
      { type: "distances" },
      {
        type: "text",
        h2: "An Essex warehouse serving London",
        paras: [
          "If you searched for a London warehouse, an Essex location is often the better-value option: industrial space outside the capital, direct access to the M25 orbital motorway and short journeys to the Thames ports. From Rayleigh we serve London customers and dispatch nationwide.",
        ],
      },
      {
        type: "list",
        h2: "What is included",
        items: [
          "Goods-in and storage",
          "Stock tracking in Mintsoft WMS",
          "Order picking",
          "Packing",
          "Shipping labels",
          "UK-wide delivery",
        ],
        outro: "You do not need a UK company, a warehouse lease or UK employees to get started.",
      },
    ],
    faqs: [
      { q: "Can I get warehouse storage in London?", a: "Yes. Our warehouse is in Essex, close to London, about 40–50 km from the city and fully connected to UK logistics routes. You can store stock with us and fulfil orders across the UK." },
      { q: "Where exactly is the warehouse?", a: "Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. It is close to London and easy to reach for trucks and container hauliers." },
      { q: "How do I send products to the warehouse?", a: "Ship your goods to our warehouse address with your own freight forwarder, or ask Arca Trade Group to arrange freight and customs clearance, and on arrival the goods are received, counted and booked into the system." },
      { q: "How do I get a quote?", a: "Contact us on WhatsApp or by phone with your product type, volume, estimated pallets or cartons and the services you need." },
      { q: "Is the warehouse inside London?", a: "No. The warehouse is in Rayleigh, Essex, about 37 miles from central London and around 40 minutes from east London. Its position on the A127 and M25 lets it serve London and the South East." },
    ],
    related: ["/en/uk-warehousing", "/en/essex-warehouse", "/en/locations/port-to-warehouse-logistics", "/en/pallet-storage", "/en/uk-warehousing-pricing"],
    cta: { h2: "Get a London warehousing quote", text: "Tell us what you need to store and where your customers are." },
  },
  {
    slug: "/en/uk-ecommerce-logistics",
    tr: "/ingiltere-e-ticaret-lojistigi",
    modified: "2026-11-10",
    kind: "service",
    serviceType: "Ecommerce logistics",
    title: "UK Ecommerce Logistics: Stock, Delivery & Returns",
    description:
      "End-to-end UK ecommerce logistics from Essex: storage, Mintsoft WMS, pick and pack, shipping labels, UK delivery and returns for Shopify, Amazon FBM and more.",
    label: "UK Ecommerce Logistics",
    h1: "UK Ecommerce Logistics: Planning Stock, Delivery and Returns",
    lead:
      "UK ecommerce logistics covers everything that happens after an online customer clicks 'buy': holding stock in a UK warehouse, picking and packing the order, labelling it, delivering it and processing returns. LondraDepo runs this process from its Essex warehouse for Shopify, Amazon FBM and other online channels.",
    facts: [
      "Channels: Shopify, Amazon FBM, your own website and other platforms",
      "Stock managed in Mintsoft WMS",
      "Returns handling included in the service scope",
    ],
    sections: [
      { type: "steps", h2: "What happens when an order arrives", items: ORDER_STEPS },
      {
        type: "cards",
        h2: "Channels we support",
        items: [
          { title: "Shopify", text: "We fulfil UK orders from your Shopify store. " + NOT_PARTNER_SHOPIFY },
          { title: "Amazon FBM", text: "We fulfil merchant-fulfilled Amazon orders from Essex. " + NOT_PARTNER_AMAZON },
          { title: "Other online channels", text: "Orders from your own website or other ecommerce platforms." },
        ],
      },
    ],
    faqs: [
      { q: "What is UK ecommerce logistics?", a: "It is the full process of picking, packing and delivering orders from an online store out of a UK warehouse. LondraDepo manages this process from its Essex warehouse." },
      { q: "What is the difference between fulfilment and logistics?", a: "Logistics covers moving and storing goods. Fulfilment covers the whole customer order journey: stock management, pick and pack, shipping labels and dispatch." },
      { q: "Can one UK stock serve Shopify, Amazon and other channels?", a: "Yes. We fulfil orders from Shopify stores and Amazon FBM from our Essex warehouse. When an order arrives, the team picks, packs and dispatches it." },
      { q: "How is my UK stock managed?", a: "Stock is tracked in Mintsoft WMS. Stock levels are monitored in real time and every inbound and outbound movement is recorded." },
      { q: "How are returns handled in UK ecommerce logistics?", a: "Returned items come back to the Essex warehouse, where they are checked and either put back into stock or set aside, as you instruct. Returns are quoted per item as part of your fulfilment proposal." },
    ],
    related: ["/en/ecommerce-fulfilment", "/en/shopify-fulfilment-uk", "/en/amazon-fulfilment-uk", "/en/pick-and-pack", "/en/uk-warehousing-pricing"],
  },
  {
    slug: "/en/pick-and-pack",
    tr: "/siparis-toplama-paketleme",
    kind: "service",
    serviceType: "Pick and pack",
    title: "Pick and Pack Services UK: Priced per Order",
    description:
      "Pick and pack services from our Essex 3PL warehouse: picking, packing, shipping labels, order checks, returns and Mintsoft stock sync, priced per order.",
    label: "Pick and Pack",
    h1: "Pick and Pack Services UK: Priced per Order",
    lead:
      "Pick and pack is the warehouse process of taking the right items off the shelf for an order (pick), packing them securely (pack) and preparing the parcel for dispatch. At LondraDepo, our Essex team picks, packs, labels and ships your online orders, with every movement updating stock in Mintsoft WMS.",
    facts: [
      "Priced per order, based on items per order and packaging",
      "Suitable for textiles, electronics accessories, homeware, cosmetics and similar goods",
      "Branded packaging can be supplied by the client",
    ],
    sections: [
      { type: "steps", h2: "The pick and pack process", items: ORDER_STEPS },
      {
        type: "cards",
        h2: "What the service covers",
        items: [
          { title: "Order picking", text: "Multi-item orders are picked line by line." },
          { title: "Packing", text: "Packaging is chosen to suit the product." },
          { title: "Shipping labels", text: "Labels with barcode and address are created and applied." },
          { title: "Order checks", text: "Order contents are verified before packing." },
          { title: "Returns processing", text: "Returned items are received, inspected and put back into stock." },
          { title: "Stock sync", text: "Every movement updates stock in Mintsoft WMS." },
        ],
      },
    ],
    faqs: [
      { q: "What is pick and pack?", a: "Pick and pack is the process of collecting the ordered items from warehouse shelves (pick) and then packing them ready for the carrier (pack)." },
      { q: "How does pick and pack work in the UK?", a: "Your stock is held in our Essex warehouse. When an order comes in it is passed to Mintsoft WMS; our team picks it, packs it in suitable packaging, creates a shipping label and dispatches it." },
      { q: "Who supplies the packaging?", a: "Contact us to discuss packaging options. Some clients send their own branded packaging to the warehouse." },
      { q: "How is pick and pack priced?", a: "Pricing depends on order volume, product type and packing requirements. Contact us on WhatsApp for a tailored quote." },
      { q: "Can you pick and pack wholesale as well as online orders?", a: "Yes. The same stock can be picked for parcel orders to online shoppers and for pallet or carton orders to wholesale and trade customers, so you do not split inventory between providers." },
    ],
    related: ["/en/shopify-fulfilment-uk", "/en/ecommerce-fulfilment", "/en/uk-ecommerce-logistics", "/en/uk-fulfilment", "/en/uk-warehousing-pricing"],
  },
  {
    slug: "/en/shopify-fulfilment-uk",
    tr: "/shopify-ingiltere-depo",
    kind: "service",
    serviceType: "Shopify fulfilment",
    modified: "2026-11-17",
    title: "Shopify Fulfillment UK: Shopify Fulfilment in Essex",
    description:
      "Shopify fulfillment UK: we store stock in Essex, pick, pack and ship Shopify orders to UK customers and handle returns. Pallets from £4.50 + VAT a week.",
    label: "Shopify Fulfilment UK",
    eyebrow: "Shopify fulfillment · UK warehouse",
    h1: "Shopify Fulfilment UK: Fulfillment for Shopify Stores",
    lead:
      "Shopify fulfilment in the UK means a third-party warehouse holds your stock and ships your Shopify orders to UK customers for you. LondraDepo does this from Rayleigh, Essex, near London: we receive and store your stock, pick and pack each order, dispatch it to the customer and process returns, so you can sell to the UK from any country without opening your own UK warehouse. Storage starts from £4.50 + VAT per pallet per week. " + NOT_PARTNER_SHOPIFY,
    facts: [
      "Warehouse: Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
      "Stock managed in Mintsoft WMS",
      "Pick, pack, dispatch and returns handled by our warehouse team",
      "Storage from £4.50 + VAT per pallet per week",
      "Shopify, Amazon and wholesale orders can be served from the same UK stock",
      "Order import and automation scope confirmed before quoting",
    ],
    sections: [
      {
        type: "cards",
        h2: "What does Shopify fulfilment in the UK include?",
        items: [
          { title: "Goods-in and storage", text: "Pallets or cartons are received, counted against your packing list and booked into Mintsoft WMS, then stored in Essex." },
          { title: "Pick and pack", text: "Each Shopify order is picked from stock and packed in packaging suited to the product." },
          { title: "UK dispatch", text: "Parcels are handed to UK carriers for delivery to your customers across Great Britain." },
          { title: "Returns", text: "Returned items are checked and either put back into stock or set aside, as you instruct." },
          { title: "Other channels", text: "The same stock can serve Amazon FBA prep, Amazon FBM and wholesale pallet orders, so you do not split inventory between providers." },
          { title: "Import support", text: "Freight and UK customs clearance are available through Arca Trade Group, which operates LondraDepo." },
        ],
      },
      {
        type: "steps",
        h2: "How Shopify fulfilment works with LondraDepo",
        items: [
          { title: "Send stock", text: "Ship your products to our Essex warehouse, palletised or as cartons." },
          { title: "Goods-in", text: "Items are counted, checked and booked into the WMS." },
          { title: "Order placed", text: "A UK customer orders from your Shopify store and the order reaches our team." },
          { title: "Picked", text: "The team picks the order from stock." },
          { title: "Packed", text: "The item is packed in suitable packaging." },
          { title: "Dispatched", text: "The order is delivered to your UK customer; returns come back to Essex." },
        ],
      },
      {
        type: "table",
        h2: "How much does Shopify fulfilment cost in the UK?",
        intro: "Storage is the one published rate. Everything else depends on your products and order profile, so it is quoted after we see your volumes.",
        head: ["Cost line", "How it is priced at LondraDepo"],
        rows: [
          ["Storage", "From £4.50 + VAT per pallet per week (10 pallets for 4 weeks start at £180 + VAT)"],
          ["Goods-in", "Quoted per delivery: pallets, cartons or container unloading"],
          ["Pick and pack", "Quoted per order and item, based on product size and packaging"],
          ["UK delivery", "Quoted by parcel size, weight and service level"],
          ["Returns", "Quoted per returned item"],
        ],
        note: "Share your monthly orders, SKU count, average items per order and product sizes for a volume-based quote.",
      },
      {
        type: "text",
        h2: "Planning for 100 or 200 orders a month",
        paras: [
          "A monthly volume of 100 or 200 orders does not set a fixed fulfilment price on its own. Product size, number of SKUs, average items per order, pallets or cartons in storage, packaging needs, return rate and delivery regions are assessed together.",
          "We plan goods-in, stock visibility, order import, pick and pack and UK delivery. The automation scope of the Shopify connection is verified before we quote; we do not promise an automatic connection or a specific delivery time in advance.",
        ],
      },
      {
        type: "text",
        h2: "Why fulfil Shopify orders from Essex?",
        paras: [
          "Rayleigh is 13 miles by road from DP World London Gateway, 16 miles from the Port of Tilbury and 37 miles from central London, with direct access to the A127 and M25. Imported stock reaches the warehouse quickly, and parcels go out on the UK carrier networks that serve London and the South East.",
          "UK shoppers buy online at scale: internet sales made up around 28% of all retail sales in Great Britain in 2026, according to the Office for National Statistics. Holding stock in the UK lets a Shopify store offer domestic delivery times and simple UK returns instead of shipping each order from abroad.",
        ],
      },
      {
        type: "table",
        h2: "UK fulfilment versus shipping Shopify orders from abroad",
        intro: "Many Shopify stores selling to the UK start by posting orders from their home country. Holding stock in a UK warehouse changes four things:",
        head: ["", "UK warehouse (LondraDepo)", "Shipping each order from abroad"],
        rows: [
          ["Customs", "Stock is imported in bulk and cleared once, through Arca Trade Group or your broker", "Every parcel crosses a border and needs customs paperwork"],
          ["Delivery to the customer", "Domestic UK parcel services from Essex", "International parcel services with longer transit"],
          ["Returns", "Returned to Essex, checked and restocked or set aside as you instruct", "Sent back across the border, or written off"],
          ["Other channels", "The same stock also serves Amazon FBA prep, FBM and wholesale orders", "Separate stock is usually needed for each channel"],
        ],
      },
      {
        type: "steps",
        h2: "How Shopify returns work with a UK warehouse",
        intro: "UK shoppers expect an easy domestic return. With stock in Essex, returns come back to us instead of crossing a border.",
        items: [
          { title: "Customer returns the parcel", text: "Your returns policy sends UK customers to our Rayleigh, Essex address." },
          { title: "Goods-in and check", text: "The parcel is opened, matched to the order and checked for condition." },
          { title: "Restock or set aside", text: "Resaleable items go back into available stock in Mintsoft WMS; damaged items are set aside as you instruct." },
          { title: "You refund in Shopify", text: "We report the outcome so you can refund or exchange the order in your Shopify admin." },
        ],
      },
      {
        type: "text",
        h2: "Selling to the EU as well? Keep UK and EU stock separate",
        paras: [
          "Since the UK left the EU single market, goods sent from Great Britain to EU customers are exports, with customs declarations, duty and VAT on the EU side. Most Shopify brands selling in both markets therefore hold UK stock for UK orders and separate EU stock for EU orders.",
          "LondraDepo handles the UK side from Essex. If you also sell into the EU, plan an EU warehouse for those orders rather than shipping every EU parcel from the UK.",
        ],
      },
      {
        type: "list",
        h2: "What to send us for a Shopify fulfilment quote",
        items: [
          "Monthly order volume, and how it changes in peak months",
          "Number of SKUs and the average number of items per order",
          "Product sizes and weights, and any fragile or special-packaging items",
          "How stock will arrive: pallets, cartons or a container, and from which country",
          "Where your customers are, and the delivery services you want to offer",
          "Expected return rate and what should happen to returned items",
        ],
        outro: "There is no fixed minimum: some clients start with a single trial pallet and scale up. We confirm the Shopify order import and integration scope before quoting.",
      },
      {
        type: "links",
        h2: "Ecommerce fulfilment in practice",
        items: [
          { href: "/en/case-studies/cruyff-uk-fulfilment", title: "Cruyff: UK fashion fulfilment", text: "A fashion brand moved UK online orders from the Netherlands to our Essex warehouse, with next-day and 2-day UK delivery options.", tag: "Case study" },
          { href: "/en/uk-storage-cost-calculator", title: "Storage cost calculator", text: "Estimate your pallet storage cost at £4.50 + VAT per pallet per week.", tag: "Free tool" },
          { href: "/en/amazon-fulfilment-uk", title: "Amazon fulfilment UK", text: "Serve Amazon FBA and FBM from the same UK stock as your Shopify store.", tag: "Service" },
        ],
      },
      {
        type: "sources",
        h2: "Sources",
        items: [
          { label: "Office for National Statistics: internet sales as a percentage of total retail sales (series J4MC)", href: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/timeseries/j4mc" },
        ],
      },
    ],
    faqs: [
      { q: "How are Shopify returns handled at a UK warehouse?", a: "UK customers send returns to LondraDepo's warehouse in Rayleigh, Essex. We match each return to its order, check the condition, put resaleable items back into stock in Mintsoft WMS and set damaged items aside, then report back so you can refund in Shopify." },
      { q: "Can I fulfil EU Shopify orders from a UK warehouse?", a: "You can, but each parcel from Great Britain to the EU is an export with customs paperwork, duty and VAT on the EU side. Most brands selling in both markets keep UK stock at a UK warehouse such as LondraDepo and separate EU stock in the EU." },
      { q: "What is Shopify fulfilment in the UK?", a: "It is a service where a UK warehouse stores your stock and picks, packs and ships your Shopify orders to UK customers. LondraDepo provides it from Rayleigh, Essex, near London, including returns handling." },
      { q: "How much does Shopify fulfilment cost in the UK?", a: "At LondraDepo, storage starts from £4.50 + VAT per pallet per week. Goods-in, pick and pack, delivery and returns are quoted separately based on your products and monthly order volume." },
      { q: "Can I find a UK warehouse for my Shopify store?", a: "Yes. LondraDepo offers stock storage and order fulfilment in Essex for businesses selling on Shopify. When an order comes in, our team picks, packs and ships it to your UK customer." },
      { q: "Is LondraDepo an official Shopify partner?", a: "No. LondraDepo is not an official Shopify partner. We provide fulfilment and storage support to businesses selling through Shopify." },
      { q: "Are Shopify orders processed automatically?", a: "We recommend discussing order import and integration options with us. We plan the operational process together and confirm the automation scope before quoting." },
      { q: "Can you fulfil Shopify and Amazon orders from the same stock?", a: "Yes. The same UK stock can serve Shopify orders, Amazon FBA prep or FBM orders and wholesale pallet orders, so you do not need separate warehouses for each channel." },
      { q: "Is there a minimum order volume for Shopify fulfilment?", a: "No. LondraDepo has no fixed minimum for Shopify fulfilment: some clients start with a single trial pallet in our Essex warehouse and scale up, with storage from £4.50 + VAT per pallet per week and fulfilment quoted on your order profile." },
      { q: "Why hold Shopify stock in the UK instead of shipping from abroad?", a: "With stock in LondraDepo's Essex warehouse, goods clear UK customs once in bulk, orders go out on domestic UK parcel services and returns come back to Essex, instead of every parcel crossing a border and needing its own customs paperwork." },
      { q: "My Shopify store is registered outside the UK. Can I sell to UK customers?", a: "Yes. You can sell to the UK with a store registered in another country. You will need to hold stock in a UK warehouse and meet the customs requirements for importing goods into the UK." },
    ],
    related: ["/en/ecommerce-fulfilment", "/en/pick-and-pack", "/en/uk-ecommerce-logistics", "/en/amazon-fulfilment-uk", "/en/uk-warehousing-pricing", "/en/case-studies/cruyff-uk-fulfilment"],
    cta: { h2: "Get a Shopify fulfilment quote", text: "Tell us your monthly orders, SKU count and product sizes, and we will price storage, pick and pack and UK delivery." },
  },
  {
    slug: "/en/amazon-seller-warehousing-uk",
    tr: "/amazon-ingiltere-depo",
    modified: "2026-11-10",
    kind: "service",
    serviceType: "Amazon FBM fulfilment",
    title: "Amazon FBM Fulfilment UK: Essex Seller Warehouse",
    description:
      "UK warehouse for Amazon sellers: FBM pick, pack and dispatch plus FBA prep from Essex, near Amazon LCY2 Tilbury. No fixed minimum; start with one pallet.",
    label: "Amazon Seller Warehousing",
    h1: "Amazon FBM Fulfilment: UK Warehouse for Amazon Sellers",
    lead:
      "If you sell on Amazon.co.uk with Fulfilled by Merchant (FBM), LondraDepo can act as your UK warehouse: we store your stock in Essex and pick, pack and ship each Amazon order to the customer. If you use Fulfilled by Amazon (FBA), we prepare and send your stock to Amazon instead. " + NOT_PARTNER_AMAZON,
    facts: [
      "FBM: stock in our warehouse, orders fulfilled by our team",
      "FBA: FNSKU labelling, packing and shipment preparation",
      "Amazon's delivery and seller performance rules still apply",
    ],
    sections: [
      {
        type: "table",
        h2: "FBM or FBA?",
        head: ["", "FBM – Fulfilled by Merchant", "FBA – Fulfilled by Amazon"],
        rows: [
          ["Where stock is held", "Your own or a third-party warehouse such as LondraDepo", "Amazon fulfilment centres"],
          ["Who fulfils orders", "You or your warehouse", "Amazon"],
          ["Storage costs", "Under your control", "Set by Amazon"],
          ["Restrictions", "Not subject to FBA inbound restrictions", "Amazon FBA prep and acceptance rules"],
          ["Benefits", "Control over stock and packaging", "Prime badge, Amazon network, returns handled by Amazon"],
        ],
      },
      {
        type: "steps",
        h2: "FBM fulfilment process",
        items: [
          { title: "Send stock", text: "Ship your products to our Essex warehouse." },
          { title: "Goods-in", text: "Items are counted, checked and booked into the WMS." },
          { title: "Amazon order", text: "A customer orders from your Amazon store." },
          { title: "Picked", text: "The team picks the order from stock." },
          { title: "Packed", text: "The item is packed in suitable packaging." },
          { title: "Dispatched", text: "The order is delivered to the UK customer." },
        ],
      },
      {
        type: "links",
        h2: "Amazon orders from our Essex warehouse in practice",
        items: [
          { href: "/en/case-studies/car-seat-cover-uk-warehousing", title: "Car seat covers: eBay, Amazon and dealer orders", text: "A manufacturer's eBay, Amazon and web orders are processed the same day from Essex, alongside B2B workshop supply.", tag: "Case study" },
          { href: "/en/amazon-uk-fulfilment-centres", title: "Amazon UK fulfilment centres", text: "Codes, locations and road distances from our warehouse.", tag: "Guide" },
          { href: "/en/about-us", title: "Who runs your operation", text: "Operations Manager Yusuf Barış's team, in English and Turkish.", tag: "Team" },
        ],
      },
      {
        type: "text",
        h2: "FBA prep versus FBM fulfilment",
        paras: [
          "With FBA, goods go into Amazon's fulfilment network. Prep tasks such as FNSKU labelling, packing and shipment preparation are planned around the product and Amazon's current acceptance requirements. LondraDepo quotes the prep scope and price per product.",
          "With FBM, goods can be stored in a third-party warehouse and we manage pick and pack and UK dispatch when an order arrives. Amazon's delivery and seller performance requirements still apply, and no specific outcome is guaranteed.",
          "For a quote, share SKUs and quantities, dimensions, labelling or packing needs, pallet count and whether you will use FBA or FBM. FBA prep is not free: storage, prep and dispatch are priced separately.",
        ],
      },
    ],
    faqs: [
      { q: "What is Amazon FBM?", a: "FBM (Fulfilled by Merchant) is the model in which the Amazon seller, or a third-party warehouse, holds the stock and ships each order. LondraDepo provides third-party warehousing for FBM sellers." },
      { q: "Why use LondraDepo for Amazon FBM?", a: "FBM requires stock to be held in the UK and orders to be dispatched quickly. We provide pick and pack and UK delivery coordination from Essex, so you can run FBM without your own warehouse." },
      { q: "Is LondraDepo an official Amazon partner for FBM orders?", a: "No. LondraDepo is not an official Amazon partner. We provide independent storage and fulfilment to businesses selling on Amazon with FBM." },
      { q: "Can I meet Amazon's FBM performance requirements?", a: "Amazon sets FBM delivery time and performance requirements. Fulfilling from a UK warehouse helps you meet UK delivery times, but the final performance assessment is made by Amazon." },
      { q: "Can the same stock serve Amazon FBM and my other channels?", a: "Yes. Stock held at LondraDepo can fulfil Amazon FBM orders, be prepared and sent into Amazon FBA, and serve Shopify or wholesale orders, all from one UK warehouse in Essex." },
    ],
    related: ["/en/blog/amazon-private-label-wholesale-uk", "/en/amazon-fulfilment-uk", "/en/amazon-prep-uk", "/en/amazon-uk-fulfilment-centres", "/en/uk-warehousing", "/en/blog/amazon-fba-vs-uk-fulfilment"],
  },
  {
    slug: "/en/uk-fulfilment",
    tr: "/ingiltere-fulfillment",
    modified: "2026-11-28",
    kind: "service",
    serviceType: "Fulfilment",
    title: "Fulfilment Services UK for Importing Brands",
    description:
      "Fulfilment services UK from Essex: order picking, branded packing, Amazon FBA prep, Shopify and Etsy orders, returns management and regular stock reports.",
    label: "UK Fulfilment",
    h1: "Fulfilment Services UK for Importing Brands",
    lead:
      "UK fulfilment means storing your stock in a UK warehouse and having each customer order picked, packed and shipped for you. LondraDepo provides fulfilment services in the UK from its Essex operation for brands that import into the UK, covering picking, packing, Amazon FBA prep, multichannel orders and returns.",
    facts: [
      "No fixed minimum stock requirement",
      "Shopify orders and Amazon FBM can be fulfilled from the same warehouse",
      "Amazon FBA prep is a separate process",
    ],
    sections: [
      {
        type: "cards",
        h2: "What our fulfilment covers",
        items: [
          { title: "Picking", text: "Every order is picked accurately from warehouse shelves." },
          { title: "Packing", text: "Products are packed to your brand standards." },
          { title: "Amazon FBA prep", text: "FBA-compliant labelling, preparation and dispatch to Amazon." },
          { title: "Shopify and Etsy orders", text: "Orders from your ecommerce platforms are brought into the fulfilment flow; the integration scope is confirmed with you." },
          { title: "Returns management", text: "UK returns are received, inspected and reported." },
          { title: "Stock tracking", text: "Stock levels are reported regularly and alerts can be set." },
        ],
      },
    ],
    faqs: [
      { q: "Can I manage Shopify and Amazon orders from one UK warehouse?", a: "Shopify orders and Amazon FBM shipments can be prepared from the same warehouse where the right integration and stock management are in place. Amazon FBA prep, labelling and dispatch to Amazon is a separate process. Suitability is confirmed against your products and operating needs." },
      { q: "What is UK fulfilment?", a: "Fulfilment is the process of picking, packing and shipping customer orders from a warehouse. We store your products in our UK warehouse, prepare orders and send them to your customers." },
      { q: "Do you support Amazon FBA?", a: "Yes. Through our Amazon prep service we make products FBA-compliant, label them and dispatch them to the Amazon fulfilment centre." },
      { q: "Is there a minimum stock level for fulfilment?", a: "There is no fixed minimum stock requirement. We offer flexible solutions based on your needs." },
      { q: "How is UK fulfilment priced?", a: "Storage starts from £4.50 + VAT per pallet per week. Goods-in, pick and pack, packaging, delivery and returns are quoted for your products, monthly orders and average items per order." },
    ],
    related: ["/en/3pl-uk", "/en/shopify-fulfilment-uk", "/en/blog/how-to-choose-a-uk-3pl", "/en/pallet-storage", "/en/amazon-prep-uk", "/en/uk-warehousing-benefits", "/en/blog/what-is-uk-fulfilment", "/en/corporate-gift-fulfilment-uk", "/en/switch-fulfilment-provider", "/en/fulfilment-for-small-businesses"],
  },
  {
    slug: "/en/pallet-storage",
    modified: "2026-12-10",
    tr: "/palet-depolama",
    kind: "service",
    serviceType: "Pallet storage",
    title: "Pallet Storage UK – From £4.50 per Pallet per Week",
    description:
      "Pallet storage in Essex near London from £4.50 + VAT per pallet per week: container and part-load receiving, secure storage, weekly reports and B2B dispatch.",
    label: "Pallet Storage",
    h1: "Pallet Storage UK: Essex Warehouse near London",
    lead:
      "LondraDepo offers pallet storage in the UK from Rayleigh, Essex, near London, from £4.50 + VAT per standard pallet per week. We receive container and part-load deliveries, store pallets in a locked, CCTV-monitored warehouse with controlled access, report stock movements and prepare pallets for B2B distribution.",
    facts: [
      "From £4.50 + VAT per standard pallet per week",
      "4 weeks, storage only: 5 pallets £90, 10 pallets £180, 20 pallets £360 (+ VAT)",
      "No fixed minimum number of pallets",
      "Weekly billing: store for as long as you need",
    ],
    sections: [
      {
        type: "cards",
        h2: "Pallet storage service",
        items: [
          { title: "Pallet receiving", text: "Containers and part loads are received into the warehouse." },
          { title: "Counting and checks", text: "Every pallet is counted and damaged goods are reported." },
          { title: "Secure storage", text: "Locked, CCTV-monitored warehouse space with controlled access." },
          { title: "Weekly reporting", text: "Stock levels and pallet movements are reported regularly." },
          { title: "Flexible duration", text: "Weekly billing lets you store for as long as you need." },
          { title: "Dispatch preparation", text: "Pallets are broken down by order and prepared for distribution." },
        ],
      },
      {
        type: "calculator",
        h2: "Pallet storage cost calculator",
        intro: "Enter pallets and weeks to see the storage-only cost at £4.50 + VAT per pallet per week. Pallet size, handling and delivery can change the final quote.",
      },
      {
        type: "text",
        h2: "Costs, acceptance and B2B dispatch",
        paras: [
          "Pallet size (Euro or UK pallet), height, weight, product type, stacking conditions and storage period can affect acceptance and pricing. For container or part-load deliveries, unloading, handling, counting and any re-palletising are assessed before the goods arrive.",
          "Goods-in, loading, unloading, distribution and customs coordination are not included in the base storage price. Distribution scope, delivery addresses and transport charges are confirmed separately.",
          "For a quote, share the number of pallets, dimensions, approximate weight, product type, expected storage weeks, how the goods will arrive and how often you will dispatch.",
        ],
      },
    ],
    faqs: [
      { q: "How do I get a quote for 10 pallets in the UK?", a: "Share the number of pallets, pallet dimensions and approximate weights, product type, storage duration, delivery location and any goods-in or distribution services you need. Pricing is set according to the scope of the operation." },
      { q: "How is UK pallet storage priced?", a: "Our standard pallet storage starts from £4.50 + VAT per pallet per week. Quotes may vary with pallet size, product characteristics and storage conditions. Handling, loading, unloading, re-palletising and customs coordination are assessed separately." },
      { q: "How much does it cost to store one pallet for a month in the UK?", a: "One standard pallet for four weeks starts from £18 + VAT for storage only, at £4.50 + VAT per pallet per week. Pallet size, product type, goods-in and delivery are assessed and quoted separately." },
      { q: "What is the minimum number of pallets?", a: "There is no fixed minimum. We work with everyone from small businesses to large-volume importers." },
      { q: "How are pallets kept secure?", a: "The warehouse is locked with controlled access. Every pallet is numbered and tracked in the stock system." },
      { q: "Can you store pallets short term?", a: "Yes. Pallet storage is charged weekly from £4.50 + VAT per pallet, so you can store for a few weeks or long term. Short stays such as cross-dock before delivery are also possible." },
      { q: "What does the weekly pallet storage price include?", a: "The rate from £4.50 + VAT per standard pallet per week covers storage only. Goods-in, container unloading, handling, pick and pack and delivery are quoted separately, based on your products and volumes." },
    ],
    related: ["/en/uk-warehousing-pricing", "/en/container-unloading", "/en/blog/uk-pallet-storage-costs", "/en/uk-fulfilment", "/en/essex-warehouse", "/en/industries/food-packaging", "/en/blog/uk-warehousing-guide", "/en/call-off-stock-uk", "/en/fulfilment-for-small-businesses", "/en/uk-storage-cost-calculator", "/en/cbm-pallet-calculator", "/en/blog/uk-pallet-storage-price-benchmark"],
  },
  {
    slug: "/en/amazon-prep-uk",
    tr: "/amazon-prep-uk",
    kind: "service",
    serviceType: "Amazon FBA prep",
    modified: "2026-11-28",
    title: "Amazon Prep Centre UK: FBA Prep in Essex, No Minimum",
    description:
      "Amazon FBA prep in Essex: FNSKU labelling, checks, packing and parcel or pallet delivery to Amazon UK, 16 miles from Amazon LCY2 Tilbury. No fixed minimum.",
    label: "Amazon Prep Centre UK",
    h1: "Amazon Prep Centre UK: FBA Prep Service in Essex",
    lead:
      "Amazon FBA prep is the labelling, packing and preparation work products need before Amazon will accept them into its fulfilment centres. LondraDepo does this from Essex: FNSKU labelling, compliance checks, packing, shipment plan support and delivery to the Amazon UK fulfilment centre Amazon assigns. " + NOT_PARTNER_AMAZON,
    facts: [
      "Priced per product, quantity and task – FBA prep is not free",
      "Typical UK market rate for standard prep: around £0.30–£0.60 per unit (indicative, not our quote)",
      "Usually 2–5 working days from completed prep to arrival at Amazon",
      "Focus on Amazon UK (amazon.co.uk); support available for Amazon EU marketplaces",
      "Amazon LCY2 Tilbury: ~16 miles by road; Amazon LCY1 London: ~32 miles",
      "No fixed minimum: start with a trial pallet or a few cartons",
      "Operations run by Yusuf Barış, Operations Manager, in English and Turkish",
    ],
    sections: [
      {
        type: "cards",
        h2: "What our Amazon prep covers",
        items: [
          { title: "FNSKU labelling", text: "We apply the FNSKU and barcode labels Amazon requires." },
          { title: "FBA compliance checks", text: "Products are checked against Amazon FBA requirements." },
          { title: "Packing and preparation", text: "Goods are prepared to Amazon's packaging and carton rules." },
          { title: "Shipment plans", text: "Support with creating shipment plans in Amazon Seller Central." },
          { title: "Delivery to Amazon", text: "Prepared goods are delivered to the assigned Amazon UK fulfilment centre." },
          { title: "Tracking and reporting", text: "Check-in at the Amazon fulfilment centre is followed up after dispatch." },
        ],
      },
      AMAZON_SHIPMENT_TYPES,
      AMAZON_PALLET_RULES,
      {
        type: "text",
        h2: "How we handle the Amazon leg from Essex",
        paras: [
          "We receive your stock, check it against the shipment plan, apply FNSKU and carton labels, and build pallets to Amazon's footprint, height and weight limits. Prepared cartons or pallets are then sent by parcel or pallet carrier to the fulfilment centre Amazon assigns, and we follow up check-in after dispatch.",
          "Stock does not all have to go to Amazon at once. You can keep the balance in our warehouse from £4.50 + VAT per pallet per week and send further batches as your Amazon inventory sells, which keeps slow-moving units out of Amazon's storage fees. If Amazon splits a shipment plan across several fulfilment centres, we label and send each part separately.",
        ],
      },
      {
        type: "links",
        h2: "Plan your Amazon shipment",
        items: [
          { href: "/en/amazon-uk-fulfilment-centres", title: "Amazon UK fulfilment centres", text: "Codes, towns and road distances from our warehouse, from LCY2 Tilbury to MAN1.", tag: "Guide" },
          { href: "/en/blog/amazon-fba-prep-checklist", title: "FBA prep checklist", text: "Every step before stock leaves for Amazon.", tag: "Checklist" },
          { href: "/en/container-arrival-planner", title: "Container arrival planner", text: "Dated plan from UK port to our warehouse, before prep starts.", tag: "Free tool" },
        ],
      },
      { type: "checklist", variant: "fba" },
      { type: "sources", h2: "Sources", items: AMAZON_SOURCES },
    ],
    faqs: [
      { q: "Is Amazon FBA prep free, and how is it priced?", a: "No. FNSKU labelling, product checks, polybagging, packing, carton and pallet preparation are charged according to need. Standard prep in the UK market is often around £0.30–£0.60 per unit; this is not a LondraDepo quote. We set the exact fee by product type, quantity and scope." },
      { q: "What is Amazon FBA prep?", a: "Amazon FBA prep covers the labelling, packing and preparation needed for your products to be accepted into an Amazon UK fulfilment centre." },
      { q: "How long does it take to get stock to Amazon UK?", a: "Once prep is complete in our Essex warehouse, products usually reach the Amazon fulfilment centre within 2–5 working days." },
      { q: "Which Amazon marketplaces do you serve?", a: "Our main focus is prep and dispatch for Amazon UK (amazon.co.uk). We also provide support for Amazon EU marketplaces." },
      { q: "Do you do FNSKU labelling?", a: "Yes. FNSKU and barcode labelling to Amazon's requirements is part of LondraDepo's Amazon prep service in Essex, along with covering old barcodes, protective packing and carton preparation before delivery to Amazon UK." },
      { q: "What pallet size and height does Amazon UK accept?", a: "Amazon Freight's UK guidance says most Amazon UK fulfilment centres accept the UK standard pallet (1200 × 1000 mm) and the Euro pallet (1200 × 800 mm), with height typically capped at 1.8 metres including the pallet and weight usually up to 1,000 kg. LondraDepo builds pallets to these limits in Essex." },
      { q: "Can you hold my stock and send it to Amazon in smaller batches?", a: "Yes. LondraDepo can store the balance of your stock in Essex from £4.50 + VAT per pallet per week and prepare further batches for Amazon as your inventory sells, so slow-moving units are not left in Amazon's storage." },
      { q: "Should I send stock to Amazon by parcel or by pallet?", a: "It depends on volume. A few cartons usually go as small parcel delivery (SPD); Amazon Freight describes less-than-truckload (LTL) as usually one to six pallets; larger regular loads can justify a full truck. We advise on the option for each shipment plan." },
    ],
    related: ["/en/blog/amazon-private-label-wholesale-uk", "/en/amazon-uk-fulfilment-centres", "/en/blog/amazon-fba-prep-checklist", "/en/blog/amazon-prep-uk-guide", "/en/amazon-seller-warehousing-uk", "/en/amazon-fulfilment-uk", "/en/essex-warehouse"],
  },
  {
    slug: "/en/storage-services",
    tr: "/depolama",
    modified: "2026-11-10",
    kind: "service",
    serviceType: "Storage",
    title: "UK Storage Services: Goods-in and Stock Control",
    description:
      "UK storage services: pallet and carton goods-in, real-time stock in Mintsoft WMS, FCL container unloading and short or long-term space in Essex.",
    label: "Storage Services",
    h1: "UK Storage Services: Goods-in, Stock Control and Capacity",
    lead:
      "Our UK storage service covers the technical side of holding stock: pallet and carton goods-in, FCL container unloading, real-time stock tracking in Mintsoft WMS and flexible short or long-term capacity at our Essex warehouse.",
    facts: [
      "Short-term and long-term storage",
      "Pallet and carton storage",
      "Real-time stock records in Mintsoft WMS",
      "Goods accepted from any supplier or country",
    ],
    sections: [
      {
        type: "cards",
        h2: "Storage service scope",
        items: [
          { title: "Short-term storage", text: "Flexible space for temporary or seasonal stock." },
          { title: "Long-term storage", text: "Secure space for permanent UK stock." },
          { title: "Pallet and carton storage", text: "Organised, secure storage for palletised and boxed goods." },
          { title: "Goods-in and counting", text: "Incoming goods are received and counted under controlled conditions." },
          { title: "Stock management", text: "Stock levels and movements are recorded in Mintsoft WMS." },
          { title: "Stock monitoring", text: "The status of your products in the warehouse is tracked systematically." },
        ],
      },
    ],
    faqs: [
      { q: "Is short-term storage possible?", a: "Yes. Storage is charged weekly from £4.50 + VAT per standard pallet, so both short stays of a few weeks and long-term storage are possible, as well as cross-dock for goods going straight on." },
      { q: "Do you accept pallets?", a: "Yes. LondraDepo accepts both palletised and carton goods, including FCL and LCL container deliveries. Loose cartons can be palletised and labelled at goods-in before being booked into Mintsoft WMS." },
      { q: "How is stock tracked?", a: "Stock levels and movements are recorded in Mintsoft warehouse management software (WMS) from the moment goods are booked in, so you can see what is on the shelf and receive regular stock reports." },
      { q: "Do you accept goods from overseas suppliers?", a: "Yes. We receive goods from any supplier or country at our Rayleigh warehouse. Freight and UK customs clearance can be arranged through Arca Trade Group, or your own forwarder can deliver." },
      { q: "How is storage charged?", a: "Standard pallet storage starts from £4.50 + VAT per pallet per week. Carton storage, goods-in, container unloading and handling are quoted for your products and volumes." },
    ],
    related: ["/en/uk-warehousing", "/en/pallet-storage", "/en/uk-warehousing-pricing", "/en/blog/what-is-a-uk-transit-warehouse", "/en/industries/food-packaging", "/en/blog/uk-warehousing-guide"],
  },
  {
    slug: "/en/uk-customs-clearance",
    tr: "/gumrukleme",
    kind: "service",
    serviceType: "Customs clearance",
    title: "UK Customs Clearance for Imports",
    description:
      "UK import customs clearance by Arca Trade Group's customs team: commodity code advice, arrival coordination and direct handover into our Essex warehouse.",
    label: "UK Customs Clearance",
    h1: "UK Customs Clearance for Imports",
    lead:
      "Customs clearance for goods imported into the UK is handled by the customs clearance team of Arca Trade Group, the company that operates LondraDepo. The team completes declarations on behalf of customers and advises on customs procedures, commodity codes and preferences. Once goods are cleared, they are delivered to our Essex warehouse, counted and booked into stock.",
    note:
      "Customs clearance is provided by Arca Trade Group and quoted separately from warehousing. LondraDepo is not an HMRC-authorised customs or bonded warehouse: goods are stored after clearance. You can also use your own customs broker.",
    sections: [
      {
        type: "cards",
        h2: "Scope of our customs support",
        items: [
          { title: "Import declarations", text: "Arca Trade Group's customs team completes import declarations on your behalf." },
          { title: "Commodity codes and preferences", text: "Advice on customs procedures, commodity codes and preferential origin." },
          { title: "Arrival coordination", text: "Coordination when your shipment arrives in the UK." },
          { title: "Customs to warehouse", text: "We manage the process until cleared goods are received into our warehouse." },
        ],
      },
    ],
    faqs: [
      { q: "Who handles the UK customs declaration?", a: "The customs clearance team of Arca Trade Group, the company that operates LondraDepo, completes declarations on behalf of customers. You can also work with your own customs broker and simply deliver cleared goods to our warehouse." },
      { q: "Can you clear goods shipped from abroad?", a: "Yes. Arca Trade Group clears goods shipped into the UK from Turkey, Europe and other countries, and can also arrange the sea, air, road or rail freight." },
      { q: "Is LondraDepo a bonded or customs warehouse?", a: "No. LondraDepo is not an HMRC-authorised customs warehouse. Goods are stored after they have been cleared for free circulation in the UK." },
      { q: "How are goods received after customs?", a: "Once clearance is complete, your goods are delivered to our warehouse address, counted and booked into the warehouse system." },
      { q: "Do I need a GB EORI number to clear goods into the UK?", a: "Yes. The importer needs an EORI number starting with GB to import goods into Great Britain. Arca Trade Group's customs team can lodge the declaration, but the importer remains responsible for duty and import VAT." },
    ],
    related: ["/en/blog/uk-import-documents", "/en/blog/uk-import-costs", "/en/uk-import-logistics", "/en/blog/uk-importing-guide", "/en/container-unloading", "/en/uk-warehousing", "/en/essex-warehouse", "/en/blog/bonded-warehouse-vs-duty-paid-storage", "/en/uk-warehouse-partner-for-freight-forwarders"],
  },
  {
    slug: "/en/cargo-handling",
    tr: "/ellecleme",
    kind: "service",
    serviceType: "Cargo handling",
    title: "Cargo Handling UK: Unloading, Repacking, Relabelling",
    description:
      "UK cargo handling in Essex: container and vehicle unloading, loading, pallet and carton handling, sorting, repacking, relabelling and shipment preparation.",
    label: "Cargo Handling",
    h1: "UK Cargo Handling Services",
    lead:
      "Cargo handling covers the physical work done with goods in the warehouse: unloading and loading vehicles, moving pallets and cartons, sorting, repacking, labelling or relabelling and getting shipments ready to go. LondraDepo provides these services at its Essex warehouse, priced by task, volume and scope.",
    sections: [
      {
        type: "cards",
        h2: "Handling services",
        items: [
          { title: "Vehicle unloading", text: "Orderly, controlled unloading of incoming vehicles and containers." },
          { title: "Vehicle loading", text: "Loading vehicles ready for dispatch." },
          { title: "Pallet handling", text: "Safe movement and placement of pallets within the warehouse." },
          { title: "Carton handling", text: "Receiving, counting and putting away cartons." },
          { title: "Goods-in checks", text: "Receiving and inspecting incoming goods." },
          { title: "Sorting", text: "Sorting goods by type, size or destination." },
          { title: "Repacking", text: "Repacking products when required." },
          { title: "Labelling and relabelling", text: "Labelling products to meet shipment requirements." },
          { title: "Shipment preparation", text: "Getting goods ready for dispatch." },
        ],
      },
    ],
    faqs: [
      { q: "Which tasks are included in cargo handling?", a: "Vehicle unloading and loading, pallet and carton handling, goods-in checks, sorting, repacking, labelling and shipment preparation." },
      { q: "Do you repack damaged or mislabelled goods?", a: "Yes. We renew damaged packaging, replace incorrect labels and repack goods to meet sales requirements." },
      { q: "Do you support handling for Amazon or Shopify orders?", a: "Yes. We carry out product preparation, labelling and shipment preparation for ecommerce platforms alongside our fulfilment operation." },
      { q: "How is handling priced?", a: "Pricing depends on the type of task, the volume of goods and the scope of the service. Contact us on WhatsApp for a quote for your operation." },
      { q: "Can you relabel goods before they are sent to customers or Amazon?", a: "Yes. Relabelling, repacking and sorting by SKU are part of cargo handling at the Essex warehouse, including preparing labelled stock before it is sent to UK customers or into Amazon FBA." },
    ],
    related: ["/en/container-unloading", "/en/uk-warehousing", "/en/pallet-storage", "/en/uk-distribution", "/en/corporate-gift-fulfilment-uk", "/en/uk-sample-distribution"],
  },
  {
    slug: "/en/uk-distribution",
    tr: "/nakliye-dagitim",
    kind: "service",
    serviceType: "UK distribution",
    title: "UK Distribution Services: Pallet & Parcel Delivery",
    description:
      "UK distribution from our Essex warehouse: collections, warehouse transfers, local delivery around London and Essex, and UK-wide pallet and parcel delivery.",
    label: "UK Distribution",
    h1: "UK Distribution Services: Collections, Pallet and Parcel Delivery",
    lead:
      "LondraDepo coordinates transport within the UK: collecting goods from other UK sites, moving stock between warehouses, local delivery around London and Essex, and UK-wide delivery to London, Birmingham, Manchester and beyond. There is no fixed minimum, from a single carton to full pallet loads.",
    sections: [
      {
        type: "cards",
        h2: "Distribution services",
        items: [
          { title: "Collections", text: "Collecting goods from another UK location and bringing them to our warehouse." },
          { title: "Warehouse transfers", text: "Transfers within and between warehouses." },
          { title: "Local distribution", text: "Local delivery around London and Essex." },
          { title: "UK-wide delivery", text: "Delivery coordination to every region of the UK." },
          { title: "Shipment preparation", text: "Getting goods ready for distribution." },
          { title: "Coordination", text: "End-to-end coordination of the transport process." },
        ],
      },
    ],
    faqs: [
      { q: "Can you collect goods from another UK location?", a: "Yes. We coordinate collections from other UK sites and delivery to our Essex warehouse. Contact us on WhatsApp for details." },
      { q: "Do you deliver to every part of the UK?", a: "Yes. From Essex we coordinate delivery to London, Birmingham, Manchester and the rest of the UK." },
      { q: "Is there a minimum shipment size?", a: "There is no fixed minimum. We coordinate everything from small parcels to large pallet shipments." },
      { q: "How is distribution priced?", a: "Pricing depends on shipment volume, distance and service scope. Message us on WhatsApp for a bespoke quote." },
      { q: "Do you offer pallet and parcel delivery?", a: "Yes. From Essex we coordinate pallet deliveries to wholesale and trade customers and parcel deliveries to online shoppers across the UK, including regular delivery programmes for repeat B2B customers." },
    ],
    related: ["/en/cargo-handling", "/en/uk-warehousing", "/en/essex-warehouse", "/en/industries/food-packaging", "/en/industries/automotive-parts", "/en/industries", "/en/call-off-stock-uk", "/en/bulk-shipping-uk-distribution", "/en/blog/uk-pallet-delivery-costs"],
  },
  {
    slug: "/en/ecommerce-fulfilment",
    tr: "/e-ticaret-fulfillment",
    modified: "2026-12-18",
    kind: "service",
    serviceType: "Ecommerce fulfilment",
    title: "Ecommerce Fulfilment UK: Essex 3PL Services",
    description:
      "Ecommerce fulfilment services UK from our Essex 3PL: Mintsoft WMS, pick and pack, labelling, UK dispatch and returns. Storage from £4.50 + VAT per pallet a week.",
    label: "Ecommerce Fulfilment",
    h1: "Ecommerce Fulfilment UK: From Order to Doorstep",
    lead:
      "Ecommerce fulfilment in the UK connects your online store to a physical UK warehouse. When an order arrives, LondraDepo's team in Rayleigh, Essex takes over: picking the products, packing them, labelling the parcel and dispatching it to your UK customer, with returns handled in the same operation. It suits UK brands outgrowing their own stockroom and overseas sellers who want stock in the UK instead of shipping every order from abroad.",
    facts: [
      "Warehouse in Rayleigh, Essex (SS6 7FY), about 40 minutes from east London",
      "Storage from £4.50 + VAT per pallet per week",
      "Stock and orders managed in Mintsoft WMS",
      "Shopify, Amazon FBM, your own website and other online channels",
      "No fixed minimum stock requirement",
      "Returns received and checked in the same warehouse",
    ],
    sections: [
      { type: "steps", h2: "How ecommerce fulfilment works, from order to delivery", items: ORDER_STEPS },
      {
        type: "cards",
        h2: "What our UK ecommerce fulfilment service covers",
        items: [
          { title: "Goods-in", text: "Pallets, cartons or containers are received in Essex, counted and booked into stock." },
          { title: "Order management", text: "Online orders flow into Mintsoft WMS so nothing is keyed in by hand." },
          { title: "Stock tracking", text: "Live stock levels per SKU, so you know what is available to sell." },
          { title: "Pick and pack", text: "Each order is picked from stock and packed for transit." },
          { title: "Shipping labels", text: "Carrier labels are created and applied to every parcel." },
          { title: "UK dispatch", text: "Completed orders are handed to carriers for delivery across the UK." },
          { title: "Returns", text: "Customer returns come back to Essex and are checked before restocking." },
        ],
      },
      {
        type: "list",
        h2: "Who our ecommerce fulfilment is for",
        items: [
          "Shopify and website brands that have outgrown packing orders themselves",
          "Amazon sellers fulfilling orders themselves (FBM) who want a UK warehouse to do it",
          "Overseas brands from Europe and Turkey that want UK stock instead of shipping each order from abroad",
          "Importers who already bring pallets or containers into the UK and want online orders served from the same stock",
          "Businesses selling to both online shoppers and trade customers from one stock pool",
        ],
      },
      {
        type: "table",
        h2: "Ecommerce fulfilment UK: own stockroom vs shipping from abroad vs a UK 3PL",
        head: ["", "Own stockroom", "Ship from abroad", "UK 3PL (LondraDepo)"],
        rows: [
          ["Delivery time to UK customers", "Depends on your team", "Longer, cross-border", "Domestic UK delivery from Essex"],
          ["Space and staff", "Yours to rent and hire", "Overseas warehouse", "Included in the service"],
          ["Returns", "Handled by you", "Sent back abroad or written off", "Returned to Essex and checked"],
          ["Scaling up for peaks", "Limited by space", "Limited by shipping cost", "More pallets and pickers as volume grows"],
        ],
      },
      {
        type: "text",
        h2: "How much does ecommerce fulfilment cost in the UK?",
        paras: [
          "Ecommerce fulfilment pricing has two parts. Storage at LondraDepo starts from £4.50 + VAT per pallet per week. Order handling (pick and pack, packaging, labels, delivery and returns) is quoted per order and per item, because it depends on your product size, how many items are in an average order and your monthly order volume.",
          "To get an accurate quote, share your products, average order size, expected monthly orders and the channels you sell on. You can also estimate storage costs with our pricing page before you ask for a quote.",
        ],
      },
      {
        type: "links",
        h2: "Related fulfilment services and guides",
        items: [
          { href: "/en/shopify-fulfilment-uk", title: "Shopify fulfilment UK", text: "Fulfilling Shopify orders from our Essex warehouse.", tag: "Service" },
          { href: "/en/amazon-fulfilment-uk", title: "Amazon fulfilment UK", text: "FBM order fulfilment and FBA prep for Amazon sellers.", tag: "Service" },
          { href: "/en/pick-and-pack", title: "Pick and pack", text: "How orders are picked, packed and labelled.", tag: "Service" },
          { href: "/en/uk-warehousing-pricing", title: "UK warehousing pricing", text: "Storage prices and what affects your quote.", tag: "Pricing" },
          { href: "/en/blog/how-to-choose-a-uk-3pl", title: "How to choose a UK 3PL", text: "Questions to ask before you pick a fulfilment partner.", tag: "Guide" },
          { href: "/en/switch-fulfilment-provider", title: "Switch fulfilment provider", text: "Moving your stock from another UK 3PL.", tag: "Guide" },
        ],
      },
    ],
    faqs: [
      { q: "What is ecommerce fulfilment?", a: "Ecommerce fulfilment is storing an online seller's stock in a warehouse and picking, packing and shipping each customer order, plus handling returns. At LondraDepo this is done from our warehouse in Rayleigh, Essex." },
      { q: "What does ecommerce fulfilment include?", a: "Goods-in, order management and stock tracking in Mintsoft WMS, pick and pack, shipping labels, packing, UK dispatch and returns handling." },
      { q: "Which sales channels can you fulfil?", a: "Orders from Shopify, Amazon FBM, your own website and other online platforms. The order import method is agreed with you before go-live." },
      { q: "How does ecommerce fulfilment work at LondraDepo?", a: "When an online order arrives, our team picks the items from stock in Mintsoft WMS, packs them, labels the parcel and hands it to a UK carrier. Returns come back to Essex and are checked before restocking." },
      { q: "How much does ecommerce fulfilment cost?", a: "Storage starts from £4.50 + VAT per pallet per week. Pick and pack, packaging, delivery and returns are quoted per order and item, based on your products and monthly order volume." },
      { q: "Is there a minimum order volume?", a: "There is no fixed minimum stock requirement. We look at your products and expected order volume when we prepare a quote." },
      { q: "Can overseas brands use a UK ecommerce fulfilment warehouse?", a: "Yes. Many brands from Europe and Turkey hold stock in our Essex warehouse so UK orders ship domestically instead of crossing a border. Imports can be cleared through our partner Arca Trade Group." },
      { q: "Do I need my own UK company for ecommerce fulfilment?", a: "Not necessarily. Many overseas sellers hold stock in a UK warehouse and sell to UK customers with their existing company and a GB EORI number. Take tax advice on the right structure for your business." },
      { q: "What is the difference between ecommerce fulfilment and a 3PL?", a: "A 3PL (third-party logistics provider) is the company; ecommerce fulfilment is one of the services it offers. LondraDepo is a UK 3PL that also provides pallet storage, container unloading and B2B distribution alongside ecommerce fulfilment." },
    ],
    related: ["/en/3pl-uk", "/en/pick-and-pack", "/en/uk-ecommerce-logistics", "/en/shopify-fulfilment-uk", "/en/uk-warehousing-pricing", "/en/blog/how-to-choose-a-uk-3pl", "/en/bulk-shipping-uk-distribution", "/en/uk-sample-distribution", "/en/switch-fulfilment-provider", "/en/fulfilment-for-small-businesses"],
  },
  {
    slug: "/en/amazon-fulfilment-uk",
    tr: "/amazon-fulfillment",
    modified: "2026-11-28",
    kind: "service",
    serviceType: "Amazon fulfilment",
    title: "Amazon Fulfilment Services UK: FBA & FBM from Essex",
    description:
      "Amazon fulfilment services in the UK: FBA prep, FBM order fulfilment, storage from £4.50 + VAT per pallet a week, Mintsoft WMS and customs via Arca. No minimum.",
    label: "Amazon Fulfilment UK",
    h1: "Amazon Fulfilment in the UK: FBA Prep or FBM?",
    lead:
      "Amazon sellers in the UK use one of two models: Fulfilled by Amazon (FBA), where Amazon stores and ships your stock, or Fulfilled by Merchant (FBM), where you or your warehouse ship each order. LondraDepo supports businesses selling on Amazon in the UK with stock storage, order handling, pick and pack, labelling and UK delivery from Essex. For sellers sending stock into Amazon's own network, our Amazon Prep UK service handles FNSKU labelling and FBA compliance. " + NOT_PARTNER_AMAZON,
    sections: [
      {
        type: "cards",
        h2: "Amazon fulfilment scope",
        items: [
          { title: "Stock storage", text: "Secure UK storage for your Amazon stock." },
          { title: "Order management", text: "Systematic handling of Amazon orders." },
          { title: "Pick and pack", text: "Picking and packing per order." },
          { title: "Labelling", text: "Product labelling to Amazon requirements." },
          { title: "Stock tracking", text: "Stock levels tracked in Mintsoft WMS." },
          { title: "UK delivery", text: "Dispatch of orders to UK customers." },
        ],
      },
      AMAZON_SHIPMENT_TYPES,
      {
        type: "links",
        h2: "Next steps for Amazon sellers",
        items: [
          { href: "/en/amazon-prep-uk", title: "Amazon FBA prep", text: "FNSKU labelling, packing and pallet rules for Amazon UK.", tag: "Service" },
          { href: "/en/amazon-uk-fulfilment-centres", title: "Amazon UK fulfilment centres", text: "Where Amazon's UK sites are and how far they are from us.", tag: "Guide" },
          { href: "/en/uk-customs-clearance", title: "UK customs clearance", text: "Import declarations and port collection through Arca Trade Group.", tag: "Service" },
        ],
      },
      { type: "sources", h2: "Sources", items: AMAZON_SOURCES },
    ],
    faqs: [
      { q: "Is LondraDepo an official Amazon partner?", a: "No. LondraDepo is not an official Amazon partner. We provide stock storage and fulfilment support to businesses selling on Amazon." },
      { q: "What do your Amazon fulfilment services include?", a: "Our Amazon fulfilment services cover receiving and storing your stock in Essex, FBA prep and planned deliveries into Amazon UK fulfilment centres, and FBM orders picked, packed and shipped straight to your customers. Stock is tracked in Mintsoft WMS. LondraDepo is an independent warehouse, not an official Amazon partner." },
      { q: "Do you also offer Amazon FBA prep?", a: "Yes. Our Amazon FBA prep service is described in detail on our Amazon Prep UK page." },
      { q: "What is the difference between Amazon FBA and FBM?", a: "With FBA, Amazon stores your stock and ships orders, so goods must be prepared to Amazon's rules first. With FBM, you or your warehouse ship each order. LondraDepo supports both: FBA prep in Essex and FBM fulfilment." },
      { q: "Can you send prepared stock into Amazon UK fulfilment centres?", a: "Yes. LondraDepo labels and packs your stock to Amazon's requirements in Essex and delivers it to the Amazon UK fulfilment centre assigned in your shipment plan." },
      { q: "Can I use FBA and FBM at the same time?", a: "Yes. You can keep part of your stock at LondraDepo for FBM and other channels and send prepared batches into Amazon FBA, so you are not dependent on a single fulfilment model." },
    ],
    related: ["/en/shopify-fulfilment-uk", "/en/amazon-prep-uk", "/en/amazon-seller-warehousing-uk", "/en/amazon-uk-fulfilment-centres", "/en/blog/amazon-fba-vs-uk-fulfilment"],
  },
  {
    slug: "/en/essex-warehouse",
    tr: "/essex-depo",
    kind: "service",
    serviceType: "Warehousing",
    title: "3PL Warehouse in Essex: Storage & Fulfilment",
    description:
      "Our Essex warehouse in Rayleigh (SS6 7FY): about 40 minutes to east London, 20–30 minutes to Tilbury and London Gateway. Storage from £4.50 + VAT.",
    label: "Essex Warehouse",
    h1: "Essex 3PL Warehouse near London: Storage, Fulfilment and Distribution",
    lead:
      "LondraDepo's warehouse is at Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. It is about 40 minutes from east London via the A127, 20–30 minutes from the ports of Tilbury and London Gateway and about 62 miles (roughly 1¼ hours) by road from Felixstowe, with a loading ramp and wide gate suitable for container unloading and palletised deliveries.",
    facts: [
      "~40 minutes to east London, ~1 hour to central London (A127)",
      "Roughly 1 to 1¼ hours by road to Felixstowe, the UK's largest container port",
      "~30 minutes to the Port of Tilbury (container and ro-ro services)",
      "Close to Amazon UK fulfilment centres at Tilbury and Dartford",
      "Direct receiving of FCL and LCL containers",
    ],
    sections: [
      { type: "distances" },
      {
        type: "text",
        h2: "Location and access",
        paras: [
          "The warehouse is on the Arterial Park industrial estate in Rayleigh. Its position on the A127 Arterial Road gives direct access to the M25 and London, and containers coming from Felixstowe can be delivered on route.",
          "Rayleigh is in the Rochford district of Essex, around 10 km from Southend-on-Sea. The site has a wide entrance and a loading ramp for trucks and container hauliers, suitable for FCL unloading and palletised goods.",
        ],
      },
      {
        type: "text",
        h2: "Warehousing and distribution from Essex",
        paras: [
          "Goods arrive by container from Felixstowe, London Gateway or Tilbury, or as pallets and part loads, and are counted, checked and booked into Mintsoft WMS on the day of delivery.",
          "From the same warehouse, stock goes out as ecommerce orders, Amazon FBA shipments or pallet deliveries to UK retailers and wholesalers, so storage, fulfilment and distribution sit with one Essex 3PL instead of several providers.",
        ],
      },
      {
        type: "cards",
        h2: "Services at the Essex warehouse",
        items: [
          { title: "Container receiving", text: "FCL and LCL shipments are received, unloaded and booked into stock." },
          { title: "Pallet storage", text: "Palletised and loose goods are stored in secure warehouse space." },
          { title: "Fulfilment", text: "Orders are prepared, packed and shipped to customers." },
          { title: "Amazon prep", text: "FBA-compliant preparation and dispatch to Amazon." },
          { title: "Customs clearance", text: "Import declarations and commodity code advice through Arca Trade Group." },
          { title: "Distribution", text: "UK-wide distribution through our carrier partners." },
        ],
      },
    ],
    faqs: [
      { q: "Where is the Essex warehouse?", a: "The LondraDepo warehouse is at Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, with direct access to the A127 and M25. It serves businesses importing into the UK and selling across Great Britain." },
      { q: "Is there a 3PL warehouse in Essex near London?", a: "Yes. LondraDepo is a third-party logistics (3PL) warehouse at Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY, about 40 minutes from east London. It provides goods-in, pallet storage, pick and pack, ecommerce fulfilment, Amazon prep and UK distribution from one site." },
      { q: "How far is the Essex warehouse from London?", a: "The warehouse is about 37 miles by road from central London and around 40 minutes from east London via the A127. It is not inside London, but it is well placed to serve London and the South East." },
      { q: "Which ports are closest to the Essex warehouse?", a: "DP World London Gateway is about 13 miles by road and the Port of Tilbury about 16 miles, both around 20 minutes by car. The Port of Felixstowe is about 62 miles away." },
      { q: "Can the Essex warehouse receive full containers?", a: "Yes. The warehouse receives 20ft, 40ft and 40ft high-cube FCL containers as well as LCL and palletised part loads. Each delivery is counted, checked for visible damage and booked into Mintsoft WMS." },
      { q: "How much does storage cost at the Essex warehouse?", a: "Standard pallet storage starts from £4.50 + VAT per pallet per week, so 10 pallets for 4 weeks start at £180 + VAT. Goods-in, handling, fulfilment and delivery are quoted for your operation." },
    ],
    related: ["/en/london-gateway-tilbury-warehousing", "/en/felixstowe-port-warehousing", "/en/locations/port-to-warehouse-logistics", "/en/container-unloading", "/en/uk-import-logistics", "/en/pallet-storage", "/en/uk-fulfilment", "/en/london-warehousing", "/en/uk-warehousing-benefits", "/en/about-us"],
  },
];
