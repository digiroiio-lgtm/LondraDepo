import { SITE_URL } from "@/lib/site";

/**
 * Page-specific share image. The image itself is rendered at build time by src/app/og/[[...slug]]/route.tsx from the
 * page registry (title + section), so the card always matches the page. Pages without an entry there (a few
 * hand-built Turkish pages) keep the default image from src/app/opengraph-image.tsx.
 */
export function ogImage(path: string, alt: string) {
  const clean = path === "/" ? "" : path.replace(/\/+$/, "");
  return { url: `${SITE_URL}/og${clean}`, width: 1200, height: 630, alt } as const;
}

/** twitter:* tags for a page, using the same page-specific image. */
export function twitterCard(title: string, description: string, image: ReturnType<typeof ogImage>) {
  return { card: "summary_large_image" as const, title, description, images: [image.url] };
}
