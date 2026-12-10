import { MapPin } from "lucide-react";
import type { Annonce } from "@/data/annonces";
import { AnnonceImage } from "./AnnonceImage";
import { TallyLink } from "./TallyLink";
import { boutonPrincipal } from "./boutons";

function formaterPrix(prix: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(prix);
}

export function AnnonceCard({ annonce }: { annonce: Annonce }) {
  const { id, titre, type, prix, unite, lieu, image } = annonce;

  return (
    <li className="relative flex flex-col rounded-2xl bg-carte p-3">
      <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-white">
        <AnnonceImage src={image} alt={titre} />
      </div>

      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <h3 className="text-lg leading-snug font-semibold text-encre">{titre}</h3>

        {/* Placé après le titre pour les lecteurs d'écran, affiché sur la photo. */}
        <p
          className={`absolute top-6 left-6 rounded-full px-3 py-1 text-sm font-semibold shadow-sm ${
            type === "Vente"
              ? "bg-vert-fonce text-white"
              : "bg-white text-vert-fonce ring-1 ring-vert-fonce/20"
          }`}
        >
          {type}
        </p>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-gris-vert">
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          {lieu}
        </p>

        <p className="mt-4 text-2xl font-bold text-vert-fonce">
          {formaterPrix(prix)}
          {unite && (
            <>
              {" "}
              <span aria-hidden="true" className="text-base font-medium text-gris-vert">
                {unite}
              </span>
              <span className="sr-only">{unite.replace(/^\/\s*/, "par ")}</span>
            </>
          )}
        </p>

        <div className="mt-auto pt-5">
          <TallyLink intent="reserver" item={id} className={`${boutonPrincipal} w-full`}>
            Je réserve<span className="sr-only"> : {titre}</span>
          </TallyLink>
        </div>
      </div>
    </li>
  );
}
