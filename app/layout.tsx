import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SrcTally } from "@/components/SrcTally";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const titre = "AMATOS · Besoin de matériel d’études ?";
const description =
  "Achetez ou louez livres et matériel d’études. Vendez ou louez ce que vous n’utilisez plus.";

// Adresse publique du site, pour les liens absolus des aperçus (WhatsApp, Instagram…).
// Sur Vercel, elle est déduite du domaine de production.
const urlDuSite = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(urlDuSite),
  title: { default: titre, template: "%s · AMATOS" },
  description,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "AMATOS",
    title: titre,
    description,
  },
  twitter: { card: "summary_large_image", title: titre, description },
};

export const viewport: Viewport = {
  themeColor: "#fcfcf9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="flex min-h-dvh flex-col bg-fond font-sans text-encre antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-prune focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
        >
          Aller au contenu
        </a>

        <SiteHeader />

        <main id="contenu" className="flex-1">
          {children}
        </main>

        <SiteFooter />

        {/* Ajoute le canal d'arrivée (?src=…) à tous les liens Tally de la page */}
        <SrcTally />
        <Analytics />
      </body>
    </html>
  );
}
