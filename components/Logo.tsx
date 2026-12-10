import Link from "next/link";

/**
 * Logo « amatos* », lien vers l'accueil.
 *
 * TODO : provisoire, en texte. Le vrai logo de la maquette est un lettrage dessiné :
 * exporte-le de Figma en SVG dans public/logo.svg et remplace le contenu du lien par
 * <img src="/logo.svg" alt="" className="h-full w-auto" /> (le nom accessible reste dans le sr-only).
 */
export function Logo({ taille = "normale" }: { taille?: "normale" | "grande" }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-start leading-none font-extrabold tracking-[-0.04em] text-prune ${
        taille === "grande" ? "text-[34px]" : "text-[22px]"
      }`}
    >
      <span aria-hidden="true">
        amatos<span className="ml-px align-top text-[0.6em] leading-none">*</span>
      </span>
      <span className="sr-only">AMATOS – accueil</span>
    </Link>
  );
}
