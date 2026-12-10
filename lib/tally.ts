/**
 * Liens vers le formulaire Tally.
 *
 * Dans Tally, crée trois champs cachés (bloc « Hidden fields ») nommés
 * exactement intent, item et src : Tally les remplit avec les paramètres de l'URL.
 */

export type TallyIntent = "louer" | "proposer" | "reserver";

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

/**
 * Construit le lien vers le formulaire Tally.
 *
 * buildTallyUrl("reserver", "ring-light-18", "insta")
 * → https://tally.so/r/XXXXXX?intent=reserver&item=ring-light-18&src=insta
 */
export function buildTallyUrl(
  intent: TallyIntent,
  item?: string,
  src?: string | null,
): string {
  if (!TALLY_URL) return "#";

  try {
    const url = new URL(TALLY_URL);
    url.searchParams.set("intent", intent);
    if (item) url.searchParams.set("item", item);
    url.searchParams.set("src", normaliserSrc(src));
    return url.toString();
  } catch {
    // NEXT_PUBLIC_TALLY_URL n'est pas une URL valide (il manque peut-être https://).
    return "#";
  }
}
