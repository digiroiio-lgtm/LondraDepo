import type { EnPage } from "../en/types";
import { teamQuote } from "@/content/quotes";

/**
 * French pages (wave 1), rendered by EnPageView in French. Facts are limited to what the EN and DE source pages
 * already state: address, road distances from SS6 7FY, the 4,50 £ HT pallet rate, Mintsoft WMS, Arca Trade Group
 * freight and customs, BIFA membership, no fixed minimum, not a bonded warehouse. The team works in English and
 * Turkish, so no page promises French-language service; enquiries may be written in French or English.
 */
const MODIFIED = "2026-12-02";
const UPDATED = "2 décembre 2026";

export const frPages: EnPage[] = [
  {
    slug: "/fr",
    kind: "home",
    modified: MODIFIED,
    title: "Entrepôt au Royaume-Uni, fulfillment et distribution",
    description:
      "Entrepôt 3PL à Rayleigh, Essex : palettes dès 4,50 £ HT par semaine, déchargement de conteneurs, fulfillment e-commerce et distribution au Royaume-Uni.",
    label: "Accueil",
    eyebrow: "Entrepôt 3PL au Royaume-Uni · Essex, près de Londres",
    h1: "Entrepôt, fulfillment et distribution au Royaume-Uni",
    lead:
      "LondraDepo est un entrepôt 3PL (prestataire logistique tiers) situé à Unit 19 Arterial Park, Rayleigh, dans l'Essex. Exploité par Arca Trade Group Ltd, nous déchargeons les conteneurs, stockons les marchandises sur palettes ou en rayonnage à partir de 4,50 £ HT par palette et par semaine, préparons les commandes et livrons dans tout le Royaume-Uni. Les entreprises internationales peuvent ainsi vendre au Royaume-Uni sans ouvrir leur propre entrepôt ni recruter sur place.",
    facts: [
      "Entrepôt : Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY",
      "Stockage de palettes à partir de 4,50 £ HT par palette et par semaine",
      "Distances par la route : London Gateway 13 miles, Tilbury 16 miles, centre de Londres 37 miles, Felixstowe 62 miles",
      "Réception de conteneurs FCL et LCL, y compris les 40ft high-cube",
      "Stocks gérés dans Mintsoft WMS (logiciel tiers de gestion d'entrepôt)",
      "Exploité par Arca Trade Group Ltd (n° 13247691), membre de la BIFA ; équipe en anglais et en turc",
    ],
    sections: [
      {
        type: "text",
        h2: "Que fait LondraDepo pour les entreprises internationales ?",
        paras: [
          "LondraDepo offre aux fabricants, importateurs et marques en ligne étrangers une activité britannique clés en main. Nous recevons des marchandises de tous pays, les stockons dans notre entrepôt de l'Essex, préparons les commandes professionnelles et particuliers et les livrons partout en Grande-Bretagne. Vous continuez à vendre ; nous assurons la logistique physique au Royaume-Uni.",
          "La prestation regroupe six activités liées : réception et déchargement des conteneurs, stockage de palettes et de cartons, gestion des stocks dans Mintsoft WMS, préparation de commandes pour l'e-commerce et le grossiste, préparation Amazon FBA et distribution au Royaume-Uni par colis ou par palette. Comme ces opérations ont lieu dans un seul bâtiment, les marchandises ne sont manipulées qu'une fois, au lieu de transiter entre une zone de déchargement portuaire, un site de stockage et un centre de fulfillment distinct. Cela compte, car les ventes en ligne représentaient environ 28 % de l'ensemble des ventes au détail en Grande-Bretagne en 2026, contre 19,2 % en 2019, selon l'Office for National Statistics. Ce niveau est nettement supérieur à la part du e-commerce dans le commerce de détail que le US Census Bureau publie pour les États-Unis ; la plupart des marques qui entrent sur le marché britannique ont donc besoin d'une préparation de colis et de palettes à partir du même stock.",
          "LondraDepo est la marque d'entrepôt d'Arca Trade Group, qui organise aussi le transport international et le dédouanement britannique. Un même groupe peut ainsi acheminer vos marchandises de l'usine jusqu'au client britannique, ou vous pouvez utiliser votre propre transitaire et ne recourir qu'à l'entrepôt.",
        ],
      },
      {
        type: "text",
        h2: "Où se trouve l'entrepôt et à quelle distance des ports britanniques ?",
        paras: [
          "L'entrepôt est situé à Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. Par la route, il se trouve à environ 13 miles de DP World London Gateway, 16 miles du port de Tilbury, 37 miles du centre de Londres et 62 miles du port de Felixstowe, le plus grand port à conteneurs du Royaume-Uni.",
          "Nous avons mesuré ces distances avec un calcul d'itinéraire routier entre notre code postal et celui de chaque port, en novembre 2026. En circulation fluide, une voiture met environ 20 minutes pour rejoindre London Gateway ou Tilbury, environ une heure pour le centre de Londres et près de 1 h 15 pour Felixstowe ; les camions et les heures de pointe prennent davantage de temps. L'A127 relie le site à la M25, ce qui permet d'acheminer palettes et colis vers toutes les régions de Grande-Bretagne.",
          "En pourcentage, London Gateway est 79 % plus proche de nous par la route que Felixstowe, et Tilbury 74 % plus proche. Felixstowe reste important : selon des estimations du secteur, il accueille environ 40 % du trafic conteneurisé britannique, et de nombreux envois maritimes en provenance d'Asie y arrivent. Rayleigh n'est pas un site portuaire et nous ne le présentons pas comme tel. Les conteneurs sont acheminés du port jusqu'à notre quai de chargement, déchargés sur place, puis stockés ou expédiés directement aux clients.",
        ],
      },
      { type: "distances" },
      {
        type: "text",
        h2: "Combien coûte l'entreposage au Royaume-Uni chez LondraDepo ?",
        paras: [
          "Le stockage standard de palettes chez LondraDepo commence à 4,50 £ HT par palette et par semaine. Stocker 10 palettes standard pendant quatre semaines représente donc à partir de 180 £ HT. Le déchargement, la préparation de commandes, l'étiquetage, les retours, la livraison et le dédouanement sont chiffrés séparément, car ils dépendent de vos produits et de votre profil de commandes.",
          "À titre de comparaison, un indice britannique publié sur les prestataires 3PL situe le stockage courant du marché intermédiaire autour de 3 à 5 £ par palette et par semaine, les espaces premium du Sud-Est et les surcapacités de courte durée pouvant atteindre environ 6,50 £. Notre tarif de départ de 4,50 £ est inférieur de 10 % à la fourchette haute du marché intermédiaire (5 £) et de 31 % au tarif premium (6,50 £). Nous le publions pour que vous puissiez budgéter avant de nous contacter.",
          "La préparation de commandes est facturée à la commande, avec des frais de base pour le premier article et des frais plus faibles pour chaque article supplémentaire. La préparation Amazon FBA est facturée à l'unité et par tâche ; la préparation standard se situe souvent autour de 0,30 à 0,60 £ par unité sur le marché britannique, mais il s'agit d'une indication sectorielle et non de notre devis.",
        ],
      },
      {
        type: "table",
        h2: "Exemples de coûts de stockage (4 semaines, stockage seul)",
        head: ["Palettes", "Tarif hebdomadaire", "Stockage 4 semaines à partir de"],
        rows: [
          ["5", "4,50 £ HT par palette", "90 £ HT"],
          ["10", "4,50 £ HT par palette", "180 £ HT"],
          ["20", "4,50 £ HT par palette", "360 £ HT"],
        ],
        note: "Exemples à tarif de départ, et non un devis définitif. Le format des palettes, le type de produit, la durée et le niveau d'activité modifient le total. Source de la fourchette de marché : indice 3PL britannique publié par eightx.co.",
      },
      {
        type: "text",
        h2: "Comment se déroule un import au Royaume-Uni avec LondraDepo ?",
        paras: [
          "Un import passant par nous suit six étapes : planifier l'envoi, réserver le transport, dédouaner au Royaume-Uni, livrer à Rayleigh, décharger et enregistrer le stock dans le WMS, puis préparer les commandes. Arca Trade Group peut prendre en charge le transport et la déclaration en douane ; LondraDepo gère tout ce qui se passe à partir de l'arrivée des marchandises à l'entrepôt.",
          "Arca Trade Group propose le fret maritime et aérien dans le monde entier, le transport routier entre le Royaume-Uni et l'Europe, ainsi que le fret ferroviaire intermodal depuis l'Extrême-Orient et l'Europe. Son équipe douane établit les déclarations d'importation pour le compte de ses clients et conseille sur les codes NC et l'origine préférentielle.",
          "L'importateur, en général vous-même, doit disposer d'un numéro GB EORI et reste responsable des droits de douane et de la TVA à l'importation. La TVA à l'importation est en principe au taux normal britannique de 20 %, avec un taux réduit de 5 % et un taux zéro de 0 % pour certains produits ; les entreprises assujetties à la TVA peuvent souvent la déclarer via la comptabilisation différée de la TVA (postponed VAT accounting). Pour les droits, le GOV.UK indique qu'un peu moins de la moitié des lignes tarifaires britanniques de la nation la plus favorisée sont fixées à 0 %, et que les marchandises répondant aux règles d'origine de l'accord de commerce et de coopération UE–Royaume-Uni peuvent entrer à un tarif de 0 %. Pour les exportateurs américains, le guide pays de l'US International Trade Administration indique que la plupart des biens industriels n'ont pas besoin de licence d'importation au Royaume-Uni. LondraDepo n'est pas un entrepôt sous douane : les marchandises sont stockées après avoir été dédouanées.",
        ],
      },
      {
        type: "quote",
        text: "Arca Trade fully understand the importance of completing accurate and timely declarations to customs on behalf of our customers.",
        cite: "Arca Trade Group, Customs Clearance (company website)",
        sourceLabel: "arcatrade.co.uk/services",
        sourceHref: "https://arcatrade.co.uk/services",
      },
      {
        type: "text",
        h2: "Pouvez-vous gérer les commandes Shopify, Amazon et grossiste ?",
        paras: [
          "Oui. Nous préparons les commandes des boutiques Shopify, des vendeurs Amazon en Fulfilled by Merchant (FBM) et des clients grossistes à partir du même stock, et nous préparons aussi les marchandises pour Amazon FBA. LondraDepo n'est pas un partenaire officiel de Shopify ni d'Amazon ; nous assurons un stockage et un fulfillment indépendants pour les entreprises qui vendent sur ces plateformes.",
          "Lorsqu'une commande en ligne arrive, elle est transmise à Mintsoft WMS, prélevée dans le stock, emballée dans un conditionnement adapté, étiquetée puis remise au transporteur. Les commandes grossiste suivent le même circuit au niveau de la palette ou du carton, avec des bordereaux de livraison pour chaque client. Les retours sont réceptionnés, contrôlés et remis en stock lorsque c'est possible.",
          "Pour Amazon FBA, nous apposons les étiquettes FNSKU, vérifions l'emballage au regard des règles d'Amazon, vous aidons à créer les plans d'expédition dans Seller Central et livrons le centre de fulfillment attribué par Amazon. Une fois la préparation terminée, le stock atteint en général le centre Amazon en 2 à 5 jours ouvrés. Les données de recherche montrent déjà une demande de la part des marchands britanniques qui cherchent un fulfillment Shopify, ce qui fait de cette prestation un service central.",
        ],
      },
      {
        type: "text",
        h2: "Quels résultats les clients ont-ils obtenus avec LondraDepo ?",
        paras: [
          "Nous publions sept opérations britanniques en cours dans six secteurs, dont au moins quatre (57 %) concernent des fabricants qui expédient depuis la Turquie. L'exemple le plus net est celui d'un producteur de tortillas et de pains plats basé à Ankara, qui est entré au Royaume-Uni avec une seule palette test et expédie aujourd'hui six conteneurs 40ft high-cube par mois vers notre entrepôt pour la distribution B2B et grand public.",
          "Cruyff, la marque de mode qui porte l'héritage de Johan Cruyff, a transféré l'expédition de ses commandes britanniques depuis les Pays-Bas vers un fulfillment depuis l'Essex, réduisant d'environ 80 % les délais de livraison au Royaume-Uni et proposant la livraison du lendemain et en 2 jours. Un fournisseur de pièces détachées automobiles OEM et après-vente dispose désormais d'un suivi des dommages documenté par photos à 100 % à la réception comme à l'expédition, avec une livraison du lendemain aux concessionnaires britanniques.",
          "Un fabricant de housses de siège automobile et de simili cuir traite le jour même les commandes eBay, Amazon et ateliers, et un producteur de boîtes à pizza approvisionne des restaurants britanniques selon des calendriers de livraison hebdomadaires ou mensuels, avec des alertes de stock bas. Chaque page d'étude de cas explique la mise en place étape par étape.",
        ],
      },
      {
        type: "text",
        h2: "Comment le stock est-il suivi et reporté ?",
        paras: [
          "Chaque mouvement de stock est enregistré dans Mintsoft WMS, un système de gestion d'entrepôt tiers que LondraDepo utilise mais ne possède pas. Les niveaux de stock, les réceptions, les commandes sortantes et leur statut sont enregistrés en temps réel, et des alertes de stock bas peuvent être définies par produit.",
          "À la réception, 100 % des livraisons sont comptées par rapport à la liste de colisage et tout dommage visible est photographié et signalé, afin que vous puissiez faire valoir une réclamation auprès d'un fournisseur ou d'un transporteur. Pour les marchandises de grande valeur ou fragiles, comme les pièces automobiles peintes, des photos sont aussi prises à l'expédition. Les palettes sont numérotées et l'entrepôt est fermé à clé, surveillé par vidéosurveillance et à accès contrôlé.",
          "Des rapports de stock réguliers et des synthèses de mouvements sont envoyés selon un calendrier convenu, en anglais ou en turc. Des registres par lot sont disponibles pour les clients qui ont besoin de traçabilité, comme notre client du secteur de l'emballage pour la préparation aux rappels produits.",
        ],
      },
      teamQuote("yusufStock"),
      {
        type: "text",
        h2: "Qui dirige LondraDepo ?",
        paras: [
          "LondraDepo est exploité par Arca Trade Group Ltd, société enregistrée en Angleterre et au pays de Galles sous le numéro 13247691 et constituée en mars 2021. Le groupe a été fondé à Basildon, dans l'Essex, est membre enregistré de la British International Freight Association (BIFA) et exploite désormais son entrepôt et ses bureaux depuis le site de Rayleigh.",
          "Le fondateur, Sertaç Yılmaz, compte 18 ans d'expérience en logistique, couvrant les exportations vers le Royaume-Uni, l'entreposage et le fulfillment, et participe au réseau Global Logistics Alliance. Les opérations quotidiennes de l'entrepôt sont dirigées par Yusuf Barış, Operations Manager. L'équipe travaille en anglais et en turc, et le bureau est ouvert de 07h45 à 17h30, heure du Royaume-Uni.",
          "Vous pouvez vérifier la société sur Companies House, dans l'annuaire des membres de la BIFA et sur LinkedIn.",
        ],
      },
      teamQuote("sertacFounder"),
      {
        type: "quote",
        text: "At Arca Trade Group, our aim is to make the logistics process as smooth as possible for our business partners.",
        cite: "Arca Trade Group (company website)",
        sourceLabel: "arcatrade.co.uk",
        sourceHref: "https://arcatrade.co.uk/",
      },
      {
        type: "sources",
        h2: "Sources des chiffres de cette page",
        items: [
          { label: "Office for National Statistics : ventes en ligne en pourcentage des ventes totales au détail (série J4MC)", href: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/timeseries/j4mc" },
          { label: "GOV.UK : tarif intégré du Royaume-Uni (part des lignes tarifaires à 0 % NPF)", href: "https://www.gov.uk/government/publications/the-uks-integrated-tariff-schedule/the-uks-integrated-tariff-schedule" },
          { label: "GOV.UK : taux de TVA (20 % normal, 5 % réduit, 0 % zéro)", href: "https://www.gov.uk/vat-rates" },
          { label: "US International Trade Administration (trade.gov) : exigences d'importation au Royaume-Uni et documents", href: "https://www.trade.gov/country-commercial-guides/united-kingdom-import-requirements-and-documentation" },
          { label: "US Census Bureau (census.gov) : ventes trimestrielles de commerce électronique de détail", href: "https://www.census.gov/retail/ecommerce.html" },
          { label: "Wikipedia : Port de Felixstowe (part du trafic conteneurisé britannique)", href: "https://en.wikipedia.org/wiki/Port_of_Felixstowe" },
          { label: "Wikipedia : London Gateway (port à conteneurs en eau profonde à Thurrock)", href: "https://en.wikipedia.org/wiki/London_Gateway" },
          { label: "Wikipedia : Port de Tilbury", href: "https://en.wikipedia.org/wiki/Port_of_Tilbury" },
          { label: "Wikipedia : Prestataire logistique tiers (3PL)", href: "https://en.wikipedia.org/wiki/Third-party_logistics" },
          { label: "Wikipedia : accord de commerce et de coopération UE–Royaume-Uni (tarifs de 0 % pour les marchandises originaires)", href: "https://en.wikipedia.org/wiki/EU%E2%80%93UK_Trade_and_Cooperation_Agreement" },
          { label: "Wikipedia : Incoterms", href: "https://en.wikipedia.org/wiki/Incoterms" },
          { label: "eightx : indice des coûts 3PL au Royaume-Uni (fourchette de prix du stockage de palettes)", href: "https://eightx.co/blog/uk-3pl-cost-index" },
          { label: "Distances : calcul d'itinéraire routier depuis SS6 7FY vers le code postal de chaque port, novembre 2026 (OSRM)", href: "https://project-osrm.org/" },
        ],
      },
      {
        type: "text",
        h2: "Comment démarrer avec un entrepôt au Royaume-Uni ?",
        paras: [
          "Démarrer prend quatre étapes : nous envoyer vos besoins, recevoir un devis ligne par ligne, expédier un premier volume et passer en exploitation. Il n'existe pas de minimum fixe ; beaucoup de clients commencent avec une ou quelques palettes et passent aux conteneurs complets une fois la demande britannique confirmée.",
          "Pour un devis précis, indiquez-nous le type de produit, le nombre de palettes ou de cartons avec leurs dimensions et leurs poids, le volume de commandes mensuel prévu, le nombre de références, vos canaux de vente et le mode d'arrivée des marchandises. Si vous avez aussi besoin de fret ou de dédouanement, précisez le pays d'origine et les Incoterms.",
          "Vous pouvez demander un devis en ligne en environ deux minutes, nous écrire sur WhatsApp au +44 7554 195190 ou appeler le bureau au +44 1268 203 283.",
        ],
      },
    ],
    faqs: [
      { q: "Où se trouve l'entrepôt LondraDepo ?", a: "Notre entrepôt est situé à Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Royaume-Uni. Par la route, il se trouve à environ 13 miles de London Gateway, 16 miles de Tilbury, 37 miles du centre de Londres et 62 miles de Felixstowe." },
      { q: "Quel est le prix d'entrée pour stocker des palettes chez LondraDepo ?", a: "Le stockage standard de palettes commence à 4,50 £ HT par palette et par semaine, soit 180 £ HT pour 10 palettes pendant quatre semaines. Le déchargement, la préparation, le fulfillment et la livraison sont chiffrés séparément selon vos produits et vos volumes." },
      { q: "Pouvez-vous acheminer des marchandises depuis l'étranger jusqu'au Royaume-Uni ?", a: "Le service d'entreposage de LondraDepo commence à l'arrivée des marchandises au Royaume-Uni. Le fret international par mer, air, route et rail ainsi que le dédouanement sont proposés par notre maison mère Arca Trade Group, ce qui permet de chiffrer transport et stockage ensemble. Vous pouvez aussi utiliser votre propre transitaire." },
      { q: "Pouvez-vous gérer les commandes Shopify et Amazon ?", a: "Oui. Nous stockons le stock et préparons les commandes pour les entreprises qui vendent sur Shopify et Amazon (FBM), et nous préparons le stock pour Amazon FBA. LondraDepo n'est pas un partenaire officiel de Shopify ni d'Amazon." },
      { q: "Existe-t-il un volume minimum ?", a: "Il n'existe pas de quantité minimale fixe de palettes. Les entreprises peuvent commencer avec un petit volume test puis augmenter progressivement ; les conditions d'acceptation sont confirmées au stade du devis." },
      { q: "LondraDepo est-il un entrepôt sous douane ?", a: "Non. LondraDepo n'est pas un entrepôt sous douane ni un entrepôt sous statut d'entrepôt agréé par HMRC. Les marchandises sont stockées après avoir été dédouanées et mises en libre pratique au Royaume-Uni." },
    ],
    related: ["/fr/entrepot-royaume-uni", "/fr/logistique-3pl-royaume-uni", "/fr/stockage-palettes-royaume-uni", "/fr/fulfillment-royaume-uni", "/fr/tarifs-entreposage-royaume-uni", "/fr/entrepot-pour-entreprises-francaises", "/fr/preparation-amazon-fba-royaume-uni", "/fr/a-propos"],
    cta: { h2: "Planifiez votre activité au Royaume-Uni", text: "Indiquez-nous votre type de produit, le nombre estimé de palettes ou de cartons, vos commandes mensuelles et vos canaux de vente ; nous préparerons un devis." },
    quote: { label: "Demander un devis", service: "storage" },
  },
  {
    slug: "/fr/a-propos",
    kind: "service",
    modified: MODIFIED,
    title: "À propos de LondraDepo : entrepôt au Royaume-Uni",
    description:
      "Découvrez LondraDepo, entrepôt au Royaume-Uni exploité par Arca Trade Group Ltd, membre de la BIFA, à Rayleigh (Essex), pour les marques internationales.",
    label: "À propos",
    h1: "À propos de LondraDepo, entrepôt au Royaume-Uni",
    lead:
      "LondraDepo.com est la marque d'entrepôt et de fulfillment d'Arca Trade Group Ltd, société enregistrée en Angleterre et au pays de Galles (n° 13247691) et active depuis 2021. Nous exploitons un entrepôt physique à Rayleigh, dans l'Essex, et prenons en charge la réception des conteneurs jusqu'à la livraison au Royaume-Uni pour les marques qui vendent au Royaume-Uni depuis l'étranger.",
    facts: [
      "Entité juridique : Arca Trade Group Ltd · n° 13247691 · TVA GB353315322",
      "Membre enregistré de la BIFA (British International Freight Association)",
      "Entrepôt : Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY",
      "Langues : anglais et turc",
      "Zone desservie : l'ensemble du Royaume-Uni",
      "Bureau : +44 1268 203 283 · 07h45–17h30, heure du Royaume-Uni",
    ],
    sections: [
      {
        type: "text",
        h2: "Un point d'appui logistique physique au Royaume-Uni",
        paras: [
          "Notre entrepôt se trouve dans la zone industrielle d'Arterial Park, à Rayleigh. Le site est à environ 40 minutes de l'est de Londres, à 20–30 minutes des ports de Tilbury et de London Gateway, et à environ 62 miles (près de 1 h 15) par la route de Felixstowe, le plus grand port à conteneurs du Royaume-Uni. Les conteneurs complets (FCL) sont livrés et déchargés directement sur le site, et la M25 nous relie au reste du pays.",
          "L'exploitation repose sur Mintsoft WMS : les niveaux de stock, les mouvements entrants et sortants et le statut des commandes sont enregistrés en temps réel. Le même dispositif prend en charge la préparation Amazon FBA, le fulfillment Shopify et e-commerce, et la distribution B2B aux grossistes.",
        ],
      },
      {
        type: "list",
        h2: "Une partie d'Arca Trade Group",
        intro:
          "LondraDepo est la marque d'entrepôt et de fulfillment d'Arca Trade Group, prestataire logistique fondé à Basildon, dans l'Essex, et désormais installé sur le même site de Rayleigh. Arca Trade Group intervient dans deux grands domaines, le transport et l'entreposage, avec un axe commercial fort entre la Turquie et le Royaume-Uni et l'Irlande. En plus des services d'entrepôt de LondraDepo, le groupe propose :",
        items: [
          "Fret maritime vers et depuis tous les continents",
          "Fret aérien pour les marchandises urgentes",
          "Transport routier entre le Royaume-Uni et l'Europe, en groupage et en chargement complet",
          "Fret ferroviaire intermodal depuis l'Extrême-Orient et l'Europe vers le Royaume-Uni",
          "Dédouanement, y compris les déclarations pour le compte des clients et les conseils sur les codes NC et les préférences",
          "Transport de marchandises de projet (project cargo)",
        ],
        outro: "Une entreprise internationale peut ainsi confier à un seul groupe le transport, le dédouanement, le stockage et la distribution au Royaume-Uni. Le fret et les services de dédouanement sont chiffrés par Arca Trade Group.",
      },
      {
        type: "text",
        h2: "Qui dirige l'activité ?",
        paras: [
          "LondraDepo a été fondé par Sertaç Yılmaz, cofondateur d'Arca Trade Group, qui compte 18 ans d'expérience en logistique, notamment dans les processus d'exportation vers le Royaume-Uni, l'entreposage et le fulfillment. Les opérations quotidiennes de l'entrepôt sont dirigées par Yusuf Barış, Operations Manager.",
          "Notre fondateur est membre du réseau Global Logistics Alliance (GLA) et participe à la 15e conférence mondiale GLA à Bangkok, en 2026.",
        ],
      },
      teamQuote("sertacFounder"),
      teamQuote("yusufGoodsIn"),
      {
        type: "list",
        h2: "Où vérifier nos informations",
        items: [
          "Companies House : Arca Trade Group Ltd, n° 13247691",
          "Annuaire des membres de la BIFA : Arca Trade Group Ltd",
          "LinkedIn : linkedin.com/company/arcatradegroup",
        ],
      },
    ],
    faqs: [
      { q: "Qui dirige LondraDepo ?", a: "LondraDepo est la marque d'entrepôt d'Arca Trade Group Ltd, société britannique (n° 13247691) et membre de la BIFA. Elle a été fondée par Sertaç Yılmaz, qui compte 18 ans d'expérience en logistique ; les opérations quotidiennes de l'entrepôt sont dirigées par Yusuf Barış, Operations Manager." },
      { q: "Où se situe LondraDepo ?", a: "L'entrepôt est situé à Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. Il se trouve à environ 13 miles par la route de London Gateway, 16 miles du port de Tilbury et 37 miles du centre de Londres." },
      { q: "Quels services propose LondraDepo ?", a: "LondraDepo assure la réception et le déchargement des conteneurs, le stockage de palettes et de cartons, la gestion des stocks dans Mintsoft WMS, la préparation de commandes, la préparation Amazon FBA et la distribution au Royaume-Uni. Le fret international et le dédouanement britannique sont disponibles auprès d'Arca Trade Group." },
      { q: "Quelle est la différence entre LondraDepo et Arca Trade Group ?", a: "LondraDepo est la marque d'entrepôt et de fulfillment ; Arca Trade Group Ltd est la société qui l'exploite. Arca Trade Group assure aussi le fret international et le dédouanement, que vous pouvez utiliser avec l'entrepôt ou remplacer par votre propre transitaire." },
      { q: "Puis-je vérifier LondraDepo avant de travailler avec vous ?", a: "Oui. Arca Trade Group Ltd figure au registre Companies House sous le numéro 13247691 et apparaît dans l'annuaire des membres de la BIFA ainsi que sur LinkedIn. Vous pouvez aussi réserver un appel de 15 minutes avec l'équipe avant d'envoyer vos marchandises." },
    ],
    related: ["/fr/entrepot-royaume-uni", "/fr/logistique-3pl-royaume-uni", "/fr/contact"],
    cta: { h2: "Organisons votre activité au Royaume-Uni", text: "Nous concevrons une organisation adaptée à vos produits, vos volumes et vos canaux de vente." },
    quote: { label: "Demander un devis", service: "storage" },
  },
  {
    slug: "/fr/contact",
    kind: "contact",
    modified: MODIFIED,
    title: "Contacter un entrepôt au Royaume-Uni : LondraDepo",
    description:
      "Contacter un entrepôt au Royaume-Uni : LondraDepo, WhatsApp ou téléphone au +44 7554 195190. Entrepôt à Rayleigh, Essex SS6 7FY, pour devis et échanges.",
    label: "Contact",
    h1: "Contacter un entrepôt au Royaume-Uni, LondraDepo à Essex",
    lead:
      "Le moyen le plus rapide de nous joindre est WhatsApp ou le téléphone au +44 7554 195190. Indiquez-nous votre type de produit, vos volumes et les services souhaités ; nous revenons vers vous avec une offre personnalisée. Vous pouvez nous écrire en français ou en anglais ; notre équipe travaille en anglais et en turc.",
    facts: [
      "WhatsApp et téléphone : +44 7554 195190",
      "E-mail : support@londradepo.com",
      "Entrepôt : Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Royaume-Uni",
      "Bureau Arca Trade Group : +44 1268 203 283 · Sales@arcatrade.co.uk · 07h45–17h30, heure du Royaume-Uni",
      "Zone de livraison : l'ensemble du Royaume-Uni, dont Londres, Birmingham, Manchester et Leeds",
      "Langues : anglais et turc",
    ],
    sections: [
      {
        type: "list",
        h2: "Ce qu'il faut indiquer dans votre demande",
        items: [
          "Type de produit et besoins de manutention particuliers",
          "Nombre estimé de palettes ou de cartons, avec dimensions et poids",
          "Volume de commandes mensuel prévu et nombre de références",
          "Canaux de vente (site web, Shopify, Amazon, grossiste)",
          "Services souhaités : stockage, fulfillment, préparation Amazon, manutention, distribution",
          "Mode d'arrivée des marchandises (FCL, LCL, palettes, colis) et pays d'origine",
        ],
      },
    ],
    faqs: [
      { q: "Quel est le moyen le plus rapide de contacter LondraDepo ?", a: "WhatsApp au +44 7554 195190 est en général le moyen le plus rapide de joindre l'équipe. Vous pouvez aussi appeler ce même numéro, téléphoner au bureau au +44 1268 203 283, utiliser le formulaire de devis ou réserver un appel de 15 minutes." },
      { q: "Quels sont vos horaires d'ouverture ?", a: "Le bureau est ouvert de 07h45 à 17h30, heure du Royaume-Uni. Les messages et demandes de devis envoyés en dehors de ces horaires sont traités par l'équipe dès que le bureau ouvre à nouveau, à l'heure indiquée ci-dessus." },
      { q: "Parlez-vous turc en plus de l'anglais ?", a: "Oui. L'équipe LondraDepo travaille en anglais et en turc ; vous pouvez donc échanger sur votre activité britannique, vos documents et vos rapports de stock dans l'une de ces deux langues." },
      { q: "Puis-je visiter l'entrepôt avant d'envoyer mes marchandises ?", a: "Demandez à l'équipe une visite ou une présentation vidéo de l'entrepôt situé à Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. Vous pouvez aussi réserver un appel de 15 minutes pour présenter votre activité au préalable." },
    ],
    related: ["/fr/tarifs-entreposage-royaume-uni", "/fr/a-propos", "/fr/entrepot-royaume-uni", "/fr/demande-de-devis"],
    quote: { label: "Demander un devis", service: "storage" },
  },
  {
    slug: "/fr/entrepot-pour-entreprises-francaises",
    kind: "service",
    serviceType: "Entrepôt au Royaume-Uni pour entreprises françaises",
    modified: MODIFIED,
    title: "Entrepôt au Royaume-Uni pour entreprises françaises",
    description:
      "Entrepôt au Royaume-Uni pour entreprises françaises : dédouanement, stockage à Essex et distribution. Palettes dès 4,50 £ HT par semaine, sans minimum fixe.",
    label: "Pour entreprises françaises",
    eyebrow: "Fabricants, marques et vendeurs Amazon basés en France",
    h1: "Entrepôt au Royaume-Uni pour les entreprises françaises",
    lead:
      "Depuis le Brexit, chaque envoi depuis la France doit être dédouané. Plutôt que d'expédier chaque commande séparément, vous pouvez acheminer une partie plus importante, la dédouaner une fois et la conserver dans un entrepôt britannique. LondraDepo, à Rayleigh dans l'Essex, reçoit les livraisons depuis la France et l'UE, stocke à partir de 4,50 £ HT par palette et par semaine, sans minimum fixe, et traite vos commandes B2B et e-commerce.",
    facts: [
      "Une seule déclaration en douane pour une partie entière, au lieu de nombreux envois séparés",
      "Transport routier UK–Europe, en groupage et en chargement complet, via Arca Trade Group",
      "Entrepôt à 13 miles de London Gateway, environ 37 miles du centre de Londres",
      "Palettes à partir de 4,50 £ HT par semaine, sans minimum fixe",
      "Mintsoft WMS : stocks et commandes consultables à tout moment",
      "Équipe en anglais et en turc ; demandes possibles en français ou en anglais",
    ],
    sections: [
      {
        type: "cards",
        h2: "Vendre au Royaume-Uni depuis la France : les secteurs concernés",
        intro: "Un entrepôt au Royaume-Uni convient aux entreprises qui livrent régulièrement des clients britanniques sans y avoir d'implantation, par exemple :",
        items: [
          { title: "Pièces automobiles", text: "Adapté aux fabricants et distributeurs qui approvisionnent des garages, concessionnaires et distributeurs au Royaume-Uni depuis un stock local." },
          { title: "Équipements industriels", text: "Adapté aux machines, composants et pièces détachées stockés sur palettes et livrés à des clients professionnels." },
          { title: "Outillage", text: "Adapté aux fabricants d'outils qui servent des revendeurs spécialisés et des clients en ligne au Royaume-Uni depuis un stock." },
          { title: "Appareils électriques", text: "Adapté aux produits électriques et accessoires vendus par des revendeurs et des boutiques propres au Royaume-Uni." },
          { title: "Emballages", text: "Adapté aux fabricants d'emballages qui effectuent des livraisons régulières de palettes et des livraisons à appel vers des clients B2B." },
          { title: "Maison et jardin", text: "Adapté aux marques qui approvisionnent revendeurs et particuliers au Royaume-Uni, y compris avec des volumes saisonniers." },
          { title: "Vendeurs Amazon", text: "Adapté aux vendeurs qui souhaitent regrouper la préparation FBA et un stock hors Amazon en un seul lieu." },
        ],
      },
      {
        type: "steps",
        h2: "Exporter vers le Royaume-Uni depuis la France, étape par étape",
        items: [
          { title: "Transport", text: "Un lot de marchandises voyage par camion ou par voie maritime de la France vers le Royaume-Uni." },
          { title: "Dédouanement", text: "La déclaration en douane britannique est assurée par Arca Trade Group ou par votre propre agent en douane." },
          { title: "Entrepôt", text: "Déchargement, comptage et mise en stock à Essex, enregistrés dans Mintsoft WMS." },
          { title: "Vente", text: "Les commandes B2B et e-commerce sont exécutées à partir du stock local." },
        ],
      },
      {
        type: "links",
        h2: "Nos services au Royaume-Uni",
        items: [
          { href: "/fr/entrepot-royaume-uni", title: "Entrepôt au Royaume-Uni", text: "Réception, stockage et expédition depuis l'Essex.", tag: "Service" },
          { href: "/fr/stockage-palettes-royaume-uni", title: "Stockage de palettes", text: "Stockage de palettes à partir de 4,50 £ HT par semaine.", tag: "Service" },
          { href: "/fr/preparation-amazon-fba-royaume-uni", title: "Préparation Amazon FBA", text: "Préparation de vos produits pour les centres Amazon au Royaume-Uni.", tag: "Service" },
          { href: "/fr/tarifs-entreposage-royaume-uni", title: "Tarifs d'entreposage", text: "Comment se compose un devis d'entrepôt au Royaume-Uni.", tag: "Tarifs" },
        ],
      },
    ],
    faqs: [
      { q: "Pourquoi un entrepôt au Royaume-Uni est-il utile à une entreprise française ?", a: "Depuis le Brexit, chaque envoi depuis la France nécessite une déclaration en douane. Si vous expédiez une partie plus importante et conservez le stock au Royaume-Uni, vous dédouanez une seule fois puis livrez vos clients depuis un entrepôt local." },
      { q: "Faut-il créer une société au Royaume-Uni ?", a: "Pas toujours. De nombreuses entreprises de l'UE importent en tant qu'entreprise étrangère disposant d'un numéro GB EORI. Les questions de TVA et de rôle d'importateur doivent être clarifiées avec un conseiller fiscal avant le premier envoi." },
      { q: "Comment la marchandise arrive-t-elle de France jusqu'à votre entrepôt ?", a: "Arca Trade Group organise le transport routier depuis l'Europe, en groupage comme en chargement complet, ainsi que la déclaration en douane. Vous pouvez aussi mandater votre propre transitaire, qui prendra alors en charge le transport jusqu'à Rayleigh et la déclaration en douane." },
      { q: "Le stockage convient-il aux entreprises d'autres pays de l'UE ?", a: "Oui. Les procédures s'appliquent aux livraisons depuis l'ensemble de l'UE, y compris aux fabricants, marques et vendeurs Amazon basés en France ou dans d'autres pays de l'Union qui vendent à des clients britanniques sans entrepôt propre." },
      { q: "Puis-je écrire en français ?", a: "Oui, vous pouvez nous écrire en français ou en anglais. Notre équipe au Royaume-Uni travaille en anglais et en turc ; l'offre et les échanges suivants se font donc en anglais." },
    ],
    related: ["/fr/entrepot-royaume-uni", "/fr/stockage-palettes-royaume-uni", "/fr/fulfillment-royaume-uni", "/fr/preparation-amazon-fba-royaume-uni", "/fr/logistique-3pl-royaume-uni", "/fr/demande-de-devis"],
    cta: { h2: "Planifiez votre entrée sur le marché britannique", text: "Envoyez-nous votre type de produit, vos volumes et vos canaux de vente ; nous vous indiquerons la façon la plus simple de commencer." },
    quote: { label: "Planifier mes ventes au Royaume-Uni", service: "freight-customs" },
  },
];

export const frLegalPages: EnPage[] = [
  {
    slug: "/fr/politique-de-confidentialite",
    kind: "legal",
    updated: UPDATED,
    modified: MODIFIED,
    title: "Politique de confidentialité",
    description: "Comment LondraDepo.com (Arca Trade Group Ltd) collecte, utilise et protège les données personnelles selon UK GDPR et PECR, et comment exercer vos droits.",
    label: "Confidentialité",
    h1: "Politique de confidentialité",
    lead: "Cette politique explique comment LondraDepo.com, exploité par Arca Trade Group Ltd, collecte et utilise les données personnelles lorsque vous visitez notre site ou nous contactez, ainsi que les droits dont vous disposez au titre de l'UK GDPR. La version anglaise (Privacy Policy) fait seule foi ; la présente version française est fournie à titre informatif.",
    sections: [
      { type: "text", h2: "1. Responsable du traitement", paras: ["Le responsable du traitement des données personnelles décrites ici est Arca Trade Group Ltd (company no. 13247691, TVA GB353315322), société enregistrée en Angleterre et au pays de Galles qui exploite la marque LondraDepo.com et fournit des services de logistique et d'entreposage au Royaume-Uni. Nous respectons l'UK GDPR, le Data Protection Act 2018 et les Privacy and Electronic Communications Regulations (PECR).", "Demandes relatives aux données et contact : support@londradepo.com · londradepo.com/fr/contact. Siège social : Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Royaume-Uni."] },
      { type: "text", h2: "2. Données que nous collectons", paras: ["Formulaires de contact et messages : lorsque vous nous contactez via le site ou WhatsApp, nous pouvons collecter votre nom, votre adresse e-mail, votre numéro de téléphone et le contenu de votre message.", "Analyse du site : si vous consentez aux cookies d'analyse, des données d'utilisation, telles que les pages consultées et les interactions sur le site, peuvent être traitées par Google Analytics 4 et Vercel Analytics afin de comprendre et d'améliorer les performances du site. Sans votre consentement à l'analyse, Google Analytics fonctionne en Google Consent Mode : il ne reçoit que des signaux sans cookies (par exemple qu'une page a été consultée ou qu'un bouton a été cliqué), ne stocke aucun cookie ni identifiant sur votre appareil, et les données ne servent qu'à des statistiques agrégées et modélisées. Le stockage à des fins publicitaires est toujours désactivé.", "Données techniques de connexion : les journaux standard du serveur web, y compris l'adresse IP, le type de navigateur, le système d'exploitation et l'heure d'accès, peuvent être conservés pendant une courte durée pour la sécurité de l'infrastructure."] },
      { type: "list", h2: "3. Finalités du traitement", items: ["Fournir le service et répondre aux demandes de devis", "Gérer la relation client et la communication", "Mesurer et améliorer les performances du site (avec votre consentement à l'analyse)", "Respecter nos obligations légales"] },
      { type: "list", h2: "4. Bases juridiques", items: ["Contrat : nous traitons vos coordonnées pour répondre aux demandes portant sur nos services.", "Intérêts légitimes : données techniques nécessaires à la sécurité du site et à ses fonctions essentielles.", "Consentement : les cookies d'analyse et de marketing ne sont activés qu'après votre consentement explicite."] },
      { type: "table", h2: "5. Partage des données", intro: "Des données personnelles peuvent être transmises aux prestataires suivants, qui les traitent pour notre compte (sous-traitants) et ne peuvent les utiliser que pour les finalités indiquées. Vos données ne sont jamais vendues.", head: ["Prestataire", "Finalité", "Localisation"], rows: [
        ["Vercel Inc.", "Hébergement du site, journaux serveur, Vercel Analytics (avec consentement)", "USA / UE"],
        ["Google (Analytics 4, Workspace / Gmail)", "Statistiques du site (Consent Mode), correspondance par e-mail", "USA / UE"],
        ["Formspree", "Transmission des formulaires de devis et de checklist du site", "USA"],
        ["Calendly", "Prise de rendez-vous pour les échanges", "USA"],
        ["WhatsApp (Meta)", "Messagerie, lorsque vous ouvrez une conversation WhatsApp", "USA / UE"],
        ["Mintsoft", "Système de gestion d'entrepôt : données de stock et de commandes de nos clients", "Royaume-Uni"],
      ] },
      { type: "text", h2: "Transferts internationaux", paras: ["Certains de ces prestataires traitent des données aux États-Unis ou ailleurs en dehors du Royaume-Uni. Ces transferts reposent sur des garanties reconnues par l'UK GDPR, telles que les décisions d'adéquation britanniques (y compris le pont de données UK–États-Unis) ou l'International Data Transfer Agreement ou l'Addendum aux clauses contractuelles types."] },
      { type: "list", h2: "6. Durées de conservation", items: ["Données des formulaires de contact : jusqu'à la clôture de la demande, 2 ans au maximum", "Données d'analyse : jusqu'à 14 mois dans Google Analytics ; cookies d'analyse jusqu'à 2 ans", "Journaux techniques du serveur : jusqu'à 90 jours", "Enregistrement de votre consentement aux cookies : jusqu'à la suppression des données de votre navigateur"] },
      { type: "cards", h2: "7. Vos droits au titre de l'UK GDPR", items: [
        { title: "Droit d'accès", text: "Vous pouvez demander l'accès aux données personnelles que nous détenons à votre sujet." },
        { title: "Droit de rectification", text: "Vous pouvez nous demander de corriger des données inexactes ou incomplètes." },
        { title: "Droit à l'effacement", text: "Vous pouvez demander la suppression de vos données lorsqu'aucune obligation légale n'impose leur conservation." },
        { title: "Droit d'opposition", text: "Vous pouvez vous opposer à un traitement fondé sur des intérêts légitimes ou à des fins de marketing." },
        { title: "Droit à la portabilité", text: "Vous pouvez demander à recevoir vos données dans un format structuré." },
        { title: "Retrait du consentement", text: "Vous pouvez retirer votre consentement aux cookies à tout moment." },
      ] },
      { type: "text", h2: "Comment exercer vos droits", paras: ["Pour exercer vos droits, écrivez à support@londradepo.com ou utilisez notre page de contact. Vous avez aussi le droit de déposer une réclamation auprès de l'autorité britannique de protection des données, l'Information Commissioner's Office (ICO) : ico.org.uk."] },
      { type: "text", h2: "8. Sécurité", paras: ["Nous appliquons des mesures techniques courantes, dont le chiffrement SSL et une infrastructure sécurisée, pour protéger vos données contre tout accès non autorisé, toute perte ou toute divulgation. En cas de violation de sécurité, nous vous informerons comme l'exige la loi."] },
      { type: "text", h2: "9. Modifications de cette politique", paras: ["Cette politique peut être mise à jour de temps à autre. Les modifications importantes seront annoncées sur cette page ; reportez-vous à la date de « dernière mise à jour » en haut de la page."] },
    ],
    related: ["/fr/politique-de-cookies", "/fr/contact"],
  },
  {
    slug: "/fr/politique-de-cookies",
    kind: "legal",
    updated: UPDATED,
    modified: MODIFIED,
    title: "Politique de cookies",
    description: "Cookies utilisés par LondraDepo.com (nécessaires, d'analyse, marketing), conservation de votre consentement et modification de vos préférences.",
    label: "Politique de cookies",
    h1: "Politique de cookies",
    lead: "Cette politique explique ce que sont les cookies, quels cookies LondraDepo.com utilise et comment vous pouvez modifier vos préférences à tout moment. La version anglaise (Cookie Policy) fait seule foi ; la présente version française est fournie à titre informatif.",
    sections: [
      { type: "text", h2: "1. Qu'est-ce qu'un cookie ?", paras: ["Les cookies sont de petits fichiers texte que votre navigateur enregistre sur votre appareil lorsque vous visitez un site. Ils servent à mémoriser vos préférences, à assurer le bon fonctionnement du site et à analyser son utilisation."] },
      { type: "cards", h2: "2. Types de cookies utilisés", items: [
        { title: "Nécessaires (toujours actifs)", text: "Actuellement, seul l'enregistrement de votre choix de cookies dans le stockage local de votre navigateur. Ce cookie ne peut pas être désactivé. Conservation : jusqu'à la suppression des données de votre navigateur." },
        { title: "Cookies d'analyse (consentement requis)", text: "Ils nous aident à collecter des statistiques anonymes, comme le nombre de visiteurs, les pages les plus consultées et la durée des visites. Fournisseurs : Google Analytics 4 et Vercel Analytics. Durée de vie : jusqu'à 2 ans ; les données d'événements sont conservées dans Google Analytics pendant 14 mois au maximum. Sans consentement, Google Analytics fonctionne sans cookies, uniquement pour des mesures anonymes et agrégées." },
        { title: "Cookies marketing (consentement requis)", text: "Nous n'utilisons actuellement aucun cookie marketing ou publicitaire, et le stockage à des fins publicitaires dans Google Analytics est toujours désactivé. Si une mesure publicitaire (par exemple Google Ads ou Meta) est ajoutée ultérieurement, ces cookies ne seront placés qu'avec votre consentement et cette page sera mise à jour." },
      ] },
      { type: "table", h2: "Cookies et espaces de stockage utilisés", head: ["Nom", "Fournisseur / finalité", "Durée", "Catégorie"], rows: [
        ["londradepo_cookie_consent", "LondraDepo : mémorise votre choix de cookies (stockage local)", "Jusqu'à leur suppression", "Nécessaires"],
        ["_ga", "Google Analytics : distingue les visiteurs", "2 ans", "Analyse (avec consentement)"],
        ["_ga_MTYWY5LWCW", "Google Analytics : état de la session", "2 ans", "Analyse (avec consentement)"],
        ["Vercel Analytics / Speed Insights", "Vercel : pages vues et vitesse de chargement, sans cookies", "—", "Analyse (chargé avec consentement)"],
      ] },
      { type: "text", h2: "3. Comment votre consentement est conservé", paras: ["Vos préférences de cookies sont enregistrées dans le stockage local de votre navigateur (localStorage). Elles restent valables jusqu'à ce que vous les supprimiez ou les modifiiez. Si vous effacez les données de votre navigateur, votre choix est supprimé et il pourra vous être demandé de nouveau lors de votre prochaine visite."] },
      { type: "list", h2: "4. Modifier vos préférences de cookies", items: ["Cliquez sur « Paramètres des cookies » dans le pied de page pour ouvrir le panneau de préférences. Vous pouvez y choisir « Tout accepter », « Tout refuser » ou sélectionner les catégories de votre choix.", "Vous pouvez aussi bloquer ou supprimer totalement les cookies dans les paramètres de votre navigateur ; certaines fonctions du site risquent alors de ne pas fonctionner correctement."] },
      { type: "text", h2: "5. Cookies de tiers", paras: ["Notre site peut utiliser certains services tiers, qui disposent de leurs propres politiques de cookies. Leurs cookies ne sont placés que si vous consentez aux cookies d'analyse ou de marketing. Google Analytics se charge pour tous les visiteurs en Consent Mode mais, sans votre consentement, n'envoie que des signaux anonymes sans cookies et ne stocke rien sur votre appareil."] },
      { type: "text", h2: "6. Base juridique (UK GDPR)", paras: ["LondraDepo.com exerce son activité au Royaume-Uni et respecte l'UK GDPR ainsi que les Privacy and Electronic Communications Regulations (PECR). Le stockage nécessaire repose sur l'exception « strictement nécessaire » de la PECR ; les cookies d'analyse et de marketing ne sont utilisés que sur la base de votre consentement explicite."] },
      { type: "text", h2: "7. Contact", paras: ["Pour toute question sur cette politique de cookies, écrivez à support@londradepo.com, consultez notre page de contact ou envoyez-nous un message WhatsApp."] },
    ],
    related: ["/fr/politique-de-confidentialite", "/fr/contact"],
  },
  {
    slug: "/fr/conditions-generales",
    kind: "legal",
    updated: UPDATED,
    modified: MODIFIED,
    title: "Conditions générales",
    description: "Conditions générales de stockage, fulfillment, manutention, coordination douanière et distribution d'Arca Trade Group Ltd sous la marque LondraDepo.com.",
    label: "Conditions générales",
    h1: "Conditions générales",
    lead: "Ces conditions fixent les modalités générales des prestations d'entreposage, de fulfillment, de manutention, de coordination du dédouanement et de distribution fournies par Arca Trade Group Ltd sous la marque LondraDepo.com. La version anglaise (Terms and Conditions) fait seule foi ; la présente version française est fournie à titre informatif.",
    sections: [
      { type: "text", h2: "1. Parties et champ d'application", paras: ["Les présentes conditions régissent les prestations de stockage, de fulfillment, de manutention, de coordination du dédouanement et de distribution fournies sous la marque LondraDepo.com par Arca Trade Group Ltd, société enregistrée en Angleterre et au pays de Galles (company no. 13247691, TVA GB353315322 ; siège social : Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Royaume-Uni)."] },
      { type: "list", h2: "2. Périmètre des prestations", intro: "LondraDepo.com fournit les prestations suivantes :", items: ["Réception des marchandises et gestion des stocks dans notre entrepôt britannique", "Stockage de palettes et de cartons", "Prélèvement, emballage et préparation des expéditions (pick and pack)", "Fulfillment e-commerce (Shopify, Amazon et autres plateformes)", "Appui à la coordination du dédouanement", "Chargement, déchargement et manutention", "Coordination du transport et de la distribution dans l'ensemble du Royaume-Uni"], outro: "Le détail et le périmètre des prestations résultent du devis établi pour chaque client. Les prestations qui ne figurent pas dans le devis ne sont pas couvertes par les présentes conditions." },
      { type: "text", h2: "3. Conditions de paiement", paras: ["Les sommes dues sont indiquées dans le devis ou le contrat de service établi pour chaque client. Les prix sont exprimés en livres sterling (GBP). Les modalités de paiement (paiement anticipé, facturation périodique, etc.) sont précisées séparément dans le contrat de service. Des intérêts de retard légaux peuvent être appliqués en cas de retard de paiement. Les tarifs peuvent être modifiés moyennant un préavis."] },
      { type: "list", h2: "4. Obligations du client", items: ["Fournir l'ensemble des documents nécessaires aux déclarations en douane et aux formalités d'importation", "S'assurer que les produits respectent les exigences légales (étiquetage, normes, etc.)", "Transmettre des informations de stock et de commandes exactes et à temps", "Ne pas envoyer de marchandises dangereuses, réglementées ou illicites"] },
      { type: "list", h2: "5. Limitation de responsabilité", intro: "LondraDepo.com prend un soin raisonnable des marchandises reçues du client. Toutefois, aucune responsabilité n'est acceptée pour les pertes résultant :", items: ["d'un dommage causé par un emballage défectueux du client", "d'informations inexactes ou incomplètes fournies par le client", "de retards ou de dommages causés par des transporteurs tiers", "de catastrophes naturelles, d'incendie, d'inondation ou de force majeure", "de pertes indirectes, imprévisibles ou consécutives"], outro: "La responsabilité maximale pour toute réclamation est limitée aux frais payés pour la période de service concernée." },
      { type: "text", h2: "6. Confidentialité", paras: ["Les données personnelles sont traitées conformément à notre politique de confidentialité. Les informations commerciales restent confidentielles et ne sont pas communiquées à des tiers."] },
      { type: "text", h2: "7. Résiliation", paras: ["Chaque partie peut mettre fin au contrat de service moyennant un préavis écrit de 30 jours. En cas de manquement grave, LondraDepo.com peut suspendre immédiatement les prestations. Après la fin du contrat, le stock présent dans l'entrepôt est expédié à l'adresse indiquée par le client, les frais de transport étant à la charge du client."] },
      { type: "text", h2: "8. Droit applicable et litiges", paras: ["Les présentes conditions sont régies par le droit de l'Angleterre et du pays de Galles. Tout litige entre les parties fera d'abord l'objet d'une négociation. À défaut d'accord, les tribunaux d'Angleterre sont compétents."] },
      { type: "text", h2: "9. Modifications", paras: ["LondraDepo.com se réserve le droit de mettre à jour les présentes conditions moyennant un préavis. Les conditions en vigueur sont toujours publiées sur cette page."] },
      { type: "text", h2: "10. Contact", paras: ["Pour toute question sur ces conditions, écrivez à support@londradepo.com, envoyez-nous un message WhatsApp ou écrivez à : Arca Trade Group Ltd, Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Royaume-Uni."] },
    ],
    related: ["/fr/politique-de-confidentialite", "/fr/politique-de-cookies"],
  },
];
