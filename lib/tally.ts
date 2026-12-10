/**
 * Liens vers le formulaire Tally.
 *
 * Dans Tally, crée des champs cachés (bloc « Hidden fields ») nommés exactement
 * intent, item, categorie, profil, recherche et src : Tally les remplit avec les paramètres de l'URL.
 */

export type TallyIntent = "louer" | "proposer" | "reserver";

/** Paramètres facultatifs transmis à Tally en plus de intent, item et src. */
export type TallyParams = {
  /** Catégorie ou spécialité cliquée, par exemple "medecine". */
  categorie?: string;
  /** Bouton de l'en-tête : "etudiant" ou "non-etudiant". */
  profil?: string;
};

/** Canal d'arrivée utilisé quand l'URL de la page ne contient pas ?src=… */
export const SRC_PAR_DEFAUT = "direct";

// Valeur intégrée au moment du build : après l'avoir changée sur Vercel, redéploie.
const TALLY_URL = process.env.NEXT_PUBLIC_TALLY_URL?.trim();

/** Nettoie la valeur de ?src= (« Insta » devient « insta »). Renvoie « direct » si elle est vide. */
export function normaliserSrc(valeur?: string | null): string {
  const propre = (valeur ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "")
    .slice(0, 40);
  return propre || SRC_PAR_DEFAUT;
}

function urlTally(): URL | null {
  if (!TALLY_URL) return null;
  try {
    return new URL(TALLY_URL);
  } catch {
    // NEXT_PUBLIC_TALLY_URL n'est pas une URL valide (il manque peut-être https://).
    return null;
  }
}

/**
 * Construit le lien vers le formulaire Tally.
 *
 * buildTallyUrl("reserver", "camera-fx5", { src: "insta" })
 * → https://tally.so/r/XXXXXX?intent=reserver&item=camera-fx5&src=insta
 */
export function buildTallyUrl(
  intent: TallyIntent,
  item?: string,
  { src, ...params }: TallyParams & { src?: string | null } = {},
): string {
  const url = urlTally();
  if (!url) return "#";

  url.searchParams.set("intent", intent);
  if (item) url.searchParams.set("item", item);
  for (const [nom, valeur] of Object.entries(params)) {
    if (valeur) url.searchParams.set(nom, valeur);
  }
  url.searchParams.set("src", normaliserSrc(src));
  return url.toString();
}

/**
 * Cible du champ de recherche, envoyé à Tally comme un formulaire classique (GET) :
 * l'adresse du formulaire et ses éventuels paramètres, repris en champs cachés.
 */
export function cibleRechercheTally(): { action: string; champs: [string, string][] } {
  const url = urlTally();
  if (!url) return { action: "#", champs: [] };
  return { action: `${url.origin}${url.pathname}`, champs: [...url.searchParams.entries()] };
}
