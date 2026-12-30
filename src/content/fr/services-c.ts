import type { EnPage } from "../en/types";
import { teamQuote } from "@/content/quotes";

/** French service pages (wave 2, part C): UK import logistics, customs clearance, container unloading, cargo handling. Translated from the English pages in src/content/en/growth.ts and services.ts. */
const MODIFIED = "2026-12-02";

export const frServicesC: EnPage[] = [
  {
    slug: "/fr/logistique-import-royaume-uni",
    modified: MODIFIED,
    kind: "service",
    serviceType: "Logistique import",
    title: "Logistique import Royaume-Uni : fret et entrepôt",
    description:
      "Logistique import Royaume-Uni : fret mer, air, route et rail, dédouanement, puis déchargement et stockage à Rayleigh, Essex. Palettes dès 4,50 £ HT/semaine.",
    label: "Logistique import",
    eyebrow: "Pour importateurs, fabricants et distributeurs",
    h1: "Logistique import Royaume-Uni : du fournisseur au client",
    lead:
      "Les entreprises étrangères peuvent importer au Royaume-Uni via un seul groupe. Arca Trade Group, membre de la BIFA, organise le fret maritime, aérien, routier ou ferroviaire et réalise la déclaration douanière britannique. LondraDepo, sa marque d'entreposage, réceptionne les marchandises à Rayleigh, Essex, les stocke, prépare les commandes et les distribue dans tout le Royaume-Uni. Le stockage des palettes commence à 4,50 £ HT par semaine.",
    facts: [
      "Fret : maritime, aérien, routier (groupage et complet entre l'Europe et le Royaume-Uni) et ferroviaire depuis l'Extrême-Orient et l'Europe",
      "Déclarations douanières réalisées pour votre compte par l'équipe douane d'Arca Trade Group",
      "Conteneurs FCL et LCL reçus à Unit 19 Arterial Park, Rayleigh SS6 7FY",
      "Stockage de palettes dès 4,50 £ HT par palette et par semaine",
      "Environ 30 minutes du port de Tilbury et environ 1 à 1 h 15 par la route depuis Felixstowe",
      "Entrepôt non sous douane : les marchandises sont stockées après dédouanement",
    ],
    sections: [
      {
        type: "steps",
        h2: "Comment se déroule un import au Royaume-Uni avec nous",
        items: [
          { title: "Planifier l'envoi", text: "Indiquez-nous le produit, l'origine, les volumes et les Incoterms. Nous confirmons l'itinéraire, les documents nécessaires et le mode d'arrivée des marchandises (palettisées ou en vrac)." },
          { title: "Fret", text: "Arca Trade Group réserve le fret maritime, aérien, routier ou ferroviaire, ou votre propre transitaire expédie directement à notre adresse d'entrepôt." },
          { title: "Dédouanement", text: "L'équipe douane d'Arca Trade Group dépose la déclaration d'importation et conseille sur les codes tarifaires et l'origine préférentielle." },
          { title: "Livraison et déchargement", text: "Les marchandises sont livrées à Rayleigh, déchargées, comptées, contrôlées pour détecter les dégâts visibles et enregistrées dans Mintsoft WMS." },
          { title: "Stockage et suivi des stocks", text: "Le stock est conservé sur palettes ou en rayonnage, avec des fiches de stock à jour et des rapports réguliers." },
          { title: "Commandes et distribution", text: "Nous préparons les commandes B2B et e-commerce et expédions palettes et colis dans tout le Royaume-Uni." },
        ],
      },
      {
        type: "table",
        h2: "Qui fait quoi dans l'import au Royaume-Uni",
        head: ["Tâche", "Responsable", "Précisions"],
        rows: [
          ["Fret international", "Arca Trade Group ou votre transitaire", "Chiffré séparément de l'entreposage"],
          ["Déclaration d'importation au Royaume-Uni", "Équipe douane d'Arca Trade Group ou votre commissionnaire en douane", "Conseil sur le code tarifaire et l'origine disponible"],
          ["Importateur d'enregistrement, numéro GB EORI, droits et TVA à l'importation", "L'importateur (en général vous)", "LondraDepo ne devient pas automatiquement importateur d'enregistrement"],
          ["Conformité du produit et étiquetage", "L'importateur ou le propriétaire de la marque", "Nous pouvons vous donner des indications opérationnelles sur l'étiquetage au Royaume-Uni"],
          ["Déchargement, stockage, fulfillment, distribution au Royaume-Uni", "LondraDepo", "Stockage dès 4,50 £ HT par palette et par semaine"],
        ],
      },
      {
        type: "list",
        h2: "Ce qu'il faut préparer avant votre premier envoi au Royaume-Uni",
        items: [
          "Un numéro GB EORI pour l'entreprise qui agira en tant qu'importateur",
          "Les codes tarifaires de chaque gamme de produits",
          "La facture commerciale et la liste de colisage",
          "Le document de transport (connaissement, CMR ou lettre de transport aérien)",
          "Une preuve d'origine si vous souhaitez bénéficier d'un tarif préférentiel",
          "Les certificats ou marquages de produit exigés au Royaume-Uni (par exemple UKCA ou CE, selon le cas)",
        ],
        outro:
          "Si votre entreprise est immatriculée à la TVA au Royaume-Uni, demandez à votre comptable si la comptabilisation différée de la TVA vous convient. Les droits et la TVA à l'importation sont distincts des frais d'entreposage.",
      },
    ],
    faqs: [
      {
        q: "Une entreprise étrangère peut-elle importer au Royaume-Uni sans bureau sur place ?",
        a: "Oui. De nombreuses entreprises étrangères importent au Royaume-Uni avec un numéro GB EORI et un partenaire d'entreposage britannique. Le bon montage pour l'importateur d'enregistrement dépend de votre modèle de vente : demandez conseil à un professionnel avant le premier envoi.",
      },
      {
        q: "Pouvez-vous organiser le fret depuis la Turquie, l'Europe ou l'Extrême-Orient ?",
        a: "Oui. Arca Trade Group, la société qui exploite LondraDepo, assure le fret maritime et aérien dans le monde entier, le transport routier entre le Royaume-Uni et l'Europe, et le fret ferroviaire depuis l'Extrême-Orient et l'Europe vers le Royaume-Uni.",
      },
      {
        q: "Gérez-vous aussi la logistique d'export depuis le Royaume-Uni ?",
        a: "Notre activité porte sur les marchandises entrant au Royaume-Uni. Arca Trade Group arrange le fret maritime, aérien, routier et ferroviaire ainsi que le dédouanement, et chiffre séparément le transport pour l'import comme pour l'export. L'entrepôt de l'Essex assure le stockage, le fulfillment et la distribution côté Royaume-Uni.",
      },
      {
        q: "Qui réalise la déclaration douanière britannique ?",
        a: "L'équipe de dédouanement d'Arca Trade Group établit les déclarations pour ses clients. Vous pouvez aussi travailler avec votre propre commissionnaire en douane et nous livrer les marchandises une fois dédouanées.",
      },
      {
        q: "LondraDepo est-il l'importateur d'enregistrement ?",
        a: "Non, pas par défaut. Utiliser notre entrepôt ou le service douane de notre groupe ne fait pas de LondraDepo ou d'Arca Trade Group l'importateur d'enregistrement. Les droits et la TVA à l'importation restent à la charge de l'importateur.",
      },
      {
        q: "Votre entrepôt est-il un entrepôt sous douane ?",
        a: "Non. LondraDepo n'est pas un entrepôt sous douane agréé par HMRC. Les marchandises sont stockées après avoir été dédouanées pour la libre circulation.",
      },
    ],
    related: [
      "/fr/dedouanement-royaume-uni",
      "/fr/dechargement-conteneur-royaume-uni",
      "/fr/logistique-port-entrepot-royaume-uni",
      "/fr/entrepot-london-gateway-tilbury",
      "/fr/entrepot-felixstowe",
      "/fr/stockage-palettes-royaume-uni",
      "/fr/planificateur-arrivee-conteneur",
      "/fr/implantation-marche-britannique",
    ],
    quote: { label: "Demander un devis d'import", service: "freight-customs" },
    cta: {
      h2: "Planifiez votre prochain import au Royaume-Uni",
      text: "Indiquez-nous le produit, l'origine, les volumes et la manière dont les marchandises arriveront. Nous chiffrons le fret, le dédouanement, le déchargement et le stockage ensemble ou séparément. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    },
  },
  {
    slug: "/fr/dedouanement-royaume-uni",
    modified: MODIFIED,
    kind: "service",
    serviceType: "Dédouanement",
    title: "Dédouanement Royaume-Uni pour vos importations",
    description:
      "Dédouanement Royaume-Uni par l'équipe douane d'Arca Trade Group : déclarations, codes tarifaires, origine préférentielle, livraison à notre entrepôt Essex.",
    label: "Dédouanement Royaume-Uni",
    h1: "Dédouanement Royaume-Uni pour vos importations",
    lead:
      "Le dédouanement des marchandises importées au Royaume-Uni est assuré par l'équipe douane d'Arca Trade Group, la société qui exploite LondraDepo. L'équipe établit les déclarations pour le compte de ses clients et conseille sur les procédures douanières, les codes tarifaires et les préférences. Une fois les marchandises dédouanées, elles sont livrées à notre entrepôt de Rayleigh, Essex, comptées et enregistrées en stock.",
    note:
      "Le dédouanement est assuré par Arca Trade Group et chiffré séparément de l'entreposage. LondraDepo n'est pas un entrepôt sous douane ni un entrepôt sous douane agréé par HMRC : les marchandises sont stockées après dédouanement. Vous pouvez aussi utiliser votre propre commissionnaire en douane.",
    sections: [
      {
        type: "cards",
        h2: "Périmètre de notre accompagnement douanier",
        items: [
          { title: "Déclarations d'importation", text: "L'équipe douane d'Arca Trade Group établit les déclarations d'importation pour votre compte." },
          { title: "Codes tarifaires et préférences", text: "Conseil sur les procédures douanières, les codes tarifaires et l'origine préférentielle." },
          { title: "Coordination à l'arrivée", text: "Coordination lorsque votre envoi arrive au Royaume-Uni." },
          { title: "Du dédouanement à l'entrepôt", text: "Nous suivons le processus jusqu'à la réception des marchandises dédouanées dans notre entrepôt." },
        ],
      },
    ],
    faqs: [
      {
        q: "Qui s'occupe de la déclaration douanière au Royaume-Uni ?",
        a: "L'équipe de dédouanement d'Arca Trade Group, la société qui exploite LondraDepo, établit les déclarations pour le compte de ses clients. Vous pouvez aussi travailler avec votre propre commissionnaire en douane et nous livrer les marchandises une fois dédouanées.",
      },
      {
        q: "Pouvez-vous dédouaner des marchandises expédiées depuis l'étranger ?",
        a: "Oui. Arca Trade Group dédouane des marchandises entrant au Royaume-Uni depuis la Turquie, l'Europe et d'autres pays, et peut aussi organiser le fret maritime, aérien, routier ou ferroviaire.",
      },
      {
        q: "LondraDepo peut-il stocker des marchandises sous douane ?",
        a: "Non. LondraDepo n'est pas un entrepôt sous douane agréé par HMRC. Les marchandises sont stockées après avoir été dédouanées pour la libre circulation au Royaume-Uni.",
      },
      {
        q: "Comment les marchandises sont-elles réceptionnées après le dédouanement ?",
        a: "Une fois le dédouanement terminé, vos marchandises sont livrées à notre adresse d'entrepôt, comptées et enregistrées dans le système de gestion de l'entrepôt.",
      },
      {
        q: "Ai-je besoin d'un numéro GB EORI pour dédouaner des marchandises au Royaume-Uni ?",
        a: "Oui. L'importateur a besoin d'un numéro EORI commençant par GB pour importer des marchandises en Grande-Bretagne. L'équipe douane d'Arca Trade Group peut déposer la déclaration, mais l'importateur reste responsable des droits et de la TVA à l'importation.",
      },
    ],
    related: [
      "/fr/logistique-import-royaume-uni",
      "/fr/dechargement-conteneur-royaume-uni",
      "/fr/entrepot-essex",
      "/fr/entrepot-royaume-uni",
      "/fr/implantation-marche-britannique",
      "/fr/demande-de-devis",
    ],
    quote: { label: "Demander un devis de dédouanement", service: "freight-customs" },
    cta: {
      h2: "Demandez un devis de dédouanement",
      text: "Indiquez-nous le produit, le pays d'origine et les documents dont vous disposez. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    },
  },
  {
    slug: "/fr/dechargement-conteneur-royaume-uni",
    modified: MODIFIED,
    kind: "service",
    serviceType: "Déchargement de conteneurs",
    title: "Déchargement conteneur Royaume-Uni, FCL et LCL",
    description:
      "Déchargement conteneur Royaume-Uni à Rayleigh, Essex : 20 pieds, 40 pieds, 40 pieds high cube, FCL et LCL, comptage et WMS. Stockage dès 4,50 £ HT/palette.",
    label: "Déchargement conteneur",
    eyebrow: "Essex · près des routes de Tilbury, London Gateway et Felixstowe",
    h1: "Déchargement conteneur Royaume-Uni (FCL et LCL), Essex",
    lead:
      "LondraDepo décharge les livraisons FCL et LCL à Unit 19 Arterial Park, Rayleigh, Essex, y compris les conteneurs 20 pieds, 40 pieds et 40 pieds high cube. Chaque livraison est comptée, contrôlée pour détecter les dégâts visibles, repalettisée ou étiquetée si nécessaire, puis enregistrée dans Mintsoft WMS. Les marchandises sont ensuite stockées ou préparées pour la distribution au Royaume-Uni.",
    facts: [
      "Réception FCL et LCL ; volumes en 40 pieds high cube traités chaque mois pour un client alimentaire",
      "Quai de chargement et portail large pour les camions et les transporteurs de conteneurs",
      "Comptage, photos des dégâts et rapports d'écart",
      "Repalettisation, étiquetage et tri par référence (SKU)",
      "Stockage dès 4,50 £ HT par palette et par semaine, ou cross-dock pour une livraison immédiate",
    ],
    sections: [
      {
        type: "steps",
        h2: "Comment se déroule le déchargement d'un conteneur",
        items: [
          { title: "Pré-annonce", text: "Envoyez le numéro de conteneur, la date d'arrivée prévue, la liste de colisage et précisez si les marchandises sont palettisées ou chargées en vrac, avec le nombre de cartons par référence." },
          { title: "Réservation", text: "Nous convenons du créneau de livraison. Le transport depuis le port peut être organisé par Arca Trade Group ou par votre transitaire." },
          { title: "Déchargement", text: "Le conteneur est déchargé dans notre entrepôt de Rayleigh." },
          { title: "Comptage et contrôle", text: "Les cartons et les palettes sont comptés par rapport à la liste de colisage ; les dégâts visibles sont photographiés et signalés." },
          { title: "Préparation", text: "Les cartons en vrac sont palettisés, les palettes étiquetées et le stock trié par référence si nécessaire." },
          { title: "Mise en stock ou expédition", text: "Le stock est enregistré dans Mintsoft WMS puis stocké, ou envoyé à vos clients ou à Amazon." },
        ],
      },
      teamQuote("yusufGoodsIn"),
      {
        type: "table",
        h2: "Ce qui influence le devis de déchargement",
        head: ["Facteur", "Pourquoi c'est important"],
        rows: [
          ["Taille du conteneur (20 pieds, 40 pieds, 40 pieds HC)", "Volume et nombre de palettes ou de cartons à manutentionner"],
          ["Palettisé ou chargé en vrac", "Le vrac prend plus de temps et nécessite en général une palettisation"],
          ["Nombre de références et de cartons", "Temps de tri et d'étiquetage"],
          ["Dégâts ou écarts", "Photos et rapports supplémentaires, reconditionnement"],
          ["Étape suivante", "Stockage, cross-dock ou livraison immédiate"],
        ],
        note: "Le déchargement est chiffré par livraison. Le stockage commence à 4,50 £ HT par palette et par semaine.",
      },
      {
        type: "text",
        h2: "Pourquoi décharger dans l'Essex plutôt qu'au port",
        paras: [
          "Notre entrepôt se trouve à environ 30 minutes du port de Tilbury et à environ 1 à 1 h 15 par la route de Felixstowe, avec un accès direct à l'A127 et à la M25. Le déchargement, le stockage, la préparation des commandes et la distribution au Royaume-Uni se font au même endroit : les marchandises ne sont manutentionnées qu'une fois, au lieu de transiter entre une aire de déchargement portuaire et un entrepôt de fulfillment distinct.",
          "Pour les importateurs qui vendent à la fois à des entreprises et à des consommateurs, une même livraison peut alimenter les commandes palettisées des grossistes et les commandes colis des acheteurs en ligne.",
        ],
      },
    ],
    faqs: [
      {
        q: "Quelles tailles de conteneurs déchargez-vous ?",
        a: "Nous recevons les conteneurs FCL de 20 pieds, 40 pieds et 40 pieds high cube, ainsi que les envois LCL et les demi-charges palettisées. Indiquez la taille et si les marchandises sont palettisées ou chargées en vrac lorsque vous demandez un devis.",
      },
      {
        q: "Déchargez-vous les conteneurs chargés en vrac (au sol) ?",
        a: "Prévenez-nous à l'avance si les cartons sont chargés en vrac, avec le nombre de cartons par référence. Le temps de manutention, la palettisation et l'éventuel étiquetage sont évalués avant l'arrivée du conteneur, puis chiffrés en conséquence.",
      },
      {
        q: "Que se passe-t-il si les marchandises arrivent endommagées ou incomplètes ?",
        a: "Les dégâts visibles sont photographiés, et les manques ou excédents par rapport à la liste de colisage vous sont signalés afin que vous puissiez engager une réclamation auprès du fournisseur ou du transporteur.",
      },
      {
        q: "Pouvez-vous organiser le transport depuis le port ?",
        a: "Oui. Arca Trade Group, la société qui exploite LondraDepo, peut organiser le transport du port jusqu'à notre entrepôt, ou votre propre transitaire peut effectuer la livraison.",
      },
      {
        q: "Les marchandises déchargées peuvent-elles repartir immédiatement ?",
        a: "Oui. Elles peuvent être transbordées (cross-dock) vers des clients britanniques ou vers Amazon, ou stockées puis expédiées au fur et à mesure des commandes.",
      },
    ],
    related: [
      "/fr/planificateur-arrivee-conteneur",
      "/fr/entrepot-london-gateway-tilbury",
      "/fr/entrepot-felixstowe",
      "/fr/logistique-import-royaume-uni",
      "/fr/logistique-port-entrepot-royaume-uni",
      "/fr/stockage-palettes-royaume-uni",
      "/fr/entrepot-essex",
      "/fr/manutention-marchandises-royaume-uni",
    ],
    quote: { label: "Demander un devis de déchargement", service: "container-unloading" },
    cta: {
      h2: "Demandez un devis de déchargement de conteneur",
      text: "Indiquez la taille du conteneur, la date d'arrivée prévue, la liste de colisage et si les marchandises sont palettisées ou chargées en vrac. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    },
  },
  {
    slug: "/fr/manutention-marchandises-royaume-uni",
    modified: MODIFIED,
    kind: "service",
    serviceType: "Manutention de marchandises",
    title: "Manutention marchandises Royaume-Uni, Essex",
    description:
      "Manutention marchandises Royaume-Uni à Essex : déchargement, chargement, palettes, cartons, tri, reconditionnement et étiquetage. Tarif selon la tâche.",
    label: "Manutention marchandises",
    h1: "Manutention de marchandises au Royaume-Uni, Essex",
    lead:
      "La manutention de marchandises regroupe le travail physique effectué sur les produits dans l'entrepôt : déchargement et chargement des véhicules, déplacement des palettes et des cartons, tri, reconditionnement, étiquetage ou réétiquetage, et préparation des envois. LondraDepo assure ces prestations dans son entrepôt de l'Essex, tarifées selon la tâche, le volume et le périmètre.",
    sections: [
      {
        type: "cards",
        h2: "Prestations de manutention disponibles",
        items: [
          { title: "Déchargement de véhicules", text: "Déchargement ordonné et contrôlé des véhicules et conteneurs entrants." },
          { title: "Chargement de véhicules", text: "Chargement des véhicules prêts à partir." },
          { title: "Manutention des palettes", text: "Déplacement et mise en place sécurisés des palettes dans l'entrepôt." },
          { title: "Manutention des cartons", text: "Réception, comptage et mise en stock des cartons." },
          { title: "Contrôles à la réception", text: "Réception et inspection des marchandises entrantes." },
          { title: "Tri", text: "Tri des marchandises par type, taille ou destination." },
          { title: "Reconditionnement", text: "Reconditionnement des produits lorsque cela est nécessaire." },
          { title: "Étiquetage et réétiquetage", text: "Étiquetage des produits selon les exigences de l'envoi." },
          { title: "Préparation des envois", text: "Préparation des marchandises pour l'expédition." },
        ],
      },
    ],
    faqs: [
      {
        q: "Quelles tâches sont incluses dans la manutention de marchandises ?",
        a: "Déchargement et chargement de véhicules, manutention des palettes et des cartons, contrôles à la réception, tri, reconditionnement, étiquetage et préparation des envois.",
      },
      {
        q: "Reconditionnez-vous les marchandises endommagées ou mal étiquetées ?",
        a: "Oui. Nous remplaçons les emballages endommagés, corrigeons les étiquettes incorrectes et reconditionnons les marchandises selon les exigences de vente.",
      },
      {
        q: "Assurez-vous la manutention pour les commandes Amazon ou Shopify ?",
        a: "Oui. Nous assurons la préparation des produits, l'étiquetage et la préparation des envois pour les plateformes e-commerce, en complément de notre activité de fulfillment.",
      },
      {
        q: "Comment la manutention est-elle tarifée ?",
        a: "Le tarif dépend du type de tâche, du volume de marchandises et du périmètre du service. Contactez-nous sur WhatsApp pour obtenir un devis adapté à votre activité.",
      },
      {
        q: "Pouvez-vous réétiqueter les marchandises avant leur envoi à des clients ou à Amazon ?",
        a: "Oui. Le réétiquetage, le reconditionnement et le tri par référence (SKU) font partie de la manutention dans notre entrepôt de l'Essex, y compris la préparation de marchandises étiquetées avant leur envoi à des clients britanniques ou vers Amazon FBA.",
      },
    ],
    related: [
      "/fr/dechargement-conteneur-royaume-uni",
      "/fr/entrepot-royaume-uni",
      "/fr/stockage-palettes-royaume-uni",
      "/fr/distribution-royaume-uni",
      "/fr/preparation-amazon-fba-royaume-uni",
      "/fr/preparation-de-commandes",
    ],
    quote: { label: "Demander un devis de manutention", service: "other" },
    cta: {
      h2: "Demandez un devis de manutention",
      text: "Indiquez le type de tâche, le volume de marchandises et le périmètre souhaité. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    },
  },
];
