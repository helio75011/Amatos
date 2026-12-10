"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { buildTallyUrl, type TallyIntent } from "@/lib/tally";

type TallyLinkProps = {
  intent: TallyIntent;
  /** Identifiant de l'annonce, pour intent="reserver". */
  item?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Bouton qui ouvre le formulaire Tally dans un nouvel onglet.
 *
 * Il lit le canal d'arrivée dans l'URL de la page (?src=insta…) et le transmet à Tally.
 * La page reste générée en statique : le HTML contient le lien avec src=direct
 * (le repli du Suspense), remplacé dans le navigateur par le lien avec le vrai src.
 */
export function TallyLink(props: TallyLinkProps) {
  return (
    <Suspense fallback={<LienTally {...props} />}>
      <LienTallyAvecSrc {...props} />
    </Suspense>
  );
}

function LienTallyAvecSrc(props: TallyLinkProps) {
  const src = useSearchParams().get("src");
  return <LienTally {...props} src={src} />;
}

function LienTally({
  intent,
  item,
  className,
  children,
  src,
}: TallyLinkProps & { src?: string | null }) {
  return (
    <a
      href={buildTallyUrl(intent, item, src)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4.5 shrink-0" />
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}
