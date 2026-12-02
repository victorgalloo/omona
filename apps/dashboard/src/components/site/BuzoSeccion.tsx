import Image from 'next/image';

/**
 * El buzo de la sección «Empleados digitales»: la escena del anuncio «A fondo / Empleados digitales.» que Victor
 * aprobó (1-dic-2026: «También pon la imagen de empleados digitales, está cool»). Un buzo del siglo XIX baja por una
 * escala que sigue hacia abajo, con su linterna por delante. Grabados en dominio público de Louis Figuier, «Les
 * Merveilles de la science» (c. 1870); ver LOGOS-CREDITOS.md. Decorativo: no lleva texto alternativo.
 *
 * - Es un recorte del anuncio claro (950 × 1084) con las orillas ya desvanecidas en el archivo: no necesita máscara.
 * - Trae el papel en #fafafa: va sobre el lienzo, nunca sobre una tarjeta de otro color.
 * - `mix-blend-darken`: al recomprimirse, algunos píxeles del papel suben de #fafafa y se vería un parche más claro;
 *   así nunca queda más claro que el lienzo.
 * - No va con `priority`: queda debajo del pliegue.
 */
export function BuzoSeccion({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`mx-auto aspect-[950/1084] ${className}`}>
      <Image
        src="/portada/buzo.webp"
        alt=""
        width={950}
        height={1084}
        sizes="(min-width: 1024px) 420px, 82vw"
        className="h-full w-full select-none mix-blend-darken"
        draggable={false}
      />
    </div>
  );
}
