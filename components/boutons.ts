/** Classes Tailwind des boutons, partagées par toute la page. */

// La transition ne touche pas au contour de focus, qui apparaît ainsi immédiatement.
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 px-6 py-2.5 text-center text-base font-semibold leading-snug transition-[color,background-color,border-color]";

/** Sur fond clair */
export const boutonPrincipal = `${base} border-transparent bg-vert-fonce text-white hover:bg-vert-moyen`;
export const boutonSecondaire = `${base} border-vert-fonce text-vert-fonce hover:bg-carte`;

/** Sur le bandeau vert foncé */
export const boutonPrincipalInverse = `${base} border-transparent bg-white text-vert-fonce hover:bg-carte`;
export const boutonSecondaireInverse = `${base} border-white text-white hover:bg-white/10`;
