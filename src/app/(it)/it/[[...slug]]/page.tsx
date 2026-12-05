import type { Metadata } from "next";
import { ogLocale } from "@/lib/locales";
import { notFound } from "next/navigation";
import EnPageView from "@/components/EnPageView";
import { IT_PAGES, getItPage } from "@/content/it";
import { localeAlternates } from "@/lib/i18n";

export const dynamicParams = false;

type Params = { slug?: string[] };

function pathFor(slug?: string[]): string {
  return slug && slug.length ? `/it/${slug.join("/")}` : "/it";
}

export function generateStaticParams(): Params[] {
  return IT_PAGES.map((p) => ({ slug: p.slug === "/it" ? [] : p.slug.slice(4).split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = getItPage(pathFor((await params).slug));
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
      ...ogLocale("it"),
      type: page.article ? "article" : "website",
    },
  };
}

export default async function ItalianPage({ params }: { params: Promise<Params> }) {
  const page = getItPage(pathFor((await params).slug));
  if (!page) notFound();
  return <EnPageView page={page} />;
}
