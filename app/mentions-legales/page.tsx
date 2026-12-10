import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { conteneur, lienTexte } from "@/components/styles";
import { EMAIL_EQUIPE, emailRenseigne } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales et CGU",
  description: "Éditeur, hébergeur et conditions d’utilisation du site AMATOS.",
  alternates: { canonical: "/mentions-legales" },
};

const titre2 = "scroll-mt-6 text-xl font-bold tracking-[-0.01em] text-encre";

export default function MentionsLegales() {
  return (
    <article className={`${conteneur} pt-10 pb-16 sm:pt-14 sm:pb-24`}>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-[-0.02em] text-encre sm:text-4xl">
          Mentions légales
        </h1>

        <div className="mt-8 space-y-8 text-base leading-relaxed">
          <section aria-labelledby="editeur" className="space-y-2">
            <h2 id="editeur" className={titre2}>
              Éditeur
            </h2>
            <p>
              AMATOS est un projet étudiant réalisé dans le cadre du Challenge Lean Startup de
              MyDigitalSchool (2026).
            </p>
          </section>

          <section id="contact" aria-labelledby="titre-contact" className="scroll-mt-6 space-y-2">
            <h2 id="titre-contact" className={titre2}>
              Contact
            </h2>
            <p>
              {emailRenseigne ? (
                <a href={`mailto:${EMAIL_EQUIPE}`} className={lienTexte}>
                  {EMAIL_EQUIPE}
                </a>
              ) : (
                EMAIL_EQUIPE
              )}
            </p>
          </section>

          <section aria-labelledby="hebergeur" className="space-y-2">
            <h2 id="hebergeur" className={titre2}>
              Hébergeur
            </h2>
            <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
          </section>

          <section id="cgu" aria-labelledby="titre-cgu" className="scroll-mt-6 space-y-2">
            <h2 id="titre-cgu" className={titre2}>
              Conditions d’utilisation
            </h2>
            <p>
              Ce site présente un service en cours de test. Aucune vente ni location n’est conclue
              sur le site, et aucun paiement n’y est demandé.
            </p>
            <p>
              Les boutons ouvrent un formulaire : l’équipe te recontacte ensuite pour organiser
              l’échange, si l’objet est disponible.
            </p>
          </section>

          <section aria-labelledby="titre-donnees" className="space-y-2">
            <h2 id="titre-donnees" className={titre2}>
              Données personnelles
            </h2>
            <p>
              Voir la page{" "}
              <Link href="/donnees" className={lienTexte}>
                Utilisation des données
              </Link>
              .
            </p>
          </section>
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
