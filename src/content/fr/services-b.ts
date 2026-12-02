import type { EnPage } from "../en/types";

/** French pages (wave 1, part B): fulfillment, e-commerce logistics, pick and pack, Amazon FBA prep. Translated from the English pages. */
const MODIFIED = "2026-12-02";

const NOT_PARTNER_SHOPIFY = "LondraDepo n'est pas un partenaire Shopify officiel. Nous assurons le stockage et le fulfillment pour les entreprises qui vendent via Shopify.";
const NOT_PARTNER_AMAZON = "LondraDepo n'est pas un partenaire Amazon officiel. Nous assurons un stockage et un fulfillment indépendants pour les entreprises qui vendent sur Amazon.";

const ORDER_STEPS = [
  { title: "Commande passée", text: "Un client commande sur votre boutique en ligne ou sur votre marketplace." },
  { title: "Transmise au WMS", text: "La commande est transmise à notre système de gestion d'entrepôt (Mintsoft)." },
  { title: "Prélevée", text: "L'équipe de l'entrepôt prélève les articles dans le stock." },
  { title: "Emballée", text: "Les articles sont emballés dans un conditionnement adapté au transport." },
  { title: "Étiquetée", text: "Une étiquette d'expédition est créée et apposée sur le colis." },
  { title: "Expédiée", text: "Le colis est remis au transporteur pour livraison au client." },
];

const AMAZON_SOURCES = [
  { label: "Amazon Freight (en anglais) : LTL vers les centres Amazon UK, liste de contrôle de l'expéditeur (déc. 2025)", href: "https://freight.amazon.co.uk/newsroom/uk-ltl-amazon-fcs-checklist" },
  { label: "Amazon Freight (en anglais) : préparation des palettes, dimensions, filmage et étiquettes (déc. 2025)", href: "https://freight.amazon.co.uk/newsroom/pallet-site-prep-dimensions-wrapping-labels-tail-lift-alternatives" },
];

