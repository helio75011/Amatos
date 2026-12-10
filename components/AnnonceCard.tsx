import { IMAGE_PAR_DEFAUT, type Annonce } from "@/data/annonces";
import { AnnonceImage } from "./AnnonceImage";
import { Photo } from "./Photo";
import { TallyLink } from "./TallyLink";

// Largeur d'une carte : 342 px sur grand écran, 4 par ligne sur ordinateur, 3 sur tablette, 2 sur mobile.
const TAILLES = "(min-width: 1488px) 342px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw";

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
  const { id, titre, type, prix, unite, lieu, niveau, image, cadrage } = annonce;

  return (
    <li className="group relative rounded-xl has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-prune">
      <div className="relative aspect-[282/204.34] overflow-hidden rounded-xl">
        <AnnonceImage
          photo={image && <Photo src={image} alt={titre} cadrage={cadrage} sizes={TAILLES} />}
          // L'image de secours ne montre pas l'objet : elle est décorative (alt vide).
          secours={<Photo src={IMAGE_PAR_DEFAUT} sizes={TAILLES} />}
        />
      </div>

      <h3 className="mt-1.5 text-base leading-6 font-semibold text-encre">
        <TallyLink
          intent="reserver"
          item={id}
          className="decoration-from-font group-hover:underline after:absolute after:inset-0 focus-visible:outline-none"
        >
          <span className="sr-only">Je réserve&nbsp;: </span>
          {titre}
        </TallyLink>
      </h3>

      {/* Placé après le titre pour les lecteurs d'écran, affiché sur la photo. */}
      <p
        className={`absolute top-[11px] left-[13px] rounded-full px-3 py-[3px] text-xs leading-[1.5] font-semibold text-encre ${
          type === "Vente" ? "bg-vente" : "bg-location"
        }`}
      >
        {type}
      </p>

      <p className="mt-0.5 text-base leading-6 font-bold text-encre">
        {formaterPrix(prix)}
        {unite && (
          <>
            {" "}
            <span aria-hidden="true">{unite}</span>
            <span className="sr-only">{unite.replace(/^\/\s*/, "par ")}</span>
          </>
        )}
      </p>
      <p className="mt-0.5 text-[13px] leading-5 text-texte-secondaire">
        {lieu}
        {niveau && ` · ${niveau}`}
      </p>
    </li>
  );
}
