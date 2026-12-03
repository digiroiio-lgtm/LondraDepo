import Image from "next/image";
import Link from "next/link";
import { SERVICE_IMAGES, type ImgLang, type ServiceImageKey } from "@/lib/service-images";

/** Photo card for a service: 16:9 photo, title (h3), one-sentence text, optional link. */
export default function ServiceImageCard({
  img,
  lang,
  title,
  text,
  href,
  linkLabel,
}: {
  img: ServiceImageKey;
  lang: ImgLang;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
}) {
  const photo = SERVICE_IMAGES[img];
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <Image
          src={photo.src}
          alt={photo.alt[lang]}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 font-bold text-[#0b2545]">{title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-slate-600">{text}</p>
        {href && linkLabel && (
          <Link href={href} className="mt-4 inline-block text-sm font-semibold text-[#d62839] hover:underline focus-visible:underline">
            {linkLabel} →
          </Link>
        )}
      </div>
    </div>
  );
}
