import Link from "next/link";
import type { ReactNode } from "react";
import { EMAIL_EQUIPE, emailRenseigne, RESEAUX } from "@/data/site";
import { IconeReseau, NOMS_RESEAUX, type Reseau } from "./IconesReseaux";
import { Logo } from "./Logo";
import { TallyLink } from "./TallyLink";
import { conteneur } from "./styles";

// 24 px de haut : taille minimale d'une cible tactile (WCAG 2.2).
const lien =
  "flex w-fit items-center gap-2 py-1 text-[11px] leading-4 text-encre/75 hover:text-prune";

function Colonne({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[11px] leading-4 font-bold text-encre">{titre}</h2>
      <ul role="list" className="mt-2">
        {children}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const reseaux = (Object.keys(RESEAUX) as Reseau[]).filter((nom) => RESEAUX[nom]);

  return (
    <footer>
      <div className={`${conteneur} pt-14 pb-6 lg:pt-[72px]`}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[305px_199px_199px_199px_1fr] lg:gap-0">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Logo taille="grande" />
            <p className="mt-3 text-[11px] leading-[15px] text-encre">
              Le matériel d’études,
              <br />
              pour les étudiants.
            </p>
          </div>

          <Colonne titre="Navigation">
            <li>
              {/* Le champ de recherche est dans l'en-tête de toutes les pages. */}
              <a href="#recherche" className={lien}>
                Rechercher
              </a>
            </li>
            <li>
              <Link href="/#specialites" className={lien}>
                Spécialités
              </Link>
            </li>
            <li>
              <TallyLink intent="proposer" className={lien}>
                Déposer une annonce
              </TallyLink>
            </li>
            <li>
              <Link href="/#comment-ca-marche" className={lien}>
                Aide
              </Link>
            </li>
          </Colonne>

          <Colonne titre="Ressources">
            <li>
              <Link href="/#comment-ca-marche" className={lien}>
                Comment ça marche
              </Link>
            </li>
            <li>
              {emailRenseigne ? (
                <a href={`mailto:${EMAIL_EQUIPE}`} className={lien}>
                  Contact
                </a>
              ) : (
                <Link href="/mentions-legales#contact" className={lien}>
                  Contact
                </Link>
              )}
            </li>
          </Colonne>

          <Colonne titre="Infos légales">
            <li>
              <Link href="/mentions-legales" className={lien}>
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales#cgu" className={lien}>
                CGU
              </Link>
            </li>
            <li>
              <Link href="/donnees" className={lien}>
                Confidentialité
              </Link>
            </li>
          </Colonne>

          {reseaux.length > 0 && (
            <Colonne titre="Réseaux">
              {reseaux.map((nom) => (
                <li key={nom}>
                  <a href={RESEAUX[nom]} target="_blank" rel="noopener noreferrer" className={lien}>
                    <IconeReseau reseau={nom} className="size-3.5 shrink-0" />
                    {NOMS_RESEAUX[nom]}
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </li>
              ))}
            </Colonne>
          )}
        </div>

        <p className="mt-12 border-t border-ligne pt-4 text-[11px] leading-4 text-gris-texte">
          © 2026 AMATOS · Tous droits réservés · Projet étudiant, Challenge Lean Startup
          MyDigitalSchool 2026
        </p>
      </div>
    </footer>
  );
}
