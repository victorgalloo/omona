import { PROTAGONISTAS, PROTAGONISTAS_CON_RETRATO, type Protagonista } from '@/lib/perfil';

/**
 * Protagonistas de la portada de ciberseguridad (Victor, 12-dic-2026: «Pepe y yo de protagonistas»). Banda NEGRA a
 * sangre (corrida 6: blanco, negro y azul «brillantes»). Rótulo, h2 y DOS
 * carteles lado a lado desde 768 px, idénticos en estructura y alto (rejilla con `items-stretch`): panel eléctrico a
 * sangre de su caja con texto blanco; rótulo «#1 · Cofundador» / «#2 · Cofundador» en BLANCO (el lavanda se leía justo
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

/**
 * Corrida 7 · la franja compacta del equipo, al pie del encabezado negro (el arte principal del encabezado es ya el
 * David en partículas). Victor (12-dic-2026 14:15): Victor y Pepe NO salen del encabezado. Mismos textos que los
 * carteles (`PROTAGONISTAS`), mismo tamaño y tratamiento para los dos: retrato en trama de 112 px desde 1280 (88 antes),
 * rótulo, nombre en la condensada, oficio y las dos filas de índice. Conserva `data-seccion` e id «protagonistas».
 * Va sobre negro (heredado de `.banda-david`), separada del arte por un filete punteado blanco.
 */
export function EquipoFranja() {
  const t = PROTAGONISTAS;
  const conRetrato = PROTAGONISTAS_CON_RETRATO && t.personas.every((p) => p.fotoNoche);
  return (
    // `<div role="region">` y no `<section>`: dentro de `.banda`, `section > div` se pinta como el panel blanco del resultado
    // del verificador.
    <div data-seccion="protagonistas" id="protagonistas" role="region" aria-labelledby="protagonistas-h" className="relative z-10 scroll-mt-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 pb-[clamp(40px,4vw,64px)] lg:px-12">
        {/* Rótulo y h2 en un renglón; debajo, las dos fichas en columnas iguales. A la derecha quedan 150 px libres de 1024 a 1279
            (72 desde 1280) en las fichas (el filete sí llega a la orilla): ahí flota el botón de WhatsApp y no debe tapar la ficha de Pepe. */}
        <div className="mt-4 border-t border-dotted border-white pt-6 lg:mt-10 xl:mt-12">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <p className="sello rotulo-blanco">{t.rotulo}</p>
            <h2 id="protagonistas-h" className="titular-cartel text-balance text-[length:clamp(30px,2.6vw,40px)] !leading-[0.95] text-white">
              {t.titular}
            </h2>
          </div>
          <div className="mt-2 grid items-start gap-x-16 md:grid-cols-2 lg:pr-[150px] xl:gap-x-20 xl:pr-[72px]">
            {t.personas.map((p) => (
              <Ficha key={p.id} p={p} retrato={conRetrato} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Ficha({ p, retrato }: { p: Protagonista; retrato: boolean }) {
  const filas = [
    { k: PROTAGONISTAS.filas.trayectoria, v: p.trayectoria },
    { k: PROTAGONISTAS.filas.especialidad, v: p.especialidad },
  ];
  return (
    // En celular: retrato y nombre en un renglón, oficio y filas a todo el ancho debajo (al lado del retrato quedaba una
    // columna de 190 px). Desde 640 px: retrato a la izquierda y todo el texto en la columna derecha.
    <article aria-labelledby={`ficha-${p.id}`} className="mt-6 grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 xl:grid-cols-[112px_minmax(0,1fr)] xl:gap-x-5">
      {retrato && p.fotoNoche ? (
        <img
          src={p.fotoNoche.src}
          width={p.fotoNoche.ancho}
          height={p.fotoNoche.alto}
          alt={`Retrato de ${p.nombre}`}
          loading="lazy"
          decoding="async"
          style={{ imageRendering: 'auto' }}
          className="block aspect-square w-full sm:row-span-2"
        />
      ) : (
        <span aria-hidden className="sm:row-span-2" />
      )}
      <div className="min-w-0 self-center sm:self-start">
        <p className="paso-num rotulo-blanco">{p.rotulo}</p>
        <h3 id={`ficha-${p.id}`} className="titular-cartel mt-1 text-balance text-[length:clamp(32px,2.6vw,40px)] !leading-[0.95] text-white">
          {p.nombre}
        </h3>
      </div>
      <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
        {/* Renglones reservados para el oficio (5 de 768 a 1279, 3 desde 1280) y dos para la trayectoria: las filas de las
            dos fichas quedan a la misma altura aunque los textos midan distinto. */}
        <p className="mt-3 text-pretty text-base leading-[1.45] text-white sm:mt-2 md:min-h-[7.25em] xl:min-h-[4.35em]">{p.oficio}</p>
        <dl className="mt-3">
          {filas.map((f) => (
            <div key={f.k} className="grid gap-x-3 gap-y-0.5 border-t border-dotted border-white py-2 sm:grid-cols-[7.5rem_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[7.5rem_minmax(0,1fr)]">
              <dt className="paso-num rotulo-blanco pt-[3px]">{f.k}</dt>
              <dd className={`text-pretty text-base font-medium text-white ${f.k === PROTAGONISTAS.filas.trayectoria ? 'md:min-h-[3em]' : ''}`}>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
