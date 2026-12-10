import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Img } from "@/components/Img";
import { AnnonceCard } from "@/components/AnnonceCard";
import { CarteMateriel } from "@/components/CarteMateriel";
import { CarteSpecialite } from "@/components/CarteSpecialite";
import { Photo } from "@/components/Photo";
import { TallyLink } from "@/components/TallyLink";
import { boutonBlanc, conteneur, lienVoirTout, titreSection } from "@/components/styles";
import { annonces } from "@/data/annonces";
import { IMAGE_VOIR_PLUS, materiels, specialites } from "@/data/categories";
import { IMAGE_ACCUEIL } from "@/data/site";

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

// Les photos remplissent leur cadre ; « position » indique la partie de la photo à garder visible.
const modesDeRetrait: { libelle: string; fond: string; image: string; position?: string }[] = [
  { libelle: "chez toi", fond: "bg-jaune", image: "/retrait/chez-toi.jpg" },
  {
    libelle: "dans des lockers",
    fond: "bg-olive",
    image: "/retrait/lockers.jpg",
    // Bas de la photo (le bus), comme sur la maquette
    position: "object-[50%_80%]",
  },
  { libelle: "remise en mains propres", fond: "bg-lilas", image: "/retrait/mains-propres.jpg" },
];

function EnTeteSection({
  id,
  titre,
  voirTout,
}: {
  id: string;
  titre: ReactNode;
  voirTout: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <h2 id={id} className={titreSection}>
        {titre}
      </h2>
      {voirTout}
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
        className={`${conteneur} grid items-center gap-8 pt-8 pb-12 lg:grid-cols-2 lg:gap-12 lg:pt-12 lg:pb-[72px]`}
      >
        <div>
          <h1
            id="titre-principal"
            className="font-titre text-[28px] leading-[1.15] font-semibold tracking-[-0.01em] text-encre font-stretch-expanded min-[375px]:text-[32px] min-[420px]:text-4xl sm:text-[44px] xl:text-[54px]"
          >
            Besoin de <br />
            matériel d’études&nbsp;?
          </h1>
          <p className="mt-6 text-base leading-[1.5] text-texte-secondaire sm:text-lg">
            Achetez ou louez livres et matériel d’études.
            <br className="hidden sm:inline" /> Vendez ou louez ce que vous n’utilisez plus.
          </p>
          <div className="mt-6 inline-flex max-w-full rounded-full bg-white p-0.5">
            <TallyLink
              intent="louer"
              params={{ profil: "etudiant" }}
              className="flex items-center rounded-full bg-prune px-4 py-2.5 text-sm leading-[1.5] font-semibold text-white decoration-from-font hover:underline sm:px-5"
            >
              Je suis étudiant
            </TallyLink>
            <TallyLink
              intent="proposer"
              params={{ profil: "non-etudiant" }}
              className="flex items-center rounded-full px-4 py-2.5 text-sm leading-[1.5] font-semibold text-encre decoration-from-font hover:underline sm:px-5"
            >
              Je ne suis pas étudiant
            </TallyLink>
          </div>
        </div>

        {/* Photo de la maquette, marquée « à remplacer » : voir data/site.ts */}
        <div className="relative aspect-[576/391.67] overflow-hidden rounded-xl bg-gris-90">
          <Img
            src={IMAGE_ACCUEIL}
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1488px) 696px, (min-width: 1024px) 47vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Matériel (data/categories.ts) */}
      <section aria-labelledby="titre-materiel" className={`${conteneur} pt-6 pb-16 lg:pt-[57px] lg:pb-[83px]`}>
        <EnTeteSection
          id="titre-materiel"
          titre={<>De quel matos as-tu besoin pour ce semestre&nbsp;?</>}
          voirTout={<VoirTout libelle="Voir tout" precision="tout le matériel" />}
        />
        <ul role="list" className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:mt-12 lg:grid-cols-4 lg:px-5">
          {materiels.map((categorie) => (
            <CarteMateriel key={categorie.slug} {...categorie} />
          ))}
          <CarteMateriel libelle="En voir plus" image={IMAGE_VOIR_PLUS} />
        </ul>
      </section>

      {/* Annonces (data/annonces.ts) */}
      <section
        id="annonces"
        aria-labelledby="titre-annonces"
        className={`${conteneur} pb-16 lg:pt-[55px] lg:pb-[69px]`}
      >
        <EnTeteSection
          id="titre-annonces"
          titre="Annonces récentes"
          voirTout={<VoirTout libelle="Tout voir" precision="toutes les annonces" />}
        />
        <ul
          role="list"
          className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:mt-[30px] lg:grid-cols-4 lg:gap-x-6 lg:gap-y-[29px]"
        >
          {annonces.map((annonce) => (
            <AnnonceCard key={annonce.id} annonce={annonce} />
          ))}
        </ul>
      </section>

      {/* Comment ça marche ? */}
      <section id="comment-ca-marche" aria-labelledby="titre-etapes" className="bg-gris-96">
        <div className={`${conteneur} py-12 lg:py-16`}>
          <h2 id="titre-etapes" className={titreSection}>
            Comment ça marche&nbsp;?
          </h2>
          <ol role="list" className="mt-8 grid gap-10 md:grid-cols-3 md:gap-12">
            {etapes.map(({ titre, lignes }, i) => (
              <li key={titre}>
                <span
                  aria-hidden="true"
                  className="flex size-12 items-center justify-center rounded-full bg-prune text-xl leading-[1.5] font-semibold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl leading-[1.5] font-semibold text-encre">
                  <span className="sr-only">Étape {i + 1}&nbsp;: </span>
                  {titre}
                </h3>
                <p className="mt-2 text-base leading-[1.5] text-encre">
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
        className={`${conteneur} pt-12 pb-16 lg:pt-[51px]`}
      >
        <EnTeteSection
          id="titre-specialites"
          titre="Explore par spécialité"
          voirTout={<VoirTout libelle="Voir tout" precision="toutes les spécialités" />}
        />
        <ul role="list" className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:mt-[34px] lg:grid-cols-4">
          {specialites.map((categorie) => (
            <CarteSpecialite key={categorie.slug} categorie={categorie} />
          ))}
        </ul>
      </section>

      {/* Modes de retrait */}
      <section aria-labelledby="titre-retrait" className="bg-white">
        <div className={`${conteneur} pt-12 pb-6 lg:pt-16`}>
          <h2 id="titre-retrait" className={titreSection}>
            Récupère près de chez toi le matos dont tu as besoin
          </h2>
        </div>
        <ul role="list" className="grid gap-4 px-4 pt-2.5 sm:px-6 lg:grid-cols-3 lg:gap-[45px] lg:px-[21px]">
          {modesDeRetrait.map(({ libelle, fond, image, position = "" }) => (
            <li
              key={libelle}
              className="relative flex h-48 items-center justify-center overflow-hidden px-4 sm:h-60 lg:aspect-[596/376] lg:h-auto"
            >
              <Photo
                src={image}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className={`opacity-70 ${position}`}
              />
              <span
                className={`relative px-5 py-2.5 text-center text-xl leading-normal text-encre min-[375px]:text-2xl lg:text-[22px] xl:text-[28px] 2xl:text-[36px] ${fond}`}
              >
                {libelle}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Bandeau final */}
      <section aria-labelledby="titre-appel" className="sur-fond-fonce mt-12 bg-encre text-white lg:mt-[81px]">
        <div
          className={`${conteneur} flex flex-col items-start gap-6 py-12 lg:grid lg:grid-cols-[minmax(0,594px)_auto] lg:items-center lg:justify-items-start lg:gap-x-16 lg:py-16 2xl:gap-x-[336px]`}
        >
          <div>
            <h2
              id="titre-appel"
              className="text-2xl leading-[1.5] font-bold tracking-[-0.01em] lg:text-[34px]"
            >
              Du matériel qui dort dans un placard&nbsp;?
            </h2>
            <p className="mt-2 text-base leading-[1.5] text-gris-74">
              Dépose une annonce pour le vendre ou le louer.
            </p>
          </div>
          <TallyLink intent="proposer" className={boutonBlanc}>
            Déposer une annonce
          </TallyLink>
        </div>
      </section>
    </>
  );
}
