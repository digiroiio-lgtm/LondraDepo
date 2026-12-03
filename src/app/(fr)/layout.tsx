import type { Metadata, Viewport } from "next";
import { ogLocale } from "@/lib/locales";
import CookieConsent from "@/components/CookieConsent";
import ConditionalAnalytics from "@/components/ConditionalAnalytics";
import SiteTracker from "@/components/SiteTracker";
import WebVitals from "@/components/WebVitals";
import GaConsentListener from "@/components/GoogleAnalytics";
import "../globals.css";
import { geist } from "../font";
import { GA_ID, GA_CONSENT_SCRIPT } from "@/lib/consent-script";
import { orgNode } from "@/lib/org";
import { SITE_URL } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2545",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Entrepôt et fulfillment au Royaume-Uni | LondraDepo",
  description: "Stockage, fulfillment, stockage sur palettes, préparation Amazon FBA et distribution au Royaume-Uni depuis Rayleigh, Essex, près de Londres.",
  openGraph: { siteName: "LondraDepo.com", ...ogLocale("fr"), type: "website" },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    orgNode("en"),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/fr#website`,
      url: `${SITE_URL}/fr`,
      name: "LondraDepo.com",
      inLanguage: "fr",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function FrenchRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={geist.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: GA_CONSENT_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased">
        {children}
        <CookieConsent lang="fr" />
        <SiteTracker />
        <WebVitals />
        <ConditionalAnalytics gaId={GA_ID} />
        <GaConsentListener gaId={GA_ID} />
      </body>
    </html>
  );
}
