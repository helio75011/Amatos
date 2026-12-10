"use client";

import Image from "next/image";
import { useState } from "react";
import { IMAGE_PAR_DEFAUT } from "@/data/annonces";

/** Photo d'une annonce, remplacée par l'image par défaut si elle manque ou ne se charge pas. */
export function AnnonceImage({ src, alt }: { src?: string; alt: string }) {
  const [source, setSource] = useState(src || IMAGE_PAR_DEFAUT);
  const estParDefaut = source === IMAGE_PAR_DEFAUT;

  return (
    <Image
      src={source}
      // L'image par défaut ne montre pas l'objet : elle est décorative.
      alt={estParDefaut ? "" : alt}
      fill
      sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
      className="object-cover"
      onError={() => setSource(IMAGE_PAR_DEFAUT)}
    />
  );
}
