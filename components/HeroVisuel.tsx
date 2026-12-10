import Image from "next/image";
import { BookOpen, Camera, Mic, Palette, PenTool, Stethoscope } from "lucide-react";
import { IMAGE_ACCUEIL } from "@/data/site";

const objets = [BookOpen, Camera, PenTool, Mic, Palette, Stethoscope];

/**
 * Visuel à droite du titre (ordinateur uniquement), à l'emplacement du cadre gris de la maquette :
 * la photo IMAGE_ACCUEIL si elle est renseignée dans data/site.ts, sinon une illustration.
 */
export function HeroVisuel() {
  if (IMAGE_ACCUEIL) {
    return (
      <div className="relative hidden aspect-[522/354] overflow-hidden rounded-xl bg-gris-vignette lg:block">
        <Image src={IMAGE_ACCUEIL} alt="" fill priority sizes="522px" className="object-cover" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="hidden aspect-[522/354] grid-cols-3 grid-rows-2 gap-4 rounded-xl bg-gris-vignette p-8 lg:grid"
    >
      {objets.map((Icone, i) => (
        <div
          key={i}
          className={`flex items-center justify-center rounded-lg ${
            i === 0 ? "bg-prune text-white" : "bg-white text-prune"
          }`}
        >
          <Icone className="size-11" strokeWidth={1.5} />
        </div>
      ))}
    </div>
  );
}
