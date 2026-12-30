import type { EnPage } from "../en/types";

/** French service pages (wave 2, port and Essex/London warehousing). Facts limited to what the EN pages state; see src/content/en/growth.ts (port pages) and src/content/en/services.ts (Essex, London). */
const MODIFIED = "2026-12-02";

export const frServicesD: EnPage[] = [
  {
    slug: "/fr/entrepot-felixstowe",
    kind: "service",
    serviceType: "Entreposage portuaire pour Felixstowe",
    modified: MODIFIED,
    title: "Entrepôt port de Felixstowe, Essex",
    description:
      "Entrepôt pour conteneurs du port de Felixstowe : environ 62 miles jusqu'à notre site de Rayleigh, Essex. Stockage dès 4,50 £ HT par palette et par semaine.",
    label: "Entrepôt Felixstowe",
    eyebrow: "Port de Felixstowe · environ 62 miles par la route",
    h1: "Entrepôt port de Felixstowe, Essex",
    lead:
      "LondraDepo, exploité par Arca Trade Group, reçoit à son entrepôt de Rayleigh, Essex, les conteneurs arrivant au port de Felixstowe, le plus grand port à conteneurs du Royaume-Uni. L'entrepôt ne se trouve pas au port : il est à environ 62 miles (99 km) par la route, soit environ 1 h 15 en voiture. Les marchandises y sont déchargées, comptées puis stockées dès 4,50 £ HT par palette et par semaine, ou expédiées vers vos clients britanniques.",
    facts: [
      "Port de Felixstowe (IP11) : environ 62 miles / 99 km, environ 1 h 15 en voiture",
      "Centre de Londres : environ 37 miles de l'entrepôt",
      "Conteneurs 20 pieds, 40 pieds et 40 pieds high cube (FCL), ainsi que LCL",
      "Dédouanement et transport organisés par Arca Trade Group",
      "Pas un entrepôt sous douane : stockage après dédouanement",
    ],
    sections: [
      {
        type: "table",
        h2: "Conteneur de Felixstowe jusqu'à notre entrepôt : étapes à prévoir",
        head: ["Étape", "Ce qu'elle comprend"],
        rows: [
          ["Douane", "Déclaration d'importation déposée par l'équipe douane d'Arca Trade Group ou par votre transitaire ; droits de douane et TVA à l'importation acquittés"],
          ["Transport", "Environ 62 miles / 99 km par la route de Felixstowe à Rayleigh ; réservé via Arca Trade Group ou votre transitaire"],
          ["Créneau de livraison", "Convenu à l'avance avec notre entrepôt après pré-avis"],
          ["Déchargement", "Contrôle selon la liste de colisage, dommages visibles photographiés, cartons palettisés si nécessaire"],
          ["Étape suivante", "Stockage dès 4,50 £ HT par palette et par semaine, préparation de commandes ou expédition directe vers vos clients et Amazon"],
        ],
        note: "Distance routière calculée de SS6 7FY à IP11 (10 novembre 2026). Les temps correspondent à une voiture en circulation fluide ; les camions porte-conteneurs et les files d'attente au port prennent plus de temps.",
      },
      { type: "distances" },
      {
        type: "text",
        h2: "Quand un entrepôt dans l'Essex convient aux conteneurs de Felixstowe",
        paras: [
          "Notre site convient aux importateurs dont les marchandises ont besoin de plus que d'un simple stockage à proximité du port. Si le même stock doit servir les clients de Londres et du Sud-Est, les commandes e-commerce, Amazon et les comptes grossistes, le décharger une seule fois à Rayleigh, à environ 37 miles du centre de Londres, évite de le déplacer à nouveau entre un stockage portuaire et un centre de préparation.",
          "Si vos marchandises ont seulement besoin d'un stockage de courte durée près du port avant enlèvement, un entrepôt situé dans la région de Felixstowe peut mieux convenir. Si certains de vos conteneurs arrivent à London Gateway ou à Tilbury, ces ports ne sont qu'à 13 à 16 miles de notre site.",
        ],
      },
      {
        type: "steps",
        h2: "Comment se déroule une livraison depuis Felixstowe chez nous",
        items: [
          { title: "Pré-avis", text: "Envoyez le numéro de conteneur, la date d'arrivée prévue, la liste de colisage et le nombre de cartons par référence, et indiquez si les marchandises sont palettisées ou en vrac." },
          { title: "Dédouanement", text: "La déclaration est déposée avant ou à l'arrivée du conteneur ; les droits de douane sont payés à la mise à disposition et la TVA à l'importation est acquittée ou comptabilisée." },
          { title: "Transport", text: "Le conteneur est récupéré à Felixstowe et livré à Rayleigh dans le créneau convenu." },
          { title: "Déchargement et enregistrement", text: "Les marchandises sont déchargées, contrôlées et enregistrées dans Mintsoft WMS." },
          { title: "Stockage, préparation ou livraison", text: "Le stock est stocké, préparé pour les commandes ou envoyé directement aux clients." },
        ],
      },
      {
        type: "links",
        h2: "Préparer votre livraison",
        items: [
          { href: "/fr/planificateur-arrivee-conteneur", title: "Planificateur d'arrivée de conteneur", text: "Choisissez Felixstowe, votre conteneur et la date d'arrivée prévue pour obtenir une checklist datée.", tag: "Outil gratuit" },
          { href: "/fr/dechargement-conteneur-royaume-uni", title: "Déchargement de conteneur", text: "Dépotage FCL et LCL, comptage, photos des dommages et repalettisation dans l'Essex.", tag: "Service" },
          { href: "/fr/entrepot-london-gateway-tilbury", title: "London Gateway et Tilbury", text: "Les ports les plus proches de notre entrepôt, à 13 et 16 miles.", tag: "Port" },
        ],
      },
      {
        type: "sources",
        h2: "Sources des distances",
        items: [
          { label: "Wikipedia : Port de Felixstowe (part du trafic conteneurs au Royaume-Uni), en anglais", href: "https://en.wikipedia.org/wiki/Port_of_Felixstowe" },
          { label: "Project OSRM : calcul d'itinéraire routier utilisé pour les distances, en anglais", href: "https://project-osrm.org/" },
        ],
      },
    ],
    faqs: [
      { q: "Quelle est la distance entre l'entrepôt et le port de Felixstowe ?", a: "Environ 62 miles (99 km) par la route entre le port de Felixstowe et Rayleigh, Essex, soit environ 1 h 15 en voiture en circulation fluide. Les camions porte-conteneurs mettent plus de temps." },
      { q: "Votre entrepôt se trouve-t-il dans le port de Felixstowe ?", a: "Non. Notre entrepôt est situé à Rayleigh, Essex. Les conteneurs sont acheminés depuis Felixstowe jusqu'à notre site pour le déchargement, le stockage et la préparation des commandes." },
      { q: "Proposez-vous un entrepôt sous douane pour les conteneurs de Felixstowe ?", a: "Non. LondraDepo n'est pas un entrepôt sous douane. Les marchandises sont dédouanées auprès des douanes britanniques avant d'être stockées dans notre entrepôt." },
      { q: "Pouvez-vous organiser le transport et le dédouanement depuis Felixstowe ?", a: "Oui. Arca Trade Group, qui exploite LondraDepo, peut organiser le dédouanement et le transport depuis Felixstowe. Votre propre transitaire peut aussi livrer directement à notre entrepôt." },
      { q: "Pourquoi choisir un entrepôt dans l'Essex pour des conteneurs arrivant à Felixstowe ?", a: "Un entrepôt dans l'Essex convient si votre stock doit aussi servir les clients de Londres et du Sud-Est, les commandes e-commerce, Amazon ou grossistes. Les marchandises sont déchargées une seule fois à Rayleigh, à environ 37 miles du centre de Londres." },
    ],
    related: [
      "/fr/entrepot-london-gateway-tilbury",
      "/fr/logistique-port-entrepot-royaume-uni",
      "/fr/planificateur-arrivee-conteneur",
      "/fr/dechargement-conteneur-royaume-uni",
      "/fr/entrepot-essex",
      "/fr/logistique-import-royaume-uni",
    ],
    quote: { label: "Demander un devis pour votre conteneur", service: "container-unloading" },
    cta: {
      h2: "Obtenez un devis pour votre conteneur de Felixstowe",
      text: "Indiquez-nous la taille du conteneur, la date d'arrivée prévue et la liste de colisage. Nous chiffrons le transport, le déchargement, le stockage et la livraison. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    },
  },
  {
    slug: "/fr/entrepot-london-gateway-tilbury",
    kind: "service",
    serviceType: "Entreposage portuaire pour London Gateway et Tilbury",
    modified: MODIFIED,
    title: "Entrepôt London Gateway et Tilbury, Essex",
    description:
      "Entrepôt London Gateway Tilbury, Essex : 13 miles de London Gateway, 16 de Tilbury. Conteneurs déchargés, palettes stockées dès 4,50 £ HT par semaine.",
    label: "London Gateway et Tilbury",
    eyebrow: "Ports de la Tamise · environ 20 minutes par la route",
    h1: "Entrepôt London Gateway Tilbury, à 20 minutes en voiture",
    lead:
      "L'entrepôt de LondraDepo, exploité par Arca Trade Group, est à Rayleigh, Essex : environ 13 miles (21 km) de DP World London Gateway et 16 miles (26 km) du port de Tilbury, soit environ 20 minutes en voiture de chacun. Les conteneurs arrivant dans l'un ou l'autre port sont dédouanés, acheminés, déchargés et enregistrés en stock, puis stockés dès 4,50 £ HT par palette et par semaine.",
    facts: [
      "DP World London Gateway (SS17) : environ 13 miles / 21 km, environ 20 minutes",
      "Port de Tilbury (RM18) : environ 16 miles / 26 km, environ 20 minutes",
      "Conteneurs 20 pieds, 40 pieds et 40 pieds high cube (FCL), ainsi que LCL",
      "Dédouanement et transport organisés par Arca Trade Group",
      "Pas un entrepôt sous douane : stockage après dédouanement",
    ],
    sections: [
      {
        type: "table",
        h2: "London Gateway et Tilbury comparés",
        head: ["", "DP World London Gateway", "Port de Tilbury"],
        rows: [
          ["Emplacement", "Thurrock, Essex, sur la Tamise", "Tilbury, Essex, sur la Tamise"],
          ["Trafic traité", "Port à conteneurs en eau profonde pour les grands porte-conteneurs", "Conteneurs, ro-ro et fret général"],
          ["Distance routière jusqu'à notre entrepôt", "environ 13 miles / 21 km", "environ 16 miles / 26 km"],
          ["Temps en voiture (circulation fluide)", "environ 20 minutes", "environ 20 minutes"],
        ],
        note: "Itinéraire routier de SS6 7FY au code postal de chaque port (10 novembre 2026). Les camions, les files d'attente au port et le trafic de pointe prennent plus de temps. Votre compagnie maritime décide généralement du port.",
      },
      { type: "distances" },
      {
        type: "steps",
        h2: "Des ports de la Tamise jusqu'au stock dans nos rayonnages",
        items: [
          { title: "Pré-avis", text: "Envoyez le numéro de conteneur, la date d'arrivée prévue, la liste de colisage et le nombre de cartons par référence, et indiquez si les marchandises sont palettisées ou chargées en vrac." },
          { title: "Dédouanement", text: "La déclaration d'importation est déposée par l'équipe douane d'Arca Trade Group ou par votre transitaire ; les droits de douane et la TVA à l'importation sont acquittés." },
          { title: "Transport court", text: "Un transporteur récupère le conteneur à London Gateway ou à Tilbury et le livre à Rayleigh, sur une distance routière de 13 à 16 miles." },
          { title: "Déchargement et contrôle", text: "Nous déchargeons, comptons selon la liste de colisage, photographions les dommages visibles et signalons les écarts." },
          { title: "Enregistrement en stock", text: "Les cartons en vrac sont palettisés et étiquetés si nécessaire, puis le stock est enregistré dans Mintsoft WMS." },
          { title: "Stockage ou envoi", text: "Les marchandises sont stockées, préparées pour les commandes ou transbordées directement vers vos clients britanniques et Amazon." },
        ],
      },
      {
        type: "text",
        h2: "Pourquoi choisir un entrepôt proche des ports de la Tamise ?",
        paras: [
          "London Gateway et Tilbury sont les grands ports à conteneurs les plus proches de notre site : le trajet routier entre le port et l'entrepôt est court, contrairement à Felixstowe, situé à environ 62 miles. Notre entrepôt se trouve aussi à environ 37 miles du centre de Londres ; le même stock peut donc servir les clients de Londres et du Sud-Est, ainsi que le reste de la Grande-Bretagne via la M25.",
          "Le déchargement, le stockage, la préparation des commandes et la distribution au Royaume-Uni se font dans le même bâtiment : les marchandises sont manipulées une seule fois, au lieu de passer entre une cour portuaire et un centre de préparation distinct. Si vos conteneurs arrivent à Felixstowe, consultez notre page dédiée ; le processus est le même, avec un trajet plus long.",
        ],
      },
      {
        type: "links",
        h2: "Préparer votre livraison",
        items: [
          { href: "/fr/planificateur-arrivee-conteneur", title: "Planificateur d'arrivée de conteneur", text: "Choisissez London Gateway ou Tilbury, votre conteneur et la date d'arrivée prévue pour obtenir une checklist datée.", tag: "Outil gratuit" },
          { href: "/fr/dechargement-conteneur-royaume-uni", title: "Déchargement de conteneur", text: "Dépotage FCL et LCL, comptage, photos des dommages et repalettisation dans l'Essex.", tag: "Service" },
          { href: "/fr/entrepot-felixstowe", title: "Entrepôt port de Felixstowe", text: "Conteneurs arrivant au plus grand port à conteneurs du Royaume-Uni, à environ 62 miles.", tag: "Port" },
        ],
      },
      {
        type: "sources",
        h2: "Sources des distances",
        items: [
          { label: "Wikipedia : London Gateway (port à conteneurs en eau profonde à Thurrock), en anglais", href: "https://en.wikipedia.org/wiki/London_Gateway" },
          { label: "Wikipedia : Port de Tilbury, en anglais", href: "https://en.wikipedia.org/wiki/Port_of_Tilbury" },
          { label: "Project OSRM : calcul d'itinéraire routier utilisé pour les distances, en anglais", href: "https://project-osrm.org/" },
        ],
      },
    ],
    faqs: [
      { q: "Quelle est la distance entre l'entrepôt et London Gateway ?", a: "Environ 13 miles (21 km) par la route depuis DP World London Gateway, soit environ 20 minutes en voiture en circulation fluide." },
      { q: "Quelle est la distance entre l'entrepôt et le port de Tilbury ?", a: "Environ 16 miles (26 km) par la route, soit environ 20 minutes en voiture en circulation fluide. Les camions porte-conteneurs mettent plus de temps." },
      { q: "S'agit-il d'un entrepôt sous douane ?", a: "Non. LondraDepo n'est pas un entrepôt sous douane. Les marchandises sont dédouanées avant d'être stockées sur notre site de Rayleigh." },
      { q: "Pouvez-vous récupérer des conteneurs à London Gateway ou à Tilbury ?", a: "Oui. Arca Trade Group, qui exploite LondraDepo, peut organiser le dédouanement et le transport depuis l'un ou l'autre port. Votre propre transitaire peut aussi livrer directement à notre entrepôt." },
      { q: "Que se passe-t-il après l'arrivée d'un conteneur à London Gateway ou à Tilbury ?", a: "Une fois la déclaration d'importation déposée et le conteneur libéré, un transporteur l'amène sur 13 à 16 miles jusqu'à Rayleigh. Nous le déchargeons, comptons les marchandises selon la liste de colisage, photographions les dommages visibles et enregistrons le stock dans Mintsoft WMS." },
    ],
    related: [
      "/fr/logistique-port-entrepot-royaume-uni",
      "/fr/dechargement-conteneur-royaume-uni",
      "/fr/planificateur-arrivee-conteneur",
      "/fr/entrepot-felixstowe",
      "/fr/entrepot-essex",
      "/fr/entrepot-londres",
    ],
    quote: { label: "Demander un devis pour votre conteneur", service: "container-unloading" },
    cta: {
      h2: "Obtenez un devis pour votre conteneur des ports de la Tamise",
      text: "Indiquez-nous le port, la taille du conteneur, la date d'arrivée prévue et la liste de colisage. Nous chiffrons le transport, le déchargement, le stockage et la livraison.",
    },
  },
  {
    slug: "/fr/logistique-port-entrepot-royaume-uni",
    kind: "service",
    serviceType: "Logistique du port à l'entrepôt",
    modified: MODIFIED,
    title: "Logistique du port à l'entrepôt, Royaume-Uni",
    description:
      "Logistique du port à l'entrepôt depuis Felixstowe, London Gateway et Tilbury : dédouanement, transport, déchargement et stockage à Rayleigh, Essex.",
    label: "Logistique port-entrepôt",
    eyebrow: "Felixstowe · London Gateway · Tilbury",
    h1: "Logistique du port à l'entrepôt : Felixstowe et Tilbury",
    lead:
      "Notre entrepôt de Rayleigh, Essex (SS6 7FY), n'est pas situé dans un port, mais il se trouve à proximité de trois grands ports : London Gateway à environ 13 miles par la route, le port de Tilbury à environ 16 miles et le port de Felixstowe à environ 62 miles. Les conteneurs arrivant dans l'un de ces ports peuvent être dédouanés, acheminés jusqu'à Rayleigh, déchargés, puis stockés ou expédiés directement vers vos clients britanniques.",
    facts: [
      "London Gateway : environ 13 miles (21 km) par la route",
      "Port de Tilbury : environ 16 miles (26 km) par la route",
      "Port de Felixstowe : environ 62 miles (99 km) par la route",
      "Centre de Londres : environ 37 miles (59 km) ; est de Londres à environ 40 minutes",
      "Dédouanement et transport organisés par Arca Trade Group",
    ],
    sections: [
      { type: "distances" },
      {
        type: "steps",
        h2: "Ce qui se passe après l'arrivée de votre conteneur au port",
        items: [
          { title: "Arrivée et mise à disposition", text: "La compagnie maritime libère le conteneur une fois les frais de fret réglés et les documents en règle." },
          { title: "Dédouanement", text: "La déclaration d'importation est déposée par l'équipe douane d'Arca Trade Group ou par votre transitaire, et les droits de douane et la TVA à l'importation sont acquittés." },
          { title: "Réservation du transport", text: "Un transporteur récupère le conteneur au port et réserve un créneau de livraison à notre entrepôt." },
          { title: "Déchargement et contrôles", text: "Nous déchargeons, comptons selon la liste de colisage, photographions les dommages visibles et enregistrons le stock dans notre système de gestion d'entrepôt (WMS)." },
          { title: "Restitution du conteneur vide", text: "Le transporteur rapporte le conteneur vide au port ou à un dépôt, idéalement dans le temps libre accordé par la compagnie afin d'éviter les frais de retard." },
          { title: "Stockage ou livraison", text: "Les marchandises sont stockées, préparées pour les commandes ou transbordées directement vers vos clients britanniques et Amazon." },
        ],
      },
      {
        type: "text",
        h2: "Quel port convient à vos marchandises ?",
        paras: [
          "Felixstowe est le plus grand port à conteneurs du Royaume-Uni et accueille de nombreux services en eau profonde en provenance d'Asie. London Gateway, à Thurrock, est un port en eau profonde qui reçoit les grands porte-conteneurs ; il est le plus proche de notre entrepôt parmi les trois. Tilbury traite les conteneurs, le ro-ro et le fret général sur la Tamise. Votre compagnie maritime et votre routage décident en général du port ; nous pouvons réceptionner depuis l'un ou l'autre.",
        ],
      },
    ],
    faqs: [
      { q: "À quelle distance se trouve l'entrepôt de chaque port à conteneurs du Royaume-Uni ?", a: "Depuis Rayleigh, Essex, DP World London Gateway est à environ 13 miles par la route, le port de Tilbury à environ 16 miles et le port de Felixstowe à environ 62 miles. London Gateway et Tilbury se trouvent à environ 20 minutes en voiture, Felixstowe à environ 1 h 15." },
      { q: "L'entrepôt se trouve-t-il dans le port ?", a: "Non. Notre entrepôt est situé à Rayleigh, Essex, à environ 13 miles de London Gateway et 16 miles de Tilbury. Les conteneurs sont acheminés depuis le port jusqu'à notre site pour être déchargés." },
      { q: "Pouvez-vous organiser le transport depuis Felixstowe, Tilbury ou London Gateway ?", a: "Oui. Arca Trade Group, qui exploite LondraDepo, peut organiser le dédouanement et le transport depuis le port, ou votre transitaire peut livrer directement à notre entrepôt." },
      { q: "Pouvez-vous décharger au port à la place ?", a: "Non. Le déchargement a lieu dans notre entrepôt de Rayleigh, où les marchandises peuvent être stockées et préparées sans manipulation supplémentaire." },
      { q: "Qui réserve le créneau de livraison à l'entrepôt ?", a: "Le transporteur ou le transitaire réserve un créneau auprès de notre entrepôt après le pré-avis. Envoyez le numéro de conteneur, la date d'arrivée prévue, la liste de colisage et le nombre de cartons par référence afin de planifier le déchargement à l'avance." },
    ],
    related: [
      "/fr/entrepot-london-gateway-tilbury",
      "/fr/entrepot-felixstowe",
      "/fr/planificateur-arrivee-conteneur",
      "/fr/dechargement-conteneur-royaume-uni",
      "/fr/logistique-import-royaume-uni",
      "/fr/entrepot-essex",
    ],
    quote: { label: "Demander un devis port-entrepôt", service: "container-unloading" },
    cta: {
      h2: "Planifiez votre transfert du port à l'entrepôt",
      text: "Indiquez-nous le port d'arrivée, la taille du conteneur, la date d'arrivée prévue et ce qui doit être fait ensuite des marchandises. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    },
  },
  {
    slug: "/fr/entrepot-essex",
    kind: "service",
    serviceType: "Entreposage",
    modified: MODIFIED,
    title: "Entrepôt 3PL Essex, près de Londres",
    description:
      "Entrepôt 3PL Essex à Rayleigh (SS6 7FY) : environ 40 minutes de l'est de Londres, 20 à 30 minutes de Tilbury. Stockage de palettes dès 4,50 £ HT par semaine.",
    label: "Entrepôt Essex",
    eyebrow: "Rayleigh, Essex · près de Londres",
    h1: "Entrepôt Essex 3PL : stockage, fulfillment et distribution",
    lead:
      "L'entrepôt de LondraDepo est situé à Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. Il se trouve à environ 40 minutes de l'est de Londres par l'A127, à 20 à 30 minutes des ports de Tilbury et de London Gateway, et à environ 62 miles (environ 1 h 15) par la route de Felixstowe. Une rampe de chargement et un portail large permettent le déchargement de conteneurs et les livraisons palettisées.",
    facts: [
      "Environ 40 minutes de l'est de Londres, environ 1 heure du centre (A127)",
      "Environ 1 à 1 h 15 par la route de Felixstowe, le plus grand port à conteneurs du Royaume-Uni",
      "Environ 30 minutes du port de Tilbury (conteneurs et ro-ro)",
      "Proche des centres de traitement Amazon du Royaume-Uni à Tilbury et Dartford",
      "Réception directe des conteneurs FCL et LCL",
    ],
    sections: [
      { type: "distances" },
      {
        type: "text",
        h2: "Emplacement et accès",
        paras: [
          "L'entrepôt est situé dans la zone industrielle d'Arterial Park, à Rayleigh. Sa position sur l'A127 (Arterial Road) donne un accès direct à la M25 et à Londres, et les conteneurs venant de Felixstowe peuvent être livrés sur la route.",
          "Rayleigh se trouve dans le district de Rochford, dans l'Essex, à environ 10 km de Southend-on-Sea. Le site dispose d'une entrée large et d'une rampe de chargement pour les camions et les transporteurs de conteneurs, adaptée au dépotage FCL et aux marchandises palettisées.",
        ],
      },
      {
        type: "text",
        h2: "Entreposage et distribution depuis l'Essex",
        paras: [
          "Les marchandises arrivent en conteneur depuis Felixstowe, London Gateway ou Tilbury, ou en palettes et en chargements partiels. Elles sont comptées, contrôlées et enregistrées dans Mintsoft WMS le jour de la livraison.",
          "Depuis le même entrepôt, le stock part vers les commandes e-commerce, les envois Amazon FBA ou les livraisons palettisées aux détaillants et grossistes britanniques. Le stockage, le fulfillment et la distribution sont ainsi assurés par un seul 3PL dans l'Essex, au lieu de plusieurs prestataires.",
        ],
      },
      {
        type: "cards",
        h2: "Services de l'entrepôt de l'Essex",
        items: [
          { title: "Réception de conteneurs", text: "Les envois FCL et LCL sont réceptionnés, déchargés et enregistrés en stock." },
          { title: "Stockage de palettes", text: "Les marchandises palettisées et en vrac sont stockées dans un espace sécurisé." },
          { title: "Fulfillment", text: "Les commandes sont préparées, emballées et expédiées aux clients." },
          { title: "Préparation Amazon", text: "Préparation conforme FBA et expédition vers Amazon." },
          { title: "Dédouanement", text: "Déclarations d'importation et conseils sur les codes marchandises, via Arca Trade Group." },
          { title: "Distribution", text: "Distribution dans tout le Royaume-Uni via nos partenaires transporteurs." },
        ],
      },
    ],
    faqs: [
      { q: "Où se trouve l'entrepôt de l'Essex ?", a: "L'entrepôt de LondraDepo est situé à Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, avec un accès direct à l'A127 et à la M25. Il dessert les entreprises qui importent au Royaume-Uni et vendent dans toute la Grande-Bretagne." },
      { q: "Existe-t-il un entrepôt 3PL dans l'Essex près de Londres ?", a: "Oui. LondraDepo est un entrepôt 3PL (prestataire logistique tiers) situé à Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY, à environ 40 minutes de l'est de Londres. Il assure la réception, le stockage de palettes, la préparation de commandes, le fulfillment e-commerce, la préparation Amazon et la distribution au Royaume-Uni depuis un seul site." },
      { q: "Quelle est la distance entre l'entrepôt de l'Essex et Londres ?", a: "L'entrepôt se trouve à environ 37 miles par la route du centre de Londres et à environ 40 minutes de l'est de Londres par l'A127. Il n'est pas situé dans Londres, mais il est bien placé pour desservir Londres et le Sud-Est." },
      { q: "Quels ports sont les plus proches de l'entrepôt de l'Essex ?", a: "DP World London Gateway est à environ 13 miles par la route et le port de Tilbury à environ 16 miles, soit environ 20 minutes en voiture pour chacun. Le port de Felixstowe est à environ 62 miles." },
      { q: "L'entrepôt de l'Essex peut-il recevoir des conteneurs complets ?", a: "Oui. L'entrepôt reçoit les conteneurs FCL de 20 pieds, 40 pieds et 40 pieds high cube, ainsi que les LCL et les chargements partiels palettisés. Chaque livraison est comptée, contrôlée pour détecter les dommages visibles et enregistrée dans Mintsoft WMS." },
      { q: "Combien coûte le stockage dans l'entrepôt de l'Essex ?", a: "Le stockage standard des palettes commence à 4,50 £ HT par palette et par semaine, soit à partir de 180 £ HT pour 10 palettes sur 4 semaines. La réception, la manutention, la préparation des commandes et la livraison sont chiffrées selon votre activité." },
    ],
    related: [
      "/fr/entrepot-london-gateway-tilbury",
      "/fr/entrepot-felixstowe",
      "/fr/logistique-port-entrepot-royaume-uni",
      "/fr/dechargement-conteneur-royaume-uni",
      "/fr/logistique-import-royaume-uni",
      "/fr/stockage-palettes-royaume-uni",
      "/fr/fulfillment-royaume-uni",
      "/fr/entrepot-londres",
    ],
    quote: { label: "Demander un devis entrepôt", service: "storage" },
    cta: {
      h2: "Demandez un devis pour l'entrepôt de l'Essex",
      text: "Indiquez-nous les marchandises à stocker, le nombre de palettes ou de cartons et les services souhaités. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    },
  },
  {
    slug: "/fr/entrepot-londres",
    kind: "service",
    serviceType: "Entreposage",
    modified: MODIFIED,
    title: "Entrepôt Londres : Essex, à 40 minutes",
    description:
      "Entrepôt pour Londres depuis Rayleigh, Essex : environ 40 minutes de l'est de Londres par la M25 et l'A127. Palettes stockées dès 4,50 £ HT par semaine.",
    label: "Entrepôt Londres",
    eyebrow: "Près de Londres, Essex",
    h1: "Entrepôt Londres sur le corridor de la M25",
    lead:
      "Notre entrepôt est situé à Rayleigh, Essex, à environ 37 miles (59 km) par la route du centre de Londres, à environ 40 minutes de l'est de Londres et à 20 à 30 minutes du port de Tilbury. Il ne se trouve pas dans Londres, mais sa position sur les routes A127 et M25 en fait une base pratique pour stocker vos marchandises et livrer rapidement Londres, le Sud-Est et le reste du Royaume-Uni.",
    facts: [
      "Adresse : Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY",
      "Environ 40 minutes de l'est de Londres, environ 1 heure du centre, 20 à 30 minutes de Tilbury",
      "Réception, stockage en palettes et en cartons, Mintsoft WMS, préparation de commandes et livraison dans tout le Royaume-Uni",
    ],
    sections: [
      { type: "distances" },
      {
        type: "text",
        h2: "Un entrepôt dans l'Essex au service de Londres",
        paras: [
          "Si vous cherchez un entrepôt à Londres, un site dans l'Essex est souvent l'option la plus avantageuse : espace industriel hors de la capitale, accès direct à la M25 et trajets courts vers les ports de la Tamise. Depuis Rayleigh, nous servons les clients londoniens et expédions dans tout le pays.",
        ],
      },
      {
        type: "list",
        h2: "Ce qui est inclus",
        items: [
          "Réception et stockage des marchandises",
          "Suivi du stock dans Mintsoft WMS",
          "Préparation de commandes",
          "Emballage",
          "Étiquettes d'expédition",
          "Livraison dans tout le Royaume-Uni",
        ],
        outro: "Vous n'avez besoin ni d'une société britannique, ni d'un bail d'entrepôt, ni de salariés au Royaume-Uni pour commencer.",
      },
    ],
    faqs: [
      { q: "Peut-on obtenir un entrepôt de stockage à Londres ?", a: "Oui. Notre entrepôt est situé dans l'Essex, près de Londres, à environ 40 à 50 km de la ville, et il est relié à l'ensemble des axes logistiques britanniques. Vous pouvez y stocker vos marchandises et faire préparer vos commandes pour tout le Royaume-Uni." },
      { q: "Où se trouve exactement l'entrepôt ?", a: "Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. Il est proche de Londres et facile d'accès pour les camions et les transporteurs de conteneurs." },
      { q: "Comment envoyer mes produits à l'entrepôt ?", a: "Expédiez vos marchandises à notre adresse avec votre propre transitaire, ou demandez à Arca Trade Group d'organiser le fret et le dédouanement. À l'arrivée, les marchandises sont réceptionnées, comptées et enregistrées dans le système." },
      { q: "Comment obtenir un devis ?", a: "Contactez-nous par WhatsApp ou par téléphone en indiquant le type de produits, le volume, le nombre estimé de palettes ou de cartons et les services souhaités." },
      { q: "L'entrepôt se trouve-t-il dans Londres ?", a: "Non. L'entrepôt est situé à Rayleigh, Essex, à environ 37 miles du centre de Londres et à environ 40 minutes de l'est de Londres. Sa position sur l'A127 et la M25 lui permet de desservir Londres et le Sud-Est." },
    ],
    related: [
      "/fr/entrepot-royaume-uni",
      "/fr/entrepot-essex",
      "/fr/logistique-port-entrepot-royaume-uni",
      "/fr/stockage-palettes-royaume-uni",
      "/fr/tarifs-entreposage-royaume-uni",
    ],
    quote: { label: "Demander un devis entrepôt Londres", service: "storage" },
    cta: {
      h2: "Demandez un devis d'entrepôt pour Londres",
      text: "Indiquez-nous ce que vous devez stocker et où se trouvent vos clients. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    },
  },
];
