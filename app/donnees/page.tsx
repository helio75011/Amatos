import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EMAIL_EQUIPE } from "@/data/site";

export const metadata: Metadata = {
  title: "Utilisation des données",
  description: "Comment l’équipe AMATOS utilise les données envoyées par le formulaire.",
  alternates: { canonical: "/donnees" },
};

const lien = "font-medium text-vert-moyen underline underline-offset-4 hover:text-vert-fonce";

export default function Donnees() {
  return (
    <article className="mx-auto w-full max-w-2xl px-4 pt-6 pb-16 sm:px-6 sm:pt-10 sm:pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-vert-fonce sm:text-4xl">
        Utilisation des données
      </h1>

      <div className="mt-6 space-y-4 text-lg leading-relaxed">
        <p>
          Les données envoyées par le formulaire (prénom, e-mail, école, demande) servent
          uniquement à organiser le test AMATOS et à te recontacter.
        </p>
        <p>
          Elles ne sont ni revendues ni partagées, et elles sont supprimées après le challenge.
        </p>
        <p>
          Tu peux demander à tout moment à les consulter ou à les supprimer en écrivant à
          l’équipe.
        </p>
        <p className="text-gris-vert">
          Le formulaire est géré avec Tally. La mesure d’audience du site (Vercel Web Analytics)
          est anonyme et ne dépose aucun cookie.
        </p>
        <p>
          Contact&nbsp;:{" "}
          {EMAIL_EQUIPE.includes("@") ? (
            <a href={`mailto:${EMAIL_EQUIPE}`} className={lien}>
              {EMAIL_EQUIPE}
            </a>
          ) : (
            EMAIL_EQUIPE
          )}
        </p>
      </div>

      <p className="mt-10">
        <Link href="/" className={`inline-flex items-center gap-2 py-2 ${lien}`}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          Retour à l’accueil
        </Link>
      </p>
    </article>
  );
}
