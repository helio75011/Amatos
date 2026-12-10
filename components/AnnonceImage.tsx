"use client";

import { useCallback, useState, type ReactNode } from "react";

/**
 * Photo d'une annonce, remplacée par l'image de secours si elle manque ou ne se charge pas.
 * Les deux images sont préparées côté serveur (voir AnnonceCard) : ce composant ne fait que
 * choisir laquelle afficher, sans envoyer de code d'image au navigateur.
 */
export function AnnonceImage({ photo, secours }: { photo: ReactNode; secours: ReactNode }) {
  const [echec, setEchec] = useState(!photo);

  const surveiller = useCallback((enveloppe: HTMLSpanElement | null) => {
    if (!enveloppe) return;
    // La photo a pu échouer avant le chargement du JavaScript : l'événement est alors déjà passé.
    // Une image terminée mais sans dimensions est en erreur.
    const img = enveloppe.querySelector("img");
    if (img && img.complete && img.naturalWidth === 0) {
      setEchec(true);
      return;
    }
    // L'événement « error » d'une image ne remonte pas vers ses parents, mais il les traverse
    // avant de l'atteindre (phase de capture) : on l'écoute sur l'enveloppe.
    const surErreur = () => setEchec(true);
    enveloppe.addEventListener("error", surErreur, true);
    return () => enveloppe.removeEventListener("error", surErreur, true);
  }, []);

  if (echec) return secours;
  return (
    <span ref={surveiller} className="contents">
      {photo}
    </span>
  );
}
