/**
 * Catégories et spécialités affichées sur la page.
 *
 * Chaque lien ouvre le formulaire Tally avec intent=louer et categorie=<slug> :
 * les réponses indiquent ce que les visiteurs cherchent.
 * Le slug doit rester sans espace ni accent.
 */
import type { CadrageImage } from "@/components/Photo";

export type Categorie = { slug: string; libelle: string };

export type CategoriePhoto = Categorie & {
  /** Photo déposée dans public/, par exemple "/categories/arts.jpg" */
  image: string;
  /** Cadrage de la photo dans la carte (par défaut, elle remplit la carte) */
  cadrage?: CadrageImage;
  /** Couleur de fond sous la photo (classe Tailwind), si elle ne couvre pas toute la carte */
  fond?: string;
};

/** Barre de navigation sous l'en-tête (libellés en minuscules, comme sur la maquette). */
export const specialitesMenu: Categorie[] = [
  { slug: "audiovisuel", libelle: "audiovisuel" },
  { slug: "arts", libelle: "arts" },
  { slug: "architecture", libelle: "architecture" },
  { slug: "sciences", libelle: "sciences" },
  { slug: "medecine", libelle: "médecine" },
  { slug: "pharmaceutique", libelle: "pharmaceutique" },
  { slug: "droit", libelle: "droit" },
  { slug: "economie", libelle: "économie" },
  { slug: "gestion", libelle: "gestion" },
  { slug: "litterature", libelle: "littérature" },
  { slug: "langues", libelle: "langues" },
];

/**
 * Section « De quel matos as-tu besoin pour ce semestre ? » : grandes cartes photo.
 * La carte « En voir plus » (tout le matériel) est ajoutée à la fin de la grille.
 */
export const materiels: CategoriePhoto[] = [
  { slug: "arts", libelle: "Arts", image: "/categories/arts.jpg" },
  {
    slug: "gestion",
    libelle: "Gestion",
    image: "/categories/gestion.jpg",
    cadrage: { gauche: 13.95, haut: -26.43, largeur: 146.4, hauteur: 123.68, rotation: 20.26 },
  },
  {
    slug: "medecine",
    libelle: "Médecine",
    image: "/categories/medecine.jpg",
    cadrage: { gauche: -53.16, haut: 0.07, largeur: 177.12, hauteur: 100.07, miroir: true },
  },
  { slug: "litterature", libelle: "Littérature", image: "/categories/litterature.png" },
  {
    slug: "informatique",
    libelle: "Informatique",
    image: "/categories/informatique.png",
    cadrage: { gauche: 0.57, haut: -0.12, largeur: 98.89, hauteur: 139.24 },
  },
  {
    slug: "livres",
    libelle: "Livre",
    image: "/categories/livres.png",
    cadrage: { gauche: -23.41, haut: -3.44, largeur: 146.69, hauteur: 206.53 },
  },
  {
    slug: "droit",
    libelle: "Droit",
    image: "/categories/droit.png",
    fond: "bg-[#e2e0dd]",
    cadrage: { gauche: 5.03, haut: -7.14, largeur: 127.23, hauteur: 179.13, rotation: 12 },
  },
];

/** Image de la dernière carte, « En voir plus » */
export const IMAGE_VOIR_PLUS = "/categories/voir-plus.png";

/** Section « Explore par spécialité » */
export const specialites: CategoriePhoto[] = [
  { slug: "arts", libelle: "Arts", image: "/specialites/arts.jpg" },
  { slug: "audiovisuel", libelle: "Audiovisuel", image: "/specialites/audiovisuel.jpg" },
  {
    slug: "sciences-politiques",
    libelle: "Sciences politiques",
    image: "/specialites/sciences-politiques.jpg",
  },
  { slug: "gestion", libelle: "Gestion", image: "/specialites/gestion.jpg" },
  { slug: "droit", libelle: "Droit", image: "/specialites/droit.jpg" },
  { slug: "medecine", libelle: "Médecine", image: "/specialites/medecine.jpg" },
  { slug: "architecture", libelle: "Architecture", image: "/specialites/architecture.jpg" },
  { slug: "litterature", libelle: "Littérature", image: "/specialites/litterature.jpg" },
];
