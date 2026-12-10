import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Camera, Gift, ShieldCheck, Star, UserCheck } from "lucide-react";
import { AnnonceCard } from "@/components/AnnonceCard";
import { HeroIllustration } from "@/components/HeroIllustration";
import { TallyLink } from "@/components/TallyLink";
import {
  boutonPrincipal,
  boutonPrincipalInverse,
  boutonSecondaire,
  boutonSecondaireInverse,
} from "@/components/boutons";
import { annonces } from "@/data/annonces";
import { OFFRE_LANCEMENT } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const etapes = [
  {
    titre: "Cherche ou dépose une annonce",
    texte: "Trouve du matériel près de ton campus, ou propose le tien en 2 minutes.",
  },
  {
    titre: "Réserve en toute confiance",
    texte: "Prix à la journée, caution rendue au retour, état des lieux en photo.",
  },
  {
    titre: "Récupère et rends",
    texte: "En main propre ou en point relais, puis laisse un avis.",
  },
];

const garanties = [
  {
    Icone: ShieldCheck,
    titre: "Caution",
    texte: "Une caution protège le propriétaire et t’est rendue au retour du matériel.",
  },
  {
    Icone: Camera,
    titre: "État des lieux en photo",
    texte: "Des photos au départ et au retour pour constater l’état du matériel.",
  },
  {
    Icone: UserCheck,
    titre: "Profils étudiants vérifiés",
    texte: "Tu échanges uniquement avec des étudiants dont le profil a été vérifié.",
  },
  {
    Icone: Star,
    titre: "Avis après chaque location",
    texte: "Chacun note l’autre après la location, pour que tu saches à qui tu as affaire.",
  },
];

const conteneur = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

function EnTeteSection({
  id,
  surTitre,
  titre,
  children,
}: {
  id: string;
  surTitre: string;
  titre: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold tracking-wider text-vert-moyen uppercase">{surTitre}</p>
      <h2
        id={id}
        className="mt-2 text-3xl font-bold tracking-tight text-balance text-vert-fonce sm:text-4xl"
      >
        {titre}
      </h2>
      {children}
    </div>
  );
}

export default function Accueil() {
  return (
    <>
      {/* 1. En-tête */}
      <section
        aria-labelledby="titre-principal"
        className={`${conteneur} grid items-center gap-12 pt-6 pb-16 sm:pt-10 lg:grid-cols-[1.25fr_0.75fr] lg:pt-14 lg:pb-24`}
      >
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-carte px-3.5 py-1.5 text-sm font-medium text-vert-fonce">
            <span aria-hidden="true" className="size-2 rounded-full bg-vert-clair" />
            Projet en test · Île-de-France
          </p>
          <h1
            id="titre-principal"
            className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-vert-fonce sm:text-5xl lg:text-6xl"
          >
            Loue le matos de tes études au lieu de l’acheter
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-gris-vert">
            Caméras, tablettes graphiques, livres de médecine ou de droit… Loue, achète ou revends
            ton matériel d’études entre étudiants, près de chez toi.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <TallyLink intent="louer" className={boutonPrincipal}>
              Je veux louer ou acheter
            </TallyLink>
            <TallyLink intent="proposer" className={boutonSecondaire}>
              Je mets mon matériel en location
            </TallyLink>
          </div>
        </div>
        <HeroIllustration />
      </section>

      {/* 2. Disponible cette semaine (annonces : data/annonces.ts) */}
      <section
        id="annonces"
        aria-labelledby="titre-annonces"
        className={`${conteneur} pb-16 sm:pb-24`}
      >
        <EnTeteSection id="titre-annonces" surTitre="Annonces" titre="Disponible cette semaine">
          <p className="mt-3 text-lg text-gris-vert">
            Clique sur «&nbsp;Je réserve&nbsp;»&nbsp;: l’équipe te recontacte pour organiser la
            remise.
          </p>
        </EnTeteSection>
        <ul role="list" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {annonces.map((annonce) => (
            <AnnonceCard key={annonce.id} annonce={annonce} />
          ))}
        </ul>
      </section>

      {/* 3. Comment ça marche ? */}
      <section aria-labelledby="titre-etapes" className="bg-white">
        <div className={`${conteneur} py-16 sm:py-24`}>
          <EnTeteSection
            id="titre-etapes"
            surTitre="En 3 étapes"
            titre={<>Comment ça marche&nbsp;?</>}
          />
          <ol role="list" className="mt-10 grid gap-5 md:grid-cols-3">
            {etapes.map((etape, i) => (
              <li key={etape.titre} className="rounded-2xl bg-carte p-6">
                <span
                  aria-hidden="true"
                  className="flex size-10 items-center justify-center rounded-full bg-vert-fonce text-lg font-bold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-encre">
                  <span className="sr-only">Étape {i + 1} : </span>
                  {etape.titre}
                </h3>
                <p className="mt-2 text-gris-vert">{etape.texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Pourquoi c'est sûr */}
      <section aria-labelledby="titre-garanties" className={`${conteneur} py-16 sm:py-24`}>
        <EnTeteSection id="titre-garanties" surTitre="Confiance" titre="Pourquoi c’est sûr" />
        <ul role="list" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {garanties.map(({ Icone, titre, texte }) => (
            <li key={titre} className="rounded-2xl bg-carte p-6">
              <span className="flex size-12 items-center justify-center rounded-xl bg-white text-vert-fonce">
                <Icone aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-encre">{titre}</h3>
              <p className="mt-2 text-gris-vert">{texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Appel final */}
      <section aria-labelledby="titre-appel" className="sur-fond-fonce bg-vert-fonce text-white">
        <div className={`${conteneur} py-16 text-center sm:py-24`}>
          <h2
            id="titre-appel"
            className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Du matériel qui dort dans un placard&nbsp;?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-pretty text-vert-pale">
            Mets-le en location et rentabilise-le, ou trouve ce qu’il te faut pour ce semestre.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <TallyLink intent="louer" className={boutonPrincipalInverse}>
              Je veux louer ou acheter
            </TallyLink>
            <TallyLink intent="proposer" className={boutonSecondaireInverse}>
              Je mets mon matériel en location
            </TallyLink>
          </div>
          {OFFRE_LANCEMENT && (
            <p className="mx-auto mt-8 flex w-fit max-w-xl items-start gap-2 rounded-xl bg-white/10 px-4 py-3 text-left font-medium sm:items-center">
              <Gift aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-vert-clair sm:mt-0" />
              {OFFRE_LANCEMENT}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
