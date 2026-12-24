import type { EnPage } from "../en/types";

/** Italian service pages (wave 1, commercial). Facts limited to what the EN pages state; see src/content/en/services.ts and growth.ts. */
export const itServicesA: EnPage[] = [
  {
    slug: "/it/magazzino-regno-unito",
    modified: "2026-12-05",
    kind: "service",
    serviceType: "Magazzino",
    title: "Magazzino nel Regno Unito vicino a Londra | Essex",
    description:
      "Magazzino nel Regno Unito a Rayleigh, Essex: ricezione, stoccaggio, Mintsoft WMS, preparazione ordini e distribuzione. Pallet da 4,50 £ + IVA a settimana.",
    label: "Magazzino Regno Unito",
    eyebrow: "Essex, vicino a Londra",
    h1: "Magazzino nel Regno Unito: stoccaggio e distribuzione",
    lead:
      "LondraDepo, gestito da Arca Trade Group, mette a disposizione un magazzino nel Regno Unito a Rayleigh, Essex, vicino a Londra. Le aziende estere vi fanno ricevere la merce, la stoccano su pallet o in cartoni, seguono le giacenze in Mintsoft WMS, fanno preparare gli ordini e distribuire in tutto il Regno Unito, senza affittare un sito né assumere personale in loco. Lo stoccaggio parte da 4,50 £ + IVA per pallet a settimana.",
    facts: [
      "Magazzino: Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
      "Ricezione, stoccaggio su pallet e in cartoni, preparazione ordini, distribuzione",
      "Stoccaggio pallet da 4,50 £ + IVA per pallet a settimana",
      "Giacenze in Mintsoft WMS, stoccaggio a breve o lungo termine",
      "Spedizioni verso Londra, Birmingham, Manchester e tutto il Regno Unito",
    ],
    sections: [
      {
        type: "cards",
        h2: "I nostri servizi di magazzino nel Regno Unito",
        items: [
          { title: "Ricezione della merce", text: "Le consegne vengono contate, controllate e registrate nel sistema all'arrivo." },
          { title: "Stoccaggio pallet", text: "Stoccaggio a breve o lungo termine della merce pallettizzata, con livelli di giacenza sempre visibili." },
          { title: "Stoccaggio cartoni", text: "Stoccaggio sicuro di cartoni e merce sfusa, gestito a livello di prodotto." },
          { title: "Gestione delle giacenze", text: "Le giacenze sono tracciate in Mintsoft WMS e possono essere impostati avvisi di scorta bassa." },
          { title: "Preparazione ordini", text: "A ogni ordine prelevamo, imballiamo, etichettiamo e spediamo il collo al suo cliente." },
          { title: "Distribuzione nel Regno Unito", text: "La merce parte dal nostro magazzino dell'Essex e viene consegnata in tutto il Regno Unito." },
        ],
      },
      {
        type: "list",
        h2: "Chi utilizza il nostro magazzino nel Regno Unito",
        items: [
          "Produttori che fabbricano all'estero e vendono nel Regno Unito",
          "Brand e-commerce che vendono su Shopify, Amazon o con un sito proprio",
          "Venditori di Amazon.co.uk che evadono direttamente gli ordini (FBM)",
          "Grossisti che riforniscono i rivenditori britannici con grandi volumi",
          "Importatori che introducono merce con regolarità",
        ],
      },
    ],
    faqs: [
      {
        q: "Quali zone serve il vostro magazzino nel Regno Unito?",
        a: "Il nostro magazzino di Rayleigh, nell'Essex, serve tutto il Regno Unito. Coordiniamo le consegne verso Londra, Birmingham, Manchester e tutte le altre regioni, partendo da un'unica giacenza centralizzata in un solo magazzino.",
      },
      {
        q: "Posso far consegnare direttamente al vostro magazzino merce proveniente dall'estero?",
        a: "Sì. Il suo fornitore o spedizioniere può consegnare direttamente al nostro indirizzo di Rayleigh. Trasporto e sdoganamento sono disponibili anche tramite la nostra capogruppo, Arca Trade Group, membro della BIFA.",
      },
      {
        q: "Quanto costa un magazzino nel Regno Unito?",
        a: "Lo stoccaggio di pallet parte da 4,50 £ + IVA per pallet a settimana. Ricezione, movimentazione, ripallettizzazione, coordinamento doganale e distribuzione sono quotati in base alla portata dell'attività. Non esiste un minimo fisso.",
      },
      {
        q: "Offrite solo lo stoccaggio o anche la preparazione degli ordini?",
        a: "Entrambi. Offriamo stoccaggio e preparazione completa degli ordini: a ogni ordine ricevuto prelevamo, imballiamo, etichettiamo e spediamo il collo al suo cliente britannico, dalla stessa giacenza.",
      },
      {
        q: "Quanto tempo serve per iniziare a usare il magazzino?",
        a: "Una volta accettato il preventivo, può spedire la merce a Unit 19 Arterial Park, Rayleigh. Ci invii packing list e codici SKU prima dell'arrivo, così da pianificare la ricezione e registrare la giacenza in Mintsoft WMS appena la merce arriva.",
      },
      {
        q: "Posso inviare la richiesta di magazzino in italiano?",
        a: "Può scriverci in italiano o in inglese; rispondiamo in inglese. Il nostro team lavora in inglese e in turco. Per un preventivo indichi il numero di pallet, il tipo di prodotti e i canali di vendita che utilizza.",
      },
    ],
    related: [
      "/it/stoccaggio-pallet-regno-unito",
      "/it/logistica-3pl-regno-unito",
      "/it/prezzi-magazzino-regno-unito",
      "/it/fulfillment-regno-unito",
      "/it/magazzino-per-aziende-italiane",
      "/it/ingresso-mercato-regno-unito",
      "/it/richiesta-preventivo",
    ],
    cta: { h2: "Vendere nel Regno Unito senza un magazzino proprio", text: "Utilizzi il nostro magazzino già operativo e il nostro team, e si concentri sulle vendite." },
    quote: { label: "Richiedi un preventivo di magazzino", service: "storage" },
  },
  {
    slug: "/it/logistica-3pl-regno-unito",
    modified: "2026-12-05",
    kind: "service",
    serviceType: "Logistica conto terzi (3PL)",
    title: "Logistica 3PL nel Regno Unito | Magazzino Essex",
    description:
      "Logistica 3PL nel Regno Unito da Rayleigh, Essex: ricezione, stoccaggio, preparazione ordini e consegna. Pallet da 4,50 £ + IVA a settimana, senza minimo.",
    label: "Logistica 3PL",
    eyebrow: "Logistica conto terzi nel Regno Unito",
    h1: "Logistica 3PL nel Regno Unito dall'Essex",
    lead:
      "Un operatore logistico 3PL (third-party logistics) riceve la sua merce nel proprio magazzino britannico, la stocca, prepara gli ordini e-commerce e B2B e li consegna in tutto il Regno Unito, così che lei venda su quel mercato senza gestire un magazzino. LondraDepo, gestito da Arca Trade Group, membro della BIFA, è un 3PL a Rayleigh, Essex. Lo stoccaggio di pallet parte da 4,50 £ + IVA per pallet a settimana, senza minimo fisso.",
    facts: [
      "Magazzino: Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY",
      "A 13 miglia da London Gateway, 16 miglia da Tilbury e circa 62 miglia da Felixstowe",
      "Stoccaggio pallet da 4,50 £ + IVA per pallet a settimana, senza minimo fisso",
      "Mintsoft WMS: visibilità in tempo reale su giacenze e ordini",
      "E-commerce (Shopify, Amazon FBM), ordini B2B su pallet e preparazione Amazon FBA",
      "Trasporto e sdoganamento tramite Arca Trade Group; team che parla inglese e turco",
    ],
    sections: [
      {
        type: "cards",
        h2: "Cosa comprende il nostro servizio 3PL nel Regno Unito",
        items: [
          { title: "Ricezione e scarico di container", text: "Container completi (FCL) e groupage (LCL), pallet e cartoni vengono ricevuti, contati, controllati per danni visibili e registrati in Mintsoft WMS." },
          { title: "Stoccaggio di pallet e cartoni", text: "Stoccaggio sicuro su pallet o a scaffale, fatturato per pallet a settimana, con report di giacenza periodici." },
          { title: "Preparazione ordini", text: "Ordini e-commerce prelevati, imballati ed etichettati dalla sua giacenza, fatturati per ordine." },
          { title: "Preparazione ordini B2B", text: "Ordini di pallet e cartoni preparati per rivenditori, grossisti, distributori e officine." },
          { title: "Preparazione Amazon FBA", text: "Etichettatura, inbustamento e imballaggio secondo le regole di Amazon, poi spedizioni programmate verso i centri logistici Amazon nel Regno Unito." },
          { title: "Distribuzione e resi nel Regno Unito", text: "Consegna di colli e pallet in tutto il Regno Unito, ritiri e gestione dei resi." },
        ],
      },
      {
        type: "steps",
        h2: "Come iniziare con un 3PL nel Regno Unito",
        items: [
          { title: "Descriva i suoi prodotti", text: "Prodotti, imballaggi, pallet o ordini mensili previsti e canali di vendita." },
          { title: "Riceva un preventivo", text: "Stoccaggio, ricezione, preparazione e consegna sono quotati voce per voce, così da vedere ogni costo." },
          { title: "Colleghi i suoi canali", text: "Gli ordini arrivano da Shopify, Amazon o dal suo sistema in Mintsoft WMS." },
          { title: "Invii la prima merce", text: "Inizi con un pallet di prova o un container. Trasporto e sdoganamento possono essere organizzati tramite Arca Trade Group." },
          { title: "Avvii l'attività", text: "Riceviamo la merce, prepariamo gli ordini e comunichiamo i livelli di giacenza; lei regola il volume in base alle vendite." },
        ],
      },
      {
        type: "table",
        h2: "Come si compone il prezzo di un 3PL nel Regno Unito",
        intro: "Un preventivo 3PL è un insieme di voci, non un prezzo unico. Ecco le voci che troverà da noi e presso la maggior parte dei 3PL britannici.",
        head: ["Voce di costo", "Cosa copre", "LondraDepo"],
        rows: [
          ["Stoccaggio", "Lo spazio occupato dalla merce", "Da 4,50 £ + IVA per pallet a settimana"],
          ["Ricezione", "Scarico, conteggio, controlli, registrazione nel WMS", "Preventivo per container, pallet o cartone"],
          ["Preparazione ordini", "Prelievo e imballaggio di ogni ordine", "Preventivo per ordine e per articolo aggiuntivo"],
          ["Imballaggio", "Scatole, buste, materiale di protezione", "A costo, oppure forniti da lei"],
          ["Trasporto", "Consegna di colli o pallet", "Tariffe dei corrieri in base a peso, dimensioni e servizio"],
          ["Servizi a valore aggiunto", "Etichettatura, preparazione FBA, kitting, resi", "Preventivo per servizio"],
        ],
        note: "Solo la tariffa di stoccaggio dei pallet è pubblicata; le altre voci dipendono dai suoi prodotti e dai suoi volumi.",
      },
      {
        type: "list",
        h2: "Quando ha senso un 3PL nel Regno Unito",
        items: [
          "Importa nel Regno Unito e vuole avere merce vicino ai clienti britannici, senza affittare un magazzino",
          "Vende su Shopify, Amazon o con un sito proprio e ha bisogno di consegne rapide nel Regno Unito",
          "Rifornisce rivenditori, grossisti o officine britannici e deve avere pallet disponibili su richiesta",
          "I suoi volumi variano con le stagioni e vuole pagare solo lo spazio utilizzato",
          "Preferisce affidare trasporto, sdoganamento e magazzino a un unico gruppo",
        ],
      },
      {
        type: "links",
        h2: "Confrontare e pianificare",
        items: [
          { href: "/it/prezzi-magazzino-regno-unito", title: "Prezzi del magazzino nel Regno Unito", text: "Esempi per 5, 10 e 20 pallet.", tag: "Prezzi" },
          { href: "/en/uk-storage-cost-calculator", title: "Calcolatore del costo di stoccaggio (in inglese)", text: "Pallet × settimane a 4,50 £ + IVA.", tag: "Strumento gratuito" },
          { href: "/it/fulfillment-regno-unito", title: "Fulfillment nel Regno Unito", text: "Preparazione e spedizione degli ordini e-commerce.", tag: "Servizio" },
          { href: "/it/richiesta-preventivo", title: "Richiesta di preventivo", text: "Indichi i suoi prodotti e i suoi volumi.", tag: "Preventivo" },
        ],
      },
    ],
    faqs: [
      {
        q: "Che cos'è un 3PL nel Regno Unito?",
        a: "Un 3PL (third-party logistics provider) nel Regno Unito è un'azienda che stocca la sua merce nel proprio magazzino britannico e si occupa di ricezione, preparazione degli ordini e consegna al suo posto. Lei resta proprietario della merce e paga lo spazio e i servizi utilizzati.",
      },
      {
        q: "Quanto costa un 3PL nel Regno Unito?",
        a: "Il costo si compone di stoccaggio, ricezione, preparazione ordini, imballaggio e trasporto. Da LondraDepo lo stoccaggio di pallet parte da 4,50 £ + IVA per pallet a settimana; le altre voci sono quotate in base ai suoi prodotti e ai suoi volumi.",
      },
      {
        q: "Il vostro servizio 3PL nel Regno Unito prevede un volume minimo?",
        a: "No, non c'è un minimo fisso. Molti clienti iniziano con un solo pallet di prova e passano poi a container regolari man mano che le vendite crescono. Paga solo lo spazio e i servizi che utilizza.",
      },
      {
        q: "Potete gestire sia ordini e-commerce sia ordini B2B?",
        a: "Sì. Prepariamo gli ordini Shopify e Amazon FBM come colli, e gli ordini B2B su pallet e in cartoni per rivenditori, grossisti e officine, dalla stessa giacenza.",
      },
      {
        q: "Dove si trova il vostro magazzino 3PL?",
        a: "A Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY. Il magazzino si trova a 13 miglia da London Gateway, a 16 miglia da Tilbury e a circa 62 miglia da Felixstowe.",
      },
      {
        q: "Potete organizzare anche trasporto e sdoganamento?",
        a: "Sì. Arca Trade Group, che gestisce LondraDepo, organizza trasporto marittimo, aereo, stradale e ferroviario e le dichiarazioni doganali britanniche. Può anche usare il suo spedizioniere e rivolgersi a noi solo per il magazzino.",
      },
      {
        q: "Cosa comprendono di solito i servizi 3PL nel Regno Unito?",
        a: "Comprendono in genere ricezione, stoccaggio su pallet e in cartoni, controllo delle giacenze, prelievo e imballaggio degli ordini, preparazione Amazon FBA, resi e consegna nel Regno Unito. LondraDepo offre questi servizi dall'Essex, con giacenze seguite in Mintsoft WMS.",
      },
    ],
    related: [
      "/it/magazzino-regno-unito",
      "/it/fulfillment-regno-unito",
      "/it/stoccaggio-pallet-regno-unito",
      "/it/prezzi-magazzino-regno-unito",
      "/it/preparazione-amazon-fba-regno-unito",
      "/it/richiesta-preventivo",
    ],
    cta: { h2: "Avviare la sua attività nel Regno Unito", text: "Indichi i suoi prodotti e i suoi volumi: le proporremo il modo più semplice per iniziare." },
    quote: { label: "Richiedi un preventivo 3PL", service: "storage" },
  },
  {
    slug: "/it/stoccaggio-pallet-regno-unito",
    modified: "2026-12-05",
    kind: "service",
    serviceType: "Stoccaggio di pallet",
    title: "Stoccaggio pallet nel Regno Unito | Essex",
    description:
      "Stoccaggio di pallet nel Regno Unito a Rayleigh, Essex: 4,50 £ + IVA per pallet a settimana, ricezione di container, report di giacenza e spedizioni B2B.",
    label: "Stoccaggio pallet",
    eyebrow: "Essex, vicino a Londra",
    h1: "Stoccaggio di pallet nel Regno Unito: magazzino dell'Essex",
    lead:
      "LondraDepo, gestito da Arca Trade Group, offre stoccaggio di pallet nel Regno Unito da Rayleigh, Essex, vicino a Londra, a partire da 4,50 £ + IVA per pallet standard a settimana. Riceviamo consegne in container e in lotti parziali, stocchiamo i pallet in un magazzino chiuso a chiave e videosorvegliato, comunichiamo i movimenti di giacenza e prepariamo i pallet per la distribuzione B2B.",
    facts: [
      "A partire da 4,50 £ + IVA per pallet standard a settimana",
      "4 settimane, solo stoccaggio: 5 pallet 90 £ + IVA, 10 pallet 180 £ + IVA, 20 pallet 360 £ + IVA",
      "Nessun minimo fisso di pallet",
      "Fatturazione settimanale: stocchi per tutto il tempo necessario",
    ],
    sections: [
      {
        type: "cards",
        h2: "Il nostro servizio di stoccaggio pallet",
        items: [
          { title: "Ricezione dei pallet", text: "Container e lotti parziali vengono ricevuti in magazzino." },
          { title: "Conteggio e controlli", text: "Ogni pallet viene contato e la merce danneggiata viene segnalata." },
          { title: "Stoccaggio sicuro", text: "Spazio chiuso a chiave, videosorvegliato e con accesso controllato." },
          { title: "Report settimanali", text: "Livelli di giacenza e movimenti dei pallet vengono comunicati con regolarità." },
          { title: "Durata flessibile", text: "La fatturazione settimanale permette di stoccare per tutto il tempo necessario." },
          { title: "Preparazione delle spedizioni", text: "I pallet vengono scomposti per ordine e preparati per la distribuzione." },
        ],
      },
      {
        type: "text",
        h2: "Prezzi, accettazione dei pallet e spedizioni B2B",
        paras: [
          "Formato del pallet (europallet o pallet UK), altezza, peso, tipo di prodotto, condizioni di impilaggio e durata dello stoccaggio possono incidere sull'accettazione e sul prezzo. Per le consegne in container o in lotti parziali, scarico, movimentazione, conteggio ed eventuale ripallettizzazione vengono valutati prima dell'arrivo della merce.",
          "Scarico, movimentazione, preparazione delle spedizioni e coordinamento doganale non sono inclusi nella tariffa base di stoccaggio. Portata della distribuzione, indirizzi di consegna e costi di trasporto vengono confermati separatamente.",
          "Per un preventivo indichi il numero di pallet, le dimensioni, il peso approssimativo, il tipo di prodotti, la durata prevista dello stoccaggio, le modalità di arrivo della merce e la frequenza delle spedizioni.",
        ],
      },
    ],
    faqs: [
      {
        q: "Come ottengo un preventivo per 10 pallet nel Regno Unito?",
        a: "Indichi il numero di pallet, le dimensioni e il peso approssimativo, il tipo di prodotti, la durata dello stoccaggio, il luogo di consegna e i servizi di ricezione o distribuzione di cui ha bisogno. Il prezzo viene definito in base alla portata dell'operazione.",
      },
      {
        q: "Come viene tariffato lo stoccaggio di pallet nel Regno Unito?",
        a: "Lo stoccaggio standard parte da 4,50 £ + IVA per pallet a settimana. Il formato dei pallet, le caratteristiche dei prodotti e le condizioni di stoccaggio possono far variare il prezzo. Movimentazione, scarico, ripallettizzazione e coordinamento doganale sono valutati separatamente.",
      },
      {
        q: "Qual è il numero minimo di pallet?",
        a: "Non c'è un minimo fisso. Lavoriamo sia con piccole aziende sia con importatori di grandi volumi, che si tratti di pochi pallet o di diverse decine.",
      },
      {
        q: "Come sono protetti i pallet?",
        a: "Il magazzino è chiuso a chiave e l'accesso è controllato, con videosorveglianza. Ogni pallet è numerato e tracciato nel sistema di gestione delle giacenze, così da poterlo ritrovare in qualsiasi momento.",
      },
      {
        q: "È possibile stoccare pallet a breve termine?",
        a: "Sì. Lo stoccaggio dei pallet è fatturato a settimana a partire da 4,50 £ + IVA per pallet, quindi si può stoccare per qualche settimana o per lungo tempo. Sono possibili anche soste brevi, ad esempio in cross-dock prima di una consegna.",
      },
      {
        q: "Cosa comprende la tariffa di stoccaggio settimanale?",
        a: "La tariffa a partire da 4,50 £ + IVA per pallet standard a settimana copre il solo stoccaggio. Ricezione, scarico di container, movimentazione, preparazione e consegna sono quotati separatamente, in base ai suoi prodotti e ai suoi volumi.",
      },
    ],
    related: [
      "/it/prezzi-magazzino-regno-unito",
      "/en/uk-storage-cost-calculator",
      "/it/magazzino-regno-unito",
      "/en/container-arrival-planner",
      "/en/cbm-pallet-calculator",
      "/it/logistica-3pl-regno-unito",
      "/it/magazzino-per-aziende-italiane",
      "/it/richiesta-preventivo",
    ],
    cta: { h2: "Richiedere un preventivo di stoccaggio", text: "Indichi il numero di pallet, le dimensioni e la durata prevista: prepariamo un preventivo adatto alle sue esigenze." },
    quote: { label: "Richiedi un preventivo di stoccaggio", service: "storage" },
  },
  {
    slug: "/it/prezzi-magazzino-regno-unito",
    modified: "2026-12-05",
    kind: "service",
    serviceType: "Prezzi di magazzino e logistica",
    title: "Prezzi del magazzino nel Regno Unito 2026",
    description:
      "Prezzi del magazzino nel Regno Unito: 4,50 £ + IVA per pallet a settimana, esempi per 5, 10 e 20 pallet e tutte le voci di un preventivo 3PL.",
    label: "Prezzi magazzino",
    h1: "Prezzi del magazzino nel Regno Unito 2026",
    lead:
      "Dal nostro magazzino di Rayleigh, Essex, gestito da Arca Trade Group, lo stoccaggio standard di pallet parte da 4,50 £ + IVA per pallet a settimana. Per 10 pallet standard stoccati per quattro settimane, il costo parte quindi da 180 £ + IVA. Ricezione, movimentazione, preparazione ordini, etichettatura, resi, consegna e coordinamento doganale sono quotati separatamente, perché dipendono dai suoi prodotti e dal suo profilo di ordini.",
    facts: [
      "Stoccaggio pallet: a partire da 4,50 £ + IVA per pallet a settimana",
      "4 settimane, solo stoccaggio: 5 pallet 90 £ + IVA, 10 pallet 180 £ + IVA, 20 pallet 360 £ + IVA",
      "Preparazione ordini: fatturata per ordine, in base ad articoli e imballaggio",
      "Nessun minimo fisso: esigenze valutate caso per caso",
    ],
    sections: [
      {
        type: "table",
        h2: "Esempio di calcolo: solo stoccaggio, 4 settimane",
        head: ["Pallet", "Tariffa settimanale", "Stoccaggio su 4 settimane (da)"],
        rows: [
          ["5", "4,50 £ + IVA per pallet a settimana", "90 £ + IVA"],
          ["10", "4,50 £ + IVA per pallet a settimana", "180 £ + IVA"],
          ["20", "4,50 £ + IVA per pallet a settimana", "360 £ + IVA"],
        ],
        note: "Si tratta di esempi di prezzi di partenza, non di un preventivo definitivo. Formato dei pallet, tipo di prodotto, durata e livello di attività modificano il totale.",
      },
      {
        type: "cards",
        h2: "Da cosa è composto un preventivo 3PL nel Regno Unito",
        items: [
          { title: "Ricezione (in entrata)", text: "Scarico, conteggio e controlli, registrazione nel WMS e messa a stock." },
          { title: "Stoccaggio pallet", text: "Tariffa settimanale o mensile per pallet, con prezzi distinti per lo stoccaggio di lunga durata e per i mezzi pallet." },
          { title: "Stoccaggio cartoni e scaffalature", text: "Per la merce non pallettizzata, fatturato per cartone o per posizione a scaffale." },
          { title: "Prelievo", text: "Fatturato per ordine, con una tariffa base per il primo articolo e un supplemento per ogni articolo aggiuntivo." },
          { title: "Imballaggio", text: "In base alle dimensioni del collo, ai materiali di imballaggio e alle esigenze particolari." },
          { title: "Etichettatura", text: "Etichette di spedizione, etichette prodotto e richieste di etichettatura specifiche." },
          { title: "Consegna", text: "Servizi di corrieri britannici standard o espressi; il trasporto è riaddebitato al costo al cliente." },
          { title: "Resi", text: "Ricezione e controllo dei resi, aggiornamento delle giacenze e rimessa in vendita quando possibile." },
          { title: "Coordinamento doganale", text: "Supporto di coordinamento e assistenza documentale, dalla dogana al magazzino." },
        ],
      },
      {
        type: "table",
        h2: "Esempi di profili di attività",
        head: ["Profilo", "Volume tipico", "Servizi abituali"],
        rows: [
          ["Piccola impresa", "Da 10 a 20 pallet, da 100 a 300 ordini al mese", "Ricezione, stoccaggio su pallet, preparazione ordini, coordinamento delle consegne"],
          ["Media impresa", "Da 50 a oltre 100 pallet, oltre 500 ordini al mese", "Ricezione, stoccaggio su pallet e in cartoni, preparazione, etichettatura, resi, coordinamento delle consegne"],
        ],
      },
    ],
    faqs: [
      {
        q: "Come vengono calcolati i prezzi del magazzino nel Regno Unito?",
        a: "Lo stoccaggio standard di pallet parte da 4,50 £ + IVA per pallet a settimana. Formato dei pallet, durata dello stoccaggio, tipo di prodotti e qualsiasi servizio di movimentazione, carico, ripallettizzazione, coordinamento doganale o preparazione ordini modificano il totale del preventivo.",
      },
      {
        q: "Quanto costa lo stoccaggio di pallet nel Regno Unito?",
        a: "Lo stoccaggio standard parte da 4,50 £ + IVA per pallet a settimana. Ad esempio, 10 pallet standard stoccati per 4 settimane costano da 180 £ + IVA per il solo stoccaggio. Gli altri servizi sono quotati separatamente.",
      },
      {
        q: "Quanto costa la preparazione degli ordini nel Regno Unito?",
        a: "La preparazione degli ordini è fatturata per ordine e dipende dal prodotto, dal numero di articoli per ordine e dall'imballaggio. Indichi il suo volume mensile di ordini per ricevere un preventivo personalizzato.",
      },
      {
        q: "Quali informazioni servono per preparare un preventivo?",
        a: "Il tipo di prodotti, il numero stimato di pallet o cartoni, il volume mensile di ordini, i servizi desiderati e i suoi canali di vendita, che si tratti di Shopify, Amazon o vendita all'ingrosso.",
      },
      {
        q: "Esiste un minimo mensile fatturato?",
        a: "LondraDepo non impone un volume minimo fisso e può iniziare anche con un solo pallet di prova. Lo stoccaggio parte da 4,50 £ + IVA per pallet a settimana; gli altri servizi sono quotati in base ai suoi prodotti e al suo profilo di ordini.",
      },
    ],
    related: [
      "/it/logistica-3pl-regno-unito",
      "/en/uk-storage-cost-calculator",
      "/it/stoccaggio-pallet-regno-unito",
      "/en/cbm-pallet-calculator",
      "/it/magazzino-regno-unito",
      "/it/fulfillment-regno-unito",
      "/it/richiesta-preventivo",
    ],
    cta: { h2: "Richiedere un preventivo personalizzato", text: "Indichi il tipo di prodotti, il numero di pallet o cartoni, gli ordini mensili e i canali di vendita." },
    quote: { label: "Richiedi un preventivo di stoccaggio", service: "storage" },
  },
  {
    slug: "/it/ingresso-mercato-regno-unito",
    modified: "2026-12-05",
    kind: "service",
    serviceType: "Logistica per l'ingresso nel mercato britannico",
    title: "Entrare nel mercato britannico senza magazzino",
    description:
      "Come i brand internazionali entrano nel mercato britannico con un magazzino in outsourcing: scelta del modello di vendita, import, primo pallet e container.",
    label: "Ingresso nel mercato UK",
    eyebrow: "Per produttori e brand internazionali",
    h1: "Entrare nel mercato britannico con un magazzino in outsourcing",
    lead:
      "Per vendere nel Regno Unito non servono un magazzino, personale o una flotta propri. Le aziende internazionali possono spedire la merce a LondraDepo, nell'Essex, farla sdoganare e stoccare, e servire fin dal primo giorno clienti all'ingrosso britannici, acquirenti online o Amazon. Uno dei nostri clienti del settore alimentare è partito con un solo pallet di prova e oggi spedisce sei container high-cube da 40 piedi al mese.",
    facts: [
      "Si parte in piccolo: nessun volume minimo fisso, spedizioni su pallet o a carico parziale",
      "Stoccaggio pallet da 4,50 £ + IVA per pallet a settimana",
      "Trasporto e sdoganamento disponibili tramite Arca Trade Group",
      "Clienti che spediscono da Turchia, Paesi Bassi e altri paesi",
      "Si parla inglese e turco",
    ],
    sections: [
      {
        type: "steps",
        h2: "Un percorso pratico verso il Regno Unito",
        items: [
          { title: "Scelga il modello di vendita", text: "Ingrosso a rivenditori e acquirenti professionali britannici, e-commerce diretto ai consumatori, Amazon, oppure una combinazione." },
          { title: "Imposti l'importazione", text: "Stabilisca chi è l'importatore ufficiale (importer of record), ottenga un numero EORI GB, confermi i codici merceologici e l'etichettatura britannica." },
          { title: "Spedisca un volume di prova", text: "Inizi con uno o pochi pallet per testare la domanda senza vincolarsi a un contratto di affitto." },
          { title: "Sdoganamento, ricezione e stoccaggio", text: "La merce viene sdoganata, scaricata, contata e registrata nel nostro WMS a Rayleigh." },
          { title: "Evasione e consegna", text: "Prepariamo gli ordini B2B e online e consegniamo in tutto il Regno Unito." },
          { title: "Cresca", text: "Passi a container completi regolari man mano che le vendite aumentano; stoccaggio e movimentazione crescono con lei." },
        ],
      },
      {
        type: "text",
        h2: "Perché i brand internazionali tengono merce nel Regno Unito",
        paras: [
          "Da quando il Regno Unito è uscito dall'unione doganale dell'UE, ogni spedizione dall'UE o dalla Türkiye verso la Gran Bretagna richiede una dichiarazione doganale di importazione. Inviare singoli colli o piccoli ordini oltre frontiera uno alla volta significa una dichiarazione, la gestione di dazi e IVA e un tempo di transito internazionale per ogni ordine. Importare in blocco in un magazzino britannico trasforma tutto questo in un'unica importazione per spedizione, dopodiché gli ordini britannici viaggiano come consegne nazionali.",
          "Anche rivenditori, grossisti e acquirenti online britannici si aspettano merce disponibile sul posto: i buyer del retail prenotano le consegne nei propri magazzini e i clienti online la confrontano con consegne britanniche in uno o due giorni. Un punto di stoccaggio locale permette di offrire questo servizio senza aprire una sede nel Regno Unito, assumere personale o firmare un contratto di affitto.",
        ],
      },
      {
        type: "table",
        h2: "Mercati di origine prioritari: come arriva di solito la merce nel Regno Unito",
        intro: "Il percorso della merce determina come pianificare livelli di scorta e ricezione. Questi sono gli schemi che incontriamo più spesso; il suo spedizioniere conferma l'opzione esatta.",
        head: ["Spedizione da", "Percorso tipico verso il Regno Unito", "Cosa pianificare per primo"],
        rows: [
          ["Türkiye", "Container marittimi (FCL o LCL) verso London Gateway, Tilbury o Felixstowe, oppure semirimorchi via Europa continentale", "EORI GB, codici merceologici, etichettatura britannica, scarico dei container e stoccaggio pallet"],
          ["Polonia", "Su strada: semirimorchi completi o groupage attraverso i valichi della Manica", "Dichiarazioni di importazione per ogni semirimorchio, un punto di stoccaggio britannico per ordini all'ingrosso ed e-commerce"],
          ["Germania", "Su strada attraverso i valichi della Manica o con traghetti short-sea", "Impostazione doganale per le importazioni nel Regno Unito e giacenza locale per clienti B2B e online britannici"],
          ["Paesi Bassi", "Rotte su strada e traghetto da Rotterdam e Hook of Holland", "Spostare l'evasione degli ordini britannici da un magazzino UE a una giacenza nel Regno Unito"],
          ["Francia", "Brevi traversate della Manica su strada", "Importazioni in blocco al posto delle spedizioni oltre frontiera ordine per ordine"],
        ],
      },
      {
        type: "links",
        h2: "Parta dal suo mercato",
        items: [
          { href: "/it/magazzino-per-aziende-italiane", title: "Magazzino nel Regno Unito per aziende italiane", text: "Magazzino britannico per produttori, grossisti e brand italiani, con pagina dedicata in italiano.", tag: "Italia" },
          { href: "/en/uk-warehousing-for-turkish-exporters", title: "UK warehousing for Turkish exporters (in inglese)", text: "Ricezione di container, stoccaggio e distribuzione nel Regno Unito per produttori che spediscono dalla Türkiye.", tag: "Türkiye" },
          { href: "/pl/magazyn-dla-polskich-firm", title: "Magazyn w UK dla polskich firm (in polacco)", text: "Magazzino britannico per produttori, grossisti e venditori online polacchi, scritto in polacco.", tag: "Polonia" },
          { href: "/de/lager-fuer-deutsche-unternehmen", title: "Lager in UK für deutsche Unternehmen (in tedesco)", text: "Magazzino britannico per produttori e brand tedeschi, scritto in tedesco.", tag: "Germania" },
          { href: "/fr/entrepot-pour-entreprises-francaises", title: "Entrepôt au Royaume-Uni pour entreprises françaises (in francese)", text: "Magazzino britannico per produttori e brand francesi, scritto in francese.", tag: "Francia" },
          { href: "/en/case-studies/cruyff-uk-fulfilment", title: "From a Dutch warehouse to UK stock (in inglese)", text: "Come Cruyff ha spostato l'evasione degli ordini britannici dai Paesi Bassi all'Essex.", tag: "Paesi Bassi" },
        ],
      },
      {
        type: "links",
        h2: "Settori che gestiamo già",
        intro: "Sono operazioni attive, non progetti. Produttori di mobili, articoli per la casa e materie plastiche seguono di solito lo stesso schema di importazione pallettizzata e consegna B2B degli imballaggi; ci indichi il suo prodotto e il profilo degli ordini.",
        items: [
          { href: "/en/industries/food-packaging", title: "Food packaging and catering supplies (in inglese)", text: "Imballaggi pallettizzati con consegne programmate a ristoranti e clienti professionali.", tag: "Imballaggi" },
          { href: "/en/industries/automotive-parts", title: "Automotive parts (in inglese)", text: "Giacenze a livello di singolo ricambio, ordini B2B e consegna nel Regno Unito per fornitori del mercato aftermarket.", tag: "Automotive" },
          { href: "/en/case-studies/cruyff-uk-fulfilment", title: "Fashion ecommerce fulfilment (in inglese)", text: "Ricondizionamento, cartellini e consegna britannica il giorno dopo per un brand di moda.", tag: "Moda" },
          { href: "/en/case-studies/tortilla-uk-distribution", title: "Food import and distribution (in inglese)", text: "Da un pallet di prova a sei container high-cube da 40 piedi al mese.", tag: "Alimentare" },
          { href: "/en/case-studies/uk-walking-treadmill-distribution", title: "Bulky consumer goods (in inglese)", text: "Stoccaggio e consegna nel Regno Unito di tapis roulant per camminata.", tag: "Beni di consumo" },
          { href: "/en/case-studies/portable-power-station-uk-operations", title: "Electronics (in inglese)", text: "Operazioni nel Regno Unito per power station portatili.", tag: "Elettronica" },
        ],
      },
      { type: "distances", h2: "Dove si troverebbe la sua merce" },
      {
        type: "text",
        h2: "Cosa fa LondraDepo e cosa non fa",
        paras: [
          "LondraDepo è un magazzino a dazio assolto (duty-paid) a Rayleigh, Essex: 870,5 m² di superficie con un'altezza libera interna di 10 m. Giacenze e ordini sono gestiti in Mintsoft, un sistema di gestione del magazzino di terze parti che offre visibilità in tempo reale su merce e ordini. Lo stoccaggio di pallet parte da 4,50 £ + IVA per pallet a settimana; ricezione, prelievo e imballaggio, etichettatura e consegna sono quotati separatamente.",
          "Non è un magazzino doganale (bonded): la merce viene sdoganata e i dazi sono pagati prima dello stoccaggio. Il trasporto internazionale (marittimo, aereo, stradale e ferroviario) e lo sdoganamento britannico sono organizzati separatamente da Arca Trade Group, l'azienda membro della BIFA che gestisce LondraDepo; può naturalmente anche servirsi del suo spedizioniere.",
        ],
      },
      {
        type: "table",
        h2: "Quale modello di vendita nel Regno Unito fa per lei?",
        head: ["Modello", "Cliente tipico", "Cosa fa LondraDepo"],
        rows: [
          ["Ingrosso / B2B", "Rivenditori, distributori, acquirenti professionali", "Stoccaggio pallet, prelievo di pallet e cartoni, consegna programmata nel Regno Unito"],
          ["E-commerce (DTC)", "Acquirenti online dal suo sito o da Shopify", "Prelievo e imballaggio, spedizione di colli, resi"],
          ["Amazon FBA", "Clienti Amazon, Prime", "Preparazione FBA, etichette FNSKU, consegna ad Amazon"],
          ["Amazon FBM", "Clienti Amazon serviti direttamente da lei", "Stoccaggio e evasione degli ordini dall'Essex"],
        ],
      },
      {
        type: "stats",
        h2: "Risultati da operazioni attive",
        items: [
          { value: "1 → 6 × 40HC", label: "brand alimentare: dal pallet di prova ai container mensili" },
          { value: "~80%", label: "consegne nel Regno Unito più rapide per Cruyff dopo il trasferimento dai Paesi Bassi" },
          { value: "7", label: "operazioni nel Regno Unito pubblicate in diversi settori" },
        ],
      },
      {
        type: "sources",
        h2: "Indicazioni ufficiali britanniche (in inglese)",
        items: [
          { label: "GOV.UK: Get an EORI number", href: "https://www.gov.uk/eori" },
          { label: "GOV.UK: Import goods into the UK, step by step", href: "https://www.gov.uk/import-goods-into-uk" },
          { label: "GOV.UK: Look up commodity codes, duty and VAT rates (UK Trade Tariff)", href: "https://www.gov.uk/trade-tariff" },
        ],
      },
    ],
    faqs: [
      {
        q: "Ho bisogno di una società britannica per vendere nel Regno Unito?",
        a: "Non necessariamente. Molte aziende estere vendono nel Regno Unito con un numero EORI GB e un magazzino in outsourcing. La struttura giusta dipende dal modello di vendita e dalla posizione IVA, quindi è opportuno rivolgersi a un consulente.",
      },
      {
        q: "Qual è il volume più piccolo con cui posso iniziare?",
        a: "Non c'è un minimo fisso. Un test su pallet o a carico parziale è spesso il primo passo prima di passare ai container completi.",
      },
      {
        q: "Potete aiutarmi con etichettatura britannica e codici merceologici?",
        a: "Sì. Forniamo indicazioni operative sull'etichettatura britannica e sulla verifica preliminare dei codici merceologici, e il team doganale di Arca Trade Group offre consulenza sulla classificazione. La conformità finale resta responsabilità dell'importatore.",
      },
      {
        q: "Offrite consulenza per l'ingresso nel mercato?",
        a: "Sì. È disponibile, con preventivo separato, il supporto per un piano operativo iniziale, il modello di magazzino e fulfillment, l'avvio sui marketplace e la distribuzione nel Regno Unito.",
      },
      {
        q: "Posso testare il mercato britannico prima di impegnarmi su grandi volumi?",
        a: "Sì. Non c'è un minimo fisso, quindi può iniziare con un solo pallet di prova. Il produttore di tortillas dei nostri casi di studio è entrato nel Regno Unito in questo modo e oggi spedisce sei container high-cube da 40 piedi al mese.",
      },
      {
        q: "Posso parlare del mio ingresso nel mercato britannico in italiano?",
        a: "Può scriverci in italiano o in inglese; rispondiamo in inglese. Il nostro team lavora in inglese e in turco.",
      },
    ],
    related: [
      "/it/magazzino-per-aziende-italiane",
      "/it/magazzino-regno-unito",
      "/it/logistica-3pl-regno-unito",
      "/it/prezzi-magazzino-regno-unito",
      "/en/uk-import-logistics",
      "/en/industries",
      "/it/richiesta-preventivo",
    ],
    cta: { h2: "Pianificare l'ingresso nel mercato britannico", text: "Ci dica cosa vende, da dove spedisce, quanti pallet o cartoni prevede e come vuole vendere nel Regno Unito. Le risponderemo con un preventivo di stoccaggio e movimentazione." },
    quote: { label: "Richiedi un preventivo", service: "storage" },
  },
  {
    slug: "/it/settori/arredamento-e-casa",
    modified: "2026-12-05",
    kind: "service",
    serviceType: "Magazzino e distribuzione per arredamento e articoli per la casa",
    title: "Magazzino per arredamento e casa nel Regno Unito",
    description:
      "Magazzino nel Regno Unito per arredamento e articoli per la casa: stoccaggio pallet in Essex, evasione ordini online e consegne a pallet ai rivenditori.",
    label: "Arredamento e casa",
    eyebrow: "Settore · arredamento, articoli per la casa e merce ingombrante",
    h1: "Magazzino e distribuzione nel Regno Unito per brand di arredamento e articoli per la casa",
    lead:
      "Arredamento e articoli per la casa sono ingombranti, facili da danneggiare e venduti attraverso canali molto diversi: i rivenditori vogliono pallet, chi acquista online vuole un singolo articolo imballato. LondraDepo stocca questo tipo di merce per pallet a Rayleigh, Essex, prepara gli ordini online per la spedizione con corriere e invia consegne a pallet alle catene di vendita al dettaglio britanniche dalla stessa giacenza, come già facciamo per un brand di tapis roulant per camminata.",
    facts: [
      "Stoccaggio pallet da 4,50 £ + IVA per pallet a settimana",
      "Ordini online e consegne a pallet ai rivenditori da un'unica giacenza nel Regno Unito",
      "Conteggio, controllo dei danni e verifica degli SKU a ogni consegna in entrata",
      "Trasporto e sdoganamento britannico tramite Arca Trade Group",
      "Magazzino nell'Essex vicino a London Gateway, Tilbury e Felixstowe",
    ],
    sections: [
      {
        type: "stats",
        h2: "Il mercato britannico delle importazioni di mobili",
        items: [
          { value: "£694.6m", label: "importazioni britanniche di mobili a settembre 2026, in crescita del 9% su base annua" },
          { value: "£321.7m", label: "provenienti dall'UE nello stesso mese" },
          { value: "£59.6m", label: "importazioni dall'Italia, settembre 2026" },
          { value: "£59.2m", label: "importazioni dalla Polonia, settembre 2026" },
          { value: "£247.4m", label: "importazioni dalla Cina, settembre 2026" },
        ],
      },
      {
        type: "list",
        h2: "Perché i brand di arredamento e casa tengono merce nel Regno Unito",
        items: [
          "Spedire dalla fabbrica un divano, un tavolo o un set imballato per ogni ordine è lento e costoso, e i reclami per danni aumentano a ogni movimentazione in più",
          "Rivenditori e marketplace britannici si aspettano tempi di consegna brevi che una spedizione transfrontaliera per ogni ordine non può garantire",
          "Un container in un magazzino britannico costa molto meno per articolo di decine di spedizioni transfrontaliere separate di pallet o colli",
          "Resi e parti di ricambio possono essere gestiti all'interno del Regno Unito, senza rientrare in fabbrica",
        ],
      },
      {
        type: "cards",
        h2: "Cosa facciamo per arredamento e articoli per la casa",
        items: [
          { title: "Scarico di container", text: "Container caricati alla rinfusa o pallettizzati scaricati nel nostro magazzino dell'Essex, contati e controllati per eventuali danni." },
          { title: "Stoccaggio pallet", text: "Mobili e articoli per la casa imballati e stoccati su pallet, registrati per SKU in Mintsoft WMS." },
          { title: "Evasione degli ordini online", text: "Singoli articoli imballati, prelevati e consegnati ai corrieri britannici per la consegna al cliente." },
          { title: "Consegne a rivenditori e professionali", text: "Pallet interi o parziali inviati a catene di vendita al dettaglio, negozi e clienti professionali in tutto il Regno Unito." },
          { title: "Rietichettatura e riconfezionamento", text: "Etichette con codici a barre, etichette dei rivenditori o riconfezionamento prima della spedizione." },
          { title: "Report di giacenza", text: "Livelli di giacenza, avvisi di scorta bassa e report periodici per sapere quando spedire il prossimo container." },
        ],
      },
      {
        type: "text",
        h2: "Cosa verificare prima di spedire mobili imbottiti nel Regno Unito",
        paras: [
          "I mobili imbottiti nuovi venduti nel Regno Unito devono rispettare le Furniture and Furnishings (Fire) (Safety) Regulations 1988. In breve, imbottiture e rivestimenti devono superare le prove antincendio previste dal regolamento e i mobili devono recare l'etichetta permanente e, se offerti in vendita al dettaglio, l'etichetta di esposizione prevista.",
          "Etichettatura e conformità restano responsabilità del produttore o dell'importatore. LondraDepo può verificare la presenza delle etichette sulla merce in entrata e applicare etichette dei rivenditori o con codici a barre, ma non testa né certifica i mobili. Confermi la conformità con il suo fornitore e con un laboratorio di prova britannico prima della spedizione.",
        ],
      },
      {
        type: "links",
        h2: "Casi di studio correlati",
        items: [
          { href: "/en/case-studies/uk-walking-treadmill-distribution", title: "Walking treadmills: bulky goods (in inglese)", text: "Ordini online con corriere e spedizioni a pallet verso catene discount e retail da un'unica giacenza nell'Essex.", tag: "Merce ingombrante" },
          { href: "/en/case-studies/car-seat-cover-uk-warehousing", title: "Seat covers and faux leather (in inglese)", text: "Materiali per imbottiture stoccati e spediti ad acquirenti online e officine.", tag: "Materiali per imbottiture" },
        ],
      },
      { type: "distances", h2: "Distanza dai porti" },
      {
        type: "sources",
        h2: "Fonti (in inglese)",
        items: [
          { label: "Big Furniture Group: Furniture imports up in September 2026 (analysis of UK trade data)", href: "https://www.bigfurnituregroup.com/furniture-imports-up-in-september-2026-exports-also-rise" },
          { label: "legislation.gov.uk: The Furniture and Furnishings (Fire) (Safety) Regulations 1988, explanatory note", href: "https://www.legislation.gov.uk/uksi/1988/1324/note" },
        ],
      },
    ],
    faqs: [
      {
        q: "Potete stoccare mobili e articoli per la casa ingombranti?",
        a: "Sì. Mobili e articoli per la casa imballati vengono stoccati su pallet nel nostro magazzino dell'Essex, registrati per SKU, a partire da 4,50 £ + IVA per pallet a settimana. Ci indichi dimensioni e pesi dei cartoni per confermare spazio e movimentazione.",
      },
      {
        q: "La stessa giacenza può servire clienti online e rivenditori?",
        a: "Sì. Gli ordini online vengono preparati e consegnati ai corrieri britannici, mentre gli ordini dei rivenditori o professionali partono come pallet interi o parziali, tutti dalla stessa giacenza nel Regno Unito.",
      },
      {
        q: "Consegnate i mobili a casa dei consumatori?",
        a: "Gli ordini che un corriere può trasportare vengono spediti al cliente tramite corriere britannico. Per articoli molto grandi o pesanti, ci indichi le dimensioni e il servizio di consegna che i suoi clienti si aspettano: confermeremo cosa possiamo organizzare prima di preparare il preventivo.",
      },
      {
        q: "Potete importare mobili prodotti in Italia, Polonia, Turchia o altrove?",
        a: "Sì. Arca Trade Group, che gestisce LondraDepo, può organizzare trasporto e sdoganamento britannico, oppure il suo spedizioniere può consegnare al nostro magazzino. Per le aziende italiane abbiamo una pagina dedicata.",
      },
      {
        q: "Controllate le etichette antincendio?",
        a: "Possiamo verificare la presenza delle etichette all'arrivo della merce e segnalare quelle mancanti, ma la conformità alle norme britanniche antincendio sui mobili è responsabilità del produttore o dell'importatore. Non testiamo né certifichiamo i mobili.",
      },
    ],
    related: [
      "/it/magazzino-per-aziende-italiane",
      "/it/stoccaggio-pallet-regno-unito",
      "/it/magazzino-regno-unito",
      "/it/logistica-3pl-regno-unito",
      "/it/ingresso-mercato-regno-unito",
      "/en/container-unloading",
      "/en/case-studies/uk-walking-treadmill-distribution",
      "/it/richiesta-preventivo",
    ],
    cta: { h2: "Parliamo del suo stoccaggio di arredamento e articoli per la casa", text: "Ci indichi la gamma di prodotti, dimensioni e pesi dei cartoni, i pallet previsti e come vende: online, al dettaglio o in entrambi i modi." },
    quote: { label: "Richiedi un preventivo", service: "storage" },
  },
];
