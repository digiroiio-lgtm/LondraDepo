import Image from "next/image";
import Link from "next/link";
import { PHOTO_NOTE, SERVICE_IMAGES, type ServiceImageKey } from "@/lib/service-images";

const WHATSAPP = "https://wa.me/447554195190?text=Merhaba%2C%20depo%20teklifi%20almak%20istiyorum.";

const services = [
  {
    img: "aisle" as ServiceImageKey,
    title: "Depolama & Stoklama",
    desc: "İşletmenizin ihtiyacına göre kısa veya uzun vadeli depolama. Palet ve koli kabulü, ürün teslim alma, stok yönetimi ve izleme.",
    cta: "Depo Fiyatı Al",
    waMsg: "Depo%20fiyatı%20almak%20istiyorum.",
    href: "/depolama",
  },
  {
    img: "containers" as ServiceImageKey,
    title: "Gümrükleme Desteği",
    desc: "UK ithalat beyannamesi ve GTİP danışmanlığı, çatı şirketimiz Arca Trade Group'un gümrükleme ekibi tarafından. Gümrükten depoya doğrudan teslim.",
    cta: "Gümrükleme Hakkında Bilgi Al",
    waMsg: "Gümrükleme%20desteği%20hakkında%20bilgi%20almak%20istiyorum.",
    href: "/gumrukleme",
  },
  {
    img: "reachTruck" as ServiceImageKey,
    title: "Yükleme, Boşaltma & Elleçleme",
    desc: "Araç boşaltma ve yükleme, palet ve koli elleçleme, ürün kabul, sıralama, yeniden paketleme, etiketleme ve sevkiyat hazırlama.",
    cta: "Elleçleme Fiyatı Al",
    waMsg: "Elleçleme%20hizmeti%20hakkında%20bilgi%20almak%20istiyorum.",
    href: "/ellecleme",
  },
  {
    img: "distribution" as ServiceImageKey,
    title: "Nakliye & UK Dağıtım",
    desc: "Toplama hizmetleri, depo transferleri, yerel dağıtım ve İngiltere geneli teslimat koordinasyonu.",
    cta: "Dağıtım Teklifi Al",
    waMsg: "Dağıtım%20hizmeti%20hakkında%20bilgi%20almak%20istiyorum.",
    href: "/nakliye-dagitim",
  },
  {
    img: "fulfilment" as ServiceImageKey,
    title: "E-Ticaret Fulfillment",
    desc: "Sipariş yönetimi, stok takibi, pick & pack, kargo etiketleme, paketleme ve sevkiyat. Online mağazanızdan gelen siparişleri biz hazırlayalım.",
    cta: "Fulfillment Operasyonu Kur",
    waMsg: "E-ticaret%20fulfillment%20hizmeti%20hakkında%20bilgi%20almak%20istiyorum.",
    href: "/ingiltere-e-ticaret-lojistigi",
  },
  {
    img: "parcel" as ServiceImageKey,
    title: "Shopify & Amazon Fulfillment",
    desc: "Shopify ve Amazon üzerinden satış yapan işletmeler için fulfillment desteği. Stok depomuzda, siparişler sistemde, teslimat bize kalıyor.",
    cta: "Platform Fulfillment Kur",
    waMsg: "Shopify%20veya%20Amazon%20fulfillment%20hakkında%20bilgi%20almak%20istiyorum.",
    href: "/shopify-ingiltere-depo",
  },
];

export default function ServicesSection() {
  return (
    <section id="hizmetler" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#d62839] text-sm font-semibold uppercase tracking-widest mb-3">
            Hizmetlerimiz
          </p>
          <h2 className="text-3xl font-extrabold text-[#0b2545] mb-3">
            UK Depo & Lojistik Hizmetleri
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Gümrükleme koordinasyonundan depolamaya, fulfillment'tan UK geneli dağıtıma kadar
            UK lojistik süreçlerinizi tek operasyon partnerinden alın.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                <Image
                  src={SERVICE_IMAGES[s.img].src}
                  alt={SERVICE_IMAGES[s.img].alt.tr}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
              <h3 className="font-bold text-[#0b2545] text-lg mb-2">{s.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-4">{s.desc}</p>
              <div className="flex flex-col gap-2">
                <a
                  href={`https://wa.me/447554195190?text=Merhaba%2C%20${s.waMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-semibold text-green-700 hover:text-green-800 transition"
                >
                  {s.cta} →
                </a>
                <Link
                  href={s.href}
                  className="inline-block text-xs text-slate-500 hover:text-[#0b2545] transition"
                >
                  Detaylı bilgi
                </Link>
              </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-400">{PHOTO_NOTE.tr}</p>

        <div className="text-center mt-12">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0b2545] hover:bg-[#1e3a5f] text-white font-bold px-8 py-4 rounded-full transition"
          >
            Tüm Hizmetler İçin Teklif Alın
          </a>
        </div>
      </div>
    </section>
  );
}
