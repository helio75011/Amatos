import type { Metadata } from "next";
import Link from "next/link";
import { boutonPrune, conteneur } from "@/components/styles";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function PageIntrouvable() {
  return (
    <div className={`${conteneur} pt-10 pb-16 sm:pt-14 sm:pb-24`}>
      <h1 className="text-3xl font-bold tracking-[-0.02em] text-encre sm:text-4xl">
        Page introuvable
      </h1>
      <p className="mt-4 text-base text-gris-texte">Cette page n’existe pas ou a été déplacée.</p>
      <Link href="/" className={`${boutonPrune} mt-8 min-h-11 px-6 text-sm`}>
        Retour à l’accueil
      </Link>
    </div>
  );
}
