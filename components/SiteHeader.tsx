import Link from "next/link";
import { CircleHelp } from "lucide-react";
import { specialitesMenu } from "@/data/categories";
import { Logo } from "./Logo";
import { RechercheTally } from "./RechercheTally";
import { TallyLink } from "./TallyLink";
import { boutonPrune, conteneur } from "./styles";

export function SiteHeader() {
  return (
    <header className="border-b border-ligne">
      <div
        className={`${conteneur} flex flex-wrap items-center gap-x-3 gap-y-3 pt-4 pb-1 lg:grid lg:grid-cols-[216px_220px_1fr] lg:justify-items-start lg:gap-0 lg:pt-[18px] lg:pb-[14px]`}
      >
        <Logo />
        <RechercheTally className="order-last w-full lg:order-none" />
        <div className="ml-auto flex items-center gap-1 sm:gap-3 lg:gap-[18px] lg:justify-self-end">
          <TallyLink
            intent="proposer"
            className={`${boutonPrune} h-10 px-3.5 text-[11px] min-[380px]:px-5 min-[380px]:text-xs lg:h-8 lg:px-[18px] lg:text-[11px]`}
          >
            Déposer une annonce
          </TallyLink>
          <Link
            href="/#comment-ca-marche"
            className="flex size-10 items-center justify-center rounded-full text-encre hover:text-prune lg:size-8"
          >
            <CircleHelp aria-hidden="true" className="size-5" strokeWidth={1.75} />
            <span className="sr-only">Comment ça marche&nbsp;?</span>
          </Link>
        </div>
      </div>

      {/* Spécialités : défilement horizontal sur mobile, réparties sur toute la largeur sur ordinateur.
          « relative » garde les textes masqués (sr-only) à l'intérieur de la zone qui défile. */}
      <nav aria-label="Spécialités" className={conteneur}>
        <ul
          role="list"
          className="relative -mx-4 flex gap-x-6 overflow-x-auto px-4 py-1.5 sm:-mx-6 sm:px-6 lg:mx-0 lg:justify-between lg:overflow-visible lg:px-0 lg:py-0"
        >
          {specialitesMenu.map(({ slug, libelle }) => (
            <li key={slug} className="shrink-0">
              <TallyLink
                intent="louer"
                params={{ categorie: slug }}
                className="inline-block py-2.5 text-xs leading-5 font-medium text-encre/85 hover:text-prune"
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
