import type { CategorieIllustree } from "@/data/categories";
import { TallyLink } from "./TallyLink";

/**
 * Carte de catégorie ou de spécialité : ouvre le formulaire Tally
 * avec intent=louer et categorie=<slug>.
 * « haute » : grandes cartes de la section « De quel matos… » sur ordinateur.
 */
export function CarteCategorie({
  categorie: { slug, libelle, Icone },
  haute = false,
}: {
  categorie: CategorieIllustree;
  haute?: boolean;
}) {
  return (
    <li>
      <TallyLink
        intent="louer"
        params={{ categorie: slug }}
        // Sur mobile, l'icône passe au-dessus du libellé pour laisser toute la largeur au texte.
        className={`flex h-full flex-col items-start justify-center gap-2.5 rounded-lg border border-encre/70 p-3 text-[13px] leading-4 font-semibold text-encre transition-[background-color] hover:bg-white sm:flex-row sm:items-center sm:justify-start sm:gap-3.5 sm:px-4 ${
          haute ? "lg:min-h-[223px]" : "sm:min-h-[72px] lg:min-h-[87px]"
        }`}
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gris-vignette text-prune sm:size-10">
          <Icone aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 break-words">{libelle}</span>
      </TallyLink>
    </li>
  );
}
