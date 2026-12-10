"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { normaliserSrc } from "@/lib/tally";

/**
 * Transmet à Tally le canal d'arrivée lu dans l'URL de la page (?src=insta…).
 *
 * Les liens Tally (<TallyLink />) sont générés en statique avec src=direct. Ce composant,
 * placé une seule fois dans le layout, n'affiche rien : après le chargement (et après chaque
 * changement de page), il remplace src sur tous les liens marqués data-tally.
 * Un seul Suspense pour toute la page : c'est bien plus léger qu'un composant client par lien.
 */
export function SrcTally() {
  return (
    <Suspense fallback={null}>
      <AppliquerSrc />
    </Suspense>
  );
}

function AppliquerSrc() {
  const valeur = useSearchParams().get("src");
  const chemin = usePathname();

  useEffect(() => {
    const src = normaliserSrc(valeur);
    for (const lien of document.querySelectorAll<HTMLAnchorElement>("a[data-tally]")) {
      // Sans NEXT_PUBLIC_TALLY_URL, le lien vaut "#" : rien à modifier.
      if (lien.getAttribute("href") === "#") continue;
      const url = new URL(lien.href);
      url.searchParams.set("src", src);
      lien.href = url.toString();
    }
  }, [valeur, chemin]);

  return null;
}
