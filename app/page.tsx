import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AnnonceCard } from "@/components/AnnonceCard";
import { CarteCategorie } from "@/components/CarteCategorie";
import { HeroVisuel } from "@/components/HeroVisuel";
import { TallyLink } from "@/components/TallyLink";
import { boutonBlanc, conteneur, lienVoirTout } from "@/components/styles";
import { annonces } from "@/data/annonces";
import { specialites, typesDeMateriel } from "@/data/categories";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const etapes = [
  {
    titre: "Recherche ou dépose une annonce",
    lignes: ["Crée une annonce en 2 minutes", "ou filtre par spécialité."],
  },
  {
    titre: "Échange",
    lignes: ["Contacte la personne,", "choisis ton mode de livraison", "ou remise en main propre."],
  },
  {
    titre: "Vends ou loue",
    lignes: ["Achète ou loue le matériel", "dont tu as besoin, sans intermédiaire."],
  },
];

const modesDeRetrait = [
  { libelle: "chez toi", fond: "bg-panneau-clair" },
  { libelle: "dans des lockers", fond: "bg-panneau-blanc" },
  { libelle: "remise en mains propres", fond: "bg-panneau-fonce" },
];

const titreSection = "text-xl leading-7 font-extrabold text-encre lg:text-[22px]";

function EnTeteSection({
  id,
  titre,
  voirTout,
}: {
  id: string;
  titre: ReactNode;
  voirTout?: ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <h2 id={id} className={titreSection}>
        {titre}
      </h2>
      {voirTout && <div className="shrink-0">{voirTout}</div>}
    </div>
  );
}

function VoirTout({ libelle, precision }: { libelle: string; precision: string }) {
  return (
    <TallyLink intent="louer" className={lienVoirTout}>
      {libelle}
      <span className="sr-only"> : {precision}</span>
    </TallyLink>
  );
}

