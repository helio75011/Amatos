/** Réglages faciles à modifier, utilisés sur plusieurs pages. */

// TODO : mettre l'adresse e-mail de l'équipe (pages /donnees et /mentions-legales, lien « Contact »)
export const EMAIL_EQUIPE = "[e-mail de l'équipe]";

// TODO : coller les liens des comptes de l'équipe. Un réseau sans lien n'est pas affiché
// dans le pied de page (et la colonne « Réseaux » disparaît si aucun n'est rempli).
export const RESEAUX = {
  instagram: "", // ex. "https://www.instagram.com/amatos.app"
  tiktok: "", // ex. "https://www.tiktok.com/@amatos"
  whatsapp: "", // ex. lien d'invitation d'une communauté WhatsApp
  discord: "", // ex. "https://discord.gg/xxxx"
};

// TODO : photo de l'en-tête (facultatif). Dépose-la dans public/, par exemple
// public/accueil.jpg, et écris "/accueil.jpg". Vide : une illustration s'affiche.
export const IMAGE_ACCUEIL = "";

/** Vrai si EMAIL_EQUIPE contient une vraie adresse. */
export const emailRenseigne = EMAIL_EQUIPE.includes("@");
