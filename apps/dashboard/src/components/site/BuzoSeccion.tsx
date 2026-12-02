import Image from 'next/image';

/**
 * El buzo de la sección «Empleados digitales»: la escena del anuncio «A fondo / Empleados digitales.» que Victor
 * aprobó (1-dic-2026: «También pon la imagen de empleados digitales, está cool»). Un buzo del siglo XIX baja por una
 * escala que sigue hacia abajo, con su linterna por delante. Grabados en dominio público de Louis Figuier, «Les
 * Merveilles de la science» (c. 1870); ver LOGOS-CREDITOS.md. Decorativo: no lleva texto alternativo.
 *
 * - Es un recorte del anuncio claro (950 × 1084) con las orillas ya desvanecidas en el archivo: no necesita máscara.
 * - Sistema «Contraste» (2-dic-2026): `/portada/buzo-blanco.webp` trae el papel en 255, igual que el lienzo.
 * - `mix-blend-multiply`: el blanco del papel desaparece contra el lienzo y solo queda la tinta del grabado, así que
 *   no se ve caja ni parche aunque la recompresión mueva algún píxel del papel.
 * - No va con `priority`: queda debajo del pliegue.
 */
export function BuzoSeccion({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`mx-auto aspect-[950/1084] ${className}`}>
      <Image
        src="/portada/buzo-blanco.webp"
        alt=""
        width={950}
        height={1084}
        sizes="(min-width: 1024px) 420px, 82vw"
        className="h-full w-full select-none mix-blend-multiply"
        draggable={false}
      />
    </div>
  );
}
