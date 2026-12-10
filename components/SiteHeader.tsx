import { Img } from "./Img";
import Link from "next/link";
import { specialitesMenu } from "@/data/categories";
import { Logo } from "./Logo";
import { RechercheTally } from "./RechercheTally";
import { TallyLink } from "./TallyLink";
import { boutonPrune, conteneur } from "./styles";

export function SiteHeader() {
  return (
    <header className="border-b border-gris-90">
      {/* Ordinateur : logo, recherche, puis le bouton et l'aide à droite.
          Mobile : la recherche passe sur sa propre ligne. */}
      <div
        className={`${conteneur} flex flex-wrap items-center gap-x-1 gap-y-3 pt-4 pb-2 sm:gap-x-2 lg:min-h-20 lg:flex-nowrap lg:gap-x-0 lg:py-[18px]`}
      >
        <Logo />
        <RechercheTally className="order-last w-full lg:order-none lg:ml-[179px] lg:w-[289px]" />
        <div className="ml-auto flex items-center gap-1 sm:gap-2 lg:gap-[21px]">
          <TallyLink
            intent="proposer"
            className={`${boutonPrune} min-h-10 px-4 text-[13px] sm:min-h-11 sm:px-[23px] sm:text-sm`}
          >
            {/* Un seul bloc de texte : sinon le bouton (flex) supprime l'espace avant « une annonce » */}
            <span>
              Déposer<span className="max-[399px]:sr-only"> une annonce</span>
            </span>
          </TallyLink>
          {/* Zone cliquable de 44 px autour de l'icône de 22 px.
              Grand écran : l'icône dépasse de 50 px à droite du contenu, comme sur la maquette. */}
          <Link
            href="/#comment-ca-marche"
            className="-mr-2.5 grid size-11 shrink-0 place-items-center rounded-full lg:-mr-[11px] min-[100rem]:-mr-[61px]"
          >
            <Img src="/icones/aide.svg" alt="" width={22} height={22} />
            <span className="sr-only">Comment ça marche&nbsp;?</span>
          </Link>
        </div>
      </div>

      {/* Spécialités : défilement horizontal sur mobile, sur toute la largeur sur ordinateur.
          « relative » garde les textes masqués (sr-only) à l'intérieur de la zone qui défile. */}
      <nav aria-label="Spécialités">
        <ul
          role="list"
          className={`${conteneur} relative flex gap-x-6 overflow-x-auto lg:h-[55px] lg:items-center lg:justify-between lg:overflow-visible min-[93rem]:justify-center min-[93rem]:gap-x-[70px]`}
        >
          {specialitesMenu.map(({ slug, libelle }) => (
            <li key={slug} className="shrink-0">
              <TallyLink
                intent="louer"
                params={{ categorie: slug }}
                className="inline-block border-b border-transparent py-2.5 text-[15px] leading-[1.5] text-encre transition-[border-color] hover:border-encre"
              >
                {libelle}
              </TallyLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
