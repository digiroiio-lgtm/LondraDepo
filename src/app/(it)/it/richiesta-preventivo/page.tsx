import type { Metadata } from "next";
import { ogLocale } from "@/lib/locales";
import Link from "next/link";
import HeaderEn from "@/components/HeaderEn";
import FooterEn from "@/components/FooterEn";
import StickyWhatsappCta from "@/components/StickyWhatsappCta";
import QuoteFormEn from "@/components/QuoteFormEn";
import TrackedLink from "@/components/TrackedLink";
import FaqJsonLd, { type Faq } from "@/components/FaqJsonLd";
import { bookingUrl } from "@/lib/booking";
import { absolute, localeAlternates } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { UI } from "@/i18n/ui";

const PATH = "/it/richiesta-preventivo";
const TITLE = "Richiesta di preventivo: magazzino nel Regno Unito";
const DESCRIPTION =
  "Preventivo per stoccaggio, scarico container, fulfillment, Amazon FBA o distribuzione nel Regno Unito. Pallet da 4,50 £ + IVA a settimana.";

export const metadata: Metadata = {
  title: `${TITLE} | LondraDepo`,
  description: DESCRIPTION,
  alternates: localeAlternates(PATH),
  openGraph: { title: TITLE, description: DESCRIPTION, url: absolute(PATH), siteName: "LondraDepo.com", ...ogLocale("it"), type: "website" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${absolute(PATH)}#webpage`,
      url: absolute(PATH),
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "it",
      isPartOf: { "@id": `${SITE_URL}/it#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absolute("/it") },
        { "@type": "ListItem", position: 2, name: "Richiesta di preventivo", item: absolute(PATH) },
      ],
    },
  ],
};

const STEPS = [["Invii la richiesta", "Indichi il servizio, la categoria di prodotto e i volumi indicativi. Ci vogliono circa due minuti."], ["Analizziamo la Sua attività", "Il team di magazzino valuta le esigenze di movimentazione, stoccaggio e consegna e, se serve, Le pone qualche domanda."], ["Riceve un preventivo", "Stoccaggio, movimentazione, fulfillment e consegna sono quotati separatamente, così vede esattamente cosa paga."]] as const;

const FAQS: Faq[] = [{"q": "Il preventivo è gratuito?", "a": "Sì. Il preventivo LondraDepo è gratuito e senza impegno. Compili il modulo indicando prodotti, volumi e servizi richiesti e il nostro team Le risponde via e-mail con una proposta."}, {"q": "Quali informazioni servono per un preventivo?", "a": "Tipo di prodotto e dimensioni, numero stimato di pallet o cartoni, ordini al mese, canali di vendita e paese di spedizione. Più dettagli fornisce, più il preventivo è preciso."}, {"q": "C'è un volume minimo per ricevere un preventivo?", "a": "Non c'è un minimo fisso. Può iniziare con un solo pallet di prova, vedere come lavoriamo in magazzino e poi aumentare gradualmente i volumi."}, {"q": "Il preventivo può includere trasporto e sdoganamento?", "a": "Sì. Arca Trade Group, che gestisce LondraDepo ed è membro della BIFA, può offrire trasporto internazionale via mare, aereo, strada o ferrovia e sdoganamento nel Regno Unito insieme al magazzino. Può anche chiedere solo lo stoccaggio."}, {"q": "In che lingua posso compilare il modulo?", "a": "Può scrivere la richiesta in italiano o in inglese. Il nostro team nel Regno Unito lavora in inglese e in turco, quindi rispondiamo e prepariamo il preventivo in inglese."}];

export default function RichiestaPreventivoPage() {
  return (
    <>
      <HeaderEn lang="it" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main className="bg-white">
        <div className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 pt-6 pb-10">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6">
              <Link href="/it" className="hover:text-[#0b2545]">Home</Link>
              <span className="mx-1.5">/</span>
              <span aria-current="page">Richiesta di preventivo</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b2545] leading-tight mb-4 max-w-3xl">Richiedi un preventivo per un magazzino nel Regno Unito</h1>
            <p className="text-lg text-slate-700 leading-relaxed max-w-3xl">
              {"Descriva cosa vuole stoccare, spedire o distribuire nel Regno Unito. LondraDepo gestisce un magazzino a Unit 19 Arterial Park, Rayleigh, Essex. Lo stoccaggio di un pallet standard parte da 4,50 £ + IVA a settimana; ricevimento, movimentazione, fulfillment e consegna sono quotati in base alla Sua attività. Può scrivere in italiano o in inglese: rispondiamo in inglese."}
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-12 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QuoteFormEn lang="it" formId="it_request_a_quote" />
          </div>
          <aside className="space-y-8">
            <section>
              <h2 className="text-lg font-bold text-[#0b2545] mb-3">Cosa succede dopo?</h2>
              <ol className="space-y-4">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="flex gap-3">
                    <span className="text-xs font-bold text-[#d62839] mt-1">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-semibold text-[#0b2545]">{t}</h3>
                      <p className="text-sm text-slate-600">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700 space-y-2">
              <h2 className="text-lg font-bold text-[#0b2545] mb-1">Preferisce parlarne?</h2>
              <p>
                <TrackedLink kind="whatsapp" source="quote_page" href={UI.it.sticky.href} className="font-semibold text-green-700 underline">
                  WhatsApp +44 7554 195190
                </TrackedLink>
              </p>
              <p>
                <TrackedLink kind="phone" source="quote_page" href="tel:+441268203283" className="font-semibold text-[#0b2545] underline">
                  Ufficio +44 1268 203 283
                </TrackedLink>{" "}
                (07:45–17:30, ora del Regno Unito)
              </p>
              <p>
                <TrackedLink kind="booking" source="quote_page" href={bookingUrl("en", PATH)} className="font-semibold text-[#0b2545] underline">
                  Prenota una chiamata di 15 minuti (in inglese)
                </TrackedLink>
              </p>
              <p>Il team lavora in inglese e in turco. Può scrivere la richiesta in italiano o in inglese; rispondiamo in inglese.</p>
            </section>
            <section className="text-sm text-slate-700">
              <h2 className="text-lg font-bold text-[#0b2545] mb-2">Utile prima di inviare</h2>
              <ul className="space-y-1.5 list-disc pl-5">
                <li><Link href="/it/prezzi-magazzino-regno-unito" className="underline">Prezzi del magazzino nel Regno Unito</Link></li>
                <li><Link href="/it/stoccaggio-pallet-regno-unito" className="underline">Stoccaggio pallet nel Regno Unito</Link></li>
                <li><Link href="/it/fulfillment-regno-unito" className="underline">Fulfillment nel Regno Unito</Link></li>
                <li><Link href="/it/magazzino-per-aziende-italiane" className="underline">Per le aziende italiane</Link></li>
              </ul>
            </section>
          </aside>
        </div>

        <section className="max-w-3xl mx-auto px-4 pb-14">
          <FaqJsonLd faqs={FAQS} />
          <h2 className="text-2xl font-bold text-[#0b2545] mb-6">Domande frequenti</h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-semibold text-[#0b2545] mb-2">{f.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <FooterEn lang="it" />
      <StickyWhatsappCta lang="it" />
    </>
  );
}
