import type { EnPage } from "../en/types";

/**
 * French versions of the three free tools (CBM calculator, storage cost calculator, container arrival planner),
 * translated from the English pages in src/content/en/growth.ts. Facts are limited to what the EN pages state:
 * the £4.50 + VAT pallet rate, road distances from SS6 7FY, Mintsoft WMS, Arca Trade Group freight and customs.
 * Estimates only, never a quote. Not a bonded warehouse, not at a port.
 */
const MODIFIED = "2026-12-02";

export const frTools: EnPage[] = [
  {
    slug: "/fr/calculateur-cbm-palettes",
    kind: "service",
    serviceType: "Calculateur CBM et palettes",
    modified: MODIFIED,
    title: "Calculateur CBM : cartons, palettes et conteneurs",
    description:
      "Calculateur CBM gratuit : dimensions et cartons donnent le volume en m³, le poids, les palettes UK ou Euro et le remplissage d'un conteneur.",
    label: "Calculateur CBM et palettes",
    eyebrow: "Outil gratuit",
    h1: "Calculateur CBM : cartons, palettes et conteneurs",
    lead:
      "Le CBM (mètre cube) se calcule : longueur × largeur × hauteur en mètres, multipliées par le nombre de cartons. Un carton de 60 × 40 × 40 cm fait 0,096 m³, donc 100 cartons font 9,6 m³. Le calculateur gratuit de LondraDepo, entrepôt de Rayleigh (Essex) exploité par Arca Trade Group, estime palettes, poids et remplissage d'un conteneur 20ft, 40ft ou 40ft High Cube. Le stockage démarre à 4,50 £ HT par palette et par semaine.",
    facts: [
      "CBM = longueur × largeur × hauteur (m) × nombre de cartons",
      "Palette UK 1200 × 1000 mm ; palette Euro 1200 × 800 mm",
      "Volume intérieur type : 20ft env. 33 m³, 40ft env. 67 m³, 40ft HC env. 76 m³",
      "Les centres logistiques Amazon UK limitent souvent les palettes à 1,8 m et environ 1 000 kg",
      "Stockage à partir de 4,50 £ HT par palette et par semaine",
    ],
    sections: [
      {
        type: "cbm",
        h2: "Calculer le CBM, les palettes et le remplissage du conteneur",
        intro: "Modifiez une valeur et les résultats se recalculent immédiatement. Rien n'est envoyé tant que vous ne demandez pas de devis.",
      },
      {
        type: "table",
        h2: "Comment fonctionne le calculateur",
        head: ["Valeur", "Mode de calcul"],
        rows: [
          ["CBM total", "Longueur × largeur × hauteur du carton en mètres × nombre de cartons"],
          ["Palettes estimées", "CBM total ÷ volume utile par palette : surface de la palette × (hauteur maximale − 0,15 m de socle) × 85 % de remplissage"],
          ["Poids par palette", "Poids total ÷ palettes estimées ; alerte au-delà de la limite habituelle de 1 000 kg"],
          ["Remplissage du conteneur", "CBM total en part du volume intérieur type : 20ft env. 33 m³, 40ft env. 67 m³, 40ft HC env. 76 m³"],
          ["Stockage par semaine", "Palettes estimées × 4,50 £ HT"],
        ],
        note: "Estimations de planification. Le nombre réel de palettes dépend de l'ajustement des cartons, de leur résistance à l'empilement et des limites de hauteur à destination.",
      },
      {
        type: "text",
        h2: "Pourquoi le CBM et le nombre de palettes comptent pour un import au Royaume-Uni",
        paras: [
          "Les transitaires calculent le fret maritime en groupage (LCL) au CBM ou au poids, et un conteneur complet se réserve selon sa taille. Le CBM indique donc tôt si le LCL ou un conteneur 20ft ou 40ft est le plus avantageux. À l'arrivée, les entrepôts facturent en général le stockage par palette : l'estimation du nombre de palettes détermine votre coût de stockage hebdomadaire.",
          "Si la marchandise part ensuite vers Amazon, constituez vos palettes dans les limites habituelles d'Amazon Freight au Royaume-Uni : 1,8 mètre palette comprise et environ 1 000 kg. Les cartons chargés en vrac sont palettisés dans notre entrepôt de l'Essex après le déchargement du conteneur.",
        ],
      },
      {
        type: "links",
        h2: "Prochaines étapes",
        items: [
          { href: "/fr/calculateur-cout-stockage", title: "Calculateur de coût de stockage", text: "Palettes × semaines à 4,50 £ HT, avec la TVA affichée.", tag: "Outil gratuit" },
          { href: "/fr/planificateur-arrivee-conteneur", title: "Planificateur d'arrivée de conteneur", text: "Une checklist datée du port britannique jusqu'à notre entrepôt.", tag: "Outil gratuit" },
          { href: "/fr/stockage-palettes-royaume-uni", title: "Stockage de palettes au Royaume-Uni", text: "Stockage de palettes à Rayleigh, Essex, à partir de 4,50 £ HT par semaine.", tag: "Guide" },
          { href: "/fr/demande-de-devis", title: "Demande de devis", text: "Envoyez votre liste de colisage et recevez un chiffrage personnalisé.", tag: "Guide" },
        ],
      },
      {
        type: "sources",
        h2: "Sources",
        items: [
          { label: "Amazon Freight : UK LTL vers les centres Amazon FC, liste de contrôle de l'expéditeur (dimensions, hauteur et poids des palettes)", href: "https://freight.amazon.co.uk/newsroom/uk-ltl-amazon-fcs-checklist" },
        ],
      },
    ],
    faqs: [
      { q: "Comment calculer le CBM d'une expédition ?", a: "Multipliez la longueur, la largeur et la hauteur de chaque carton en mètres, puis le résultat par le nombre de cartons. Un carton de 60 × 40 × 40 cm fait 0,6 × 0,4 × 0,4 = 0,096 m³ ; 100 cartons représentent donc 9,6 m³. Le calculateur de LondraDepo effectue ce calcul et estime aussi le nombre de palettes." },
      { q: "Combien de CBM tiennent dans un conteneur 20ft ou 40ft ?", a: "Un conteneur 20ft a un volume intérieur type d'environ 33 m³, un 40ft d'environ 67 m³ et un 40ft High Cube d'environ 76 m³. En pratique, on charge moins, car les cartons remplissent rarement tous les interstices." },
      { q: "Combien de cartons tiennent sur une palette UK ?", a: "Cela dépend de la taille des cartons et de la limite de hauteur. Une palette UK mesure 1200 × 1000 mm ; à 1,8 m palette comprise, le calculateur considère qu'environ 85 % de l'espace au-dessus du socle est utilisable. Saisissez les dimensions de vos cartons pour voir l'estimation." },
      { q: "Quelle est la différence entre une palette UK et une palette Euro ?", a: "La palette standard UK mesure 1200 × 1000 mm, la palette Euro 1200 × 800 mm. Selon les consignes d'Amazon Freight pour le Royaume-Uni, la plupart des centres logistiques Amazon acceptent les deux, et LondraDepo reçoit et stocke les deux dans l'Essex." },
      { q: "Le résultat du calculateur est-il un devis ?", a: "Non, c'est une estimation de planification. LondraDepo établit un devis pour la réception, la palettisation, le stockage à partir de 4,50 £ HT par palette et par semaine, et la livraison, une fois que nous connaissons votre liste de colisage." },
    ],
    related: ["/fr/calculateur-cout-stockage", "/fr/planificateur-arrivee-conteneur", "/fr/stockage-palettes-royaume-uni", "/fr/entrepot-royaume-uni", "/fr/logistique-3pl-royaume-uni", "/fr/demande-de-devis"],
    cta: { h2: "Transformez votre CBM en devis", text: "Envoyez-nous votre liste de colisage et nous chiffrerons le déchargement, la palettisation, le stockage et la livraison." },
    quote: { label: "Demander un devis de stockage", service: "storage" },
  },
  {
    slug: "/fr/calculateur-cout-stockage",
    kind: "service",
    serviceType: "Calculateur de coût de stockage",
    modified: MODIFIED,
    title: "Calculateur de stockage de palettes au Royaume-Uni",
    description:
      "Calculateur de coût de stockage de palettes au Royaume-Uni : palettes × semaines à 4,50 £ HT, TVA affichée, puis demandez un devis complet.",
    label: "Calculateur de coût de stockage",
    eyebrow: "Outil gratuit",
    h1: "Calculateur de coût de stockage de palettes au Royaume-Uni",
    lead:
      "Saisissez le nombre de palettes standard et de semaines, et le calculateur affiche votre coût de stockage au Royaume-Uni au tarif de départ publié par LondraDepo, exploité par Arca Trade Group : 4,50 £ HT par palette et par semaine. Par exemple, 10 palettes stockées pendant 4 semaines coûtent à partir de 180,00 £ HT, soit 216,00 £ avec la TVA à 20 %.",
    facts: [
      "Tarif utilisé : 4,50 £ HT par palette standard et par semaine",
      "TVA affichée au taux normal britannique de 20 %",
      "Réception, manutention, préparation de commandes, préparation Amazon et livraison sont chiffrées séparément",
      "Entrepôt : Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
    ],
    sections: [
      {
        type: "calculator",
        h2: "Calculer votre coût de stockage",
        intro: "Modifiez le nombre de palettes et de semaines. L'estimation se met à jour immédiatement ; rien n'est envoyé tant que vous ne demandez pas de devis.",
      },
      {
        type: "text",
        h2: "Comment l'estimation du stockage est-elle calculée ?",
        paras: [
          "Le calculateur multiplie le nombre de palettes standard par le nombre de semaines et par notre tarif de départ de 4,50 £ HT par palette et par semaine, puis ajoute la TVA à 20 %. Il ne reprend que notre tarif publié : le montant est donc un prix de départ et non un devis définitif.",
          "La taille, la hauteur et le poids des palettes, la nature des produits, les conditions de stockage et la fréquence des mouvements peuvent modifier le tarif. Les palettes hors gabarit ou lourdes, et les marchandises nécessitant une manipulation particulière, sont chiffrées après examen des détails.",
        ],
      },
      {
        type: "table",
        h2: "Exemples de coûts de stockage",
        head: ["Palettes × semaines", "Stockage (HT)", "Avec TVA à 20 %"],
        rows: [
          ["5 × 4 semaines", "90,00 £", "108,00 £"],
          ["10 × 4 semaines", "180,00 £", "216,00 £"],
          ["20 × 4 semaines", "360,00 £", "432,00 £"],
          ["50 × 12 semaines", "2 700,00 £", "3 240,00 £"],
        ],
        note: "Exemples de tarifs de départ pour des palettes standard. Les autres prestations sont chiffrées séparément.",
      },
      {
        type: "list",
        h2: "Ce que le calculateur de stockage n'inclut pas",
        intro: "Ces prestations dépendent de vos produits et de votre profil de commandes ; nous les chiffrons après examen de vos besoins :",
        items: [
          "Réception, déchargement de conteneur et comptage",
          "Re-palettisation, étiquetage et reconditionnement",
          "Préparation de commandes et emballage par commande, matériel d'emballage",
          "Préparation Amazon FBA (étiquetage FNSKU, emballage, livraison à Amazon)",
          "Transport au Royaume-Uni, livraison de palettes et de colis",
          "Fret et dédouanement (disponibles via Arca Trade Group)",
        ],
      },
    ],
    faqs: [
      { q: "Combien coûte le stockage d'une palette au Royaume-Uni ?", a: "Chez LondraDepo, le stockage d'une palette standard commence à 4,50 £ HT par palette et par semaine. Par exemple, 10 palettes pendant 4 semaines commencent à 180,00 £ HT, soit 216,00 £ avec la TVA." },
      { q: "Le résultat du calculateur est-il un prix final ?", a: "Non. C'est une estimation du tarif de départ pour des palettes standard. La taille des palettes, la nature des produits, la durée de stockage et l'activité peuvent modifier le total, et les autres prestations sont chiffrées séparément." },
      { q: "L'estimation inclut-elle la manutention et la livraison ?", a: "Non. La réception, le déchargement, la préparation de commandes, la préparation Amazon et la livraison sont chiffrés séparément, une fois que nous connaissons vos produits et vos volumes." },
      { q: "Comment obtenir un devis complet ?", a: "Utilisez le bouton sous le calculateur. Le nombre de palettes est transmis au formulaire de demande : vous n'ajoutez que vos coordonnées, vos produits et les prestations souhaitées." },
      { q: "Le calculateur inclut-il la TVA ?", a: "Oui. Il affiche le coût de stockage hors TVA, puis ajoute la TVA au taux normal britannique de 20 %, pour que vous voyiez les deux montants. Par exemple, 10 palettes pendant 4 semaines coûtent 180,00 £ HT, soit 216,00 £ TVA comprise." },
    ],
    related: ["/fr/tarifs-entreposage-royaume-uni", "/fr/stockage-palettes-royaume-uni", "/fr/calculateur-cbm-palettes", "/fr/planificateur-arrivee-conteneur", "/fr/demande-de-devis"],
    cta: { h2: "Transformez votre estimation en devis", text: "Envoyez-nous le nombre de palettes, la nature des produits et les prestations souhaitées ; nous chiffrerons le stockage, la manutention et la livraison pour votre activité." },
    quote: { label: "Demander un devis de stockage complet", service: "storage" },
  },
  {
    slug: "/fr/planificateur-arrivee-conteneur",
    kind: "service",
    serviceType: "Planification de l'arrivée d'un conteneur",
    modified: MODIFIED,
    title: "Planificateur d'arrivée de conteneur au Royaume-Uni",
    description:
      "Planificateur d'arrivée de conteneur au Royaume-Uni : port, taille, ETA et dédouanement, puis une checklist datée jusqu'au déchargement dans l'Essex.",
    label: "Planificateur d'arrivée de conteneur",
    eyebrow: "Outil gratuit",
    h1: "Planificateur d'arrivée de conteneur au Royaume-Uni",
    lead:
      "Choisissez le port d'arrivée, la taille du conteneur, le mode de chargement et l'ETA : le planificateur de LondraDepo établit une checklist datée pour amener le conteneur d'un port britannique jusqu'à notre entrepôt de Rayleigh (Essex), exploité par Arca Trade Group. Elle couvre le numéro GB EORI, les codes de nomenclature (commodity codes), la déclaration en douane, la pré-annonce à l'entrepôt, le transport, le déchargement, le comptage et l'enregistrement du stock dans Mintsoft WMS.",
    facts: [
      "Distances routières depuis Rayleigh : London Gateway 13 miles, Tilbury 16 miles, Felixstowe 62 miles",
      "Conteneurs FCL 20ft, 40ft et 40ft High Cube, et livraisons LCL acceptés",
      "Fret, transport et dédouanement disponibles via Arca Trade Group",
      "Stockage à partir de 4,50 £ HT par palette et par semaine, ou cross-dock pour une livraison ultérieure",
    ],
    sections: [
      {
        type: "planner",
        h2: "Planifier l'arrivée de votre conteneur",
        intro: "Modifiez une option et le plan se met à jour immédiatement. Rien n'est envoyé tant que vous ne demandez pas de devis ou ne nous écrivez pas.",
      },
      {
        type: "steps",
        h2: "Ce que couvre le plan d'arrivée",
        items: [
          { title: "Préparation douanière", text: "L'importateur doit disposer d'un numéro GB EORI et du code de nomenclature de chaque produit, et quelqu'un doit déposer la déclaration d'importation auprès du Customs Declaration Service (CDS) de HMRC." },
          { title: "Pré-annonce", text: "L'entrepôt a besoin du numéro de conteneur, de l'ETA, de la liste de colisage, du nombre de cartons par SKU et de l'indication si la marchandise est palettisée ou chargée en vrac." },
          { title: "Transport et créneau", text: "Le transport depuis le port est réservé via Arca Trade Group ou votre transitaire, et un créneau de livraison est convenu à Rayleigh." },
          { title: "Déchargement et contrôles", text: "Le conteneur est déchargé, la marchandise est comptée par rapport à la liste de colisage, et les dommages visibles sont photographiés et signalés." },
          { title: "Enregistrement du stock", text: "Les cartons en vrac sont palettisés et étiquetés si besoin, le stock est enregistré dans Mintsoft WMS, puis stocké ou réexpédié." },
        ],
      },
      {
        type: "table",
        h2: "Ports britanniques et distance routière jusqu'à l'entrepôt",
        intro: "Mesurée par itinéraire routier depuis SS6 7FY (novembre 2026). Durées en conditions de circulation fluide, en voiture.",
        head: ["Port", "Distance routière", "Durée type"],
        rows: [
          ["DP World London Gateway", "13 miles / 21 km", "env. 20 minutes"],
          ["Port de Tilbury", "16 miles / 26 km", "env. 20 minutes"],
          ["Port de Felixstowe", "62 miles / 99 km", "env. 1 h 15"],
        ],
      },
      {
        type: "text",
        h2: "Pourquoi les dates ne sont-elles que des suggestions ?",
        paras: [
          "Les heures d'arrivée des navires changent, les ports libèrent les conteneurs à des rythmes différents et la douane peut sélectionner des marchandises pour contrôle. Le planificateur part donc de votre ETA et propose des échéances pour les formalités et les réservations ; tout ce qui suit l'arrivée est présenté comme se déroulant une fois le conteneur libéré.",
          "Commencer les formalités douanières environ trois semaines avant l'arrivée, et envoyer la pré-annonce environ une semaine avant, laisse le temps de corriger les codes de nomenclature ou les documents manquants avant qu'ils ne retardent la livraison.",
        ],
      },
    ],
    faqs: [
      { q: "Quelles informations l'entrepôt doit-il recevoir avant l'arrivée d'un conteneur ?", a: "Le numéro de conteneur, l'ETA, la liste de colisage, le nombre de cartons par SKU et l'indication si la marchandise est palettisée ou chargée en vrac. Avec ces éléments, le déchargement peut être planifié et la palettisation ou l'étiquetage chiffrés avant l'arrivée." },
      { q: "À quelle distance se trouve l'entrepôt des ports à conteneurs britanniques ?", a: "Depuis Rayleigh, dans l'Essex, le port DP World London Gateway se situe à environ 13 miles par la route, le port de Tilbury à environ 16 miles et le port de Felixstowe à environ 62 miles." },
      { q: "Pouvez-vous organiser le transport et le dédouanement ?", a: "Oui. Arca Trade Group, qui exploite LondraDepo, peut organiser le transport depuis le port et déposer la déclaration d'importation, ou votre propre transitaire peut livrer directement à l'entrepôt." },
      { q: "Combien de palettes tiennent dans un conteneur ?", a: "Règle empirique : environ 10 palettes standard britanniques tiennent au sol d'un conteneur 20ft, et environ 20 dans un 40ft lorsqu'elles sont posées en une seule couche. Le nombre réel dépend de la taille et de la hauteur des palettes, ainsi que du mode de chargement." },
      { q: "Les dates du planificateur sont-elles garanties ?", a: "Non. Le planificateur propose des échéances calculées à rebours depuis votre ETA. Les heures d'arrivée des navires, la libération au port et les contrôles douaniers peuvent changer ; les étapes après l'arrivée sont donc présentées comme se déroulant une fois le conteneur libéré." },
    ],
    related: ["/fr/demande-de-devis", "/fr/entrepot-royaume-uni", "/fr/stockage-palettes-royaume-uni", "/fr/logistique-3pl-royaume-uni", "/fr/calculateur-cout-stockage", "/fr/calculateur-cbm-palettes"],
    cta: { h2: "Transformez votre plan en devis", text: "Envoyez le numéro de conteneur, le port, l'ETA et la liste de colisage ; nous chiffrerons le déchargement, le stockage et la livraison. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc." },
    quote: { label: "Demander un devis de déchargement", service: "container-unloading" },
  },
];
