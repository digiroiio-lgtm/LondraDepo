import type { EnPage } from "../en/types";
import { teamQuote } from "@/content/quotes";

/**
 * Italian pages (wave 1), rendered by EnPageView in Italian. Facts are limited to what the EN and FR source pages
 * already state: address, road distances from SS6 7FY, the 4,50 £ + IVA pallet rate, Mintsoft WMS, Arca Trade Group
 * freight and customs, BIFA membership, no fixed minimum, not a bonded warehouse. The team works in English and
 * Turkish, so no page promises Italian-language service; enquiries may be written in Italian or English and the
 * reply comes in English. The Italy-specific page uses only two published statistics, listed in its sources section.
 */
const MODIFIED = "2026-12-05";
const UPDATED = "5 dicembre 2026";

export const itPages: EnPage[] = [
  {
    slug: "/it",
    kind: "home",
    modified: MODIFIED,
    title: "Magazzino nel Regno Unito, fulfillment e logistica",
    description:
      "Magazzino 3PL a Rayleigh, Essex: pallet da 4,50 £ + IVA a settimana, scarico container, fulfillment e-commerce e distribuzione in tutto il Regno Unito.",
    label: "Home",
    eyebrow: "Magazzino 3PL nel Regno Unito · Essex, vicino a Londra",
    h1: "Magazzino, fulfillment e distribuzione nel Regno Unito",
    lead:
      "LondraDepo è un magazzino 3PL (operatore logistico terzo) situato a Unit 19 Arterial Park, Rayleigh, nell'Essex. Gestito da Arca Trade Group Ltd, scarichiamo i container, stocchiamo la merce su pallet o a scaffale da 4,50 £ + IVA per pallet a settimana, prepariamo gli ordini e consegniamo in tutto il Regno Unito. Le aziende internazionali possono così vendere nel Regno Unito senza aprire un proprio magazzino né assumere personale in loco.",
    facts: [
      "Magazzino: Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY",
      "Stoccaggio pallet da 4,50 £ + IVA per pallet a settimana",
      "Distanze su strada: London Gateway 13 miglia, Tilbury 16 miglia, centro di Londra 37 miglia, Felixstowe 62 miglia",
      "Ricevimento di container FCL e LCL, inclusi i 40ft high-cube",
      "Scorte gestite in Mintsoft WMS (software di gestione magazzino di terzi)",
      "Gestito da Arca Trade Group Ltd (n. 13247691), membro BIFA; team in inglese e turco",
    ],
    sections: [
      {
        type: "text",
        h2: "Che cosa fa LondraDepo per le aziende internazionali?",
        paras: [
          "LondraDepo offre a produttori, importatori e marchi online esteri un'operatività britannica chiavi in mano. Riceviamo merce da qualsiasi paese, la stocchiamo nel nostro magazzino dell'Essex, prepariamo gli ordini B2B e B2C e li consegniamo in tutta la Gran Bretagna. Voi continuate a vendere; noi ci occupiamo della logistica fisica nel Regno Unito.",
          "Il servizio riunisce sei attività collegate: ricevimento e scarico dei container, stoccaggio di pallet e cartoni, gestione delle scorte in Mintsoft WMS, preparazione degli ordini per e-commerce e ingrosso, preparazione Amazon FBA e distribuzione nel Regno Unito a collo o a pallet. Poiché tutte queste operazioni avvengono in un unico edificio, la merce viene movimentata una sola volta, invece di passare da un'area di scarico portuale a un deposito e poi a un centro di fulfillment separato. Conta, perché le vendite online rappresentavano circa il 28 % delle vendite al dettaglio complessive in Gran Bretagna nel 2026, contro il 19,2 % del 2019, secondo l'Office for National Statistics. Si tratta di un livello nettamente superiore alla quota dell'e-commerce sul commercio al dettaglio pubblicata dal US Census Bureau per gli Stati Uniti; la maggior parte dei marchi che entrano nel mercato britannico ha quindi bisogno di preparare colli e pallet a partire dalle stesse scorte.",
          "LondraDepo è il marchio di magazzino di Arca Trade Group, che organizza anche il trasporto internazionale e lo sdoganamento nel Regno Unito. Un unico gruppo può quindi portare la merce dalla fabbrica al cliente britannico, oppure potete servirvi del vostro spedizioniere e usare soltanto il magazzino.",
        ],
      },
      {
        type: "text",
        h2: "Dove si trova il magazzino e a che distanza dai porti britannici?",
        paras: [
          "Il magazzino si trova a Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. Su strada dista circa 13 miglia da DP World London Gateway, 16 miglia dal porto di Tilbury, 37 miglia dal centro di Londra e 62 miglia dal porto di Felixstowe, il maggiore porto container del Regno Unito.",
          "Abbiamo misurato queste distanze con un calcolo di percorso stradale tra il nostro codice postale e quello di ciascun porto, a novembre 2026. Con traffico scorrevole un'auto impiega circa 20 minuti per raggiungere London Gateway o Tilbury, circa un'ora per il centro di Londra e quasi 1 h 15 per Felixstowe; camion e ore di punta richiedono più tempo. L'A127 collega il sito alla M25, così pallet e colli raggiungono tutte le regioni della Gran Bretagna.",
          "In percentuale, London Gateway è più vicino a noi del 79 % rispetto a Felixstowe, e Tilbury del 74 %. Felixstowe resta comunque importante: secondo stime di settore gestisce circa il 40 % del traffico containerizzato britannico e molte spedizioni marittime dall'Asia arrivano lì. Rayleigh non è un sito portuale e non lo presentiamo come tale. I container vengono trasportati dal porto alla nostra banchina di carico, scaricati sul posto e poi stoccati o inviati direttamente ai clienti.",
        ],
      },
      { type: "distances" },
      {
        type: "text",
        h2: "Quanto costa il magazzino nel Regno Unito con LondraDepo?",
        paras: [
          "Lo stoccaggio standard di pallet da LondraDepo parte da 4,50 £ + IVA per pallet a settimana. Stoccare 10 pallet standard per quattro settimane costa quindi da 180 £ + IVA. Scarico, preparazione degli ordini, etichettatura, resi, consegna e sdoganamento sono preventivati a parte, perché dipendono dai vostri prodotti e dal profilo degli ordini.",
          "Per confronto, un indice britannico pubblicato sugli operatori 3PL colloca lo stoccaggio corrente del segmento intermedio intorno a 3-5 £ per pallet a settimana, con spazi premium nel Sud-Est e sovraccapacità a breve termine che possono arrivare a circa 6,50 £. La nostra tariffa di partenza di 4,50 £ è inferiore del 10 % rispetto alla fascia alta del segmento intermedio (5 £) e del 31 % rispetto alla tariffa premium (6,50 £). La pubblichiamo perché possiate definire il budget prima di contattarci.",
          "La preparazione degli ordini è fatturata a ordine, con un costo base per il primo articolo e un costo inferiore per ogni articolo aggiuntivo. La preparazione Amazon FBA è fatturata a unità e per attività; la preparazione standard si colloca spesso intorno a 0,30-0,60 £ per unità sul mercato britannico, ma è un'indicazione di settore e non un nostro preventivo.",
        ],
      },
      {
        type: "table",
        h2: "Esempi di costi di stoccaggio (4 settimane, solo stoccaggio)",
        head: ["Pallet", "Tariffa settimanale", "Stoccaggio 4 settimane da"],
        rows: [
          ["5", "4,50 £ + IVA per pallet", "90 £ + IVA"],
          ["10", "4,50 £ + IVA per pallet", "180 £ + IVA"],
          ["20", "4,50 £ + IVA per pallet", "360 £ + IVA"],
        ],
        note: "Esempi alla tariffa di partenza, non un preventivo definitivo. Formato dei pallet, tipo di prodotto, durata e livello di attività modificano il totale. Fonte della fascia di mercato: indice 3PL britannico pubblicato da eightx.co.",
      },
      {
        type: "text",
        h2: "Come funziona un'importazione nel Regno Unito con LondraDepo?",
        paras: [
          "Un'importazione che passa da noi segue sei passaggi: pianificare la spedizione, prenotare il trasporto, sdoganare nel Regno Unito, consegnare a Rayleigh, scaricare e registrare le scorte nel WMS, quindi preparare gli ordini. Arca Trade Group può occuparsi del trasporto e della dichiarazione doganale; LondraDepo gestisce tutto ciò che avviene dall'arrivo della merce in magazzino.",
          "Arca Trade Group offre trasporto marittimo e aereo in tutto il mondo, autotrasporto tra Regno Unito ed Europa e trasporto ferroviario intermodale dall'Estremo Oriente e dall'Europa. Il suo team doganale predispone le dichiarazioni di importazione per conto dei clienti e fornisce consulenza sui codici NC e sull'origine preferenziale.",
          "L'importatore, di norma voi, deve disporre di un numero GB EORI e resta responsabile di dazi e IVA all'importazione. L'IVA all'importazione è in linea di principio all'aliquota ordinaria britannica del 20 %, con un'aliquota ridotta del 5 % e un'aliquota zero dello 0 % per alcuni prodotti; le imprese soggette a IVA possono spesso dichiararla tramite la contabilizzazione differita dell'IVA (postponed VAT accounting). Per i dazi, il GOV.UK indica che poco meno della metà delle linee tariffarie britanniche della nazione più favorita è fissata allo 0 % e che le merci conformi alle regole di origine dell'accordo di commercio e cooperazione UE-Regno Unito possono entrare con dazio dello 0 %. LondraDepo non è un magazzino doganale (bonded warehouse): la merce viene stoccata dopo essere stata sdoganata.",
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
        h2: "Gestite ordini Shopify, Amazon e all'ingrosso?",
        paras: [
          "Sì. Prepariamo gli ordini dei negozi Shopify, dei venditori Amazon in Fulfilled by Merchant (FBM) e dei clienti all'ingrosso a partire dalle stesse scorte, e prepariamo anche la merce per Amazon FBA. LondraDepo non è un partner ufficiale di Shopify né di Amazon; offriamo stoccaggio e fulfillment indipendenti alle aziende che vendono su queste piattaforme.",
          "Quando arriva un ordine online, viene trasmesso a Mintsoft WMS, prelevato dalle scorte, imballato in una confezione adatta, etichettato e consegnato al corriere. Gli ordini all'ingrosso seguono lo stesso percorso a livello di pallet o di cartone, con documenti di consegna per ciascun cliente. I resi vengono ricevuti, controllati e rimessi a stock quando possibile.",
          "Per Amazon FBA applichiamo le etichette FNSKU, verifichiamo l'imballaggio rispetto alle regole di Amazon, vi aiutiamo a creare i piani di spedizione in Seller Central e consegniamo al centro di fulfillment assegnato da Amazon. Terminata la preparazione, le scorte raggiungono in genere il centro Amazon in 2-5 giorni lavorativi. I dati di ricerca mostrano già una domanda da parte di commercianti britannici che cercano un fulfillment Shopify, il che ne fa un servizio centrale.",
        ],
      },
      {
        type: "text",
        h2: "Quali risultati hanno ottenuto i clienti con LondraDepo?",
        paras: [
          "Pubblichiamo sette operazioni britanniche in corso in sei settori, di cui almeno quattro (57 %) riguardano produttori che spediscono dalla Turchia. L'esempio più chiaro è un produttore di tortillas e pane piatto con sede ad Ankara, entrato nel Regno Unito con un solo pallet di prova e che oggi spedisce sei container 40ft high-cube al mese al nostro magazzino per la distribuzione B2B e al consumatore.",
          "Cruyff, il marchio di moda che porta l'eredità di Johan Cruyff, ha spostato la spedizione degli ordini britannici dai Paesi Bassi a un fulfillment dall'Essex, riducendo di circa l'80 % i tempi di consegna nel Regno Unito e offrendo consegna il giorno dopo e in 2 giorni. Un fornitore di ricambi auto OEM e aftermarket dispone ora di un monitoraggio dei danni documentato con foto al 100 % sia al ricevimento sia alla spedizione, con consegna il giorno successivo ai concessionari britannici.",
          "Un produttore di coprisedili auto e similpelle evade nello stesso giorno gli ordini eBay, Amazon e delle officine, e un produttore di scatole per pizza rifornisce ristoranti britannici con consegne settimanali o mensili e avvisi di scorta bassa. Ogni pagina di caso studio spiega l'impostazione passo per passo.",
        ],
      },
      {
        type: "text",
        h2: "Come vengono monitorate e rendicontate le scorte?",
        paras: [
          "Ogni movimento di magazzino è registrato in Mintsoft WMS, un sistema di gestione magazzino di terzi che LondraDepo utilizza ma non possiede. Livelli di scorta, ricevimenti, ordini in uscita e relativo stato sono registrati in tempo reale e si possono impostare avvisi di scorta bassa per prodotto.",
          "Al ricevimento, il 100 % delle consegne viene contato rispetto alla packing list e ogni danno visibile viene fotografato e segnalato, così da poter presentare un reclamo a un fornitore o a un corriere. Per merci di alto valore o fragili, come i ricambi auto verniciati, vengono scattate foto anche alla spedizione. I pallet sono numerati e il magazzino è chiuso a chiave, sorvegliato da videosorveglianza e ad accesso controllato.",
          "Report di scorta periodici e riepiloghi dei movimenti sono inviati secondo un calendario concordato, in inglese o in turco. Sono disponibili registri per lotto per i clienti che richiedono tracciabilità, come il nostro cliente del settore imballaggi per la preparazione ai richiami di prodotto.",
        ],
      },
      teamQuote("yusufStock"),
      {
        type: "text",
        h2: "Chi gestisce LondraDepo?",
        paras: [
          "LondraDepo è gestito da Arca Trade Group Ltd, società registrata in Inghilterra e Galles con il numero 13247691 e costituita nel marzo 2021. Il gruppo è nato a Basildon, nell'Essex, è membro registrato della British International Freight Association (BIFA) e opera oggi con magazzino e uffici dal sito di Rayleigh.",
          "Il fondatore, Sertaç Yılmaz, vanta 18 anni di esperienza in logistica, tra esportazioni verso il Regno Unito, magazzinaggio e fulfillment, e fa parte della rete Global Logistics Alliance. Le operazioni quotidiane del magazzino sono dirette da Yusuf Barış, Operations Manager. Il team lavora in inglese e in turco e l'ufficio è aperto dalle 07:45 alle 17:30, ora del Regno Unito.",
          "Potete verificare la società su Companies House, nell'elenco dei membri BIFA e su LinkedIn.",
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
        h2: "Fonti dei dati di questa pagina",
        items: [
          { label: "Office for National Statistics: vendite online in percentuale sulle vendite al dettaglio totali (serie J4MC)", href: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/timeseries/j4mc" },
          { label: "GOV.UK: tariffa integrata del Regno Unito (quota di linee tariffarie allo 0 % NPF)", href: "https://www.gov.uk/government/publications/the-uks-integrated-tariff-schedule/the-uks-integrated-tariff-schedule" },
          { label: "GOV.UK: aliquote IVA (20 % ordinaria, 5 % ridotta, 0 % zero)", href: "https://www.gov.uk/vat-rates" },
          { label: "US Census Bureau (census.gov): vendite trimestrali del commercio elettronico al dettaglio", href: "https://www.census.gov/retail/ecommerce.html" },
          { label: "Wikipedia: Porto di Felixstowe (quota del traffico containerizzato britannico)", href: "https://en.wikipedia.org/wiki/Port_of_Felixstowe" },
          { label: "Wikipedia: London Gateway (porto container in acque profonde a Thurrock)", href: "https://en.wikipedia.org/wiki/London_Gateway" },
          { label: "Wikipedia: Porto di Tilbury", href: "https://en.wikipedia.org/wiki/Port_of_Tilbury" },
          { label: "Wikipedia: Operatore logistico terzo (3PL)", href: "https://en.wikipedia.org/wiki/Third-party_logistics" },
          { label: "Wikipedia: accordo di commercio e cooperazione UE-Regno Unito (dazi allo 0 % per le merci originarie)", href: "https://en.wikipedia.org/wiki/EU%E2%80%93UK_Trade_and_Cooperation_Agreement" },
          { label: "eightx: indice dei costi 3PL nel Regno Unito (fascia di prezzo dello stoccaggio pallet)", href: "https://eightx.co/blog/uk-3pl-cost-index" },
          { label: "Distanze: calcolo di percorso stradale da SS6 7FY al codice postale di ciascun porto, novembre 2026 (OSRM)", href: "https://project-osrm.org/" },
        ],
      },
      {
        type: "text",
        h2: "Come iniziare con un magazzino nel Regno Unito?",
        paras: [
          "Iniziare richiede quattro passaggi: inviarci le vostre esigenze, ricevere un preventivo voce per voce, spedire un primo volume e passare all'operatività. Non esiste un minimo fisso; molti clienti partono con uno o pochi pallet e passano ai container completi quando la domanda britannica è confermata.",
          "Per un preventivo preciso indicateci il tipo di prodotto, il numero di pallet o cartoni con dimensioni e pesi, il volume mensile di ordini previsto, il numero di referenze, i canali di vendita e la modalità di arrivo della merce. Se avete bisogno anche di trasporto o sdoganamento, indicate paese di origine e Incoterms.",
          "Potete richiedere un preventivo online in circa due minuti, scriverci su WhatsApp al +44 7554 195190 o chiamare l'ufficio al +44 1268 203 283. Potete scriverci in italiano o in inglese; rispondiamo in inglese.",
        ],
      },
    ],
    faqs: [
      { q: "Dove si trova il magazzino LondraDepo?", a: "Il nostro magazzino si trova a Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Regno Unito. Su strada dista circa 13 miglia da London Gateway, 16 miglia da Tilbury, 37 miglia dal centro di Londra e 62 miglia da Felixstowe." },
      { q: "Qual è il prezzo di partenza per stoccare pallet da LondraDepo?", a: "Lo stoccaggio standard di pallet parte da 4,50 £ + IVA per pallet a settimana, cioè 180 £ + IVA per 10 pallet per quattro settimane. Scarico, preparazione, fulfillment e consegna sono preventivati a parte in base ai vostri prodotti e volumi." },
      { q: "Potete portare la merce dall'estero fino al Regno Unito?", a: "Il servizio di magazzino di LondraDepo inizia all'arrivo della merce nel Regno Unito. Il trasporto internazionale via mare, aria, strada e ferrovia e lo sdoganamento sono offerti dalla nostra capogruppo Arca Trade Group, che permette di preventivare insieme trasporto e stoccaggio. Potete anche servirvi del vostro spedizioniere." },
      { q: "Potete gestire ordini Shopify e Amazon?", a: "Sì. Stocchiamo la merce e prepariamo gli ordini per le aziende che vendono su Shopify e Amazon (FBM), e prepariamo le scorte per Amazon FBA. LondraDepo non è un partner ufficiale di Shopify né di Amazon." },
      { q: "Esiste un volume minimo?", a: "Non c'è una quantità minima fissa di pallet. Le aziende possono iniziare con un piccolo volume di prova e crescere gradualmente; le condizioni di accettazione vengono confermate in fase di preventivo." },
      { q: "LondraDepo è un magazzino doganale?", a: "No. LondraDepo non è un magazzino doganale (bonded warehouse) né ha lo status di magazzino autorizzato da HMRC. La merce viene stoccata dopo essere stata sdoganata e immessa in libera pratica nel Regno Unito." },
    ],
    related: ["/it/magazzino-regno-unito", "/it/logistica-3pl-regno-unito", "/it/stoccaggio-pallet-regno-unito", "/it/fulfillment-regno-unito", "/it/prezzi-magazzino-regno-unito", "/it/magazzino-per-aziende-italiane", "/it/preparazione-amazon-fba-regno-unito", "/it/chi-siamo"],
    cta: { h2: "Pianificate la vostra attività nel Regno Unito", text: "Indicateci tipo di prodotto, numero stimato di pallet o cartoni, ordini mensili e canali di vendita; prepareremo un preventivo." },
    quote: { label: "Richiedi un preventivo", service: "storage" },
  },
  {
    slug: "/it/chi-siamo",
    kind: "service",
    modified: MODIFIED,
    title: "Chi siamo: LondraDepo, magazzino nel Regno Unito",
    description:
      "Scoprite LondraDepo, magazzino nel Regno Unito gestito da Arca Trade Group Ltd, membro BIFA, a Rayleigh (Essex), per i marchi e le aziende internazionali.",
    label: "Chi siamo",
    h1: "Chi siamo: LondraDepo, magazzino nel Regno Unito",
    lead:
      "LondraDepo.com è il marchio di magazzino e fulfillment di Arca Trade Group Ltd, società registrata in Inghilterra e Galles (n. 13247691) e attiva dal 2021. Gestiamo un magazzino fisico a Rayleigh, nell'Essex, e ci occupiamo dell'intero percorso, dal ricevimento dei container alla consegna nel Regno Unito, per i marchi che vendono nel Regno Unito dall'estero.",
    facts: [
      "Ente giuridico: Arca Trade Group Ltd · n. 13247691 · partita IVA GB353315322",
      "Membro registrato BIFA (British International Freight Association)",
      "Magazzino: Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY",
      "Lingue: inglese e turco",
      "Area servita: tutto il Regno Unito",
      "Ufficio: +44 1268 203 283 · 07:45-17:30, ora del Regno Unito",
    ],
    sections: [
      {
        type: "text",
        h2: "Un punto d'appoggio logistico fisico nel Regno Unito",
        paras: [
          "Il nostro magazzino si trova nella zona industriale di Arterial Park, a Rayleigh. Il sito è a circa 40 minuti dall'est di Londra, a 20-30 minuti dai porti di Tilbury e London Gateway e a circa 62 miglia (quasi 1 h 15) su strada da Felixstowe, il maggiore porto container del Regno Unito. I container completi (FCL) vengono consegnati e scaricati direttamente in sede, e la M25 ci collega al resto del paese.",
          "L'operatività si basa su Mintsoft WMS: livelli di scorta, movimenti in entrata e in uscita e stato degli ordini sono registrati in tempo reale. Lo stesso impianto supporta la preparazione Amazon FBA, il fulfillment Shopify ed e-commerce e la distribuzione B2B ai grossisti.",
        ],
      },
      {
        type: "list",
        h2: "Parte di Arca Trade Group",
        intro:
          "LondraDepo è il marchio di magazzino e fulfillment di Arca Trade Group, operatore logistico nato a Basildon, nell'Essex, e oggi insediato nello stesso sito di Rayleigh. Arca Trade Group opera in due grandi ambiti, trasporto e magazzinaggio, con un forte asse commerciale tra Turchia e Regno Unito e Irlanda. Oltre ai servizi di magazzino di LondraDepo, il gruppo offre:",
        items: [
          "Trasporto marittimo da e verso tutti i continenti",
          "Trasporto aereo per le merci urgenti",
          "Autotrasporto tra Regno Unito ed Europa, a groupage e a carico completo",
          "Trasporto ferroviario intermodale dall'Estremo Oriente e dall'Europa verso il Regno Unito",
          "Sdoganamento, comprese le dichiarazioni per conto dei clienti e la consulenza su codici NC e preferenze",
          "Trasporto di merci di progetto (project cargo)",
        ],
        outro: "Un'azienda internazionale può così affidare a un unico gruppo trasporto, sdoganamento, stoccaggio e distribuzione nel Regno Unito. Trasporto e servizi doganali sono preventivati da Arca Trade Group.",
      },
      {
        type: "text",
        h2: "Chi guida l'attività?",
        paras: [
          "LondraDepo è stato fondato da Sertaç Yılmaz, cofondatore di Arca Trade Group, con 18 anni di esperienza in logistica, in particolare nei processi di esportazione verso il Regno Unito, nel magazzinaggio e nel fulfillment. Le operazioni quotidiane del magazzino sono dirette da Yusuf Barış, Operations Manager.",
          "Il nostro fondatore è membro della rete Global Logistics Alliance (GLA) e partecipa alla 15a conferenza mondiale GLA a Bangkok, nel 2026.",
        ],
      },
      teamQuote("sertacFounder"),
      teamQuote("yusufGoodsIn"),
      {
        type: "list",
        h2: "Dove verificare le nostre informazioni",
        items: [
          "Companies House: Arca Trade Group Ltd, n. 13247691",
          "Elenco dei membri BIFA: Arca Trade Group Ltd",
          "LinkedIn: linkedin.com/company/arcatradegroup",
        ],
      },
    ],
    faqs: [
      { q: "Chi gestisce LondraDepo?", a: "LondraDepo è il marchio di magazzino di Arca Trade Group Ltd, società britannica (n. 13247691) e membro BIFA. È stato fondato da Sertaç Yılmaz, con 18 anni di esperienza in logistica; le operazioni quotidiane del magazzino sono dirette da Yusuf Barış, Operations Manager." },
      { q: "Dove si trova LondraDepo?", a: "Il magazzino si trova a Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. Dista circa 13 miglia su strada da London Gateway, 16 miglia dal porto di Tilbury e 37 miglia dal centro di Londra." },
      { q: "Quali servizi offre LondraDepo?", a: "LondraDepo si occupa di ricevimento e scarico dei container, stoccaggio di pallet e cartoni, gestione delle scorte in Mintsoft WMS, preparazione degli ordini, preparazione Amazon FBA e distribuzione nel Regno Unito. Il trasporto internazionale e lo sdoganamento britannico sono disponibili tramite Arca Trade Group." },
      { q: "Qual è la differenza tra LondraDepo e Arca Trade Group?", a: "LondraDepo è il marchio di magazzino e fulfillment; Arca Trade Group Ltd è la società che lo gestisce. Arca Trade Group offre anche trasporto internazionale e sdoganamento, che potete usare insieme al magazzino o sostituire con il vostro spedizioniere." },
      { q: "Posso verificare LondraDepo prima di lavorare con voi?", a: "Sì. Arca Trade Group Ltd è iscritta al registro di Companies House con il numero 13247691 e compare nell'elenco dei membri BIFA e su LinkedIn. Potete anche prenotare una chiamata di 15 minuti con il team prima di spedire la merce." },
    ],
    related: ["/it/magazzino-regno-unito", "/it/logistica-3pl-regno-unito", "/it/contatti"],
    cta: { h2: "Organizziamo la vostra attività nel Regno Unito", text: "Progetteremo un'organizzazione adatta ai vostri prodotti, ai vostri volumi e ai vostri canali di vendita." },
    quote: { label: "Richiedi un preventivo", service: "storage" },
  },
  {
    slug: "/it/contatti",
    kind: "contact",
    modified: MODIFIED,
    title: "Contatti: magazzino nel Regno Unito, LondraDepo",
    description:
      "Contattate un magazzino nel Regno Unito: LondraDepo, WhatsApp o telefono al +44 7554 195190. Magazzino a Rayleigh, Essex SS6 7FY, per preventivi e richieste.",
    label: "Contatti",
    h1: "Contatti: magazzino nel Regno Unito, LondraDepo in Essex",
    lead:
      "Il modo più rapido per raggiungerci è WhatsApp o il telefono al +44 7554 195190. Indicateci il tipo di prodotto, i volumi e i servizi desiderati; vi risponderemo con un'offerta personalizzata. Potete scriverci in italiano o in inglese; il nostro team lavora in inglese e turco e risponde in inglese.",
    facts: [
      "WhatsApp e telefono: +44 7554 195190",
      "E-mail: support@londradepo.com",
      "Magazzino: Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Regno Unito",
      "Ufficio Arca Trade Group: +44 1268 203 283 · Sales@arcatrade.co.uk · 07:45-17:30, ora del Regno Unito",
      "Area di consegna: tutto il Regno Unito, tra cui Londra, Birmingham, Manchester e Leeds",
      "Lingue: inglese e turco",
    ],
    sections: [
      {
        type: "list",
        h2: "Che cosa indicare nella richiesta",
        items: [
          "Tipo di prodotto ed eventuali esigenze particolari di movimentazione",
          "Numero stimato di pallet o cartoni, con dimensioni e pesi",
          "Volume mensile di ordini previsto e numero di referenze",
          "Canali di vendita (sito web, Shopify, Amazon, ingrosso)",
          "Servizi desiderati: stoccaggio, fulfillment, preparazione Amazon, movimentazione, distribuzione",
          "Modalità di arrivo della merce (FCL, LCL, pallet, colli) e paese di origine",
        ],
      },
    ],
    faqs: [
      { q: "Qual è il modo più rapido per contattare LondraDepo?", a: "WhatsApp al +44 7554 195190 è in genere il modo più rapido per raggiungere il team. Potete anche chiamare lo stesso numero, telefonare all'ufficio al +44 1268 203 283, usare il modulo di preventivo o prenotare una chiamata di 15 minuti." },
      { q: "Quali sono i vostri orari di apertura?", a: "L'ufficio è aperto dalle 07:45 alle 17:30, ora del Regno Unito. I messaggi e le richieste di preventivo inviati fuori orario vengono gestiti dal team alla riapertura dell'ufficio, secondo l'orario indicato sopra." },
      { q: "Il team parla italiano?", a: "No. Il team LondraDepo lavora in inglese e in turco. Può scriverci in italiano o in inglese, ma rispondiamo in inglese; offerta e comunicazioni successive avvengono quindi in inglese." },
      { q: "Posso visitare il magazzino prima di inviare la merce?", a: "Chiedete al team una visita o una presentazione in video del magazzino a Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY. Potete anche prenotare una chiamata di 15 minuti per presentare in anticipo la vostra attività." },
      { q: "Quali informazioni servono per ottenere un preventivo preciso?", a: "Servono il tipo di prodotto, il numero di pallet o cartoni con dimensioni e pesi, il volume mensile di ordini, il numero di referenze, i canali di vendita e la modalità di arrivo della merce. Per trasporto o sdoganamento indicate anche paese di origine e Incoterms." },
    ],
    related: ["/it/prezzi-magazzino-regno-unito", "/it/chi-siamo", "/it/magazzino-regno-unito", "/it/richiesta-preventivo"],
    quote: { label: "Richiedi un preventivo", service: "storage" },
  },
  {
    slug: "/it/magazzino-per-aziende-italiane",
    kind: "service",
    serviceType: "Magazzino nel Regno Unito per aziende italiane",
    modified: MODIFIED,
    title: "Magazzino nel Regno Unito per aziende italiane",
    description:
      "Magazzino nel Regno Unito per aziende italiane: sdoganamento, stoccaggio in Essex e distribuzione. Pallet da 4,50 £ + IVA a settimana, senza minimo fisso.",
    label: "Per aziende italiane",
    eyebrow: "Produttori, marchi e venditori Amazon con sede in Italia",
    h1: "Magazzino nel Regno Unito per le aziende italiane",
    lead:
      "L'Italia è tra i primi dieci mercati di provenienza delle importazioni di beni del Regno Unito, con 23,9 miliardi di sterline nel 2025 secondo il GOV.UK. Dopo la Brexit, ogni spedizione dall'Italia deve essere sdoganata: invece di inviare ogni ordine separatamente, potete portare un lotto più ampio, sdoganarlo una volta e conservarlo in un magazzino britannico. LondraDepo, a Rayleigh nell'Essex, riceve le consegne dall'Italia e dall'UE, stocca da 4,50 £ + IVA per pallet a settimana, senza minimo fisso, ed evade i vostri ordini B2B ed e-commerce.",
    facts: [
      "Un'unica dichiarazione doganale per un intero lotto, invece di molte spedizioni separate",
      "Autotrasporto Regno Unito-Europa, a groupage e a carico completo, tramite Arca Trade Group",
      "Magazzino a 13 miglia da London Gateway, circa 37 miglia dal centro di Londra",
      "Pallet da 4,50 £ + IVA a settimana, senza minimo fisso",
      "Mintsoft WMS: scorte e ordini consultabili in qualsiasi momento",
      "Team in inglese e turco; richieste possibili in italiano o in inglese, risposta in inglese",
    ],
    sections: [
      {
        type: "text",
        h2: "Perché il mercato britannico interessa le aziende italiane",
        paras: [
          "Il Regno Unito importa dall'Italia beni per 23,9 miliardi di sterline nel 2025, un valore che colloca l'Italia tra i primi dieci mercati di provenienza delle importazioni britanniche, secondo la Core Statistics Book su commercio e investimenti pubblicata dal GOV.UK (tabella 15a). Il dato mostra l'ampiezza dei flussi già esistenti, ma non indica quale quota riguardi il vostro settore.",
          "Un esempio di settore: le importazioni britanniche di mobili dall'Italia sono state pari a 59,6 milioni di sterline nel settembre 2026, secondo i dati riportati dalla Big Furniture Group. Per i produttori di arredamento e casa è disponibile anche una pagina dedicata ai nostri servizi per il settore.",
        ],
      },
      {
        type: "cards",
        h2: "Vendere nel Regno Unito dall'Italia: i settori interessati",
        intro: "Un magazzino nel Regno Unito è adatto alle aziende che consegnano regolarmente a clienti britannici senza avervi una sede, ad esempio:",
        items: [
          { title: "Arredamento e casa", text: "Adatto a produttori e marchi che riforniscono rivenditori e privati nel Regno Unito, anche con volumi stagionali.", },
          { title: "Ricambi auto", text: "Adatto a produttori e distributori che riforniscono officine, concessionari e distributori nel Regno Unito da una scorta locale." },
          { title: "Attrezzature industriali", text: "Adatto a macchinari, componenti e ricambi stoccati su pallet e consegnati a clienti professionali." },
          { title: "Utensili", text: "Adatto ai produttori di utensili che servono rivenditori specializzati e clienti online nel Regno Unito da una scorta." },
          { title: "Apparecchi elettrici", text: "Adatto a prodotti elettrici e accessori venduti tramite rivenditori e negozi propri nel Regno Unito." },
          { title: "Imballaggi", text: "Adatto ai produttori di imballaggi che effettuano consegne regolari di pallet e consegne a richiamo verso clienti B2B." },
          { title: "Venditori Amazon", text: "Adatto ai venditori che desiderano riunire in un unico luogo la preparazione FBA e le scorte fuori da Amazon." },
        ],
      },
      {
        type: "steps",
        h2: "Esportare nel Regno Unito dall'Italia, passo per passo",
        items: [
          { title: "Trasporto", text: "Un lotto di merce viaggia su camion o via mare dall'Italia al Regno Unito." },
          { title: "Sdoganamento", text: "La dichiarazione doganale britannica è gestita da Arca Trade Group o dal vostro agente doganale." },
          { title: "Magazzino", text: "Scarico, conteggio e messa a stock in Essex, registrati in Mintsoft WMS." },
          { title: "Vendita", text: "Gli ordini B2B ed e-commerce vengono evasi dalla scorta locale." },
        ],
      },
      {
        type: "links",
        h2: "I nostri servizi nel Regno Unito",
        items: [
          { href: "/it/magazzino-regno-unito", title: "Magazzino nel Regno Unito", text: "Ricevimento, stoccaggio e spedizione dall'Essex.", tag: "Servizio" },
          { href: "/it/stoccaggio-pallet-regno-unito", title: "Stoccaggio pallet", text: "Stoccaggio di pallet da 4,50 £ + IVA a settimana.", tag: "Servizio" },
          { href: "/it/settori/arredamento-e-casa", title: "Arredamento e casa", text: "Stoccaggio e consegna per mobili e articoli per la casa.", tag: "Settore" },
          { href: "/it/preparazione-amazon-fba-regno-unito", title: "Preparazione Amazon FBA", text: "Preparazione dei vostri prodotti per i centri Amazon nel Regno Unito.", tag: "Servizio" },
          { href: "/it/prezzi-magazzino-regno-unito", title: "Prezzi del magazzino", text: "Come si compone un preventivo di magazzino nel Regno Unito.", tag: "Prezzi" },
        ],
      },
      {
        type: "sources",
        h2: "Fonti dei dati di questa pagina",
        items: [
          { label: "GOV.UK: Trade and Investment Core Statistics Book, tabella 15a (importazioni di beni dall'Italia, 23,9 miliardi di sterline nel 2025)", href: "https://www.gov.uk/government/statistics/trade-and-investment-core-statistics-book/trade-and-investment-core-statistics-book" },
          { label: "Big Furniture Group: importazioni britanniche di mobili dall'Italia, 59,6 milioni di sterline a settembre 2026", href: "https://www.bigfurnituregroup.com/furniture-imports-up-in-september-2026-exports-also-rise" },
        ],
      },
    ],
    faqs: [
      { q: "Perché un magazzino nel Regno Unito è utile a un'azienda italiana?", a: "Dopo la Brexit, ogni spedizione dall'Italia richiede una dichiarazione doganale. Se spedite un lotto più ampio e tenete la scorta nel Regno Unito, sdoganate una volta sola e poi consegnate ai clienti da un magazzino locale." },
      { q: "Occorre costituire una società nel Regno Unito?", a: "Non sempre. Molte aziende dell'UE importano come impresa estera dotata di numero GB EORI. Gli aspetti di IVA e di ruolo di importatore vanno chiariti con un consulente fiscale prima della prima spedizione." },
      { q: "Come arriva la merce dall'Italia al vostro magazzino?", a: "Arca Trade Group organizza l'autotrasporto dall'Europa, a groupage o a carico completo, e la dichiarazione doganale. Potete anche incaricare il vostro spedizioniere, che si occuperà del trasporto fino a Rayleigh e della dichiarazione doganale." },
      { q: "Il servizio è adatto anche ad aziende di altri paesi dell'UE?", a: "Sì. Le procedure valgono per le consegne da tutta l'UE, compresi produttori, marchi e venditori Amazon con sede in Italia o in altri paesi dell'Unione che vendono a clienti britannici senza un proprio magazzino." },
      { q: "Posso scrivere in italiano?", a: "Sì, potete scriverci in italiano o in inglese. Il nostro team nel Regno Unito lavora in inglese e in turco; offerta e comunicazioni successive avvengono quindi in inglese." },
    ],
    related: ["/it/magazzino-regno-unito", "/it/stoccaggio-pallet-regno-unito", "/it/fulfillment-regno-unito", "/it/preparazione-amazon-fba-regno-unito", "/it/logistica-3pl-regno-unito", "/it/ingresso-mercato-regno-unito", "/it/richiesta-preventivo"],
    cta: { h2: "Pianificate l'ingresso nel mercato britannico", text: "Inviateci tipo di prodotto, volumi e canali di vendita; vi indicheremo il modo più semplice per iniziare." },
    quote: { label: "Pianifica le mie vendite nel Regno Unito", service: "freight-customs" },
  },
];

export const itLegalPages: EnPage[] = [
  {
    slug: "/it/privacy",
    kind: "legal",
    updated: UPDATED,
    modified: MODIFIED,
    title: "Informativa sulla privacy",
    description: "Come LondraDepo.com (Arca Trade Group Ltd) raccoglie, utilizza e protegge i dati personali ai sensi di UK GDPR e PECR e come esercitare i vostri diritti.",
    label: "Privacy",
    h1: "Informativa sulla privacy",
    lead: "Questa informativa spiega come LondraDepo.com, gestito da Arca Trade Group Ltd, raccoglie e utilizza i dati personali quando visitate il nostro sito o ci contattate, e i diritti di cui disponete ai sensi dell'UK GDPR. La versione inglese (Privacy Policy) è l'unica che fa fede; la presente versione italiana è fornita a titolo informativo.",
    sections: [
      { type: "text", h2: "1. Titolare del trattamento", paras: ["Titolare del trattamento dei dati personali qui descritti è Arca Trade Group Ltd (company no. 13247691, partita IVA GB353315322), società registrata in Inghilterra e Galles che gestisce il marchio LondraDepo.com e fornisce servizi di logistica e magazzinaggio nel Regno Unito. Rispettiamo l'UK GDPR, il Data Protection Act 2018 e le Privacy and Electronic Communications Regulations (PECR).", "Richieste relative ai dati e contatti: support@londradepo.com · londradepo.com/it/contatti. Sede legale: Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Regno Unito."] },
      { type: "text", h2: "2. Dati che raccogliamo", paras: ["Moduli di contatto e messaggi: quando ci contattate tramite il sito o WhatsApp possiamo raccogliere nome, indirizzo e-mail, numero di telefono e contenuto del messaggio.", "Analisi del sito: se acconsentite ai cookie di analisi, dati di utilizzo come le pagine visitate e le interazioni sul sito possono essere trattati tramite Google Analytics 4 e Vercel Analytics, per comprendere e migliorare le prestazioni del sito. Senza il vostro consenso all'analisi, Google Analytics funziona in Google Consent Mode: riceve solo segnali privi di cookie (ad esempio che una pagina è stata visualizzata o che un pulsante è stato cliccato), non memorizza alcun cookie né identificativo sul vostro dispositivo e i dati servono solo a statistiche aggregate e modellate. L'archiviazione a fini pubblicitari è sempre disattivata.", "Dati tecnici di connessione: i log standard del server web, inclusi indirizzo IP, tipo di browser, sistema operativo e orario di accesso, possono essere conservati per un breve periodo per la sicurezza dell'infrastruttura."] },
      { type: "list", h2: "3. Finalità del trattamento", items: ["Fornire il servizio e rispondere alle richieste di preventivo", "Gestire il rapporto con i clienti e la comunicazione", "Misurare e migliorare le prestazioni del sito (con il vostro consenso all'analisi)", "Adempiere agli obblighi di legge"] },
      { type: "list", h2: "4. Basi giuridiche", items: ["Contratto: trattiamo i vostri dati di contatto per rispondere alle richieste relative ai nostri servizi.", "Legittimo interesse: dati tecnici necessari alla sicurezza del sito e alle sue funzioni essenziali.", "Consenso: i cookie di analisi e di marketing sono attivati solo dopo il vostro consenso esplicito."] },
      { type: "table", h2: "5. Condivisione dei dati", intro: "I dati personali possono essere comunicati ai fornitori seguenti, che li trattano per nostro conto (responsabili del trattamento) e possono utilizzarli solo per le finalità indicate. I vostri dati non vengono mai venduti.", head: ["Fornitore", "Finalità", "Ubicazione"], rows: [
        ["Vercel Inc.", "Hosting del sito, log del server, Vercel Analytics (con consenso)", "USA / UE"],
        ["Google (Analytics 4, Workspace / Gmail)", "Statistiche del sito (Consent Mode), corrispondenza e-mail", "USA / UE"],
        ["Formspree", "Inoltro dei moduli di preventivo e di checklist del sito", "USA"],
        ["Calendly", "Prenotazione delle chiamate", "USA"],
        ["WhatsApp (Meta)", "Messaggistica, quando aprite una conversazione WhatsApp", "USA / UE"],
        ["Mintsoft", "Sistema di gestione magazzino: dati di scorte e ordini dei nostri clienti", "Regno Unito"],
      ] },
      { type: "text", h2: "Trasferimenti internazionali", paras: ["Alcuni di questi fornitori trattano i dati negli Stati Uniti o altrove al di fuori del Regno Unito. Tali trasferimenti si fondano su garanzie riconosciute dall'UK GDPR, come le decisioni di adeguatezza britanniche (incluso il ponte di dati UK-USA) oppure l'International Data Transfer Agreement o l'Addendum alle clausole contrattuali tipo."] },
      { type: "list", h2: "6. Periodi di conservazione", items: ["Dati dei moduli di contatto: fino alla chiusura della richiesta, al massimo 2 anni", "Dati di analisi: fino a 14 mesi in Google Analytics; cookie di analisi fino a 2 anni", "Log tecnici del server: fino a 90 giorni", "Registrazione del vostro consenso ai cookie: fino alla cancellazione dei dati del browser"] },
      { type: "cards", h2: "7. I vostri diritti ai sensi dell'UK GDPR", items: [
        { title: "Diritto di accesso", text: "Potete chiedere l'accesso ai dati personali che conserviamo su di voi." },
        { title: "Diritto di rettifica", text: "Potete chiederci di correggere dati inesatti o incompleti." },
        { title: "Diritto alla cancellazione", text: "Potete chiedere la cancellazione dei vostri dati quando nessun obbligo di legge ne impone la conservazione." },
        { title: "Diritto di opposizione", text: "Potete opporvi a un trattamento fondato sul legittimo interesse o effettuato a fini di marketing." },
        { title: "Diritto alla portabilità", text: "Potete chiedere di ricevere i vostri dati in un formato strutturato." },
        { title: "Revoca del consenso", text: "Potete revocare il consenso ai cookie in qualsiasi momento." },
      ] },
      { type: "text", h2: "Come esercitare i vostri diritti", paras: ["Per esercitare i vostri diritti scrivete a support@londradepo.com o utilizzate la nostra pagina dei contatti. Avete inoltre il diritto di presentare reclamo all'autorità britannica per la protezione dei dati, l'Information Commissioner's Office (ICO): ico.org.uk."] },
      { type: "text", h2: "8. Sicurezza", paras: ["Applichiamo misure tecniche standard, tra cui la cifratura SSL e un'infrastruttura sicura, per proteggere i vostri dati da accessi non autorizzati, perdita o divulgazione. In caso di violazione della sicurezza vi informeremo come richiesto dalla legge."] },
      { type: "text", h2: "9. Modifiche a questa informativa", paras: ["Questa informativa può essere aggiornata di tanto in tanto. Le modifiche rilevanti saranno annunciate in questa pagina; consultate la data di «ultimo aggiornamento» in cima alla pagina."] },
    ],
    related: ["/it/cookie-policy", "/it/contatti"],
  },
  {
    slug: "/it/cookie-policy",
    kind: "legal",
    updated: UPDATED,
    modified: MODIFIED,
    title: "Cookie policy",
    description: "Cookie utilizzati da LondraDepo.com (necessari, di analisi, di marketing), conservazione del consenso e modo di modificare le vostre preferenze.",
    label: "Cookie policy",
    h1: "Cookie policy",
    lead: "Questa policy spiega che cosa sono i cookie, quali cookie utilizza LondraDepo.com e come potete modificare le vostre preferenze in qualsiasi momento. La versione inglese (Cookie Policy) è l'unica che fa fede; la presente versione italiana è fornita a titolo informativo.",
    sections: [
      { type: "text", h2: "1. Che cos'è un cookie?", paras: ["I cookie sono piccoli file di testo che il browser salva sul vostro dispositivo quando visitate un sito. Servono a ricordare le vostre preferenze, a far funzionare correttamente il sito e ad analizzarne l'utilizzo."] },
      { type: "cards", h2: "2. Tipi di cookie utilizzati", items: [
        { title: "Necessari (sempre attivi)", text: "Attualmente solo la registrazione della vostra scelta sui cookie nella memoria locale del browser. Questo cookie non può essere disattivato. Conservazione: fino alla cancellazione dei dati del browser." },
        { title: "Cookie di analisi (consenso richiesto)", text: "Ci aiutano a raccogliere statistiche anonime, come il numero di visitatori, le pagine più visitate e il tempo di permanenza. Fornitori: Google Analytics 4 e Vercel Analytics. Durata: fino a 2 anni; i dati sugli eventi sono conservati in Google Analytics per un massimo di 14 mesi. Senza consenso, Google Analytics funziona senza cookie, solo per misurazioni anonime e aggregate." },
        { title: "Cookie di marketing (consenso richiesto)", text: "Al momento non utilizziamo cookie di marketing o pubblicitari e l'archiviazione a fini pubblicitari in Google Analytics è sempre disattivata. Se in futuro verrà aggiunta una misurazione pubblicitaria (ad esempio Google Ads o Meta), tali cookie saranno installati solo con il vostro consenso e questa pagina sarà aggiornata." },
      ] },
      { type: "table", h2: "Cookie e spazi di archiviazione utilizzati", head: ["Nome", "Fornitore / finalità", "Durata", "Categoria"], rows: [
        ["londradepo_cookie_consent", "LondraDepo: memorizza la vostra scelta sui cookie (memoria locale)", "Fino alla cancellazione", "Necessari"],
        ["_ga", "Google Analytics: distingue i visitatori", "2 anni", "Analisi (con consenso)"],
        ["_ga_MTYWY5LWCW", "Google Analytics: stato della sessione", "2 anni", "Analisi (con consenso)"],
        ["Vercel Analytics / Speed Insights", "Vercel: visualizzazioni di pagina e velocità di caricamento, senza cookie", "—", "Analisi (caricato con consenso)"],
      ] },
      { type: "text", h2: "3. Come viene conservato il vostro consenso", paras: ["Le vostre preferenze sui cookie sono salvate nella memoria locale del browser (localStorage). Restano valide finché non le cancellate o le modificate. Se cancellate i dati del browser, la vostra scelta viene eliminata e potrebbe esservi chiesta di nuovo alla prossima visita."] },
      { type: "list", h2: "4. Modificare le preferenze sui cookie", items: ["Cliccate su «Impostazioni cookie» nel piè di pagina per aprire il pannello delle preferenze. Potete scegliere «Accetta tutto», «Rifiuta tutto» oppure selezionare le categorie desiderate.", "Potete anche bloccare o eliminare del tutto i cookie nelle impostazioni del browser; alcune funzioni del sito potrebbero però non funzionare correttamente."] },
      { type: "text", h2: "5. Cookie di terze parti", paras: ["Il nostro sito può utilizzare alcuni servizi di terze parti, che hanno proprie cookie policy. I loro cookie vengono installati solo se acconsentite ai cookie di analisi o di marketing. Google Analytics si carica per tutti i visitatori in Consent Mode ma, senza il vostro consenso, invia solo segnali anonimi privi di cookie e non memorizza nulla sul vostro dispositivo."] },
      { type: "text", h2: "6. Base giuridica (UK GDPR)", paras: ["LondraDepo.com opera nel Regno Unito e rispetta l'UK GDPR e le Privacy and Electronic Communications Regulations (PECR). L'archiviazione necessaria si fonda sull'esenzione «strettamente necessario» della PECR; i cookie di analisi e di marketing sono utilizzati solo sulla base del vostro consenso esplicito."] },
      { type: "text", h2: "7. Contatti", paras: ["Per domande su questa cookie policy scrivete a support@londradepo.com, consultate la nostra pagina dei contatti o inviateci un messaggio su WhatsApp."] },
    ],
    related: ["/it/privacy", "/it/contatti"],
  },
  {
    slug: "/it/termini-e-condizioni",
    kind: "legal",
    updated: UPDATED,
    modified: MODIFIED,
    title: "Termini e condizioni",
    description: "Condizioni generali di stoccaggio, fulfillment, movimentazione, coordinamento doganale e distribuzione di Arca Trade Group Ltd (LondraDepo.com).",
    label: "Termini e condizioni",
    h1: "Termini e condizioni",
    lead: "Questi termini stabiliscono le condizioni generali dei servizi di magazzinaggio, fulfillment, movimentazione, coordinamento dello sdoganamento e distribuzione forniti da Arca Trade Group Ltd con il marchio LondraDepo.com. La versione inglese (Terms and Conditions) è l'unica che fa fede; la presente versione italiana è fornita a titolo informativo.",
    sections: [
      { type: "text", h2: "1. Parti e ambito di applicazione", paras: ["I presenti termini disciplinano i servizi di stoccaggio, fulfillment, movimentazione, coordinamento dello sdoganamento e distribuzione forniti con il marchio LondraDepo.com da Arca Trade Group Ltd, società registrata in Inghilterra e Galles (company no. 13247691, partita IVA GB353315322; sede legale: Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Regno Unito)."] },
      { type: "list", h2: "2. Ambito dei servizi", intro: "LondraDepo.com fornisce i servizi seguenti:", items: ["Ricevimento della merce e gestione delle scorte nel nostro magazzino britannico", "Stoccaggio di pallet e cartoni", "Prelievo, imballaggio e preparazione delle spedizioni (pick and pack)", "Fulfillment e-commerce (Shopify, Amazon e altre piattaforme)", "Supporto al coordinamento dello sdoganamento", "Carico, scarico e movimentazione", "Coordinamento del trasporto e della distribuzione in tutto il Regno Unito"], outro: "Il dettaglio e l'ambito dei servizi risultano dal preventivo predisposto per ciascun cliente. I servizi non indicati nel preventivo non sono coperti dai presenti termini." },
      { type: "text", h2: "3. Condizioni di pagamento", paras: ["Gli importi dovuti sono indicati nel preventivo o nel contratto di servizio predisposto per ciascun cliente. I prezzi sono espressi in sterline (GBP). Le modalità di pagamento (pagamento anticipato, fatturazione periodica, ecc.) sono precisate separatamente nel contratto di servizio. In caso di ritardo nel pagamento possono essere applicati gli interessi di mora previsti dalla legge. Le tariffe possono essere modificate con preavviso."] },
      { type: "list", h2: "4. Obblighi del cliente", items: ["Fornire tutti i documenti necessari alle dichiarazioni doganali e alle formalità di importazione", "Assicurarsi che i prodotti rispettino i requisiti di legge (etichettatura, norme, ecc.)", "Trasmettere informazioni accurate e tempestive su scorte e ordini", "Non inviare merci pericolose, regolamentate o illecite"] },
      { type: "list", h2: "5. Limitazione di responsabilità", intro: "LondraDepo.com custodisce con ragionevole diligenza la merce ricevuta dal cliente. Tuttavia non si accetta alcuna responsabilità per le perdite derivanti da:", items: ["danni causati da un imballaggio difettoso del cliente", "informazioni inesatte o incomplete fornite dal cliente", "ritardi o danni causati da corrieri terzi", "calamità naturali, incendio, alluvione o forza maggiore", "perdite indirette, imprevedibili o consequenziali"], outro: "La responsabilità massima per qualsiasi reclamo è limitata alle somme pagate per il periodo di servizio interessato." },
      { type: "text", h2: "6. Riservatezza", paras: ["I dati personali sono trattati in conformità alla nostra informativa sulla privacy. Le informazioni commerciali restano riservate e non vengono comunicate a terzi."] },
      { type: "text", h2: "7. Recesso e cessazione", paras: ["Ciascuna parte può recedere dal contratto di servizio con un preavviso scritto di 30 giorni. In caso di grave inadempimento, LondraDepo.com può sospendere immediatamente i servizi. Dopo la cessazione del contratto, la merce presente in magazzino viene spedita all'indirizzo indicato dal cliente, con costi di trasporto a carico del cliente."] },
      { type: "text", h2: "8. Legge applicabile e controversie", paras: ["I presenti termini sono disciplinati dalla legge di Inghilterra e Galles. Ogni controversia tra le parti sarà dapprima oggetto di negoziazione. In mancanza di accordo, sono competenti i tribunali d'Inghilterra."] },
      { type: "text", h2: "9. Modifiche", paras: ["LondraDepo.com si riserva il diritto di aggiornare i presenti termini con preavviso. I termini in vigore sono sempre pubblicati in questa pagina."] },
      { type: "text", h2: "10. Contatti", paras: ["Per domande su questi termini scrivete a support@londradepo.com, inviateci un messaggio su WhatsApp o scrivete a: Arca Trade Group Ltd, Unit 19 Arterial Park, Arterial Road, Rayleigh, Essex SS6 7FY, Regno Unito."] },
    ],
    related: ["/it/privacy", "/it/cookie-policy"],
  },
];
