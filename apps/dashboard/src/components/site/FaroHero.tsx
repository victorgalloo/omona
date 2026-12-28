import Image from 'next/image';

/**
 * El faro: grabado del siglo XIX en dominio público («Vuurtoren van Blankenberge», Rijksmuseum RP-P-1910-3985, CC0;
 * ver LOGOS-CREDITOS.md). Es la imagen del anuncio «Te encuentran.» que Victor aprobó. Decorativo: no lleva texto
 * alternativo.
 *
 * Dos versiones:
 * - `noche` (banda azul, 2-dic-2026): el faro en semitono de puntos blancos con transparencia
 *   (`/portada/faro-puntos.webp`), plano como la pieza de referencia: SIN rayos y SIN resplandor (rayos finos sobre
 *   el azul vibran; así falló la prueba vieja). El archivo (1080 × 1054, el doble de los 540 px a los que se
 *   pinta; lo genera `puntos_web.py` del taller de anuncios) termina justo bajo el tejado de la casa y a los lados se
 *   disuelve: va pegado al borde de abajo de la banda, a sangre. La linterna va en blanco lleno, con un resplandor de
 *   puntos sueltos.
 * - sin `noche`: el grabado sobre blanco (`/portada/faro-blanco.webp`, papel en 255) con rayos en tinta al 0.6, por si
 *   otra página lo usa.
 *
 * Cómo está armado (no lo cambies sin volver a capturar):
 * - Los dos archivos miden 907 × 1220 y tienen la linterna en (449, 161). La caja guarda esa proporción y el SVG de
 *   los rayos usa esas mismas unidades, así que la linterna cae siempre en su lugar aunque la caja cambie de tamaño.
 * - Los rayos (solo de día) van DETRÁS del grabado y se salen de la caja (`overflow-visible`): la sección que lo
 *   contenga lleva `overflow-x-clip` para que no haya desborde lateral en celular. Arriba y abajo llegan en cero
 *   (máscara vertical) y a los lados se desvanecen (máscara de la envoltura).
 * - Ancho que se revisó en captura: `w-[min(380px,62vw)]`, pasado por `className`.
 */
const ANCHO = 907;
const ALTO = 1220;
const CX = 449;
const CY = 161;
const N = 120;
const LARGO = 1900;

const RAYOS = Array.from({ length: N }, (_, i) => {
  const a = (2 * Math.PI * i) / N + 0.013;
  return { x: +(CX + LARGO * Math.cos(a)).toFixed(1), y: +(CY + LARGO * Math.sin(a)).toFixed(1) };
});

export function FaroHero({ className = '', noche = false }: { className?: string; noche?: boolean }) {
  if (noche) {
    // Dos archivos, cada uno al doble exacto de como se pinta (600 → 300 px en celular, 1080 → 540 px desde 700 px),
    // servidos sin reescalar: si el navegador reduce la trama a otro ancho, los puntos hacen moaré. Por eso el ancho
    // es fijo y no depende del `className`.
    return (
      <div aria-hidden className={`relative mx-auto w-[300px] min-[700px]:w-[540px] ${className}`}>
        <picture>
          <source media="(max-width: 699px)" srcSet="/portada/faro-puntos-600.webp" width={600} height={585} />
          <img
            src="/portada/faro-puntos.webp"
            alt=""
            width={1080}
            height={1054}
            // Desde el 8-dic-2026 la banda del faro es el header: el faro sale en la primera pantalla y no se difiere.
            loading="eager"
            decoding="async"
            className="block h-auto w-full select-none invert" // el dibujo son puntos blancos: sobre blanco van en tinta
            draggable={false}
          />
        </picture>
      </div>
    );
  }
  return (
    <div
      aria-hidden
      // Desvanecido lateral: en celular los rayos llegan al borde de la pantalla y sin esto se cortan en seco.
      className="[mask-image:linear-gradient(to_right,transparent_0,#000_14%,#000_86%,transparent_100%)]"
    >
      <div className={`relative mx-auto aspect-[907/1220] text-obsidian ${className}`}>
        <svg
          viewBox={`0 0 ${ANCHO} ${ALTO}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
          focusable="false"
        >
          <defs>
            {/* Nacen suaves alrededor de la linterna (sin disco duro) y se apagan hacia afuera. */}
            <radialGradient id="faro-radial-dia" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1350}>
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.035" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.09" stopColor="#fff" stopOpacity="1" />
              <stop offset="0.45" stopColor="#fff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            {/* En el borde de arriba de la caja ya van en cero, completos a la altura de la linterna, y se apagan al
                llegar a la base: nada se raya arriba (botón) ni abajo (lo que siga). */}
            <linearGradient id="faro-vertical-dia" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={ALTO}>
              <stop offset="0" stopColor="#000" />
              <stop offset={(CY + 70) / ALTO} stopColor="#fff" />
              <stop offset="0.84" stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </linearGradient>
            <mask id="faro-m-radial-dia" maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={5000} height={5000}>
              <rect x={-2000} y={-2000} width={5000} height={5000} fill="url(#faro-radial-dia)" />
            </mask>
            <mask id="faro-m-vertical-dia" maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={5000} height={5000}>
              <rect x={-2000} y={-2000} width={5000} height={5000} fill="url(#faro-vertical-dia)" />
            </mask>
          </defs>
          <g mask="url(#faro-m-vertical-dia)">
            <g mask="url(#faro-m-radial-dia)" stroke="currentColor" strokeWidth={1.1} opacity={0.6}>
              {RAYOS.map((r, i) => (
                <line key={i} x1={CX} y1={CY} x2={r.x} y2={r.y} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          </g>
        </svg>
        <Image
          src="/portada/faro-blanco.webp"
          alt=""
          width={ANCHO}
          height={ALTO}
          sizes="(min-width: 1024px) 400px, 62vw"
          className="relative h-full w-full select-none mix-blend-multiply"
          draggable={false}
        />
      </div>
    </div>
  );
}
