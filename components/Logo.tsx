import { Img } from "./Img";
import Link from "next/link";

/** Logo « amatos* » de l'en-tête (export de la maquette), lien vers l'accueil. */
export function Logo() {
  return (
    <Link href="/" className="shrink-0">
      <Img
        src="/logo.png"
        alt="AMATOS – accueil"
        width={112}
        height={32}
        loading="eager"
        className="h-8 w-28 object-cover"
      />
    </Link>
  );
}
