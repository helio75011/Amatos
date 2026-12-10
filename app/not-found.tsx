import type { Metadata } from "next";
import Link from "next/link";
import { boutonPrincipal } from "@/components/boutons";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function PageIntrouvable() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pt-6 pb-16 sm:px-6 sm:pt-10 sm:pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-vert-fonce sm:text-4xl">
        Page introuvable
      </h1>
      <p className="mt-4 text-lg text-gris-vert">Cette page n’existe pas ou a été déplacée.</p>
      <Link href="/" className={`${boutonPrincipal} mt-8`}>
        Retour à l’accueil
      </Link>
    </div>
  );
}
