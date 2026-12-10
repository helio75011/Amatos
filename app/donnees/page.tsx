import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { conteneur, lienTexte } from "@/components/styles";
import { EMAIL_EQUIPE, emailRenseigne } from "@/data/site";

export const metadata: Metadata = {
  title: "Utilisation des données",
  description: "Comment l’équipe AMATOS utilise les données envoyées par le formulaire.",
  alternates: { canonical: "/donnees" },
};

export default function Donnees() {
  return (
    <article className={`${conteneur} pt-10 pb-16 sm:pt-14 sm:pb-24`}>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-[-0.02em] text-encre sm:text-4xl">
          Utilisation des données
        </h1>

        <div className="mt-6 space-y-4 text-base leading-relaxed">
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
          <p className="text-gris-texte">
            Le formulaire est géré avec Tally. La mesure d’audience du site (Vercel Web Analytics)
            est anonyme et ne dépose aucun cookie.
          </p>
          <p>
            Contact&nbsp;:{" "}
            {emailRenseigne ? (
              <a href={`mailto:${EMAIL_EQUIPE}`} className={lienTexte}>
                {EMAIL_EQUIPE}
              </a>
            ) : (
              EMAIL_EQUIPE
            )}
          </p>
        </div>

        <p className="mt-10">
          <Link href="/" className={`inline-flex items-center gap-2 py-2 ${lienTexte}`}>
            <ArrowLeft aria-hidden="true" className="size-4" />
            Retour à l’accueil
          </Link>
        </p>
      </div>
    </article>
  );
}
