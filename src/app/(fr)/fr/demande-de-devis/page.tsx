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

const PATH = "/fr/demande-de-devis";
const TITLE = "Demande de devis : entrepôt au Royaume-Uni";
const DESCRIPTION =
  "Demandez un devis pour le stockage, les palettes, le déchargement de conteneurs, le fulfillment, Amazon FBA ou la distribution au UK. Palettes dès 3,50 £ HT par semaine.";

export const metadata: Metadata = {
  title: `${TITLE} | LondraDepo`,
  description: DESCRIPTION,
  alternates: localeAlternates(PATH),
  openGraph: { title: TITLE, description: DESCRIPTION, url: absolute(PATH), siteName: "LondraDepo.com", ...ogLocale("fr"), type: "website" },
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
      inLanguage: "fr",
      isPartOf: { "@id": `${SITE_URL}/fr#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: absolute("/fr") },
        { "@type": "ListItem", position: 2, name: "Demande de devis", item: absolute(PATH) },
      ],
    },
  ],
};

const STEPS = [["Envoyez votre besoin", "Indiquez le service, la catégorie de produits et les volumes approximatifs. Cela prend environ deux minutes."], ["Nous étudions votre activité", "L'équipe entrepôt examine vos besoins de manutention, de stockage et de livraison, et vous pose quelques questions si nécessaire."], ["Vous recevez un devis", "Le stockage, la manutention, le fulfillment et la livraison sont chiffrés séparément, pour que vous voyiez exactement ce que vous payez."]] as const;

const FAQS: Faq[] = [{"q": "Le devis est-il gratuit ?", "a": "Oui. Le devis LondraDepo est gratuit et sans engagement. Remplissez le formulaire en indiquant vos produits, vos volumes et les services souhaités, et notre équipe vous répond par e-mail avec une proposition."}, {"q": "Quelles informations faut-il fournir pour un devis ?", "a": "Le type de produit et ses dimensions, le nombre estimé de palettes ou de cartons, le nombre de commandes par mois, vos canaux de vente et le pays d'expédition. Plus vous donnez de détails, plus le devis est précis."}, {"q": "Existe-t-il un volume minimum pour obtenir un devis ?", "a": "Il n'y a pas de minimum fixe. Vous pouvez commencer par une seule palette de test, découvrir notre fonctionnement à l'entrepôt, puis augmenter progressivement les volumes."}, {"q": "Le devis peut-il inclure le transport et le dédouanement ?", "a": "Oui. Arca Trade Group, exploitant de LondraDepo et membre de la BIFA, peut proposer le transport international par mer, air, route ou rail et le dédouanement britannique avec l'entrepôt. Vous pouvez aussi ne demander que le stockage."}, {"q": "Dans quelle langue puis-je remplir le formulaire ?", "a": "Vous pouvez rédiger votre demande en français ou en anglais. Notre équipe au Royaume-Uni travaille en anglais et en turc ; nous établissons donc le devis en anglais."}];

export default function DemandeDeDevisPage() {
  return (
    <>
      <HeaderEn lang="fr" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main className="bg-white">
        <div className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 pt-6 pb-10">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6">
              <Link href="/fr" className="hover:text-[#0b2545]">Accueil</Link>
              <span className="mx-1.5">/</span>
              <span aria-current="page">Demande de devis</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b2545] leading-tight mb-4 max-w-3xl">Demander un devis pour un entrepôt au Royaume-Uni</h1>
            <p className="text-lg text-slate-700 leading-relaxed max-w-3xl">
              {"Décrivez ce que vous souhaitez stocker, expédier ou distribuer au Royaume-Uni. LondraDepo exploite un entrepôt à Unit 19 Arterial Park, Rayleigh, Essex. Le stockage d'une palette standard commence à 3,50 £ HT par semaine ; la réception, la manutention, le fulfillment et la livraison sont chiffrés selon votre activité."}
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-12 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QuoteFormEn lang="fr" formId="fr_request_a_quote" />
          </div>
          <aside className="space-y-8">
            <section>
              <h2 className="text-lg font-bold text-[#0b2545] mb-3">Et ensuite ?</h2>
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
              <h2 className="text-lg font-bold text-[#0b2545] mb-1">Vous préférez en parler ?</h2>
              <p>
                <TrackedLink kind="whatsapp" source="quote_page" href={UI.fr.sticky.href} className="font-semibold text-green-700 underline">
                  WhatsApp +44 7554 195190
                </TrackedLink>
              </p>
              <p>
                <TrackedLink kind="phone" source="quote_page" href="tel:+441268203283" className="font-semibold text-[#0b2545] underline">
                  Bureau +44 1268 203 283
                </TrackedLink>{" "}
                (07h45–17h30, heure du Royaume-Uni)
              </p>
              <p>
                <TrackedLink kind="booking" source="quote_page" href={bookingUrl("en", PATH)} className="font-semibold text-[#0b2545] underline">
                  Réserver un appel de 15 minutes (en anglais)
                </TrackedLink>
              </p>
              <p>Service assuré en anglais et en turc. Vos demandes peuvent être rédigées en français ou en anglais.</p>
            </section>
            <section className="text-sm text-slate-700">
              <h2 className="text-lg font-bold text-[#0b2545] mb-2">Utile avant d'envoyer</h2>
              <ul className="space-y-1.5 list-disc pl-5">
                <li><Link href="/fr/tarifs-entreposage-royaume-uni" className="underline">Tarifs d'entreposage au Royaume-Uni</Link></li>
                <li><Link href="/fr/stockage-palettes-royaume-uni" className="underline">Stockage de palettes au Royaume-Uni</Link></li>
                <li><Link href="/fr/fulfillment-royaume-uni" className="underline">Fulfillment au Royaume-Uni</Link></li>
                <li><Link href="/fr/entrepot-pour-entreprises-francaises" className="underline">Pour les entreprises françaises</Link></li>
              </ul>
            </section>
          </aside>
        </div>

        <section className="max-w-3xl mx-auto px-4 pb-14">
          <FaqJsonLd faqs={FAQS} />
          <h2 className="text-2xl font-bold text-[#0b2545] mb-6">Questions fréquentes</h2>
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
      <FooterEn lang="fr" />
      <StickyWhatsappCta lang="fr" />
    </>
  );
}
