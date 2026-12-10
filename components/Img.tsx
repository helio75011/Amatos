import { getImageProps, type ImageProps } from "next/image";
import { preload as precharger } from "react-dom";

/**
 * Remplace <Image> de next/image : mêmes réglages (src, sizes, fill, preload…) et même
 * optimisation (formats modernes, tailles adaptées à l'écran), mais rendus en simple <img>.
 *
 * <Image> est un composant « client » : chacune des ~30 images de la page devait être
 * reprise en main par React dans le navigateur, ce qui occupait le processeur des mobiles
 * au chargement (Lighthouse, « Total Blocking Time »). Une simple <img> n'a pas ce coût.
 */
export function Img({ alt, ...reglages }: ImageProps) {
  const { props } = getImageProps({ alt, ...reglages });

  // Image principale : on demande au navigateur de la télécharger en priorité, comme <Image preload>.
  if (reglages.preload) {
    precharger(props.src, {
      as: "image",
      imageSrcSet: props.srcSet,
      imageSizes: props.sizes,
      fetchPriority: "high",
    });
  }

  // eslint-disable-next-line @next/next/no-img-element -- attributs optimisés fournis par getImageProps
  return <img {...props} alt={alt} />;
}
