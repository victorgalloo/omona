import Image from 'next/image';

/**
 * El faro del héroe: grabado del siglo XIX en dominio público («Vuurtoren van Blankenberge», Rijksmuseum
 * RP-P-1910-3985, CC0; ver LOGOS-CREDITOS.md) con rayos que salen de la linterna. Es la imagen del anuncio
 * «Te encuentran.» que Victor aprobó. Decorativo: no lleva texto alternativo.
 *
 * Cómo está armado (no lo cambies sin volver a capturar):
 * - La caja guarda la proporción del recorte (907 × 1220). El SVG de los rayos usa esas mismas unidades, así que la
 *   linterna cae siempre en (449, 161) aunque la caja cambie de tamaño.
 * - Los rayos van DETRÁS del grabado y se salen de la caja (`overflow-visible`): la sección que lo contenga lleva
 *   `overflow-x-clip` para que no haya desborde lateral en celular.
 * - Arriba y abajo de la caja los rayos ya llegan en cero (máscara vertical) y a los lados se desvanecen (máscara
 *   de la envoltura): no rayan el campo, el botón ni el texto que quede cerca.
 * - Ancho que se revisó en captura: `w-[min(380px,62vw)]`, pasado por `className`.
 * - El grabado trae el papel en #fafafa: va sobre el lienzo, nunca sobre una tarjeta de otro color.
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

export function FaroHero({ className = '' }: { className?: string }) {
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
          <radialGradient id="faro-radial" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1350}>
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.035" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.09" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          {/* En el borde de arriba de la caja ya van en cero, completos a la altura de la linterna, y se apagan al
              llegar a la base: nada se raya arriba (campo, botón, dato) ni abajo (lo que siga). */}
          <linearGradient id="faro-vertical" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={ALTO}>
            <stop offset="0" stopColor="#000" />
            <stop offset={(CY + 70) / ALTO} stopColor="#fff" />
            <stop offset="0.84" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id="faro-m-radial" maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={5000} height={5000}>
            <rect x={-2000} y={-2000} width={5000} height={5000} fill="url(#faro-radial)" />
          </mask>
          <mask id="faro-m-vertical" maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={5000} height={5000}>
            <rect x={-2000} y={-2000} width={5000} height={5000} fill="url(#faro-vertical)" />
          </mask>
        </defs>
        <g mask="url(#faro-m-vertical)">
          <g mask="url(#faro-m-radial)" stroke="currentColor" strokeWidth={1.1} opacity={0.5}>
            {RAYOS.map((r, i) => (
              <line key={i} x1={CX} y1={CY} x2={r.x} y2={r.y} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </g>
      </svg>
      <Image
        src="/portada/faro.webp"
        alt=""
        width={ANCHO}
        height={ALTO}
        priority
        sizes="(min-width: 1024px) 400px, 62vw"
        className="relative h-full w-full select-none"
        draggable={false}
      />
    </div>
    </div>
  );
}
