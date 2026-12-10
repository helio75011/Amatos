import type { ReactNode } from "react";
import { buildTallyUrl, type TallyIntent, type TallyParams } from "@/lib/tally";

type TallyLinkProps = {
  intent: TallyIntent;
  /** Identifiant de l'annonce, pour intent="reserver". */
  item?: string;
  /** Paramètres en plus (catégorie, profil). */
  params?: TallyParams;
  className?: string;
  children: ReactNode;
};

/**
 * Lien qui ouvre le formulaire Tally dans un nouvel onglet.
 *
 * Il est généré en statique avec src=direct. Dans le navigateur, le composant <SrcTally />
 * (une seule fois, dans le layout) remplace src par le canal de la visite (?src=insta…)
 * sur tous les liens marqués data-tally.
 */
export function TallyLink({ intent, item, params, className, children }: TallyLinkProps) {
  return (
    <a
      href={buildTallyUrl(intent, item, params)}
      data-tally=""
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}
