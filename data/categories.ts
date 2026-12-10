/**
 * Catégories et spécialités affichées sur la page.
 *
 * Chaque lien ouvre le formulaire Tally avec intent=louer et categorie=<slug> :
 * les réponses indiquent ce que les visiteurs cherchent.
 * Le slug doit rester sans espace ni accent.
 */
import {
  BookOpen,
  Brush,
  BriefcaseBusiness,
  Building2,
  Calculator,
  Camera,
  Clapperboard,
  DraftingCompass,
  Feather,
  HeartPulse,
  Landmark,
  Laptop,
  Lightbulb,
  Mic,
  Palette,
  PenTool,
  Scale,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export type Categorie = { slug: string; libelle: string };
export type CategorieIllustree = Categorie & { Icone: LucideIcon };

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

// TODO : à valider par l'équipe (la maquette répétait les spécialités dans cette section)
/** Section « De quel matos as-tu besoin pour ce semestre ? » */
export const typesDeMateriel: CategorieIllustree[] = [
  { slug: "livres", libelle: "Livres et manuels", Icone: BookOpen },
  { slug: "tablettes-graphiques", libelle: "Tablettes graphiques", Icone: PenTool },
  { slug: "photo-video", libelle: "Photo et vidéo", Icone: Camera },
  { slug: "son", libelle: "Micros et son", Icone: Mic },
  { slug: "eclairage", libelle: "Éclairage", Icone: Lightbulb },
  { slug: "materiel-art", libelle: "Matériel d’art", Icone: Palette },
  { slug: "dessin-technique", libelle: "Dessin technique", Icone: DraftingCompass },
  { slug: "materiel-medical", libelle: "Matériel médical", Icone: Stethoscope },
  { slug: "calculatrices", libelle: "Calculatrices", Icone: Calculator },
  { slug: "informatique", libelle: "Informatique", Icone: Laptop },
];

/** Section « Explore par spécialité » */
export const specialites: CategorieIllustree[] = [
  { slug: "arts", libelle: "Arts", Icone: Brush },
  { slug: "audiovisuel", libelle: "Audiovisuel", Icone: Clapperboard },
  { slug: "sciences-politiques", libelle: "Sciences politiques", Icone: Landmark },
  { slug: "gestion", libelle: "Gestion", Icone: BriefcaseBusiness },
  { slug: "droit", libelle: "Droit", Icone: Scale },
  { slug: "medecine", libelle: "Médecine", Icone: HeartPulse },
  { slug: "architecture", libelle: "Architecture", Icone: Building2 },
  { slug: "litterature", libelle: "Littérature", Icone: Feather },
];
