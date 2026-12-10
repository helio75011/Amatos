import type { CategoriePhoto } from "@/data/categories";
import { Photo } from "./Photo";
import { TallyLink } from "./TallyLink";

/**
 * Carte de la section « Explore par spécialité » : ouvre le formulaire Tally
 * avec intent=louer et categorie=<slug>. Au survol, elle passe en noir (prototype de la maquette).
 */
export function CarteSpecialite({ categorie: { slug, libelle, image } }: { categorie: CategoriePhoto }) {
  return (
    <li>
      <TallyLink
        intent="louer"
        params={{ categorie: slug }}
        className="group flex h-full min-h-[88px] items-center gap-3 rounded-xl border border-encre p-3 transition-colors hover:bg-encre sm:min-h-[116px] sm:gap-4 sm:p-5"
      >
        <span className="relative size-10 shrink-0 overflow-hidden rounded-xl bg-gris-90 sm:size-14">
          <Photo src={image} sizes="56px" />
        </span>
        <span className="min-w-0 text-[15px] leading-[1.3] font-bold text-encre transition-colors group-hover:text-white">
          {libelle}
        </span>
      </TallyLink>
    </li>
  );
}
