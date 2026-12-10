/**
 * Annonces de la section « Disponible cette semaine ».
 *
 * Pour ajouter une annonce : copie un bloc { … }, change les valeurs, enregistre.
 * Pour en retirer une : supprime son bloc.
 */

export type Annonce = {
  /** Identifiant unique, sans espace ni accent. Il est envoyé à Tally (item=…). */
  id: string;
  titre: string;
  type: "Location" | "Vente";
  /** Prix en euros, par exemple 5 ou 4.5 */
  prix: number;
  /** « / jour » pour le matériel, « / semestre » pour les livres en location, rien pour une vente. */
  unite?: string;
  lieu: string;
  /**
   * Photo déposée dans public/annonces/, par exemple "/annonces/ma-camera.jpg".
   * Sans image, ou si le fichier est introuvable, l'image par défaut s'affiche.
   */
  image?: string;
};

/** Image affichée quand une annonce n'a pas de photo. */
export const IMAGE_PAR_DEFAUT = "/annonces/defaut.svg";

// TODO : remplacer par les vrais objets de l'équipe
export const annonces: Annonce[] = [
  {
    id: "ring-light-18",
    titre: "Ring light 18 pouces",
    type: "Location",
    prix: 5,
    unite: "/ jour",
    lieu: "Paris 11e",
    image: "/annonces/ring-light.svg",
  },
  {
    id: "sony-zv-e10",
    titre: "Caméra vlog Sony ZV-E10",
    type: "Location",
    prix: 30,
    unite: "/ jour",
    lieu: "Paris 13e",
    image: "/annonces/camera.svg",
  },
  {
    id: "micro-cravate",
    titre: "Micro-cravate sans fil",
    type: "Location",
    prix: 6,
    unite: "/ jour",
    lieu: "Saint-Denis",
    image: "/annonces/micro.svg",
  },
  {
    id: "tablette-graphique",
    titre: "Tablette graphique",
    type: "Location",
    prix: 10,
    unite: "/ jour",
    lieu: "Montreuil",
    image: "/annonces/tablette.svg",
  },
  {
    id: "code-civil-2026",
    titre: "Code civil 2026",
    type: "Vente",
    prix: 15,
    lieu: "Nanterre",
    image: "/annonces/code-civil.svg",
  },
  {
    id: "manuel-semiologie",
    titre: "Manuel de sémiologie",
    type: "Location",
    prix: 20,
    unite: "/ semestre",
    lieu: "Créteil",
    image: "/annonces/semiologie.svg",
  },
];
