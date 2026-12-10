"use client";

import type { FormEvent } from "react";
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
      className={`flex h-11 items-center rounded-2xl bg-white shadow-[0_1px_4px_rgb(0_0_0/0.1)] ${className}`}
    >
      {champs.map(([nom, valeur]) => (
        <input key={nom} type="hidden" name={nom} value={valeur} />
      ))}
      <input type="hidden" name="intent" value="louer" />
      <input type="hidden" name="src" defaultValue={SRC_PAR_DEFAUT} />

      <button
        type="submit"
        className="flex h-full shrink-0 items-center rounded-l-2xl pr-[13px] pl-5 focus-visible:outline-offset-0"
      >
        <span className="flex size-6 items-center justify-center">
          {/* Icône SVG : rien à optimiser, une simple balise suffit (et évite d'envoyer le code d'image au navigateur) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icones/recherche.svg" alt="" width={20} height={20} />
        </span>
        <span className="sr-only">Lancer la recherche (nouvel onglet)</span>
      </button>
      {/* Même texte que le texte d'exemple affiché, pour la commande vocale */}
      <label htmlFor="recherche" className="sr-only">
        Rechercher un produit
      </label>
      {/* 16 px sur mobile : en dessous, iOS zoome sur le champ quand on le touche. */}
      <input
        id="recherche"
        name="recherche"
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        maxLength={80}
        placeholder="Rechercher un produit"
        className="h-full w-full min-w-0 rounded-r-2xl bg-transparent pr-4 text-base leading-[1.5] text-encre placeholder:text-gris-46 focus-visible:outline-offset-0 lg:text-[15px]"
      />
    </form>
  );
}
