import { PROTAGONISTAS, PROTAGONISTAS_CON_RETRATO, type Protagonista } from '@/lib/perfil';

/**
 * Protagonistas de la portada de ciberseguridad (Victor, 12-dic-2026: «Pepe y yo de protagonistas»). Banda NEGRA a
 * sangre (corrida 6: blanco, negro y azul «brillantes»). Rótulo, h2 y DOS
 * carteles lado a lado desde 768 px, idénticos en estructura y alto (rejilla con `items-stretch`): panel eléctrico a
 * sangre de su caja con texto blanco; rótulo «#1 · Fundador» / «#2 · Ingeniero» en BLANCO (el lavanda se leía justo
 * sobre eléctrico); el nombre enorme en la condensada; el oficio (en el de Pepe arranca con su apodo: no hay renglón
 * propio del apodo); un filete punteado lavanda; y «Trayectoria» y «Especialidad» como filas de índice (rótulo mono a
 * la izquierda, dato a la derecha). Las filas van al pie del cartel (`mt-auto`): con oficios o nombres de distinto
 * largo, las filas de los dos carteles quedan a la misma altura.
 *
 * Retratos: `PROTAGONISTAS_CON_RETRATO` en lib/perfil.ts, y solo si las DOS personas tienen `foto` (si a una le falta,
 * ninguna la lleva). El arte es trama de 2 colores al doble de tamaño: `<img>` normal, sin reescalar con next/image.
 * Textos literales en `PROTAGONISTAS` (de `.encargo/textos.md`).
 */
export function Protagonistas() {
  const t = PROTAGONISTAS;
  const conRetrato = PROTAGONISTAS_CON_RETRATO && t.personas.every((p) => p.foto);
  return (
    <section data-seccion="protagonistas" id="protagonistas" aria-labelledby="protagonistas-h" className="panel-noche py-[calc(var(--section-gap)/2)]">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-12">
        <p className="sello">{t.rotulo}</p>
        <h2 id="protagonistas-h" className="mt-3 max-w-[20ch] text-balance text-titular">
          {t.titular}
        </h2>
        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2">
          {t.personas.map((p) => (
            <Cartel key={p.id} p={p} retrato={conRetrato} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Cartel({ p, retrato }: { p: Protagonista; retrato: boolean }) {
  const filas = [
    { k: PROTAGONISTAS.filas.trayectoria, v: p.trayectoria },
    { k: PROTAGONISTAS.filas.especialidad, v: p.especialidad },
  ];
  return (
    <article aria-labelledby={`cartel-${p.id}`} className="banda flex h-full flex-col overflow-hidden rounded-[3px]">
      {retrato && p.foto ? (
        // Corrida 6: el retrato es un cuadro blanco con la trama eléctrica, del mismo tamaño en los dos (320 px como
        // máximo: a más, la foto de Pepe ya no aguanta), arriba a la izquierda del cartel, dentro de su margen.
        <div className="px-6 pt-6 sm:px-8 sm:pt-8">
          <img
            src={p.foto.src}
            width={p.foto.ancho}
            height={p.foto.alto}
            alt={`Retrato de ${p.nombre}`}
            loading="lazy"
            decoding="async"
            style={{ imageRendering: 'auto' }}
            className="block aspect-square w-full max-w-[320px] rounded-[2px] bg-white"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-8 sm:pb-8 sm:pt-7">
        <p className="paso-num rotulo-blanco">{p.rotulo}</p>
        <h3 id={`cartel-${p.id}`} className="titular-cartel mt-3 text-balance text-[length:clamp(52px,6.2vw,88px)] text-white">
          {p.nombre}
        </h3>
        {/* Tres renglones reservados desde 768 px: con oficios de distinto largo, nombre, filetes y filas de los dos
            carteles quedan a la misma altura (corrida 6). */}
        <p className="mt-5 max-w-[44ch] text-pretty text-[18px] leading-[1.5] text-white md:min-h-[4.5em]">{p.oficio}</p>
        <dl className="mt-auto pt-7 md:mt-0">
          <div aria-hidden className="border-t border-dotted border-lavanda" />
          {filas.map((f) => (
            <div key={f.k} className="grid grid-cols-[9rem_minmax(0,1fr)] gap-x-4 border-b border-dotted border-lavanda py-3 last:border-b-0">
              <dt className="paso-num rotulo-blanco pt-[3px]">{f.k}</dt>
              <dd className={`text-pretty text-base font-medium text-white ${f.k === PROTAGONISTAS.filas.trayectoria ? 'md:min-h-[3em]' : ''}`}>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
