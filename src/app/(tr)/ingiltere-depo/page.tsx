import ServiceImageCard from "@/components/visual/ServiceImageCard";
import { PHOTO_NOTE } from "@/lib/service-images";
import Emoji from "@/components/visual/Emoji";
import { ogLocale } from "@/lib/locales";
import FaqJsonLd from "@/components/FaqJsonLd";
import RouteMap from "@/components/visual/RouteMap";
import TrClusterNav from "@/components/TrClusterNav";
import TeamQuote from "@/components/TeamQuote";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TrBreadcrumb from "@/components/TrBreadcrumb";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyWhatsappCta from "@/components/StickyWhatsappCta";

import { SITE_URL } from "@/lib/site";
import { trAlternates } from "@/lib/i18n";
import QuoteForm from "@/components/QuoteForm";
const WHATSAPP = "https://wa.me/447554195190?text=Merhaba%2C%20İngiltere%20depo%20hizmeti%20hakkında%20bilgi%20almak%20istiyorum.";
const TEL = "tel:+447554195190";

export const metadata: Metadata = {
  title: "İngiltere Depo Hizmeti: Nasıl Çalışır, Kimler İçin | LondraDepo",
  description:
    "İngiltere depo hizmeti nasıl çalışır: ürününüz Essex'teki depoya gelir, kabul edilir, stoklanır ve siparişler UK geneline gönderilir. Kimler için uygun?",
  keywords: [
    "ingiltere depo",
    "ingiltere depo hizmeti",
    "ingiltere depolama",
    "uk depo",
    "uk depo hizmeti",
    "ingiltere ürün depolama",
    "ingiltere stok depolama",
    "ingiltere palet depolama",
    "ingiltere koli depolama",
    "ingiltere ticari depo",
    "ingiltere mal kabul",
    "ingiltere stok yönetimi",
    "ingiltere 3pl",
    "ingilterede depo kiralama",
  ],
  alternates: trAlternates("/ingiltere-depo"),
  openGraph: {
    title: "İngiltere Depo Hizmeti Nasıl Çalışır? | LondraDepo",
    description: "Mal kabul, depolama, sipariş hazırlama ve UK teslimat: İngiltere'de depo hizmetinin dört adımı ve kimler için uygun olduğu.",
    url: `${SITE_URL}/ingiltere-depo`,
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
        { "@type": "ListItem", position: 2, name: "İngiltere Depo", item: `${SITE_URL}/ingiltere-depo` },
      ],
    },
    {
      "@type": "Service",
      name: "İngiltere Depo ve Depolama Hizmeti",
      provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization` },
      serviceType: "Warehousing",
      description:
        "İngiltere'de ürün depolama, mal kabul, palet ve koli depolama, stok yönetimi, sipariş karşılama ve UK dağıtım hizmeti.",
      areaServed: { "@type": "Country", name: "United Kingdom" },
      url: `${SITE_URL}/ingiltere-depo`,
      offers: {
        "@type": "Offer",
        priceCurrency: "GBP",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: 4.5,
          priceCurrency: "GBP",
          valueAddedTaxIncluded: false,
          unitText: "palet başına haftalık",
        },
      },
    },
  ],
};

const services = [
  { icon: "📦", img: "reachTruck" as const, title: "Mal Kabul", desc: "Ürünleriniz depoya geldiğinde sayılır, kontrol edilir ve sisteme dahil edilir." },
  { icon: "🏢", img: "pallets" as const, title: "Palet Depolama", desc: "Paletli ürünler için kısa ve uzun vadeli depolama. Stok düzeyleri anlık takip edilir." },
  { icon: "📋", img: "cartons" as const, title: "Koli Depolama", desc: "Kolili ürünler için güvenli depolama. Ürün bazlı stok yönetimi sağlanır." },
  { icon: "📊", img: "stock" as const, title: "Stok Yönetimi", desc: "Mintsoft WMS ile stok seviyeleri anlık takip edilir. Düşük stok uyarıları yapılabilir." },
  { icon: "🔍", img: "fulfilment" as const, title: "Sipariş Karşılama", desc: "Sipariş geldiğinde ürün toplanır, paketlenir, etiketlenir ve müşteriye gönderilir." },
  { icon: "🚚", img: "distribution" as const, title: "UK Dağıtım", desc: "Essex depomuzdaki ürünler tüm İngiltere'ye teslimat koordinasyonu ile sevk edilir." },
];

const whoWeServe = [
  { icon: "🏭", title: "Üreticiler", desc: "Türkiye'de üretip İngiltere'de satmak isteyen üreticiler." },
  { icon: "🛍️", title: "E-Ticaret Markaları", desc: "Shopify, Amazon veya kendi sitesinden UK'e satan markalar." },
  { icon: "📦", title: "Amazon Satıcıları", desc: "Amazon.co.uk üzerinden FBM ile sipariş karşılayan satıcılar." },
  { icon: "🏪", title: "Toptancılar", desc: "UK perakendecilere toplu ürün dağıtımı yapan toptancılar." },
  { icon: "🚢", title: "İthalatçılar", desc: "Türkiye'den İngiltere'ye düzenli ürün ithal eden işletmeler." },
  { icon: "🛒", title: "Shopify Mağazaları", desc: "Shopify mağazasından UK müşterilerine sipariş gönderen satıcılar." },
];

const faqs = [
  {
    q: "İngiltere'deki depo nerede, limanlara ne kadar uzak?",
    a: "Depomuz Unit 19 Arterial Park, Rayleigh, Essex SS6 7FY adresindedir. Karayoluyla DP World London Gateway'e yaklaşık 13 mil, Tilbury Limanı'na 16 mil, Londra merkezine 37 mil ve Felixstowe Limanı'na 62 mil uzaklıktadır.",
  },
  {
    q: "İngiltere depoya az ürünle başlanabilir mi?",
    a: "Evet. Operasyon örneklerimizdeki tortilla üreticisi İngiltere'ye 1 paletle başladı ve bugün aylık 6 × 40HC konteyner hacmine ulaştı. Ürününüzü ve tahmini hacminizi yazın, size uygun teklifi hazırlayalım.",
  },
  {
    q: "İngiltere depo hizmetiniz hangi bölgelere hizmet veriyor?",
    a: "Essex merkezli depomuz İngiltere geneline hizmet vermektedir. Londra başta olmak üzere Birmingham, Manchester ve tüm UK'e dağıtım koordinasyonu sağlıyoruz.",
  },
  {
    q: "Türkiye'den İngiltere depoma ürün gönderebilir miyim?",
    a: "Evet. Türkiye'deki tedarikçinizden veya üretim noktanızdan ürünlerinizi doğrudan depo adresimize gönderebilirsiniz. Nakliye ve gümrükleme, çatı şirketimiz Arca Trade Group tarafından da yapılabilir.",
  },
  {
    q: "İngiltere depo fiyatlarınız nedir?",
    a: "Standart palet depolama haftalık palet başına £4,50 + KDV'den başlar. Elleçleme, yükleme-boşaltma, yeniden paletleme, gümrükleme ve dağıtım hizmetleri operasyon kapsamına göre ayrıca tekliflendirilir.",
  },
  {
    q: "Sadece depolama mı yapıyorsunuz yoksa sipariş karşılama da var mı?",
    a: "Hem depolama hem de tam sipariş karşılama (fulfilment) hizmeti sunuyoruz. Sipariş geldiğinde ürünü depomuzdan toplar, paketler, etiketler ve UK müşterilerinize sevk ederiz.",
  },
  {
    q: "İngiltere'de kendi depomu mu kiralamalıyım, 3PL depo mu kullanmalıyım?",
    a: "Hacim çok yüksek ve sabit değilse 3PL depo genellikle daha ekonomiktir: kira, personel ve ekipman yatırımı olmadan yalnızca kullandığınız palet kadar ödersiniz. LondraDepo'da sabit minimum yoktur, palet depolama haftalık £4,50 + KDV'den başlar ve 1 paletle başlanabilir.",
  },
  {
    q: "İngiltere depo seçerken nelere dikkat etmeliyim?",
    a: "Limanlara ve Londra'ya mesafe, yazılı fiyat kalemleri, minimum hacim şartı, gerçek zamanlı stok görünürlüğü, gümrükleme desteği ve operasyon örnekleri en önemli ölçütlerdir. LondraDepo'nun Rayleigh, Essex deposu London Gateway'e 13 mil uzaklıktadır ve stok Mintsoft WMS'te izlenir.",
  },
  {
    q: "Palet ve koli depolama kabul ediyor musunuz?",
    a: "Evet. Hem paletli hem de kolili ürünler için depolama hizmeti sunuyoruz. Kısa ve uzun dönemli depolama seçenekleri mevcuttur.",
  },
];

export default function IngiltereDepoPage() {
  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <TrBreadcrumb path="/ingiltere-depo" label="İngiltere Depo" />
        <FaqJsonLd faqs={faqs} />
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#0b2545] via-[#1e3a5f] to-[#0b2545] text-white py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-green-400 text-sm font-semibold uppercase tracking-widest mb-4">
              <Emoji e="🇬🇧" /> Essex, Londra Yakını • UK Depo Operasyonu
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-balance mb-6">
              İngiltere Depo Hizmeti{" "}
              <span className="text-red-400">Nasıl Çalışır?</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 max-w-3xl mx-auto">
              İngiltere depo hizmeti dört adımdan oluşur: ürününüz depoya gelir ve kabul edilir, stoklanır, siparişler hazırlanır
              ve İngiltere geneline teslim edilir. Kendi deponuzu kurmadan İngiltere&apos;de satmak isteyen ihracatçılar, markalar ve
              ithalatçılar için uygundur. LondraDepo bu adımları Rayleigh, Essex&apos;teki deposundan yürütür. Fiyatlar için{" "}
              <Link href="/ingiltere-depo-fiyatlari" className="underline">İngiltere Depo Fiyatları</Link>, dış kaynak modelini görmek için{" "}
              <Link href="/ingiltere-3pl" className="underline">İngiltere 3PL</Link> sayfasına bakın.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#d62839] hover:bg-[#c1121f] text-white font-bold px-8 py-4 rounded-full text-base transition shadow-lg"
              >
                Depo Teklifi Al
              </a>
              <a
                href={TEL}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-full text-base transition"
              >
                <Emoji e="📞" /> Hemen Arayın
              </a>
              <a
                href="#teklif"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0b2545] hover:bg-slate-100 font-semibold px-8 py-4 rounded-full text-base transition"
              >
                Online Teklif Formu
              </a>
            </div>
            <p className="text-slate-400 text-sm">
              Mal Kabul • Palet Depolama • Stok Yönetimi • Sipariş Karşılama • UK Dağıtım
            </p>
          </div>
        </section>

        {/* Warehouse Photos */}
        <section className="py-10 px-4 bg-[#f6f8fb]">
          <div className="max-w-6xl mx-auto">
            <p className="text-center text-sm font-semibold text-slate-600 uppercase tracking-widest mb-6">
              Essex Depo — Unit 19 Arterial Park, Rayleigh
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Image
                src="/arterial-park-arterial-road-rayleigh_depoici.jpeg"
                alt="LondraDepo.com — Unit 19 Arterial Park Rayleigh Essex depo içi"
                width={800}
                height={600}
                className="rounded-2xl object-cover w-full h-52 sm:h-60"
              />
              <Image
                src="/arterial-park-arterial-road-rayleigh_2ncioutdoor.jpeg"
                alt="LondraDepo.com — Unit 19 Arterial Park Rayleigh Essex dış cephe"
                width={800}
                height={600}
                className="rounded-2xl object-cover w-full h-52 sm:h-60"
              />
              <Image
                src="/arterial-park-arterial-road-rayleigh_kusbakisi.jpeg"
                alt="LondraDepo.com — Unit 19 Arterial Park Rayleigh Essex kuş bakışı"
                width={800}
                height={600}
                className="rounded-2xl object-cover w-full h-52 sm:h-60"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-extrabold text-[#0b2545] mb-3">
                İngiltere Depo Hizmetleri
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Depolamadan sipariş karşılamaya, stok yönetiminden UK dağıtımına kadar eksiksiz operasyon altyapısı.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s) => (
                <ServiceImageCard key={s.title} img={s.img} lang="tr" title={s.title} text={s.desc} />
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-400">{PHOTO_NOTE.tr}</p>
          </div>
        </section>

        {/* At a glance: location, price, proof */}
        <section className="py-16 px-4 bg-white border-t border-slate-100">
          <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0b2545] mb-3">İngiltere depo limanlara ne kadar uzak?</h2>
              <p className="text-slate-600 mb-4">
                Depomuz Londra&apos;nın doğusunda, A127 ve M25 bağlantılı Rayleigh, Essex&apos;tedir. Konteyner limanlarına yakın olduğu için
                ithal ürünler kısa sürede depoya ulaşır.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-[#0b2545]">
                    <tr><th scope="col" className="px-4 py-3">Varış noktası</th><th scope="col" className="px-4 py-3">Karayolu</th><th scope="col" className="px-4 py-3">Süre</th></tr>
                  </thead>
                  <tbody>
                    {[
                      ["DP World London Gateway", "13 mil / 21 km", "~20 dk"],
                      ["Tilbury Limanı", "16 mil / 26 km", "~20 dk"],
                      ["Londra merkezi", "37 mil / 59 km", "~1 saat"],
                      ["Felixstowe Limanı", "62 mil / 99 km", "~1 saat 15 dk"],
                    ].map((r) => (
                      <tr key={r[0]} className="border-t border-slate-200">
                        <th scope="row" className="px-4 py-3 font-medium text-slate-800">{r[0]}</th>
                        <td className="px-4 py-3 text-slate-700">{r[1]}</td>
                        <td className="px-4 py-3 text-slate-700">{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                SS6 7FY&apos;den karayolu rotasıyla ölçülmüştür (Kasım 2026); trafiksiz araç süreleri. Konteyner planı için{" "}
                <Link href="/konteyner-varis-planlayici" className="underline">Konteyner Varış Planlayıcı</Link>.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0b2545] mb-3">İngiltere depo fiyatı ne kadar?</h2>
              <p className="text-slate-600 mb-4">
                Standart palet depolama haftalık palet başına <strong>£4,50 + KDV</strong>&apos;den başlar. Mal kabul, elleçleme, pick &amp; pack,
                gümrükleme ve teslimat ürün ve sipariş yapınıza göre ayrıca fiyatlandırılır.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-[#0b2545]">
                    <tr><th scope="col" className="px-4 py-3">Örnek</th><th scope="col" className="px-4 py-3">Depolama (KDV hariç)</th></tr>
                  </thead>
                  <tbody>
                    {[
                      ["5 palet × 4 hafta", "£90"],
                      ["10 palet × 4 hafta", "£180"],
                      ["20 palet × 4 hafta", "£360"],
                    ].map((r) => (
                      <tr key={r[0]} className="border-t border-slate-200">
                        <th scope="row" className="px-4 py-3 font-medium text-slate-800">{r[0]}</th>
                        <td className="px-4 py-3 text-slate-700">{r[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Kendi hacminizi hesaplayın: <Link href="/ingiltere-depo-maliyet-hesaplama" className="underline">Depo Maliyet Hesaplama</Link> ·
                detaylı fiyat kalemleri: <Link href="/ingiltere-depo-fiyatlari" className="underline">İngiltere Depo Fiyatları</Link>
              </p>
            </div>
          </div>
        </section>
        <section className="pb-12 px-4 bg-white">
          <div className="max-w-3xl mx-auto"><RouteMap lang="tr" /></div>
        </section>

        {/* Choosing a UK warehouse model */}
        <section className="py-16 px-4 bg-white border-t border-slate-100">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0b2545] mb-3">İngiltere&apos;de depo: kendi depo mu, 3PL mi, Türkiye&apos;den gönderim mi?</h2>
            <p className="text-slate-600 mb-5">
              İngiltere&apos;ye satış yapan Türk firmaları genellikle üç yoldan birini seçer. Hacim düzenli ve küçük-orta ölçekliyse
              3PL depo (LondraDepo gibi) en düşük başlangıç maliyetini ve en hızlı teslimatı sağlar.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-[#0b2545]">
                  <tr><th scope="col" className="px-4 py-3"></th><th scope="col" className="px-4 py-3">Kendi deponuzu kiralamak</th><th scope="col" className="px-4 py-3">3PL İngiltere depo</th><th scope="col" className="px-4 py-3">Her siparişi Türkiye&apos;den göndermek</th></tr>
                </thead>
                <tbody>
                  {[
                    ["Başlangıç", "Kira sözleşmesi, personel, ekipman ve sigorta", "Sabit minimum yok; 1 paletle başlanabilir", "Depo gerekmez"],
                    ["Maliyet yapısı", "Sabit; hacim düşükken pahalı", "Kullandığınız palet kadar: haftalık £4,50 + KDV'den", "Her koli için uluslararası kargo"],
                    ["Gümrük", "Toplu ithalat, bir kez", "Toplu ithalat, bir kez (Arca Trade Group ile)", "Her koli ayrı sınır geçer"],
                    ["Müşteriye teslimat", "UK içi", "UK içi, Essex'ten", "Uluslararası, daha uzun"],
                    ["İade", "Kendi ekibiniz", "Essex'e döner, stoğa alınır", "Türkiye'ye dönüş veya kayıp"],
                    ["Uygun olduğu durum", "Çok yüksek ve sabit hacim", "Düzenli satış, Amazon, Shopify, B2B", "Çok düşük, deneme amaçlı satış"],
                  ].map((r) => (
                    <tr key={r[0]} className="border-t border-slate-200">
                      <th scope="row" className="px-4 py-3 font-medium text-slate-800">{r[0]}</th>
                      <td className="px-4 py-3 text-slate-700">{r[1]}</td>
                      <td className="px-4 py-3 text-slate-700">{r[2]}</td>
                      <td className="px-4 py-3 text-slate-700">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-[#0b2545] mt-8 mb-3">İngiltere&apos;de depo seçerken sorulacak 6 soru</h3>
            <ul className="grid gap-2 sm:grid-cols-2 text-sm text-slate-700">
              {[
                "Depo limanlara ve Londra'ya ne kadar uzak?",
                "Palet başı haftalık fiyat ve diğer kalemler yazılı mı?",
                "Minimum hacim veya minimum aylık ücret var mı?",
                "Stoğu gerçek zamanlı görebileceğiniz bir sistem (WMS) var mı?",
                "Gümrükleme ve limandan taşıma aynı yerden ayarlanabiliyor mu?",
                "Türkçe konuşan bir ekip ve somut operasyon örnekleri var mı?",
              ].map((q) => (
                <li key={q} className="flex gap-2"><span className="text-green-700" aria-hidden="true">✓</span><span>{q}</span></li>
              ))}
            </ul>
            <p className="text-sm text-slate-600 mt-4">
              Ayrıntılı karşılaştırma: <Link href="/blog/ingiltere-3pl-nasil-secilir" className="underline">İngiltere&apos;de 3PL depo nasıl seçilir?</Link>
            </p>
          </div>
        </section>

        {/* Proof: case studies */}
        <section className="py-16 px-4 bg-[#f6f8fb]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0b2545] mb-2 text-center">İngiltere depomuzda çalışan markalar</h2>
            <p className="text-slate-600 text-center mb-8">Gerçek operasyonlardan örnekler: ürün kabulünden UK dağıtımına.</p>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                { href: "/case-studies/tortilla-uk-distribution", tag: "Gıda / FMCG", title: "Tortilla markası", text: "1 paletle başladı, bugün aylık 6 × 40HC konteyner hacmi." },
                { href: "/case-studies/cruyff-uk-fulfillment", tag: "Moda / e-ticaret", title: "Cruyff", text: "Hollanda'dan İngiltere'ye geçiş; depolama, repackaging ve fulfillment, UK içi 2 gün teslimat." },
                { href: "/case-studies/uk-auto-parts-warehouse", tag: "Otomotiv", title: "OEM yedek parça", text: "Palet ve raf depolama, hasar izleme ve UK geneli dağıtım." },
              ].map((c) => (
                <Link key={c.href} href={c.href} className="block bg-white border border-slate-200 rounded-2xl p-6 hover:border-[#0b2545] transition">
                  <span className="text-xs font-semibold text-[#d62839]">{c.tag}</span>
                  <h3 className="font-bold text-[#0b2545] mt-1 mb-2">{c.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{c.text}</p>
                </Link>
              ))}
            </div>
            <p className="text-center mt-6">
              <Link href="/case-studies" className="text-sm font-semibold text-[#0b2545] underline">Tüm operasyon örnekleri</Link>
            </p>
          </div>
        </section>

        {/* How to start */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0b2545] mb-8 text-center">İngiltere depoya nasıl başlanır?</h2>
            <ol className="grid gap-4 sm:grid-cols-2">
              {[
                ["Ürün ve hacmi paylaşın", "Ürün türü, tahmini palet veya koli sayısı, aylık sipariş ve satış kanallarınızı yazın."],
                ["Teklifi alın", "Depolama, mal kabul, pick & pack ve teslimat kalemlerini operasyonunuza göre fiyatlandırırız."],
                ["Ürünleri gönderin", "Nakliye ve UK gümrüklemesi Arca Trade Group üzerinden yapılabilir veya kendi nakliyecinizle gönderebilirsiniz."],
                ["Satışa başlayın", "Ürünler sayılıp Mintsoft WMS'e kaydedilir; siparişleriniz Essex'ten İngiltere geneline gönderilir."],
              ].map(([h, t], i) => (
                <li key={h} className="flex gap-3 border border-slate-200 rounded-2xl p-5">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#0b2545] text-white font-bold flex items-center justify-center">{i + 1}</span>
                  <span><strong className="block text-[#0b2545] mb-1">{h}</strong><span className="text-slate-600 text-sm leading-relaxed">{t}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who we serve */}
        <section className="py-20 px-4 bg-[#f6f8fb]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-extrabold text-[#0b2545] mb-3">
                İngiltere Depo Hizmetimizden Kimler Yararlanıyor?
              </h2>
              <p className="text-slate-600 max-w-xl mx-auto">
                Türkiye'den İngiltere pazarına girmek isteyen her ölçekteki işletme için hazır depo altyapısı.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {whoWeServe.map((w) => (
                <div key={w.title} className="bg-white border border-slate-200 rounded-2xl p-6">
                  <div className="text-3xl mb-3"><Emoji e={w.icon} /></div>
                  <h3 className="font-bold text-[#0b2545] mb-2">{w.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Value prop */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-3xl mx-auto space-y-4">
            <TeamQuote id="yusufStock" />
          </div>
        </section>
        
        <section className="py-20 px-4 bg-[#0b2545]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-extrabold text-white mb-5">
              İngiltere'de Kendi Deponuzu Kurmadan Satış Yapın
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6 max-w-2xl mx-auto">
              İngiltere'de depo kiralamak, ekip kurmak ve lojistik altyapı oluşturmak büyük bir yatırım gerektirir.
              LondraDepo ile hazır depo altyapısından yararlanın; operasyonu bize bırakın, siz satışa odaklanın.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#d62839] hover:bg-[#c1121f] text-white font-bold px-8 py-4 rounded-full transition"
              >
                Teklif Al
              </a>
              <a
                href={TEL}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-full transition"
              >
                <Emoji e="📞" /> Arayın
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-extrabold text-[#0b2545] mb-8 text-center">
              {"İngiltere Depo: Sık Sorulan Sorular"}
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-[#f6f8fb] border border-slate-200 rounded-xl p-5">
                  <h3 className="font-bold text-[#0b2545] mb-2 text-sm">{faq.q}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related links */}
        <section className="py-10 px-4 bg-[#f6f8fb] border-t border-slate-200">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-slate-500 text-sm mb-4">İlgili Sayfalar</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { href: "/depolama", label: "Depolama Hizmeti" },
                { href: "/palet-depolama", label: "Palet Depolama" },
                { href: "/gumrukleme", label: "Gümrükleme Desteği" },
                { href: "/e-ticaret-fulfillment", label: "E-Ticaret Fulfillment" },
                { href: "/essex-depo", label: "Essex Depo" },
                { href: "/ingiltere-depo-fiyatlari", label: "Depo Fiyatları" },
                { href: "/ingiltere-depo-maliyet-hesaplama", label: "Maliyet Hesaplama" },
                { href: "/blog/ingiltere-depo-rehberi", label: "İngiltere Depo Rehberi" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-[#0b2545] border border-slate-300 rounded-full px-4 py-2 hover:bg-white transition"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
        <TrClusterNav path="/ingiltere-depo" />
        <QuoteForm formId="tr_inline_quote" heading="İngiltere Depo Teklifi Alın" intro="Ürün türünüzü, yaklaşık palet veya koli sayınızı ve ihtiyacınız olan hizmetleri yazın; ekibimiz size özel teklif hazırlasın. Standart palet depolama haftalık £4,50 + KDV'den başlar." presetServices={["Depolama"]} />
      </main>
      <Footer />
      <StickyWhatsappCta />
    </>
  );
}
