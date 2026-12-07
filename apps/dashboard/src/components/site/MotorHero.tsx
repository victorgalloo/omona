/**
 * El grabado del héroe (7-dic-2026): la máquina diferencial de Charles Babbage, la primera máquina hecha para hacer
 * cuentas sola. Grabado en madera de 1853 sobre un dibujo de B. H. Babbage, frontispicio de «Passages from the Life
 * of a Philosopher» (1864). Dominio público; ver LOGOS-CREDITOS.md. Decorativo: no lleva texto alternativo.
 *
 * Va como franja ancha al pie de la hoja del héroe, casi a tamaño real: la manivela, los engranes, la placa
 * «CALCULATION COMPLETE» y las primeras ruedas de cifras, que se leen. Tinta negra plena (`#000000`) horneada en el
 * archivo sobre blanco 255; `mix-blend-multiply` por si el fondo de la hoja cambia.
 *
 * - Desde 640 px: `/portada/motor-negro.webp`, 2200 × 1137 (se pinta a 1184 de ancho como máximo). El corte de abajo
 *   cae bajo una placa horizontal de la máquina.
 * - Celular: `/portada/motor-negro-movil.webp`, 760 × 660: recorte propio con la columna del centro (la de la placa) y
 *   la de la derecha, hasta el pilar derecho. A lo ancho completo las ruedas de cifras quedarían de 4 px.
 * - `<picture>` a mano (como el faro) y sin carga perezosa: baja un solo archivo y su borde de arriba ya asoma en
 *   la primera pantalla.
 * - Los genera `web.py` del taller (`~/Recursos-Omona/anuncios/motor/`).
 */
export function MotorHero({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={className}>
      <picture>
        <source media="(max-width: 639px)" srcSet="/portada/motor-negro-movil.webp" width={760} height={660} />
        <img
          src="/portada/motor-negro.webp"
          alt=""
          width={2200}
          height={1137}
          decoding="async"
          className="block h-auto w-full select-none mix-blend-multiply"
          draggable={false}
        />
      </picture>
    </div>
  );
}
