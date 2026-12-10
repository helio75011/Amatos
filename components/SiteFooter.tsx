import { Img } from "./Img";
import Link from "next/link";
import type { ReactNode } from "react";
import { EMAIL_EQUIPE, emailRenseigne, RESEAUX } from "@/data/site";
import { TallyLink } from "./TallyLink";
import { conteneur } from "./styles";

// 25 px de haut tous les 31 px : au-dessus de la taille minimale d'une cible tactile (WCAG 2.2).
const lien =
  "flex w-fit items-center gap-3 py-0.5 text-sm leading-[1.5] text-encre decoration-from-font hover:underline";

const NOMS_RESEAUX = {
  instagram: "Instagram",
  tiktok: "TikTok",
  whatsapp: "WhatsApp",
  discord: "Discord",
} as const;

type Reseau = keyof typeof NOMS_RESEAUX;

function Colonne({
  titre,
  espacement = "gap-1.5",
  children,
}: {
  titre: string;
  espacement?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className="text-sm leading-[1.5] font-semibold text-encre">{titre}</h2>
      <ul role="list" className={`mt-3.5 flex flex-col ${espacement}`}>
        {children}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const reseaux = (Object.keys(NOMS_RESEAUX) as Reseau[]).filter((nom) => RESEAUX[nom]);

  return (
    <footer className="pt-12 pb-6">
      <div className={conteneur}>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Img
              src="/logo-pied.png"
              alt="AMATOS"
              width={168}
              height={47}
              className="h-[47px] w-[168px] object-cover"
            />
            <p className="mt-4 text-sm leading-[1.5] text-encre">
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

          {/* La colonne n'apparaît que si au moins un lien est renseigné dans data/site.ts. */}
          {reseaux.length > 0 && (
            <Colonne titre="Réseaux" espacement="gap-[9px]">
              {reseaux.map((nom) => (
                <li key={nom}>
                  <a
                    href={RESEAUX[nom]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group ${lien}`}
                  >
                    {/* Au survol, le logo passe en noir, comme dans la maquette. */}
                    <Img
                      src={`/reseaux/${nom}.svg`}
                      alt=""
                      width={24}
                      height={24}
                      className="shrink-0 group-hover:brightness-0"
                    />
                    {NOMS_RESEAUX[nom]}
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </li>
              ))}
            </Colonne>
          )}
        </div>

        <p className="mt-10 border-t border-gris-90 pt-6 text-[13px] leading-[1.5] text-gris-46">
          © 2026 AMATOS · Tous droits réservés · Projet étudiant, Challenge Lean Startup
          MyDigitalSchool 2026
        </p>
      </div>
    </footer>
  );
}
