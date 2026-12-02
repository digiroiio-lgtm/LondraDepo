import type { Metadata } from "next";
import { ogLocale } from "@/lib/locales";
import { notFound } from "next/navigation";
import EnPageView from "@/components/EnPageView";
import { FR_PAGES, getFrPage } from "@/content/fr";
import { localeAlternates } from "@/lib/i18n";

export const dynamicParams = false;

type Params = { slug?: string[] };

function pathFor(slug?: string[]): string {
  return slug && slug.length ? `/fr/${slug.join("/")}` : "/fr";
}

export function generateStaticParams(): Params[] {
  return FR_PAGES.map((p) => ({ slug: p.slug === "/fr" ? [] : p.slug.slice(4).split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = getFrPage(pathFor((await params).slug));
  if (!page) return {};
  const alternates = localeAlternates(page.slug);
  return {
    title: `${page.title} | LondraDepo`,
    description: page.description,
    alternates,
    openGraph: {
      title: page.title,
      description: page.description,
      url: alternates.canonical,
      siteName: "LondraDepo.com",
      ...ogLocale("fr"),
      type: page.article ? "article" : "website",
    },
  };
}

export default async function FrenchPage({ params }: { params: Promise<Params> }) {
  const page = getFrPage(pathFor((await params).slug));
  if (!page) notFound();
  return <EnPageView page={page} />;
}