export const frServicesB: EnPage[] = [
  {
    slug: "/fr/fulfillment-royaume-uni",
    kind: "service",
    serviceType: "Fulfillment",
    modified: MODIFIED,
    title: "Fulfillment au Royaume-Uni pour marques importées",
    description: "Fulfillment au Royaume-Uni depuis Essex : picking, emballage de marque, Amazon FBA prep, commandes Shopify, retours et stock Mintsoft WMS. Sans minimum.",
    label: "Fulfillment Royaume-Uni",
    eyebrow: "Fulfillment · Entrepôt au Royaume-Uni",
    h1: "Fulfillment au Royaume-Uni pour marques importées",
    lead: "Le fulfillment au Royaume-Uni consiste à stocker vos produits dans un entrepôt britannique, puis à faire prélever, emballer et expédier chaque commande client pour vous. LondraDepo, qui est exploité par Arca Trade Group, assure ce service depuis son entrepôt de Rayleigh, Essex, pour les marques qui importent au Royaume-Uni : picking, emballage, préparation Amazon FBA, commandes multicanaux et retours. Le stockage des palettes commence à 3,50 £ HT par palette et par semaine.",
    facts: [
      "Entrepôt : Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
      "Commandes Shopify, Amazon FBM et autres canaux depuis le même stock",
      "Stock géré dans Mintsoft WMS",
      "Préparation Amazon FBA comme processus distinct",
      "Stockage à partir de 3,50 £ HT par palette et par semaine",
      "Aucun minimum de stock fixe",
    ],
    sections: [
      {
        type: "cards",
        h2: "Ce que comprend notre fulfillment au Royaume-Uni",
        items: [
          { title: "Picking", text: "Chaque commande est prélevée avec précision dans les rayonnages." },
          { title: "Emballage", text: "Les produits sont emballés selon les standards de votre marque." },
          { title: "Amazon FBA prep", text: "Étiquetage conforme FBA, préparation et envoi vers Amazon." },
          { title: "Commandes Shopify et Etsy", text: "Les commandes de vos plateformes e-commerce entrent dans le flux de fulfillment ; le périmètre d'intégration est confirmé avec vous." },
          { title: "Gestion des retours", text: "Les retours britanniques sont réceptionnés, contrôlés et signalés." },
          { title: "Suivi du stock", text: "Les niveaux de stock sont communiqués régulièrement, et des alertes peuvent être configurées." },
        ],
      },
    ],
    faqs: [
      { q: "Puis-je gérer les commandes Shopify et Amazon depuis un seul entrepôt britannique ?", a: "Oui. Les commandes Shopify et les envois Amazon FBM peuvent être préparés depuis le même entrepôt, à condition que l'intégration et la gestion du stock soient correctement mises en place. La préparation Amazon FBA, c'est-à-dire l'étiquetage et l'envoi vers Amazon, est un processus distinct. L'adéquation est confirmée selon vos produits et votre organisation." },
      { q: "Qu'est-ce que le fulfillment au Royaume-Uni ?", a: "C'est le processus qui consiste à prélever, emballer et expédier les commandes clients depuis un entrepôt britannique. Nous stockons vos produits dans notre entrepôt de Rayleigh, Essex, préparons les commandes et les envoyons à vos clients." },
      { q: "Proposez-vous la préparation Amazon FBA ?", a: "Oui. Dans le cadre de notre service de préparation Amazon, nous rendons vos produits conformes aux exigences FBA, nous les étiquetons et nous les expédions vers le centre de traitement Amazon au Royaume-Uni. Le détail du service figure sur la page dédiée à la préparation Amazon FBA." },
      { q: "Existe-t-il un minimum de stock pour le fulfillment ?", a: "Non, il n'existe pas de minimum de stock fixe. Nous proposons des solutions flexibles, adaptées à vos besoins et à votre volume d'activité. Vous pouvez donc commencer avec une quantité limitée et développer votre activité au Royaume-Uni au fil de vos ventes." },
      { q: "Combien coûte le fulfillment au Royaume-Uni ?", a: "Le stockage commence à 3,50 £ HT par palette et par semaine. La réception des marchandises, le picking et l'emballage, les matériaux, la livraison et les retours sont chiffrés selon vos produits, votre volume de commandes mensuel et le nombre moyen d'articles par commande." },
    ],
    related: ["/fr/preparation-de-commandes", "/fr/logistique-ecommerce-royaume-uni", "/fr/preparation-amazon-fba-royaume-uni", "/fr/stockage-palettes-royaume-uni", "/fr/tarifs-entreposage-royaume-uni", "/fr/entrepot-royaume-uni"],
    quote: { label: "Demander un devis fulfillment", service: "fulfilment" },
    cta: { h2: "Obtenez un devis de fulfillment au Royaume-Uni", text: "Indiquez-nous vos produits, vos volumes mensuels et les canaux de vente concernés. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc." },
  },
  {
    slug: "/fr/logistique-ecommerce-royaume-uni",
    kind: "service",
    serviceType: "Logistique e-commerce",
    modified: MODIFIED,
    title: "Logistique e-commerce au Royaume-Uni, Essex",
    description: "Logistique e-commerce au Royaume-Uni depuis Essex : stockage, expédition et retours pour Shopify, Amazon FBM et autres canaux, stock dans Mintsoft WMS.",
    label: "Logistique e-commerce",
    eyebrow: "E-commerce · Royaume-Uni",
    h1: "Logistique e-commerce au Royaume-Uni : stock et retours",
    lead: "La logistique e-commerce au Royaume-Uni regroupe tout ce qui se passe après l'achat d'un client en ligne : stocker vos produits dans un entrepôt britannique, préparer et emballer la commande, l'étiqueter, la livrer et traiter les retours. LondraDepo, qui est exploité par Arca Trade Group, assure ce processus depuis son entrepôt de Rayleigh, Essex, pour Shopify, Amazon FBM et d'autres canaux en ligne.",
    facts: [
      "Canaux : Shopify, Amazon FBM, votre propre site et d'autres plateformes",
      "Stock géré dans Mintsoft WMS, avec les niveaux suivis en temps réel",
      "Retours traités dans le périmètre du service",
      "Entrepôt à Rayleigh, Essex, à environ 37 miles du centre de Londres",
    ],
    sections: [
      { type: "steps", h2: "Ce qui se passe quand une commande arrive", items: ORDER_STEPS },
      {
        type: "cards",
        h2: "Canaux de vente que nous prenons en charge",
        items: [
          { title: "Shopify", text: "Nous expédions les commandes britanniques de votre boutique Shopify. " + NOT_PARTNER_SHOPIFY },
          { title: "Amazon FBM", text: "Nous préparons les commandes Amazon en fulfillment marchand (FBM) depuis Essex. " + NOT_PARTNER_AMAZON },
          { title: "Autres canaux en ligne", text: "Commandes issues de votre propre site ou d'autres plateformes e-commerce." },
        ],
      },
    ],
    faqs: [
      { q: "Qu'est-ce que la logistique e-commerce au Royaume-Uni ?", a: "C'est l'ensemble du processus qui suit l'achat d'un client en ligne : stockage des produits dans un entrepôt britannique, préparation et emballage de la commande, étiquetage, livraison et traitement des retours. LondraDepo gère ce processus depuis son entrepôt d'Essex pour Shopify, Amazon FBM et d'autres canaux en ligne." },
      { q: "Quelle est la différence entre le fulfillment et la logistique ?", a: "La logistique couvre le déplacement et le stockage des marchandises. Le fulfillment couvre l'ensemble du parcours de la commande client : gestion du stock, préparation et emballage, étiquettes d'expédition et expédition." },
      { q: "Un même stock britannique peut-il servir Shopify, Amazon et d'autres canaux ?", a: "Oui. Nous préparons les commandes des boutiques Shopify et les commandes Amazon FBM depuis notre entrepôt d'Essex. À la réception d'une commande, l'équipe la prélève, l'emballe et l'expédie, quel que soit le canal d'origine." },
      { q: "Comment est géré mon stock britannique ?", a: "Le stock est suivi dans Mintsoft WMS. Les niveaux de stock sont surveillés en temps réel, et chaque entrée et sortie de marchandises est enregistrée. Vous disposez ainsi d'une vision claire de vos disponibilités au Royaume-Uni." },
      { q: "Comment les retours sont-ils traités en logistique e-commerce ?", a: "Les articles retournés reviennent dans notre entrepôt d'Essex, où ils sont contrôlés, puis remis en stock ou mis de côté selon vos instructions. Les retours sont chiffrés article par article dans votre proposition de fulfillment." },
    ],
    related: ["/fr/fulfillment-royaume-uni", "/fr/preparation-de-commandes", "/fr/preparation-amazon-fba-royaume-uni", "/fr/tarifs-entreposage-royaume-uni", "/fr/entrepot-royaume-uni", "/fr/calculateur-cout-stockage"],
    quote: { label: "Demander un devis e-commerce", service: "fulfilment" },
    cta: { h2: "Demandez un devis de logistique e-commerce", text: "Dites-nous ce que vous devez stocker et où se trouvent vos clients. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc." },
  },
  {
    slug: "/fr/preparation-de-commandes",
    kind: "service",
    serviceType: "Pick and pack",
    modified: MODIFIED,
    title: "Préparation de commandes au Royaume-Uni, Essex",
    description: "Préparation de commandes au Royaume-Uni depuis Essex (pick and pack) : prélèvement, emballage, étiquettes et retours, tarif établi par commande.",
    label: "Préparation de commandes",
    eyebrow: "Pick and pack · Essex",
    h1: "Préparation de commandes au Royaume-Uni : pick and pack",
    lead: "La préparation de commandes, ou pick and pack, est le processus d'entrepôt qui consiste à prélever les bons articles pour une commande (pick), à les emballer solidement (pack), puis à préparer le colis pour l'expédition. Chez LondraDepo, qui est exploité par Arca Trade Group, notre équipe d'Essex prélève, emballe, étiquette et expédie vos commandes en ligne, et chaque mouvement est mis à jour dans Mintsoft WMS. Le tarif est établi par commande.",
    facts: [
      "Tarif établi par commande, selon le nombre d'articles et l'emballage",
      "Adaptée aux textiles, accessoires électroniques, articles pour la maison, cosmétiques et produits similaires",
      "Emballage de marque possible, fourni par le client",
      "Stock mis à jour dans Mintsoft WMS à chaque mouvement",
      "Entrepôt à Rayleigh, Essex",
    ],
    sections: [
      { type: "steps", h2: "Le processus de préparation de commandes", items: ORDER_STEPS },
      {
        type: "cards",
        h2: "Ce que comprend la préparation de commandes",
        items: [
          { title: "Prélèvement des commandes", text: "Les commandes multi-articles sont prélevées ligne par ligne." },
          { title: "Emballage", text: "Le conditionnement est choisi selon le produit." },
          { title: "Étiquettes d'expédition", text: "Des étiquettes avec code-barres et adresse sont créées et apposées." },
          { title: "Contrôle des commandes", text: "Le contenu de chaque commande est vérifié avant l'emballage." },
          { title: "Traitement des retours", text: "Les articles retournés sont réceptionnés, contrôlés et remis en stock." },
          { title: "Synchronisation du stock", text: "Chaque mouvement met à jour le stock dans Mintsoft WMS." },
        ],
      },
    ],
    faqs: [
      { q: "Qu'est-ce que la préparation de commandes ?", a: "C'est le processus qui consiste à prélever les articles commandés sur les rayonnages de l'entrepôt (pick), puis à les emballer pour le transporteur (pack). Chez LondraDepo, la préparation de commandes comprend aussi l'étiquetage d'expédition et la mise à jour du stock." },
      { q: "Comment fonctionne le pick and pack au Royaume-Uni ?", a: "Votre stock est conservé dans notre entrepôt d'Essex. Dès qu'une commande arrive, elle est transmise à Mintsoft WMS. Notre équipe la prélève, l'emballe dans un conditionnement adapté, crée une étiquette d'expédition et expédie le colis." },
      { q: "Qui fournit les emballages ?", a: "Contactez-nous pour discuter des options d'emballage disponibles. Le conditionnement est choisi pour convenir au produit. Certains clients font livrer à l'entrepôt leurs propres emballages de marque, que nous utilisons ensuite pour leurs commandes." },
      { q: "Comment la préparation de commandes est-elle tarifée ?", a: "Le tarif dépend du volume de commandes, du type de produit et des exigences d'emballage. Il est établi par commande, en fonction du nombre d'articles et de l'emballage. Contactez-nous sur WhatsApp pour obtenir un devis personnalisé." },
      { q: "Pouvez-vous préparer à la fois des commandes de gros et des commandes en ligne ?", a: "Oui. Le même stock peut servir aux colis destinés aux acheteurs en ligne, ainsi qu'aux commandes palettes ou cartons destinées aux clients professionnels et grossistes. Vous n'avez donc pas à répartir votre inventaire entre plusieurs prestataires." },
    ],
    related: ["/fr/logistique-ecommerce-royaume-uni", "/fr/fulfillment-royaume-uni", "/fr/preparation-amazon-fba-royaume-uni", "/fr/tarifs-entreposage-royaume-uni", "/fr/calculateur-cout-stockage", "/fr/entrepot-royaume-uni"],
    quote: { label: "Demander un devis de préparation", service: "fulfilment" },
    cta: { h2: "Demandez un devis de préparation de commandes", text: "Indiquez le nombre de commandes par mois, le nombre moyen d'articles par commande et vos besoins d'emballage. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc." },
  },
  {
    slug: "/fr/preparation-amazon-fba-royaume-uni",
    kind: "service",
    serviceType: "Préparation Amazon FBA",
    modified: MODIFIED,
    title: "Préparation Amazon FBA au Royaume-Uni, sans minimum",
    description: "Préparation Amazon FBA au Royaume-Uni depuis Essex : étiquetage FNSKU, contrôles, emballage et livraison aux centres Amazon UK. Sans minimum fixe.",
    label: "Préparation Amazon FBA",
    eyebrow: "Amazon FBA prep · Essex",
    h1: "Préparation Amazon FBA au Royaume-Uni : prep center Essex",
    lead: "La préparation Amazon FBA désigne l'étiquetage, l'emballage et la préparation nécessaires avant qu'Amazon accepte vos produits dans ses centres de traitement. LondraDepo, qui est exploité par Arca Trade Group, réalise cette préparation depuis Essex : étiquetage FNSKU, contrôles de conformité, emballage, accompagnement pour le plan d'expédition et livraison au centre Amazon du Royaume-Uni attribué par Amazon. LondraDepo n'est pas un partenaire Amazon officiel.",
    facts: [
      "Tarif établi par produit, quantité et tâche : la préparation FBA n'est pas gratuite",
      "Repère de marché indicatif au Royaume-Uni : environ 0,30 à 0,60 £ par unité (indicatif, ce n'est pas un devis LondraDepo)",
      "Généralement 2 à 5 jours ouvrés entre la fin de la préparation et l'arrivée chez Amazon",
      "Axé sur Amazon UK (amazon.co.uk), avec un accompagnement pour les marketplaces Amazon UE",
      "Amazon LCY2 Tilbury : environ 16 miles par la route ; Amazon LCY1 Londres : environ 32 miles",
      "Aucun minimum fixe : démarrez avec une palette test ou quelques cartons",
    ],
    sections: [
      {
        type: "cards",
        h2: "Ce que couvre notre préparation Amazon FBA",
        items: [
          { title: "Étiquetage FNSKU", text: "Nous apposons les étiquettes FNSKU et code-barres exigées par Amazon." },
          { title: "Contrôles de conformité FBA", text: "Les produits sont vérifiés selon les exigences FBA d'Amazon." },
          { title: "Emballage et préparation", text: "Les marchandises sont préparées selon les règles d'emballage et de cartons d'Amazon." },
          { title: "Plans d'expédition", text: "Accompagnement pour la création des plans d'expédition dans Amazon Seller Central." },
          { title: "Livraison à Amazon", text: "Les marchandises préparées sont livrées au centre de traitement Amazon UK attribué." },
          { title: "Suivi et reporting", text: "Le check-in au centre Amazon est suivi après l'expédition." },
        ],
      },
      {
        type: "table",
        h2: "Colis, palette ou camion complet : comment envoyer votre stock à Amazon UK",
        intro: "Une fois le stock préparé à Essex, il part vers le centre de traitement indiqué dans votre plan d'expédition, selon l'une de ces trois options.",
        head: ["Option", "Ce que cela signifie", "Convient généralement à"],
        rows: [
          ["Small parcel delivery (SPD)", "Cartons étiquetés individuellement, envoyés par un transporteur de colis", "Quelques cartons ou un premier envoi test"],
          ["Less-than-truckload (LTL)", "Palettes partageant un camion avec les marchandises d'autres expéditeurs ; Amazon Freight indique qu'il s'agit généralement de une à six palettes", "Volumes palettisés réguliers et modestes"],
          ["Full truckload (FTL)", "Un camion dédié vers le centre de traitement", "Chargements qui remplissent régulièrement un camion, ou presque"],
        ],
        note: "Définitions LTL et FTL d'après les recommandations d'Amazon Freight pour le Royaume-Uni (décembre 2025). Amazon désigne le centre de traitement de destination dans le plan d'expédition.",
      },
      {
        type: "list",
        h2: "Règles de palettes Amazon UK à prévoir",
        intro: "Amazon Freight, dans ses recommandations pour le Royaume-Uni, précise les points suivants pour les livraisons de palettes vers les centres Amazon :",
        items: [
          "Format : la plupart des centres Amazon UK acceptent la palette britannique standard (1200 × 1000 mm) et la palette européenne (1200 × 800 mm) ; à confirmer auprès du centre concerné.",
          "Hauteur : généralement limitée à 1,8 mètre, base incluse.",
          "Poids : généralement jusqu'à 1 000 kg par palette, palette comprise.",
          "Étiquettes : chaque carton porte son étiquette d'expédition Amazon, et chaque palette une étiquette visible avec la référence d'expédition, idéalement sur deux côtés adjacents.",
          "Rendez-vous : la livraison est planifiée sur un créneau ; la charge, les étiquettes et les documents doivent correspondre à la réservation, sans quoi des frais de nouvelle livraison peuvent s'appliquer.",
        ],
        outro: "Les limites de poids et de taille des cartons sont fixées dans Amazon Seller Central et évoluent régulièrement. Nous vérifions vos cartons selon les exigences en vigueur avant tout départ de notre entrepôt.",
      },
      {
        type: "text",
        h2: "Comment nous gérons la partie Amazon depuis Essex",
        paras: [
          "Nous réceptionnons votre stock, le vérifions avec le plan d'expédition, apposons les étiquettes FNSKU et de cartons, et constituons les palettes aux limites de dimensions, de hauteur et de poids d'Amazon. Les cartons ou palettes préparés sont ensuite envoyés par transporteur colis ou palettes vers le centre de traitement attribué par Amazon, et nous assurons le suivi du check-in après l'expédition.",
          "Tout votre stock ne doit pas partir chez Amazon en une seule fois. Vous pouvez conserver le solde dans notre entrepôt à partir de 3,50 £ HT par palette et par semaine, et envoyer les lots suivants au fur et à mesure de la vente de votre stock Amazon, ce qui permet de ne pas payer de frais de stockage Amazon sur les unités à faible rotation. Si Amazon répartit un plan d'expédition entre plusieurs centres, nous étiquetons et envoyons chaque partie séparément.",
        ],
      },
      {
        type: "links",
        h2: "Préparer votre envoi Amazon",
        items: [
          { href: "/fr/planificateur-arrivee-conteneur", title: "Planificateur d'arrivée de conteneur", text: "Planning daté du port britannique à notre entrepôt, avant le début de la préparation.", tag: "Outil gratuit" },
          { href: "/fr/fulfillment-royaume-uni", title: "Fulfillment au Royaume-Uni", text: "Préparation, expédition et retours pour vos commandes Amazon FBM et d'autres canaux.", tag: "Service" },
          { href: "/fr/stockage-palettes-royaume-uni", title: "Stockage de palettes au Royaume-Uni", text: "Conservez le solde de votre stock à Essex et envoyez les lots au fil des ventes.", tag: "Service" },
        ],
      },
      { type: "sources", h2: "Sources", items: AMAZON_SOURCES },
    ],
    faqs: [
      { q: "La préparation Amazon FBA est-elle gratuite, et comment est-elle tarifée ?", a: "Non. L'étiquetage FNSKU, les contrôles produits, le polybagging, l'emballage, ainsi que la préparation des cartons et des palettes, sont facturés selon les besoins. Au Royaume-Uni, la préparation standard se situe souvent entre 0,30 et 0,60 £ par unité. Il s'agit d'un repère indicatif et non d'un devis LondraDepo : nous fixons le tarif exact selon le type de produit, la quantité et le périmètre." },
      { q: "Combien de temps faut-il pour envoyer du stock à Amazon UK ?", a: "Une fois la préparation terminée dans notre entrepôt d'Essex, les produits arrivent généralement au centre de traitement Amazon en 2 à 5 jours ouvrés. Ce délai ne comprend pas la préparation elle-même, qui dépend du volume et des tâches demandées." },
      { q: "Quelles places de marché Amazon desservez-vous ?", a: "Notre principal domaine d'intervention est la préparation et l'expédition pour Amazon UK (amazon.co.uk). Nous assurons aussi un accompagnement pour les marketplaces Amazon de l'Union européenne, depuis notre entrepôt d'Essex, et vous pouvez nous écrire en français ou en anglais." },
      { q: "Faites-vous l'étiquetage FNSKU ?", a: "Oui. L'étiquetage FNSKU et code-barres conforme aux exigences d'Amazon fait partie de notre service de préparation Amazon à Essex. Il s'accompagne de la couverture des anciens codes-barres, de l'emballage de protection et de la préparation des cartons avant la livraison à Amazon UK." },
      { q: "Quelles dimensions et quelle hauteur de palette Amazon UK accepte-t-il ?", a: "Les recommandations d'Amazon Freight pour le Royaume-Uni indiquent que la plupart des centres Amazon acceptent la palette britannique standard (1200 × 1000 mm) et la palette européenne (1200 × 800 mm). La hauteur est généralement limitée à 1,8 mètre, palette comprise, et le poids à environ 1 000 kg. Nous constituons nos palettes selon ces limites à Essex." },
      { q: "Pouvez-vous conserver mon stock et l'envoyer à Amazon par petits lots ?", a: "Oui. Nous pouvons conserver le solde de votre stock à Essex, à partir de 3,50 £ HT par palette et par semaine, et préparer les lots suivants au fur et à mesure de vos ventes. Vos unités à faible rotation ne restent ainsi pas dans les entrepôts Amazon." },
      { q: "Dois-je envoyer mon stock à Amazon par colis ou par palette ?", a: "Cela dépend du volume. Quelques cartons partent généralement en small parcel delivery (SPD). Amazon Freight décrit le LTL comme un envoi de généralement une à six palettes ; des envois réguliers plus importants peuvent justifier un camion complet. Nous vous conseillons sur l'option adaptée à chaque plan d'expédition." },
    ],
    related: ["/fr/fulfillment-royaume-uni", "/fr/preparation-de-commandes", "/fr/stockage-palettes-royaume-uni", "/fr/entrepot-royaume-uni", "/fr/calculateur-cbm-palettes", "/fr/planificateur-arrivee-conteneur", "/fr/tarifs-entreposage-royaume-uni"],
    quote: { label: "Demander un devis Amazon FBA", service: "amazon-prep" },
    cta: { h2: "Demandez un devis de préparation Amazon FBA", text: "Indiquez-nous les références, les quantités et la date d'envoi prévue vers Amazon UK. Nous établissons le tarif par produit, quantité et tâche. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc." },
  },
];
