import type { CadrageImage } from "./Photo";
import { Photo } from "./Photo";
import { TallyLink } from "./TallyLink";

// Largeur d'une carte : 332 px sur grand écran, un quart de la page sur ordinateur, une moitié sur mobile.
const TAILLES = "(min-width: 1488px) 332px, (min-width: 1024px) 23vw, 48vw";

type CarteMaterielProps = {
  libelle: string;
  image: string;
  /** Sans slug : tout le matériel (carte « En voir plus ») */
  slug?: string;
  cadrage?: CadrageImage;
  fond?: string;
};

/**
 * Grande carte photo de la section « De quel matos as-tu besoin… » :
 * ouvre le formulaire Tally avec intent=louer (et categorie=<slug>).
 * Au survol, la carte passe en noir, comme dans le prototype de la maquette.
 */
export function CarteMateriel({ libelle, image, slug, cadrage, fond = "" }: CarteMaterielProps) {
  return (
    <li>
      <TallyLink
        intent="louer"
        params={slug ? { categorie: slug } : undefined}
        className={`group relative flex aspect-[332/393] overflow-hidden rounded-xl p-3 transition-colors hover:bg-encre sm:p-5 ${fond}`}
      >
        <Photo
          src={image}
          cadrage={cadrage}
          sizes={TAILLES}
          className="transition-opacity group-hover:opacity-40"
        />
        <span
          className={`relative text-lg leading-[1.5] tracking-[-0.01em] text-encre transition-colors group-hover:text-white min-[375px]:text-xl sm:text-2xl xl:text-[30px] ${
            slug ? "font-bold" : "font-extrabold"
          }`}
        >
          {libelle}
          {!slug && <span className="sr-only">&nbsp;: tout le matériel</span>}
        </span>
      </TallyLink>
    </li>
  );
}
