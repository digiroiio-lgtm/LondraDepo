import type { EnPage } from "../en/types";

/** French service pages (wave 1, commercial). Facts limited to what the EN pages state; see src/content/en/services.ts and growth.ts. */
export const frServicesA: EnPage[] = [
  {
    slug: "/fr/entrepot-royaume-uni",
    modified: "2026-12-02",
    kind: "service",
    serviceType: "Entreposage",
    title: "Entrepôt logistique près de Londres, Royaume-Uni",
    description:
      "Entrepôt au Royaume-Uni à Rayleigh, Essex : réception, stockage, Mintsoft WMS, préparation de commandes et distribution. Palettes dès 4,50 £ HT par semaine.",
    label: "Entrepôt Royaume-Uni",
    eyebrow: "Essex, près de Londres",
    h1: "Entrepôt logistique au Royaume-Uni, près de Londres",
    lead:
      "LondraDepo, exploité par Arca Trade Group, fournit un entrepôt au Royaume-Uni à Rayleigh, Essex, près de Londres. Les entreprises étrangères y font réceptionner leurs marchandises, les stockent sur palettes ou en cartons, suivent leurs stocks dans Mintsoft WMS, font préparer leurs commandes et distribuer dans tout le Royaume-Uni, sans louer de site ni recruter d'équipe sur place. Le stockage commence à 4,50 £ HT par palette et par semaine.",
    facts: [
      "Entrepôt : Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
      "Réception, stockage sur palettes et en cartons, préparation de commandes, distribution",
      "Stockage de palettes dès 4,50 £ HT par palette et par semaine",
      "Suivi des stocks dans Mintsoft WMS, stockage court ou long terme",
      "Expédition vers Londres, Birmingham, Manchester et tout le Royaume-Uni",
    ],
    sections: [
      {
        type: "cards",
        h2: "Entrepôt logistique près de Londres : nos services",
        items: [
          { title: "Réception des marchandises", text: "Les livraisons sont comptées, contrôlées et enregistrées dans le système dès leur arrivée." },
          { title: "Stockage de palettes", text: "Stockage court ou long terme des marchandises palettisées, avec des niveaux de stock visibles à tout moment." },
          { title: "Stockage de cartons", text: "Stockage sécurisé des cartons et des articles en vrac, géré au niveau du produit." },
          { title: "Gestion des stocks", text: "Stock suivi dans Mintsoft WMS ; des alertes de stock bas peuvent être configurées." },
          { title: "Préparation de commandes", text: "À chaque commande, nous prélevons, emballons, étiquetons et expédions le colis à votre client." },
          { title: "Distribution au Royaume-Uni", text: "Les marchandises quittent notre entrepôt de l'Essex pour être livrées partout au Royaume-Uni." },
        ],
      },
      {
        type: "list",
        h2: "Qui utilise notre entrepôt au Royaume-Uni",
        items: [
          "Fabricants qui produisent à l'étranger et vendent au Royaume-Uni",
          "Marques e-commerce qui vendent via Shopify, Amazon ou leur propre site",
          "Vendeurs Amazon.co.uk qui expédient eux-mêmes leurs commandes (FBM)",
          "Grossistes qui approvisionnent des détaillants britanniques en gros volumes",
          "Importateurs qui font entrer des marchandises de façon régulière",
        ],
      },
    ],
    faqs: [
      {
        q: "Dans quelles zones votre entrepôt au Royaume-Uni livre-t-il ?",
        a: "Notre entrepôt de Rayleigh, dans l'Essex, dessert l'ensemble du Royaume-Uni. Nous organisons la livraison vers Londres, Birmingham, Manchester et toutes les autres régions, à partir d'un stock unique centralisé dans un seul entrepôt.",
      },
      {
        q: "Puis-je faire livrer directement à votre entrepôt des marchandises venant de l'étranger ?",
        a: "Oui. Votre fournisseur ou votre transitaire peut livrer directement à notre adresse de Rayleigh. Le fret et le dédouanement sont également disponibles par l'intermédiaire de notre société mère, Arca Trade Group, membre de la BIFA.",
      },
      {
        q: "Combien coûte un entrepôt au Royaume-Uni ?",
        a: "Le stockage de palettes commence à 4,50 £ HT par palette et par semaine. La réception, la manutention, le rempaletisage, la coordination douanière et la distribution sont chiffrés selon l'étendue de votre activité. Il n'y a pas de minimum fixe.",
      },
      {
        q: "Proposez-vous seulement le stockage, ou aussi la préparation de commandes ?",
        a: "Les deux. Nous assurons le stockage et la préparation complète des commandes : à chaque commande reçue, nous prélevons, emballons, étiquetons et expédions le colis à votre client britannique, depuis le même stock.",
      },
      {
        q: "Combien de temps faut-il pour commencer à utiliser l'entrepôt ?",
        a: "Une fois le devis accepté, vous pouvez expédier vos marchandises à Unit 19 Arterial Park, Rayleigh. Envoyez la liste de colisage et les références SKU avant l'arrivée, afin que la réception soit planifiée et le stock enregistré dans Mintsoft WMS dès l'arrivée.",
      },
      {
        q: "Peut-on vous écrire en français ?",
        a: "Vous pouvez nous écrire en français ou en anglais. Notre équipe travaille en anglais et en turc. Pour un devis, indiquez le nombre de palettes, la nature des produits et les canaux de vente que vous utilisez.",
      },
    ],
    related: [
      "/fr/stockage-palettes-royaume-uni",
      "/fr/logistique-3pl-royaume-uni",
      "/fr/tarifs-entreposage-royaume-uni",
      "/fr/fulfillment-royaume-uni",
      "/fr/entrepot-pour-entreprises-francaises",
      "/fr/calculateur-cout-stockage",
      "/fr/preparation-de-commandes",
      "/fr/logistique-import-royaume-uni",
      "/fr/entrepot-essex",
      "/fr/demande-de-devis",
    ],
    cta: { h2: "Vendre au Royaume-Uni sans entrepôt propre", text: "Utilisez notre entrepôt prêt à l'emploi et notre équipe, et concentrez-vous sur vos ventes." },
    quote: { label: "Demander un devis d'entreposage", service: "storage" },
  },
  {
    slug: "/fr/logistique-3pl-royaume-uni",
    modified: "2026-12-02",
    kind: "service",
    serviceType: "Logistique tierce partie (3PL)",
    title: "Logistique 3PL au Royaume-Uni | Entrepôt Essex",
    description:
      "Logistique 3PL au Royaume-Uni depuis Rayleigh, Essex : réception, stockage, préparation de commandes et livraison. Palettes dès 4,50 £ HT par semaine.",
    label: "Logistique 3PL",
    eyebrow: "Logistique tierce partie au Royaume-Uni",
    h1: "Logistique 3PL au Royaume-Uni depuis l'Essex",
    lead:
      "Un prestataire logistique 3PL (third-party logistics) reçoit vos marchandises dans son entrepôt britannique, les stocke, prépare vos commandes e-commerce et B2B et les livre dans tout le Royaume-Uni, pour que vous vendiez sur ce marché sans exploiter d'entrepôt. LondraDepo, exploité par Arca Trade Group, membre de la BIFA, est un 3PL situé à Rayleigh, Essex. Le stockage de palettes commence à 4,50 £ HT par palette et par semaine, sans minimum fixe.",
    facts: [
      "Entrepôt : Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
      "À 13 miles de London Gateway, 16 miles de Tilbury et environ 62 miles de Felixstowe",
      "Stockage de palettes dès 4,50 £ HT par palette et par semaine, sans minimum fixe",
      "Mintsoft WMS : visibilité en direct sur les stocks et les commandes",
      "E-commerce (Shopify, Amazon FBM), commandes B2B sur palettes et préparation Amazon FBA",
      "Fret et dédouanement via Arca Trade Group ; équipe qui parle anglais et turc",
    ],
    sections: [
      {
        type: "cards",
        h2: "Ce que couvre notre service 3PL au Royaume-Uni",
        items: [
          { title: "Réception et déchargement de conteneurs", text: "Conteneurs complets (FCL) et groupages (LCL), palettes et cartons sont reçus, comptés, contrôlés pour dommages visibles et enregistrés dans Mintsoft WMS." },
          { title: "Stockage de palettes et de cartons", text: "Stockage sécurisé sur palettes ou en rayonnage, facturé par palette et par semaine, avec des rapports de stock réguliers." },
          { title: "Préparation de commandes", text: "Commandes e-commerce prélevées, emballées et étiquetées à partir de votre stock, facturées par commande." },
          { title: "Préparation de commandes B2B", text: "Commandes de palettes et de cartons préparées pour les détaillants, grossistes, revendeurs et ateliers." },
          { title: "Préparation Amazon FBA", text: "Étiquetage, ensachage et emballage selon les règles d'Amazon, puis expéditions planifiées vers les centres logistiques Amazon du Royaume-Uni." },
          { title: "Distribution et retours au Royaume-Uni", text: "Livraison de colis et de palettes dans tout le Royaume-Uni, enlèvements et gestion des retours." },
        ],
      },
      {
        type: "steps",
        h2: "Comment démarrer avec un 3PL au Royaume-Uni",
        items: [
          { title: "Décrivez vos produits", text: "Produits, emballages, palettes ou commandes mensuelles prévues, et vos canaux de vente." },
          { title: "Obtenez un devis", text: "Stockage, réception, préparation et livraison sont chiffrés ligne par ligne, pour que vous voyiez chaque coût." },
          { title: "Connectez vos canaux", text: "Les commandes arrivent depuis Shopify, Amazon ou votre propre système dans Mintsoft WMS." },
          { title: "Envoyez votre premier stock", text: "Commencez par une palette d'essai ou un conteneur. Le fret et le dédouanement peuvent être organisés via Arca Trade Group." },
          { title: "Lancez l'activité", text: "Nous réceptionnons le stock, préparons les commandes et communiquons les niveaux de stock ; vous ajustez le volume selon vos ventes." },
        ],
      },
      {
        type: "table",
        h2: "Comment est construit le tarif d'un 3PL au Royaume-Uni",
        intro: "Un devis 3PL est un ensemble de postes, et non un prix unique. Voici les postes que vous retrouverez chez nous et chez la plupart des 3PL britanniques.",
        head: ["Poste de coût", "Ce qu'il couvre", "LondraDepo"],
        rows: [
          ["Stockage", "L'espace occupé par vos marchandises", "Dès 4,50 £ HT par palette et par semaine"],
          ["Réception", "Déchargement, comptage, contrôles, enregistrement dans WMS", "Devis par conteneur, palette ou carton"],
          ["Préparation de commandes", "Prélèvement et emballage de chaque commande", "Devis par commande et par article supplémentaire"],
          ["Emballage", "Cartons, enveloppes, calage", "Au coût, ou fournis par vous"],
          ["Transport", "Livraison de colis ou de palettes", "Tarifs transporteurs selon le poids, la taille et le service"],
          ["Services à valeur ajoutée", "Étiquetage, préparation FBA, kitting, retours", "Devis par prestation"],
        ],
        note: "Seul le tarif de stockage des palettes est publié ; les autres postes dépendent de vos produits et de vos volumes.",
      },
      {
        type: "list",
        h2: "Quand un 3PL au Royaume-Uni est pertinent",
        items: [
          "Vous importez au Royaume-Uni et souhaitez disposer de stock proche de vos clients britanniques, sans louer d'entrepôt",
          "Vous vendez sur Shopify, Amazon ou votre propre site et avez besoin de livraisons rapides au Royaume-Uni",
          "Vous approvisionnez des détaillants, grossistes ou ateliers britanniques et devez disposer de palettes à la demande",
          "Vos volumes varient selon les saisons et vous souhaitez ne payer que l'espace utilisé",
          "Vous souhaitez confier le fret, le dédouanement et l'entreposage à un seul groupe",
        ],
      },
      {
        type: "links",
        h2: "Comparer et planifier",
        items: [
          { href: "/fr/tarifs-entreposage-royaume-uni", title: "Tarifs d'entreposage au Royaume-Uni", text: "Exemples pour 5, 10 et 20 palettes.", tag: "Tarifs" },
          { href: "/fr/calculateur-cout-stockage", title: "Calculateur de coût de stockage", text: "Palettes × semaines à 4,50 £ HT.", tag: "Outil gratuit" },
          { href: "/fr/fulfillment-royaume-uni", title: "Fulfillment au Royaume-Uni", text: "Préparation et expédition des commandes e-commerce.", tag: "Service" },
          { href: "/fr/demande-de-devis", title: "Demande de devis", text: "Indiquez vos produits et vos volumes.", tag: "Devis" },
        ],
      },
    ],
    faqs: [
      {
        q: "Qu'est-ce qu'un 3PL au Royaume-Uni ?",
        a: "Un 3PL (third-party logistics provider) au Royaume-Uni est une entreprise qui stocke vos marchandises dans son entrepôt britannique et assure la réception, la préparation des commandes et la livraison à votre place. Vous restez propriétaire du stock et payez l'espace et les services utilisés.",
      },
      {
        q: "Combien coûte un 3PL au Royaume-Uni ?",
        a: "Le coût se compose du stockage, de la réception, de la préparation de commandes, de l'emballage et du transport. Chez LondraDepo, le stockage de palettes commence à 4,50 £ HT par palette et par semaine ; les autres postes sont chiffrés selon vos produits et vos volumes.",
      },
      {
        q: "Votre service 3PL au Royaume-Uni impose-t-il un volume minimum ?",
        a: "Non, il n'y a pas de minimum fixe. De nombreux clients commencent par une seule palette d'essai, puis passent à des conteneurs réguliers à mesure que leurs ventes augmentent. Vous ne payez que l'espace et les services que vous utilisez.",
      },
      {
        q: "Pouvez-vous gérer à la fois les commandes e-commerce et les commandes B2B ?",
        a: "Oui. Nous préparons les commandes Shopify et Amazon FBM sous forme de colis, et les commandes B2B sur palettes et en cartons pour les détaillants, grossistes et ateliers, à partir du même stock.",
      },
      {
        q: "Où se situe votre entrepôt 3PL ?",
        a: "À Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY. L'entrepôt se trouve à 13 miles de London Gateway, à 16 miles de Tilbury et à environ 62 miles de Felixstowe.",
      },
      {
        q: "Pouvez-vous aussi organiser le fret et le dédouanement ?",
        a: "Oui. Arca Trade Group, qui exploite LondraDepo, organise le fret maritime, aérien, routier et ferroviaire ainsi que les déclarations en douane britanniques. Vous pouvez aussi utiliser votre propre transitaire et ne faire appel qu'à notre entrepôt.",
      },
      {
        q: "Que comprennent généralement les services 3PL au Royaume-Uni ?",
        a: "Ils comprennent en général la réception, le stockage sur palettes et en cartons, le suivi des stocks, le prélèvement et l'emballage des commandes, la préparation Amazon FBA, les retours et la livraison au Royaume-Uni. LondraDepo assure ces services depuis l'Essex, avec un suivi des stocks dans Mintsoft WMS.",
      },
    ],
    related: [
      "/fr/entrepot-royaume-uni",
      "/fr/fulfillment-royaume-uni",
      "/fr/preparation-de-commandes",
      "/fr/stockage-palettes-royaume-uni",
      "/fr/tarifs-entreposage-royaume-uni",
      "/fr/logistique-ecommerce-royaume-uni",
      "/fr/demande-de-devis",
    ],
    cta: { h2: "Démarrer votre activité au Royaume-Uni", text: "Indiquez vos produits et vos volumes : nous vous proposerons la façon la plus simple de commencer." },
    quote: { label: "Demander un devis 3PL", service: "storage" },
  },
  {
    slug: "/fr/stockage-palettes-royaume-uni",
    modified: "2026-12-02",
    kind: "service",
    serviceType: "Stockage de palettes",
    title: "Stockage de palettes au Royaume-Uni | Essex",
    description:
      "Stockage de palettes au Royaume-Uni à Rayleigh, Essex : 4,50 £ HT par palette et par semaine, réception de conteneurs, rapports et expédition B2B.",
    label: "Stockage de palettes",
    eyebrow: "Essex, près de Londres",
    h1: "Stockage de palettes au Royaume-Uni : entrepôt de l'Essex",
    lead:
      "LondraDepo, exploité par Arca Trade Group, propose le stockage de palettes au Royaume-Uni depuis Rayleigh, Essex, près de Londres, à partir de 4,50 £ HT par palette standard et par semaine. Nous réceptionnons les livraisons par conteneur et en lots partiels, stockons les palettes dans un entrepôt fermé à clé et surveillé par vidéosurveillance, communiquons les mouvements de stock et préparons les palettes pour la distribution B2B.",
    facts: [
      "À partir de 4,50 £ HT par palette standard et par semaine",
      "4 semaines, stockage seul : 5 palettes 90 £ HT, 10 palettes 180 £ HT, 20 palettes 360 £ HT",
      "Aucun minimum fixe de palettes",
      "Facturation hebdomadaire : stockez aussi longtemps que nécessaire",
    ],
    sections: [
      {
        type: "cards",
        h2: "Notre service de stockage de palettes",
        items: [
          { title: "Réception des palettes", text: "Conteneurs et lots partiels sont reçus dans l'entrepôt." },
          { title: "Comptage et contrôles", text: "Chaque palette est comptée et les marchandises endommagées sont signalées." },
          { title: "Stockage sécurisé", text: "Espace fermé à clé, surveillé par vidéosurveillance, avec un accès contrôlé." },
          { title: "Rapports hebdomadaires", text: "Les niveaux de stock et les mouvements de palettes sont communiqués régulièrement." },
          { title: "Durée flexible", text: "La facturation hebdomadaire vous permet de stocker aussi longtemps que nécessaire." },
          { title: "Préparation des expéditions", text: "Les palettes sont démontées par commande et préparées pour la distribution." },
        ],
      },
      {
        type: "text",
        h2: "Tarifs, acceptation des palettes et expéditions B2B",
        paras: [
          "La taille de la palette (européenne ou palette UK), la hauteur, le poids, la nature des produits, les conditions d'empilage et la durée de stockage peuvent influer sur l'acceptation et sur le tarif. Pour les livraisons par conteneur ou par lots partiels, le déchargement, la manutention, le comptage et l'éventuel rempaletisage sont évalués avant l'arrivée des marchandises.",
          "Le déchargement, la manutention, la préparation des expéditions et la coordination douanière ne sont pas inclus dans le tarif de stockage de base. L'étendue de la distribution, les adresses de livraison et les frais de transport sont confirmés séparément.",
          "Pour un devis, indiquez le nombre de palettes, leurs dimensions, leur poids approximatif, la nature des produits, la durée de stockage prévue, le mode d'arrivée des marchandises et la fréquence de vos expéditions.",
        ],
      },
    ],
    faqs: [
      {
        q: "Comment obtenir un devis pour 10 palettes au Royaume-Uni ?",
        a: "Indiquez le nombre de palettes, leurs dimensions et leur poids approximatif, la nature des produits, la durée de stockage, le lieu de livraison et les services de réception ou de distribution dont vous avez besoin. Le tarif est établi selon l'étendue de l'opération.",
      },
      {
        q: "Comment est tarifé le stockage de palettes au Royaume-Uni ?",
        a: "Le stockage standard commence à 4,50 £ HT par palette et par semaine. La taille des palettes, les caractéristiques des produits et les conditions de stockage peuvent faire varier le tarif. La manutention, le déchargement, le rempaletisage et la coordination douanière sont évalués séparément.",
      },
      {
        q: "Quel est le nombre minimum de palettes ?",
        a: "Il n'y a pas de minimum fixe. Nous travaillons aussi bien avec de petites entreprises qu'avec des importateurs à gros volumes, qu'il s'agisse de quelques palettes ou de plusieurs dizaines.",
      },
      {
        q: "Comment les palettes sont-elles sécurisées ?",
        a: "L'entrepôt est fermé à clé et l'accès est contrôlé, avec une surveillance par vidéosurveillance. Chaque palette est numérotée et suivie dans le système de gestion des stocks, ce qui permet de la retrouver à tout moment.",
      },
      {
        q: "Peut-on stocker des palettes à court terme ?",
        a: "Oui. Le stockage de palettes est facturé à la semaine à partir de 4,50 £ HT par palette, ce qui permet de stocker quelques semaines ou sur une longue durée. Les séjours courts, par exemple en cross-dock avant une livraison, sont également possibles.",
      },
      {
        q: "Qu'est-ce qui est inclus dans le tarif de stockage hebdomadaire ?",
        a: "Le tarif à partir de 4,50 £ HT par palette standard et par semaine couvre le stockage seul. La réception, le déchargement de conteneurs, la manutention, la préparation et la livraison sont chiffrés séparément, selon vos produits et vos volumes.",
      },
    ],
    related: [
      "/fr/tarifs-entreposage-royaume-uni",
      "/fr/calculateur-cout-stockage",
      "/fr/entrepot-royaume-uni",
      "/fr/planificateur-arrivee-conteneur",
      "/fr/calculateur-cbm-palettes",
      "/fr/logistique-3pl-royaume-uni",
      "/fr/entrepot-pour-entreprises-francaises",
      "/fr/demande-de-devis",
    ],
    cta: { h2: "Obtenir un devis de stockage", text: "Indiquez le nombre de palettes, leurs dimensions et la durée prévue : nous établissons un devis adapté à votre besoin." },
    quote: { label: "Demander un devis de stockage", service: "storage" },
  },
  {
    slug: "/fr/tarifs-entreposage-royaume-uni",
    modified: "2026-12-02",
    kind: "service",
    serviceType: "Tarifs d'entreposage et de logistique",
    title: "Tarifs d'entreposage au Royaume-Uni 2026",
    description:
      "Tarifs d'entreposage au Royaume-Uni : 4,50 £ HT par palette et par semaine, exemples pour 5, 10 et 20 palettes et chaque poste d'un devis 3PL.",
    label: "Tarifs d'entreposage",
    h1: "Tarifs d'entreposage au Royaume-Uni 2026",
    lead:
      "Depuis notre entrepôt de Rayleigh, Essex, exploité par Arca Trade Group, le stockage standard de palettes commence à 4,50 £ HT par palette et par semaine. Pour 10 palettes standard stockées quatre semaines, le coût débute donc à 180 £ HT. La réception, la manutention, la préparation de commandes, l'étiquetage, les retours, la livraison et la coordination douanière sont chiffrés séparément, car ils dépendent de vos produits et de votre profil de commandes.",
    facts: [
      "Stockage de palettes : à partir de 4,50 £ HT par palette et par semaine",
      "4 semaines, stockage seul : 5 palettes 90 £ HT, 10 palettes 180 £ HT, 20 palettes 360 £ HT",
      "Préparation de commandes : facturée par commande, selon les articles et l'emballage",
      "Aucun minimum fixe : besoins évalués pour chaque opération",
    ],
    sections: [
      {
        type: "table",
        h2: "Exemple de calcul : stockage seul, 4 semaines",
        head: ["Palettes", "Tarif hebdomadaire", "Stockage sur 4 semaines (à partir de)"],
        rows: [
          ["5", "4,50 £ HT par palette et par semaine", "90 £ HT"],
          ["10", "4,50 £ HT par palette et par semaine", "180 £ HT"],
          ["20", "4,50 £ HT par palette et par semaine", "360 £ HT"],
        ],
        note: "Il s'agit d'exemples de tarifs de départ, et non d'un devis définitif. La taille des palettes, la nature des produits, la durée et le niveau d'activité modifient le total.",
      },
      {
        type: "cards",
        h2: "Ce qui compose un devis 3PL au Royaume-Uni",
        items: [
          { title: "Réception (entrants)", text: "Déchargement, comptage et contrôles, enregistrement dans le WMS et mise en stock." },
          { title: "Stockage de palettes", text: "Forfait hebdomadaire ou mensuel par palette, avec des tarifs distincts pour le stockage longue durée et pour les demi-palettes." },
          { title: "Stockage de cartons et de rayonnages", text: "Pour les marchandises non palettisées, facturé par carton ou par emplacement en rayonnage." },
          { title: "Prélèvement", text: "Facturé par commande, avec un forfait de base pour le premier article et un supplément pour chaque article additionnel." },
          { title: "Emballage", text: "Selon la taille du colis, les matériaux d'emballage et les exigences particulières." },
          { title: "Étiquetage", text: "Étiquettes d'expédition, étiquettes produit et demandes d'étiquetage spécifiques." },
          { title: "Livraison", text: "Services de transporteurs britanniques en standard ou en express ; le transport est refacturé au coût au client." },
          { title: "Retours", text: "Réception et contrôle des retours, mise à jour du stock et remise en vente lorsque c'est possible." },
          { title: "Coordination douanière", text: "Appui de coordination et aide documentaire, depuis la douane jusqu'à l'entrepôt." },
        ],
      },
      {
        type: "table",
        h2: "Exemples de profils d'activité",
        head: ["Profil", "Volume typique", "Services habituels"],
        rows: [
          ["Petite entreprise", "10 à 20 palettes, 100 à 300 commandes par mois", "Réception, stockage sur palettes, préparation de commandes, coordination des livraisons"],
          ["Entreprise de taille moyenne", "50 à 100+ palettes, plus de 500 commandes par mois", "Réception, stockage sur palettes et en cartons, préparation, étiquetage, retours, coordination des livraisons"],
        ],
      },
    ],
    faqs: [
      {
        q: "Comment sont calculés les tarifs d'entreposage au Royaume-Uni ?",
        a: "Le stockage standard de palettes commence à 4,50 £ HT par palette et par semaine. La taille des palettes, la durée de stockage, la nature des produits et tout service de manutention, de chargement, de rempaletisage, de coordination douanière ou de préparation de commandes modifient le total du devis.",
      },
      {
        q: "Combien coûte le stockage de palettes au Royaume-Uni ?",
        a: "Le stockage standard commence à 4,50 £ HT par palette et par semaine. Par exemple, 10 palettes standard stockées 4 semaines coûtent à partir de 180 £ HT pour le stockage seul. Les autres services sont chiffrés séparément.",
      },
      {
        q: "Combien coûte la préparation de commandes au Royaume-Uni ?",
        a: "La préparation de commandes est facturée par commande et dépend du produit, du nombre d'articles par commande et de l'emballage. Indiquez votre volume mensuel de commandes pour recevoir un devis personnalisé.",
      },
      {
        q: "Quelles informations faut-il pour établir un devis ?",
        a: "Le type de produits, le nombre estimé de palettes ou de cartons, le volume mensuel de commandes, les services souhaités et vos canaux de vente, qu'il s'agisse de Shopify, d'Amazon ou de la vente en gros.",
      },
      {
        q: "Existe-t-il un minimum mensuel facturé ?",
        a: "LondraDepo n'impose pas de volume minimum fixe, et vous pouvez commencer avec une seule palette d'essai. Le stockage commence à 4,50 £ HT par palette et par semaine ; les autres services sont chiffrés selon vos produits et votre profil de commandes.",
      },
    ],
    related: [
      "/fr/logistique-3pl-royaume-uni",
      "/fr/calculateur-cout-stockage",
      "/fr/stockage-palettes-royaume-uni",
      "/fr/preparation-de-commandes",
      "/fr/calculateur-cbm-palettes",
      "/fr/entrepot-royaume-uni",
      "/fr/fulfillment-royaume-uni",
      "/fr/demande-de-devis",
    ],
    cta: { h2: "Obtenir un devis personnalisé", text: "Indiquez votre type de produits, le nombre de palettes ou de cartons, vos commandes mensuelles et vos canaux de vente." },
    quote: { label: "Demander un devis de stockage", service: "storage" },
  },
];
