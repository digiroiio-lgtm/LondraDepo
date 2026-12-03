import Icon, { iconFor } from "@/components/visual/Icon";
import { ogLocale } from "@/lib/locales";
import { palletOffer } from "@/lib/offers";
import ProcessFlow from "@/components/visual/ProcessFlow";
import FaqJsonLd from "@/components/FaqJsonLd";
import TrClusterNav from "@/components/TrClusterNav";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyWhatsappCta from "@/components/StickyWhatsappCta";

import { SITE_URL } from "@/lib/site";
import { trAlternates } from "@/lib/i18n";
import QuoteForm from "@/components/QuoteForm";
const PAGE_URL = `${SITE_URL}/palet-depolama`;
const WHATSAPP = "https://wa.me/447554195190?text=Merhaba%2C%20palet%20depolama%20teklifi%20almak%20istiyorum.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "İngiltere Palet Depolama: B2B Palet Deposu, Essex | LondraDepo",
  description:
    "İthalatçı, toptancı ve üreticiler için İngiltere'de palet depolama: konteyner kabulü, paletleme, stok raporu ve B2B sevkiyat. Haftalık £4,50 + KDV'den.",
  alternates: trAlternates("/palet-depolama"),
  openGraph: {
    title: "İngiltere Palet Depolama: B2B Palet Deposu | LondraDepo",
    description:
      "UK'da palet bazında depolama. İthalatçılar ve toptancılar için maliyet kontrollü İngiltere pallet storage.",
    url: PAGE_URL,
    siteName: "LondraDepo.com",
    ...ogLocale("tr"),
    type: "website",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Palet Depolama", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      name: "İngiltere Palet Depolama",
      provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization` },
      serviceType: "Pallet Storage",
      description: "UK'da palet bazında depolama hizmeti. Toptancı, ithalatçı ve üreticiler için maliyet kontrollü pallet storage.",
      areaServed: { "@type": "Country", name: "United Kingdom" },
      url: PAGE_URL,
      offers: palletOffer("tr"),
    },
  ],
};

const faqs = [
  {
    q: "İngiltere'de 10 palet ürün için nasıl depo teklifi alabilirim?",
    a: "Palet sayısını, palet ölçülerini ve yaklaşık ağırlıklarını, ürün türünü, depolama süresini, teslimat konumunu ve ihtiyaç duyduğunuz mal kabul veya dağıtım hizmetlerini paylaşarak teklif isteyebilirsiniz. Ücret, operasyon kapsamına göre belirlenir.",
  },
  {
    q: "İngiltere palet depolama ücreti nasıl hesaplanır?",
    a: "Standart palet depolama başlangıç fiyatımız palet başına haftalık £4,50 + KDV'dir. Palet ölçüsü, ürün özellikleri ve depolama koşullarına göre teklif değişebilir. Elleçleme, yükleme, boşaltma, yeniden paletleme ve gümrükleme ayrıca değerlendirilir.",
  },
  {
    q: "Minimum palet miktarı nedir?",
    a: "Sabit bir minimum palet zorunluluğumuz bulunmamaktadır. Küçük hacimli işletmelerden büyük hacimli ithalatçılara kadar hizmet veriyoruz.",
  },
  {
    q: "Paletler Türkiye'den İngiltere'ye nasıl geliyor?",
    a: "Paletleriniz Türkiye'den İngiltere'ye konteyner veya parsiyel yükle gelir ve Essex depomuzda teslim alınır. Nakliye ve UK gümrüklemesi Arca Trade Group üzerinden yapılabilir ya da kendi nakliyecinizle gönderebilirsiniz.",
  },
  {
    q: "Paletlerin güvenliği nasıl sağlanıyor?",
    a: "Depomuz kilitli, kamerayla izlenen ve erişimi kontrollü bir alandır. Her palet mal kabulde sayılır, sisteme kaydedilir ve stok hareketleri Mintsoft WMS üzerinden takip edilir.",
  },
];

export default function PaletDepolamaPage() {
  return (
    <>
      <Header />
      <main>
        <FaqJsonLd faqs={faqs} />
        <nav aria-label="breadcrumb" className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-2 text-sm text-slate-500 flex gap-2">
            <Link href="/" className="hover:text-[#0b2545] transition">Ana Sayfa</Link>
            <span>/</span>
            <span className="text-[#0b2545] font-medium">Palet Depolama</span>
          </div>
        </nav>

        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#0b2545] mb-4">
              İngiltere Palet Depolama: İthalatçı ve Toptancılar İçin B2B Palet Deposu
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Bu sayfa paletli B2B stok içindir: konteynerle gelen ürünlerinizi palet olarak kabul eder, saklar ve bayilere, mağazalara palet veya koli olarak sevk ederiz. Standart palet depolama haftalık £4,50 + KDV'den başlar. Essex merkezli UK depolama altyapımız toptancı, ithalatçı ve üretici firmalar için uygun maliyetli çözümler sunuyor.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {[
                { title: "Palet Kabulü", desc: "Türkiye'den gelen konteynerler ve parsiyel yükler depomuza alınır." },
                { title: "Sayım & Kontrol", desc: "Gelen her palet sayılır, hasarlı ürünler raporlanır." },
                { title: "Güvenli Depolama", desc: "Kilitli, kamerali ve kontrollü erişimli depo alanı." },
                { title: "Haftalık Raporlama", desc: "Stok seviyeleri ve palet hareketleri düzenli raporlanır." },
                { title: "Esnek Süre", desc: "Haftalık ödeme sistemi ile istediğiniz süre kadar depolama." },
                { title: "Dağıtıma Hazırlık", desc: "Paletler sipariş bazında ayrıştırılır ve dağıtıma hazırlanır." },
              ].map((item) => (
                <div key={item.title} className="border border-slate-200 rounded-xl p-5">
                  <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#d62839]">
                    <Icon name={iconFor(item.title, item.desc)} />
                  </span>
                  <h2 className="font-bold text-[#0b2545] mb-2">{item.title}</h2>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            <section className="mb-12" aria-labelledby="palet-surec">
              <h2 id="palet-surec" className="text-2xl font-extrabold text-[#0b2545] mb-5">Palet depolama nasıl işler?</h2>
              <ProcessFlow
                items={[
                  { title: "Mal kabul", text: "Konteyner ve parsiyel teslimatlar Rayleigh, Essex deposunda teslim alınır ve sayılır." },
                  { title: "Güvenli depolama", text: "Paletler kilitli, CCTV ile izlenen ve erişimi kontrollü depoda saklanır." },
                  { title: "Stok raporu", text: "Stok hareketleri raporlanır; palet sayınızı ve durumunu takip edersiniz." },
                  { title: "B2B sevk", text: "Paletler İngiltere içindeki toptan ve ticari müşterilerinize sevke hazırlanır." },
                ]}
              />
            </section>

            <section className="mb-12" aria-labelledby="palet-planlama">
              <h2 id="palet-planlama" className="text-2xl font-extrabold text-[#0b2545] mb-5">
                Palet Depolama Maliyeti, Kabul Koşulları ve B2B Sevkiyat Planı
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Standart palet depolama haftalık palet başına £4,50 + KDV'den başlar.
                Dört haftalık yalnızca depolama örneği olarak 5 palet £90, 10 palet £180
                ve 20 palet £360 + KDV tutar. Bunlar başlangıç fiyatına dayalı örneklerdir;
                nihai teklif ürün ve operasyon koşullarına göre belirlenir.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                Palet ölçüleri (Euro palet veya UK palet), yükseklik, ağırlık, ürün türü,
                istifleme koşulları ve depolama süresi kabul ve fiyatlandırmayı etkileyebilir.
                Konteyner veya parsiyel yük kabulünde boşaltma, elleçleme, sayım ve yeniden
                paletleme ihtiyacı sevkiyat öncesinde değerlendirilir.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                Kısa süreli stok tutma, palet hareketlerinin raporlanması ve B2B dağıtıma
                hazırlık ihtiyaçlarınızı teklif aşamasında belirtin. Dağıtım kapsamı,
                teslimat adresleri ve taşıma ücretleri ayrıca netleştirilir.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Teklif için palet sayısı, ebatlar, yaklaşık ağırlık, ürün cinsi, tahmini
                depolama haftası, varış şekli ve sevkiyat sıklığını paylaşın.
                Mal kabul, yükleme, boşaltma, dağıtım ve gümrükleme temel depolama fiyatına dahil değildir.
              </p>
              <p className="text-slate-600 leading-relaxed mt-4">
                Ayrıntılı maliyet kalemleri için{" "}
                <Link href="/ingiltere-depo-fiyatlari" className="text-[#0b2545] underline font-semibold">
                  İngiltere depo fiyatları
                </Link>{" "}
                sayfasını inceleyin.
              </p>
            </section>

            <div className="bg-[#f6f8fb] rounded-2xl p-8 mb-12 text-center">
              <p className="text-[#0b2545] font-semibold text-lg mb-4">
                Palet depolama kapasitesi ve fiyat için hemen yazın
              </p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-4 rounded-full transition"
              >
                WhatsApp ile Teklif Al
              </a>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold text-[#0b2545] mb-6">{"Palet Depolama: Sık Sorulan Sorular"}</h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.q} className="border border-slate-200 rounded-xl p-5">
                    <h3 className="font-bold text-[#0b2545] mb-2">{faq.q}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-slate-200">
              <p className="text-slate-500 text-sm mb-3">İlgili hizmetler:</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/ingiltere-depo" className="text-sm text-[#0b2545] hover:underline">→ İngiltere Depo</Link>
                <Link href="/ingiltere-fulfillment" className="text-sm text-[#0b2545] hover:underline">→ İngiltere Fulfillment</Link>
                <Link href="/amazon-prep-uk" className="text-sm text-[#0b2545] hover:underline">→ Amazon Prep UK</Link>
                <Link href="/essex-depo" className="text-sm text-[#0b2545] hover:underline">→ Essex Depo Hizmeti</Link>
                <Link href="/ambalaj-catering-depolama" className="text-sm text-[#0b2545] hover:underline">→ Ambalaj ve Catering Depolama</Link>
              </div>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <TrClusterNav path="/palet-depolama" />
        <QuoteForm formId="tr_inline_quote" heading="Palet Depolama Teklifi Alın" intro="Ürün türünüzü, yaklaşık palet veya koli sayınızı ve ihtiyacınız olan hizmetleri yazın; ekibimiz size özel teklif hazırlasın. Standart palet depolama haftalık £4,50 + KDV'den başlar." presetServices={["Depolama"]} />
      </main>
      <Footer />
      <StickyWhatsappCta />
    </>
  );
}