export default function Accueil() {
  return (
    <>
      {/* En-tête de page */}
      <section
        aria-labelledby="titre-principal"
        className={`${conteneur} grid items-center gap-10 pt-10 pb-16 lg:grid-cols-[1fr_522px] lg:gap-9 lg:pt-9 lg:pb-26`}
      >
        <div>
          <h1
            id="titre-principal"
            className="text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-encre sm:text-[42px]"
          >
            Besoin de <br />
            matériel d’études&nbsp;?
          </h1>
          <p className="mt-4 text-[14.5px] leading-5 text-gris-texte">
            Achetez ou louez livres et matériel d’études.
            <br className="hidden sm:inline" /> Vendez ou louez ce que vous n’utilisez plus.
          </p>
          <div className="mt-4 inline-flex max-w-full rounded-full border border-prune p-0.5">
            <TallyLink
              intent="louer"
              params={{ profil: "etudiant" }}
              className="flex min-h-9 items-center rounded-full bg-prune px-3.5 text-xs font-semibold text-white transition-[background-color] hover:bg-prune-fonce lg:min-h-[27px] lg:text-[11px]"
            >
              Je suis étudiant
            </TallyLink>
            <TallyLink
              intent="proposer"
              params={{ profil: "non-etudiant" }}
              className="flex min-h-9 items-center rounded-full px-3.5 text-xs font-semibold text-encre transition-[background-color] hover:bg-prune/10 lg:min-h-[27px] lg:text-[11px]"
            >
              Je ne suis pas étudiant
            </TallyLink>
          </div>
        </div>
        <HeroVisuel />
      </section>

      {/* Types de matériel (data/categories.ts) */}
      <section aria-labelledby="titre-materiel" className={`${conteneur} pb-12`}>
        <EnTeteSection
          id="titre-materiel"
          titre={<>De quel matos as-tu besoin pour ce semestre&nbsp;?</>}
          voirTout={<VoirTout libelle="Voir tout" precision="tout le matériel" />}
        />
        <ul
          role="list"
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-[19px]"
        >
          {typesDeMateriel.map((categorie) => (
            <CarteCategorie key={categorie.slug} categorie={categorie} haute />
          ))}
        </ul>
      </section>

      {/* Annonces (data/annonces.ts) */}
      <section
        id="annonces"
        aria-labelledby="titre-annonces"
        className={`${conteneur} pb-[60px]`}
      >
        <EnTeteSection
          id="titre-annonces"
          titre="Annonces récentes"
          voirTout={<VoirTout libelle="Tout voir" precision="toutes les annonces" />}
        />
        <ul
          role="list"
          className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6"
        >
          {annonces.map((annonce) => (
            <AnnonceCard key={annonce.id} annonce={annonce} />
          ))}
        </ul>
      </section>

      {/* Comment ça marche ? */}
      <section id="comment-ca-marche" aria-labelledby="titre-etapes" className="bg-gris-bande">
        <div className={`${conteneur} py-12`}>
          <h2 id="titre-etapes" className={titreSection}>
            Comment ça marche&nbsp;?
          </h2>
          <ol role="list" className="mt-6 grid gap-8 md:grid-cols-3 md:gap-9">
            {etapes.map(({ titre, lignes }, i) => (
              <li key={titre}>
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full bg-prune text-[13px] font-semibold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[15px] leading-5 font-bold text-encre">
                  <span className="sr-only">Étape {i + 1}&nbsp;: </span>
                  {titre}
                </h3>
                <p className="mt-1.5 text-xs leading-[17px] text-gris-texte">
                  {lignes.map((ligne, j) => (
                    <span key={j}>
                      {j > 0 && <br />}
                      {ligne}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Spécialités (data/categories.ts) */}
      <section
        id="specialites"
        aria-labelledby="titre-specialites"
        className={`${conteneur} py-12`}
      >
        <EnTeteSection
          id="titre-specialites"
          titre="Explore par spécialité"
          voirTout={<VoirTout libelle="Voir tout" precision="toutes les spécialités" />}
        />
        <ul role="list" className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {specialites.map((categorie) => (
            <CarteCategorie key={categorie.slug} categorie={categorie} />
          ))}
        </ul>
      </section>

      {/* Modes de retrait */}
      <section aria-labelledby="titre-retrait" className="bg-white pt-12">
        <div className={conteneur}>
          <h2 id="titre-retrait" className={titreSection}>
            Récupère près de chez toi le matos dont tu as besoin
          </h2>
        </div>
        <ul role="list" className="mt-5 grid sm:grid-cols-3">
          {modesDeRetrait.map(({ libelle, fond }) => (
            <li
              key={libelle}
              className={`flex h-40 items-center justify-center px-4 sm:h-[220px] lg:h-[279px] ${fond}`}
            >
              <span className="bg-jaune px-4 py-1.5 text-center text-xl leading-8 font-medium text-encre lg:text-2xl">
                {libelle}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Bandeau final */}
      <section
        aria-labelledby="titre-appel"
        className="sur-fond-fonce mt-16 bg-black text-white lg:mt-[94px]"
      >
        <div
          className={`${conteneur} flex flex-col items-start gap-6 py-12 lg:grid lg:grid-cols-[718px_auto] lg:items-center lg:gap-0 lg:pt-[54px] lg:pb-[42px]`}
        >
          <div>
            <h2 id="titre-appel" className="text-xl leading-8 font-extrabold lg:text-2xl">
              Du matériel qui dort dans un placard&nbsp;?
            </h2>
            <p className="mt-2 text-xs leading-5 text-[#bdbdbd]">
              Dépose une annonce pour le vendre ou le louer.
            </p>
          </div>
          <TallyLink
            intent="proposer"
            className={`${boutonBlanc} min-h-[42px] text-xs lg:justify-self-start`}
          >
            Déposer une annonce
          </TallyLink>
        </div>
      </section>
    </>
  );
}
