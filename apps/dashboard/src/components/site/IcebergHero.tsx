import Link from 'next/link';
import { TRAMOS } from '@/lib/portada';

/**
 * El iceberg del héroe (7-dic-2026). Victor, con la captura de un reel del «iceberg de la IA»: «En lugar de esa imagen
 * algo simulando un iceberg y el conocimiento, artístico conceptual». Sustituye al grabado de la máquina de Babbage.
 *
 * La idea: arriba del agua, en blanco, la punta chica (lo que todos ven); abajo, el mar en negro pleno con la masa
 * enorme, que se adelgaza con la profundidad (lo que trabaja abajo). Todo con una sola familia de rayas horizontales:
 * el grosor de la raya es la luz. Una vela da la escala. Dibujo propio, generado por `web.py` del taller
 * (`~/Recursos-Omona/anuncios/iceberg/`): no sale de ninguna foto ni grabado, no lleva crédito.
 *
 * - El mar va A SANGRE: el fondo de la franja es blanco hasta la línea del agua (22 % del alto, igual en los dos
 *   archivos) y negro debajo, y el dibujo va centrado encima con 1440 px de ancho como máximo (corrida 6: a sangre en escritorio).
 * - Desde 768 px: `/portada/iceberg.webp`, 2200 × 1500, con la sonda a la derecha. Junto a sus siete marcas van los
 *   siete tramos de la portada (`TRAMOS[].tu`, las mismas palabras y el mismo orden que las pestañas de abajo): el
 *   primero, sobre el agua, en negro; los otros seis, bajo el agua, en blanco. `NIVELES` es el alto de cada marca y
 *   tiene que coincidir con `NIVELES` de `web.py`.
 * - Celular: `/portada/iceberg-movil.webp`, 760 × 1040, sin sonda ni letreros (no caben a 14 px).
 * - Cada letrero es un rótulo eléctrico con letra blanca y liga a su página (corrida 6, 12-dic-2026): el fondo de la
 *   franja es un degradado y el medidor de contraste no lo lee.
 * - `<picture>` a mano y sin carga perezosa, como el faro.
 */
const NIVELES = [13.5, 26.65, 39.8, 52.95, 66.1, 79.25, 92.4];

export function IcebergHero() {
  return (
    <div className="bg-[linear-gradient(to_bottom,#FFFFFF_22%,#000000_22%)]">
      <div className="relative mx-auto max-w-[1440px]">
        <picture>
          <source media="(max-width: 767px)" srcSet="/portada/iceberg-movil.webp" width={760} height={1040} />
          <img
            src="/portada/iceberg.webp"
            alt=""
            width={2200}
            height={1500}
            decoding="async"
            className="block h-auto w-full select-none"
            draggable={false}
          />
        </picture>
        <ul className="hidden md:block">
          {TRAMOS.map((t, i) => (
            <li key={t.id} style={{ top: `${NIVELES[i]}%` }} className="absolute left-[79.6%] -translate-y-1/2 whitespace-nowrap">
              {/* Corrida 6: cada letrero es un rótulo eléctrico con letra blanca (9.2:1; el azul suelto sobre el mar negro
                  no se lee) y lleva a la página de ese empleado digital. */}
              <Link
                href={t.href}
                className="inline-block rounded-[2px] bg-electrico px-2.5 py-1.5 text-[14px] font-medium leading-none !text-white no-underline hover:underline lg:text-[16px]"
              >
                {t.tu}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
