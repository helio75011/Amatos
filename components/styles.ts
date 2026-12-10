/** Classes Tailwind partagées par toutes les pages. */

/** Colonne de contenu : 1440 px de large sur grand écran, comme la maquette. */
export const conteneur = "mx-auto w-full max-w-[1488px] px-4 sm:px-6";

/**
 * Titre de page (h1) et de section (h2) : police des titres, en largeur « expanded ».
 * La maquette utilise Normalidad Wide Medium ; avec Mona Sans, la graisse 600 donne
 * l'épaisseur de trait et la largeur les plus proches (mesurées à 1920 px).
 */
const policeTitre = "font-titre font-semibold font-stretch-expanded text-encre";

export const titrePage = `${policeTitre} text-[28px] leading-[1.15] tracking-[-0.01em] sm:text-4xl`;

export const titreSection = `${policeTitre} text-[22px] leading-[1.35] tracking-[-0.01em] sm:text-[26px] lg:text-[32px] lg:leading-[1.5]`;

// La transition ne touche pas au contour de focus, qui apparaît ainsi immédiatement.
const bouton =
  "inline-flex items-center justify-center text-center font-semibold leading-none transition-[color,background-color,border-color]";

/** Pilule prune (« Déposer une annonce » de l'en-tête, page 404). Taille à ajouter. */
export const boutonPrune = `${bouton} rounded-full border border-prune bg-prune text-white hover:border-encre hover:bg-white hover:text-encre`;

/** Bouton blanc du bandeau noir */
export const boutonBlanc = `${bouton} min-h-14 rounded-[10px] border border-white bg-white px-8 text-base text-encre hover:bg-encre hover:text-white`;

/** Liens « Voir tout » à droite des titres de section */
export const lienVoirTout =
  "inline-block border-b border-encre text-[15px] leading-[1.5] font-semibold text-encre transition-colors hover:border-prune hover:text-prune";

/** Liens dans un texte courant */
export const lienTexte =
  "font-medium text-prune underline decoration-1 underline-offset-4 hover:decoration-2";
