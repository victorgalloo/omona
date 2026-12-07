/**
 * Los engranes del héroe (7-dic-2026): el mecanismo de la pieza «en cualquier proceso» de la serie de anuncios, en
 * semitono de puntos de lavanda a blanco con transparencia, sobre la banda marino (`.banda-noche`). Es la foto «Gears»
 * de una prensa de imprenta del Musée des arts et métiers (Joe deSousa, CC0; ver LOGOS-CREDITOS.md). Decorativo: no
 * lleva texto alternativo.
 *
 * Igual que el faro de la banda azul: un archivo por ancho, cada uno al doble exacto de como se pinta (680 → 340 px,
 * 1440 → 720 px, 2080 → 1040 px), servido sin reescalar: si el navegador reduce la trama a otro ancho, los puntos hacen
 * moaré. Por eso el ancho es fijo (y va centrado con `left-1/2`: a 360 px mide más que su columna). El archivo termina entre dos filas de puntos: va pegado al borde de abajo de la
 * banda, a sangre, y los dos engranes grandes se disuelven hacia afuera. Los genera `web.py` del taller de anuncios.
 */
export function EngranesHero({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`relative left-1/2 w-[340px] -translate-x-1/2 min-[760px]:w-[720px] min-[1180px]:w-[1040px] ${className}`}>
      <picture>
        <source media="(max-width: 759px)" srcSet="/portada/engranes-puntos-680.webp" width={680} height={292} />
        <source media="(max-width: 1179px)" srcSet="/portada/engranes-puntos-1440.webp" width={1440} height={618} />
        <img
          src="/portada/engranes-puntos-2080.webp"
          alt=""
          width={2080}
          height={894}
          decoding="async"
          className="block h-auto w-full select-none"
          draggable={false}
        />
      </picture>
    </div>
  );
}
