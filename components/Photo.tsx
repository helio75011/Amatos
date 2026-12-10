import { Img } from "./Img";

/**
 * Position et taille de l'image dans son cadre, en % du cadre (valeurs reprises de la maquette Figma).
 * gauche / haut : position du coin haut-gauche de l'image.
 */
export type Recadrage = {
  gauche: number;
  haut: number;
  largeur: number;
  hauteur: number;
  /** Image retournée horizontalement */
  miroir?: boolean;
  /** Rotation en degrés, dans le sens des aiguilles d'une montre, autour du coin haut-gauche de l'image */
  rotation?: number;
};

/**
 * - "couvrir" (par défaut) : l'image remplit le cadre, quitte à couper les bords ;
 * - "contenir" : l'image entière, centrée dans le cadre ;
 * - un Recadrage : la position exacte de la maquette.
 */
export type CadrageImage = "couvrir" | "contenir" | Recadrage;

type PhotoProps = {
  src: string;
  alt?: string;
  cadrage?: CadrageImage;
  /** Largeur d'affichage du cadre, au format de l'attribut HTML « sizes » */
  sizes: string;
  className?: string;
};

// Une image recadrée est plus large que son cadre : on agrandit d'autant les largeurs annoncées.
function agrandir(sizes: string, facteur: number) {
  if (facteur <= 1) return sizes;
  return sizes
    .split(",")
    .map((taille) =>
      taille
        .trim()
        .replace(/(\d+(?:\.\d+)?)(px|vw)$/, (_, n, unite) => `${Math.ceil(Number(n) * facteur)}${unite}`),
    )
    .join(", ");
}

/** Image qui remplit son cadre. Le cadre doit être positionné (relative) et couper ce qui dépasse. */
export function Photo({ src, alt = "", cadrage = "couvrir", sizes, className = "" }: PhotoProps) {
  if (typeof cadrage === "object") {
    return (
      <span
        className={`absolute ${className}`}
        style={{
          left: `${cadrage.gauche}%`,
          top: `${cadrage.haut}%`,
          width: `${cadrage.largeur}%`,
          height: `${cadrage.hauteur}%`,
          transform: cadrage.rotation ? `rotate(${cadrage.rotation}deg)` : undefined,
          transformOrigin: cadrage.rotation ? "0 0" : undefined,
        }}
      >
        <Img
          src={src}
          alt={alt}
          fill
          sizes={agrandir(sizes, cadrage.largeur / 100)}
          className={cadrage.miroir ? "-scale-x-100" : undefined}
        />
      </span>
    );
  }

  return (
    <Img
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={`${cadrage === "contenir" ? "object-contain" : "object-cover"} ${className}`}
    />
  );
}
