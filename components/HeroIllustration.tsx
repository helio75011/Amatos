import {
  Camera,
  Lightbulb,
  MapPin,
  Mic,
  PenTool,
  Scale,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const objets = [Camera, Lightbulb, Mic, PenTool, Stethoscope, Scale];

/** Illustration décorative de l'en-tête, affichée sur ordinateur uniquement. */
export function HeroIllustration() {
  return (
    <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-md lg:block">
      <div className="grid grid-cols-3 gap-4 rounded-4xl bg-carte p-6">
        {objets.map((Icone, i) => (
          <div
            key={i}
            className={`flex aspect-square items-center justify-center rounded-2xl ${
              i === 0
                ? "bg-vert-fonce text-white"
                : i === 4
                  ? "bg-vert-clair text-vert-fonce"
                  : "bg-white text-vert-fonce"
            }`}
          >
            <Icone className="size-11" strokeWidth={1.5} />
          </div>
        ))}
      </div>

      {/* Étiquettes posées sur les bords du cadre, sans cacher les icônes */}
      <div className="absolute -top-5 right-6 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-encre shadow-lg shadow-vert-fonce/10">
        <MapPin className="size-5 text-vert-moyen" />
        Près de ton campus
      </div>
      <div className="absolute -bottom-5 left-6 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-encre shadow-lg shadow-vert-fonce/10">
        <ShieldCheck className="size-5 text-vert-moyen" />
        Caution rendue au retour
      </div>
    </div>
  );
}
