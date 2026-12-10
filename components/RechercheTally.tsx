"use client";

import type { FormEvent } from "react";
import { Search } from "lucide-react";
import { cibleRechercheTally, normaliserSrc, SRC_PAR_DEFAUT } from "@/lib/tally";

/**
 * Champ « Rechercher un produit » de l'en-tête.
 *
 * Pendant le test, il n'y a pas de catalogue : la recherche ouvre le formulaire Tally
 * (nouvel onglet) avec intent=louer et recherche=<texte tapé>. C'est un formulaire HTML
 * classique, qui marche aussi sans JavaScript (avec src=direct).
 */
export function RechercheTally({ className = "" }: { className?: string }) {
  const { action, champs } = cibleRechercheTally();

  // Au moment de l'envoi, on reprend le canal d'arrivée (?src=insta…) de l'URL de la page.
  function transmettreSrc(evenement: FormEvent<HTMLFormElement>) {
    const champSrc = evenement.currentTarget.elements.namedItem("src");
    if (champSrc instanceof HTMLInputElement) {
      champSrc.value = normaliserSrc(new URLSearchParams(window.location.search).get("src"));
    }
  }

  return (
    <form
      role="search"
      action={action}
      method="get"
      target="_blank"
      onSubmit={transmettreSrc}
      className={`flex h-[34px] items-center rounded-md border border-encre/10 bg-white ${className}`}
    >
      {champs.map(([nom, valeur]) => (
        <input key={nom} type="hidden" name={nom} value={valeur} />
      ))}
      <input type="hidden" name="intent" value="louer" />
      <input type="hidden" name="src" defaultValue={SRC_PAR_DEFAUT} />

      <button
        type="submit"
        className="flex h-full shrink-0 items-center rounded-l-md pr-2 pl-3 text-gris-texte hover:text-prune"
      >
        <Search aria-hidden="true" className="size-4" strokeWidth={2} />
        <span className="sr-only">Lancer la recherche (nouvel onglet)</span>
      </button>
      <label htmlFor="recherche" className="sr-only">
        Rechercher du matériel
      </label>
      <input
        id="recherche"
        name="recherche"
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        maxLength={80}
        placeholder="Rechercher un produit"
        className="h-full w-full min-w-0 rounded-r-md bg-transparent pr-3 text-xs text-encre placeholder:text-[#6b6b6b] focus-visible:outline-offset-0"
      />
    </form>
  );
}
