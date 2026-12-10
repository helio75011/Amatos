/** Classes Tailwind partagées par toutes les pages. */

/** Colonne de contenu : 1080 px de large sur ordinateur, comme la maquette. */
export const conteneur = "mx-auto w-full max-w-[1128px] px-4 sm:px-6";

// La transition ne touche pas au contour de focus, qui apparaît ainsi immédiatement.
const bouton =
  "inline-flex items-center justify-center text-center font-semibold leading-tight transition-[color,background-color,border-color]";

/** Pilule prune (« Déposer une annonce » de l'en-tête, page 404). Marges intérieures à ajouter. */
export const boutonPrune = `${bouton} rounded-full bg-prune text-white hover:bg-prune-fonce`;

/** Bouton blanc du bandeau noir */
export const boutonBlanc = `${bouton} rounded-md bg-white px-6 text-encre hover:bg-gris-vignette`;

/** Liens « Voir tout » à droite des titres de section */
export const lienVoirTout =
  "inline-block py-1 text-xs font-semibold text-encre underline decoration-1 underline-offset-4 hover:text-prune";

/** Liens dans un texte courant */
export const lienTexte =
  "font-medium text-prune underline decoration-1 underline-offset-4 hover:text-prune-fonce";
