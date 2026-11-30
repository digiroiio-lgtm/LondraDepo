import Emoji from "@/components/visual/Emoji";
import { ogLocale } from "@/lib/locales";
import { palletOffer } from "@/lib/offers";
import FaqJsonLd from "@/components/FaqJsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyWhatsappCta from "@/components/StickyWhatsappCta";

import { SITE_URL } from "@/lib/site";
import { trAlternates } from "@/lib/i18n";
import QuoteForm from "@/components/QuoteForm";
const WHATSAPP = "https://wa.me/447554195190?text=Merhaba%2C%20İngiltere%20depo%20fiyatları%20hakkında%20bilgi%20almak%20istiyorum.";
const TEL = "tel:+447554195190";

export const metadata: Metadata = {
  title: "İngiltere Depo Fiyatları 2026 ve Teklif: Palet £3,50 | LondraDepo",
  description:
    "İngiltere'de standart palet depolama haftalık £3,50 + KDV'den başlar. Elleçleme, yükleme, yeniden paletleme, gümrükleme ve fulfillment için özel teklif alın.",
  keywords: [
    "ingiltere depo fiyatları",
    "uk depo fiyatı",
    "palet depolama fiyatları",
    "sipariş karşılama fiyatları",
    "ingiltere depolama maliyeti",
    "uk fulfillment fiyatı",
    "londra depo fiyatı",
    "ingiltere depo ücreti",
    "pick pack fiyatı uk",
    "mal kabul ücreti ingiltere",
    "ingiltere depo fiyat listesi",
  ],
  alternates: trAlternates("/ingiltere-depo-fiyatlari"),
  openGraph: {
    title: "İngiltere Depo Fiyatları 2026 ve Teklif: Palet £3,50 | LondraDepo",
    description: "Palet depolama haftalık £3,50 + KDV'den. Mal kabul, pick & pack, ambalaj ve kargo kalem kalem nasıl fiyatlanır?",
    url: `${SITE_URL}/ingiltere-depo-fiyatlari`,
    siteName: "LondraDepo.com",
    ...ogLocale("tr"),
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "İngiltere Depo Fiyatları", item: `${SITE_URL}/ingiltere-depo-fiyatlari` },
      ],
    },
    {
      "@type": "Service",
      name: "İngiltere Depo ve Fulfillment Fiyatları",
      provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization` },
      serviceType: "Warehousing Pricing",
      description:
        "İngiltere depo ve fulfillment hizmet fiyatları. Mal kabul, depolama, pick & pack, kargo ve iade için maliyet kalemleri.",
      areaServed: { "@type": "Country", name: "United Kingdom" },
      url: `${SITE_URL}/ingiltere-depo-fiyatlari`,
      offers: palletOffer("tr"),
    },
  ],
};

const costCategories = [
  {
    icon: "📥",
    title: "Mal Kabul (Inbound)",
    items: [
      "Gelen sevkiyatın boşaltılması",
      "Sayım ve kontrol",
      "Sisteme (WMS) kayıt",
      "Depolama konumuna yerleştirme",
    ],
  },
  {
    icon: "🏗️",
    title: "Palet Depolama",
    items: [
      "Haftalık veya aylık depolama ücreti",
      "Palet başına hesaplama",
      "Uzun süreli depolama için farklı tarifeler",
      "Kısmi palet seçeneği",
    ],
  },
  {
    icon: "📫",
    title: "Koli / Raf Depolama",
    items: [
      "Palet olmayan küçük ürünler için",
      "Koli veya raf başına hesaplama",
      "Aylık depolama ücreti",
    ],
  },
  {
    icon: "🔍",
    title: "Sipariş Toplama (Pick)",
    items: [
      "Sipariş başına ücret",
      "İlk ürün kalemi için temel ücret",
      "Ek ürün kalemi başına ek ücret",
    ],
  },
  {
    icon: "📦",
    title: "Paketleme (Pack)",
    items: [
      "Paket boyutu ve türüne göre",
      "Ambalaj malzemesi kullanımı",
      "Özel paketleme gereksinimleri",
    ],
  },
  {
    icon: "🏷️",
    title: "Etiketleme",
    items: [
      "Kargo etiketi oluşturma",
      "Ürün etiketi yapıştırma",
      "Özel etiketleme talepleri",
    ],
  },
  {
    icon: "🚚",
    title: "Kargo",
    items: [
      "UK içi teslimat koordinasyonu",
      "Farklı kargo hızları (standart/express)",
      "Kargo ücreti müşteriye yansıtılır",
    ],
  },
  {
    icon: "↩️",
    title: "İade (Return)",
    items: [
      "İade kabulü ve kontrolü",
      "Sisteme geri kayıt",
      "İade değerlendirme ve stoka alma",
    ],
  },
  {
    icon: "📋",
    title: "Gümrükleme Koordinasyonu",
    items: [
      "Gümrük süreci koordinasyon desteği",
      "Belge yönlendirmesi",
      "Gümrük → Depo operasyonu",
    ],
  },
];

const scenarios = [
  {
    title: "Küçük İşletme",
    desc: "10-20 palet stok, aylık 100-300 sipariş",
    items: [
      "Mal kabul (aylık giriş)",
      "Palet depolama (10-20 palet)",
      "Pick & pack (sipariş başına)",
      "Kargo koordinasyonu",
    ],
    cta: "Bu profil için teklif al",
  },
  {
    title: "Orta Ölçekli İşletme",
    desc: "50-100+ palet stok, aylık 500+ sipariş",
    items: [
      "Mal kabul (haftalık/aylık)",
      "Palet + koli depolama",
      "Pick & pack operasyonu",
      "Etiketleme hizmeti",
      "İade yönetimi",
      "Kargo koordinasyonu",
    ],
    cta: "Bu profil için teklif al",
  },
];

const faqs = [
  {
    q: "İngiltere depo fiyatları nasıl hesaplanır?",
    a: "Standart palet depolama başlangıç ücretimiz palet başına haftalık £3,50 + KDV'dir. Palet ölçüsü, stok süresi, ürün türü ve ihtiyaç duyulan elleçleme, yükleme, yeniden paletleme, gümrükleme veya fulfillment hizmetleri toplam teklifi etkiler.",
  },
  {
    q: "Palet depolama İngiltere'de ne kadar?",
    a: "Standart palet için başlangıç depolama fiyatı haftalık £3,50 + KDV'dir. Örneğin 10 standart paletin 4 haftalık yalnızca depolama başlangıç bedeli £140 + KDV olur. Ek işlemler ayrıca tekliflendirilir.",
  },
  {
    q: "Pick & pack hizmeti İngiltere'de ne kadar tutar?",
    a: "Pick & pack ücreti sipariş başına hesaplanır ve ürün türü, paket başına ürün sayısı ve paketleme gereksinimlerine göre değişir. Aylık sipariş hacminizle özel teklif alabilirsiniz.",
  },
  {
    q: "Teklif almak için ne tür bilgi vermem gerekiyor?",
    a: "Teklif için şu bilgileri paylaşmanız yeterlidir: ürün türü, tahmini palet veya koli sayısı, aylık sipariş hacmi, ihtiyaç duyduğunuz hizmetler ve satış kanalınız (Shopify, Amazon, toptan vb.).",
  },
  {
    q: "Minimum stok veya sipariş şartı var mı?",
    a: "Minimum şartlar hakkında bilgi almak için lütfen doğrudan bizimle iletişime geçin. Operasyon ölçeğinize göre değerlendirme yapıyoruz.",
  },
];

export default function IngiltereDepoFiyatlari() {
  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <FaqJsonLd faqs={faqs} />
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#0b2545] via-[#1e3a5f] to-[#0b2545] text-white py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="text-sm text-slate-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition">Ana Sayfa</Link>
              <span className="mx-2">/</span>
              <span className="text-white">İngiltere Depo Fiyatları</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
              İngiltere Depo Fiyatları{" "}
              <span className="text-[#d62839]">2026</span>: Kalem Kalem Maliyet
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed max-w-3xl mb-4">
              Standart palet depolama haftalık £3,50 + KDV&apos;den başlar. Mal kabul, pick &amp; pack, ambalaj ve kargo ise
              ürününüze ve hacminize göre ayrı fiyatlanır. Bu sayfa her kalemin neyi kapsadığını ve teklifin nasıl hesaplandığını gösterir.
            </p>
            <div className="bg-white/10 border border-white/20 rounded-xl p-4 mb-8 text-sm text-slate-300 max-w-2xl">
              <strong className="text-white">Not:</strong> Standart palet depolama <strong className="text-white">£3,50 + KDV / palet / hafta</strong> başlangıç fiyatıyla sunulur.
              Elleçleme, indirme-bindirme, yeniden paletleme, yük sıralaması değişikliği,
              gümrükleme ve diğer operasyonlar sevkiyata göre ayrıca fiyatlandırılır.
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#d62839] hover:bg-[#c1121f] text-white font-bold px-8 py-4 rounded-full transition"
              >
                Fiyat Teklifi Al
              </a>
              <a
                href={TEL}
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white font-bold px-8 py-4 rounded-full transition"
              >
                Hemen Ara
              </a>
            </div>
          </div>
        </section>

        {/* Cost categories */}
        <section className="py-16 px-4 bg-[#f6f8fb]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0b2545] mb-2 text-center">
              İngiltere Depo ve Fulfillment Maliyet Kalemleri
            </h2>
            <p className="text-slate-500 text-center text-sm mb-10">
              Aşağıdaki hizmet kategorileri, fiyat teklifini oluşturan ana kalemlerdir.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {costCategories.map((cat) => (
                <div key={cat.title} className="bg-white border border-slate-200 rounded-2xl p-5">
                  <div className="text-2xl mb-2"><Emoji e={cat.icon} /></div>
                  <h3 className="font-bold text-[#0b2545] mb-3">{cat.title}</h3>
                  <ul className="space-y-1">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="text-slate-400 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Example scenarios */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0b2545] mb-2 text-center">
              Örnek Profiller
            </h2>
            <p className="text-slate-500 text-center text-sm mb-10">
              İşletme büyüklüğünüze göre hangi hizmetlerin kapsamda olduğunu görün.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {scenarios.map((s) => (
                <div key={s.title} className="border border-slate-200 rounded-2xl p-6">
                  <h3 className="font-bold text-[#0b2545] text-lg mb-1">{s.title}</h3>
                  <p className="text-slate-500 text-sm mb-4">{s.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                        <span className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                          <svg className="w-2.5 h-2.5 text-green-600" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0b2545] hover:bg-[#1e3a5f] text-white text-sm font-bold px-5 py-3 rounded-full transition"
                  >
                    {s.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA dark */}
        <section className="py-16 px-4 bg-[#0b2545] text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-extrabold mb-4">
              Özel Fiyat Teklifi Alın
            </h2>
            <p className="text-slate-300 text-lg mb-4 max-w-2xl mx-auto">
              Ürün türü, stok miktarı ve aylık sipariş hacminizi paylaşın,
              size özel fiyat teklifi hazırlayalım.
            </p>
            <p className="text-slate-400 text-sm mb-8">
              WhatsApp mesajınıza: ürün türü · tahmini palet/koli sayısı · aylık sipariş hacmi · satış kanalı
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#d62839] hover:bg-[#c1121f] text-white font-bold px-8 py-4 rounded-full transition"
            >
              WhatsApp ile Teklif İste
            </a>
          </div>
        </section>

        {/* Cost intent coverage */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0b2545] mb-5">5, 10 ve 20 Palet İçin Örnek Depolama Hesabı</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Standart palet başına haftalık £3,50 + KDV başlangıç fiyatıyla dört haftalık
              yalnızca depolama örneği: 5 palet £70 + KDV, 10 palet £140 + KDV,
              20 palet £280 + KDV. Bunlar sabit nihai teklif değil, başlangıç fiyatıyla
              hesaplanan örneklerdir.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              Mal kabul, konteyner boşaltma, elleçleme, yeniden paletleme, etiketleme,
              pick &amp; pack, iade, kargo, gümrük işlemleri ve ilgili vergiler ayrıca
              değerlendirilebilir. Toplam maliyet palet ölçüsü, ürün türü, süre ve işlem hacmine bağlıdır.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Karşılaştırılabilir teklif için palet sayısını, ölçüleri, yaklaşık ağırlığı,
              depolama süresini, aylık sipariş hacmini ve ihtiyaç duyduğunuz ek hizmetleri paylaşın.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0b2545] mb-8">{"İngiltere Depo Fiyatları: Sık Sorulan Sorular"}</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="border border-slate-200 rounded-xl p-5">
                  <h3 className="font-bold text-[#0b2545] mb-2 text-sm">{faq.q}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related links */}
        <section className="py-12 px-4 bg-[#f6f8fb]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg font-bold text-[#0b2545] mb-4">İlgili Sayfalar</h2>
            <div className="flex flex-wrap gap-3">
              {[
                { href: "/ingiltere-depo", label: "İngiltere Depo" },
                { href: "/e-ticaret-fulfillment", label: "E-Ticaret Fulfillment" },
                { href: "/palet-depolama", label: "Palet Depolama" },
                { href: "/siparis-toplama-paketleme", label: "Pick & Pack" },
                { href: "/ingiltere-e-ticaret-lojistigi", label: "E-Ticaret Lojistiği" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="bg-white border border-slate-200 rounded-full px-4 py-2 text-sm text-[#0b2545] hover:border-[#0b2545] transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
        <QuoteForm formId="tr_inline_quote" heading="Size Özel Depo Fiyatı Alın" intro="Ürün türünüzü, yaklaşık palet veya koli sayınızı ve ihtiyacınız olan hizmetleri yazın; ekibimiz size özel teklif hazırlasın. Standart palet depolama haftalık £3,50 + KDV'den başlar." presetServices={["Depolama"]} />
      </main>
      <Footer />
      <StickyWhatsappCta />
    </>
  );
}
