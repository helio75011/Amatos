import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const titre = "AMATOS · Loue le matos de tes études au lieu de l’acheter";
const description =
  "Caméras, tablettes graphiques, livres de médecine ou de droit… Loue, achète ou revends ton matériel d’études entre étudiants, près de chez toi.";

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
  themeColor: "#f7faf8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="flex min-h-dvh flex-col bg-fond font-sans text-encre antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-vert-fonce focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
        >
          Aller au contenu
        </a>

        <header className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-block py-1 text-xl font-extrabold tracking-tight text-vert-fonce"
          >
            AMATOS<span className="sr-only"> – accueil</span>
          </Link>
        </header>

        <main id="contenu" className="flex-1">
          {children}
        </main>

        <footer className="border-t border-vert-fonce/10">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-gris-vert sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>AMATOS · projet étudiant, Challenge Lean Startup MyDigitalSchool 2026</p>
            <Link
              href="/donnees"
              className="inline-block py-2 font-medium text-vert-moyen underline underline-offset-4 hover:text-vert-fonce"
            >
              Utilisation des données
            </Link>
          </div>
        </footer>

        <Analytics />
      </body>
    </html>
  );
}
