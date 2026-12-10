import type { Annonce } from "@/data/annonces";
import { AnnonceImage } from "./AnnonceImage";
import { TallyLink } from "./TallyLink";

function formaterPrix(prix: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(prix);
}

/**
 * Carte d'annonce. Toute la carte est cliquable : elle ouvre le formulaire Tally
 * (intent=reserver, item=<id>). Le lien est sur le titre et s'étend à toute la carte.
 */
export function AnnonceCard({ annonce }: { annonce: Annonce }) {
  const { id, titre, type, prix, unite, lieu, niveau, image } = annonce;

  return (
    <li className="group relative rounded-md has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-prune">
      <div className="relative aspect-[252/185] overflow-hidden rounded-md bg-white">
        <AnnonceImage src={image} alt={titre} />
      </div>

      <h3 className="mt-1.5 text-xs leading-[18px] font-semibold text-encre">
        <TallyLink
          intent="reserver"
          item={id}
          className="decoration-1 underline-offset-2 group-hover:underline after:absolute after:inset-0 focus-visible:outline-none"
        >
          <span className="sr-only">Je réserve&nbsp;: </span>
          {titre}
        </TallyLink>
      </h3>

      {/* Placé après le titre pour les lecteurs d'écran, affiché sur la photo. */}
      <p
        className={`absolute top-2 left-2.5 rounded-full px-2.5 py-0.5 text-[11px] leading-4 font-semibold text-encre ${
          type === "Vente" ? "bg-vente" : "bg-location"
        }`}
      >
        {type}
      </p>

      <p className="mt-0.5 text-xs leading-[18px] font-bold text-encre">
        {formaterPrix(prix)}
        {unite && (
          <>
            {" "}
            <span aria-hidden="true">{unite}</span>
            <span className="sr-only">{unite.replace(/^\/\s*/, "par ")}</span>
          </>
        )}
      </p>
      <p className="text-[11px] leading-[17px] text-gris-texte">
        {lieu}
        {niveau && ` · ${niveau}`}
      </p>
    </li>
  );
}
