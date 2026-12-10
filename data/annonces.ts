/**
 * Annonces de la section « Annonces récentes ».
 *
 * Pour ajouter une annonce : copie un bloc { … }, change les valeurs, enregistre.
 * Pour en retirer une : supprime son bloc. La grille en affiche 4 par ligne sur ordinateur.
 */
import type { CadrageImage } from "@/components/Photo";

export type Annonce = {
  /** Identifiant unique, sans espace ni accent. Il est envoyé à Tally (item=…). */
  id: string;
  titre: string;
  type: "Location" | "Vente";
  /** Prix en euros, par exemple 5 ou 4.5 */
  prix: number;
  /** « / mois », « / jour », « / semestre »… pour une location, rien pour une vente. */
  unite?: string;
  /** Ville ou quartier */
  lieu: string;
  /** Niveau d'études concerné, affiché après le lieu : « Licence 2 », « Tous niveaux »… */
  niveau?: string;
  /**
   * Photo déposée dans public/annonces/, par exemple "/annonces/ma-camera.jpg".
   * Sans image, ou si le fichier est introuvable, l'image par défaut s'affiche.
   */
  image?: string;
  /** "contenir" pour montrer toute la photo (objet détouré, photo en hauteur…) */
  cadrage?: CadrageImage;
};

/** Image affichée quand une annonce n'a pas de photo. */
export const IMAGE_PAR_DEFAUT = "/annonces/defaut.svg";

// TODO : remplacer par les vrais objets de l'équipe (ici, les exemples et les photos de la maquette)
export const annonces: Annonce[] = [
  {
    id: "manuel-histoire-art",
    titre: "Manuel d’histoire de l’art",
    type: "Vente",
    prix: 18,
    lieu: "Paris",
    niveau: "Licence 2",
    image: "/annonces/manuel-histoire-art.jpg",
    cadrage: { gauche: -2.83, haut: -6.22, largeur: 100, hauteur: 123.37 },
  },
  {
    id: "tablette-graphique-a4",
    titre: "Tablette graphique A4",
    type: "Location",
    prix: 12,
    unite: "/ mois",
    lieu: "Lyon",
    niveau: "Master 1",
    image: "/annonces/tablette-graphique.png",
    cadrage: "contenir",
  },
  {
    id: "kit-peinture",
    titre: "Kit de peinture complet",
    type: "Vente",
    prix: 9,
    lieu: "Lille",
    niveau: "Licence 1",
    image: "/annonces/kit-peinture.png",
  },
  {
    id: "carton-dessin-a2",
    titre: "Carton à dessin A2",
    type: "Vente",
    prix: 25,
    lieu: "Bordeaux",
    niveau: "Tous niveaux",
    image: "/annonces/carton-dessin.png",
  },
  {
    id: "micro-cravate",
    titre: "Micro Cravate sans fil",
    type: "Vente",
    prix: 10,
    lieu: "Nantes",
    niveau: "Licence 3",
    image: "/annonces/micro-cravate.jpg",
  },
  {
    id: "referentiel-pediatrie",
    titre: "Référentiel du Collège - Pédiatrie",
    type: "Vente",
    prix: 11,
    lieu: "Paris",
    niveau: "Licence 1",
    image: "/annonces/referentiel-pediatrie.jpg",
    cadrage: "contenir",
  },
  {
    id: "dalloz-crfpa",
    titre: "Dalloz Spécial CRFPA",
    type: "Vente",
    prix: 20,
    lieu: "Bordeaux",
    niveau: "Master 1",
    image: "/annonces/dalloz-crfpa.jpg",
    cadrage: "contenir",
  },
  {
    id: "camera-fx5",
    titre: "Caméra FX5 cinéma",
    type: "Location",
    prix: 114,
    unite: "/ mois",
    lieu: "Strasbourg",
    niveau: "Master 2",
    image: "/annonces/camera-cinema.png",
  },
];
