import { ArrowUpRight } from 'lucide-react';
import { BANDA_EQUIPO, ESPECIALIDAD_EQUIPO, EQUIPO, RENGLON_TALENTO, TALENTO, type Persona } from '@/lib/perfil';

/**
 * Banda «El equipo» (Victor, 12-dic-2026): va justo debajo del encabezado de la portada. Una ficha por persona de
 * `EQUIPO` (lib/perfil.ts): retrato en blanco y negro de contraste alto, nombre, cargo en Omona, liga a su perfil y
 * sus credenciales con el arte oficial de cada marca, cada una ligada a su prueba.
 *
 * Con una sola ficha, la ficha va a todo lo ancho y sus credenciales en fila (tres columnas desde 768 px). Con dos o
 * más, las fichas van en columnas y las credenciales una debajo de otra: agregar a alguien no pide tocar este archivo.
 *
 * Sistema «Contraste»: blanco con contorno de tinta, sin grises, sin sombras ni degradados. El movimiento es solo una
 * subida corta de 8 px al cargar (sin opacidad: el HTML del servidor siempre se ve) y se apaga con
 * `prefers-reduced-motion`.
 */
export function BandaEquipo({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = BANDA_EQUIPO[lang];
  const solo = EQUIPO.length === 1;
  return (
    <section data-seccion="equipo" aria-labelledby="equipo-h" className="hoja text-black">
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-[clamp(40px,4.4vw,64px)] lg:px-12">
        <p className="sello !text-[16px] !text-black">{t.ceja}</p>
        <h2 id="equipo-h" className="mt-2 text-balance text-[length:clamp(26px,2.8vw,40px)] !leading-[1.1] !tracking-[-0.03em] text-black">
          {t.titular}
        </h2>
        <p className="mt-2 text-base font-medium text-black">{t.sub}</p>
        <div className={`mt-[clamp(20px,2vw,28px)] grid gap-5 ${solo ? '' : 'lg:grid-cols-2'}`}>
          {EQUIPO.map((p, i) => (
            <Ficha key={p.id} p={p} lang={lang} solo={solo} orden={i} />
          ))}
        </div>
        <Talento lang={lang} solo={solo} />
        <p className="mt-4 max-w-[72ch] text-pretty text-base text-black">
          {/* Con el renglón «El equipo viene de» el aviso de logos se queda corto: va el que cubre las dos cosas. */}
          {(TALENTO.length ? RENGLON_TALENTO[lang].aviso : t.aviso).split(/(?<=\.) /).map((f) => (
            <span key={f} className="block">
              {f}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/**
 * Renglón «El equipo viene de» + «Especialidad del equipo» (`TALENTO`, `ESPECIALIDAD_EQUIPO` en perfil.ts), como pie
 * de las fichas: rótulo mono en mayúsculas y los nombres en texto de tinta al tamaño del cuerpo. No son logos a color
 * como la tira «Trabajamos con» ni van grandes: así no se leen como muro de clientes, y la nota de abajo lo dice. Los
 * dos grupos llevan el mismo trato. Con una sola ficha, desde 1024 px el divisor cae en la misma línea que separa las
 * credenciales de la ficha. En celular los nombres van 2 + 2, sin puntos (ningún punto ni nombre suelto al partir).
 */
function Talento({ lang, solo }: { lang: 'es' | 'en'; solo: boolean }) {
  const r = RENGLON_TALENTO[lang];
  const grupos = [
    { id: 'talento', rotulo: r.talento, nombres: TALENTO },
    { id: 'especialidad', rotulo: r.especialidad, nombres: ESPECIALIDAD_EQUIPO },
  ];
  return (
    <div
      data-renglon="talento"
      className={`${SUBIDA} mt-6 flex flex-col gap-5 lg:gap-0 ${
        solo ? 'lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)_minmax(0,1.6fr)]' : 'lg:flex-row lg:items-baseline'
      }`}
      style={{ animationDelay: '260ms' }}
    >
      {grupos.map((g, i) => (
        <div
          key={g.id}
          className={`flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 lg:flex-col lg:items-start lg:gap-1 ${
            i === 0 ? (solo ? 'lg:col-span-2 lg:pr-6' : 'lg:pr-8') : solo ? 'lg:border-l lg:border-obsidian lg:pl-6' : 'lg:border-l lg:border-obsidian lg:pl-8'
          }`}
        >
          <p className="sello !text-[16px] !text-black">{g.rotulo}</p>
          <ul className="grid grid-cols-2 gap-x-4 text-base font-medium !leading-[1.45] text-black sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-0">
            {g.nombres.map((n) => (
              <li key={n.id} className="whitespace-nowrap sm:after:mx-2 sm:after:content-['·'] sm:last:after:content-none">
                {n.nombre}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const SUBIDA =
  'motion-safe:animate-in motion-safe:slide-in-from-bottom-2 motion-safe:fill-mode-both motion-safe:duration-500 motion-safe:ease-out';

function Ficha({ p, lang, solo, orden }: { p: Persona; lang: 'es' | 'en'; solo: boolean; orden: number }) {
  return (
    <article
      aria-label={p.nombre}
      style={{ animationDelay: `${orden * 90}ms` }}
      className={`${SUBIDA} grid grid-cols-[8.5rem_minmax(0,1fr)] overflow-hidden rounded-[6px] border border-obsidian bg-white min-[440px]:grid-cols-[10rem_minmax(0,1fr)] ${
        solo ? 'md:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[13.5rem_minmax(0,1fr)_minmax(0,1.6fr)]' : ''
      }`}
    >
      <img
        src={p.foto.src}
        width={p.foto.ancho}
        height={p.foto.alto}
        alt={p.nombre}
        decoding="async"
        className={`block h-full min-h-[9.5rem] w-full border-r border-obsidian object-cover object-top contrast-125 grayscale ${
          solo ? 'md:row-span-2 lg:row-span-1' : 'sm:row-span-2'
        }`}
      />
      <div className="flex flex-col justify-center px-4 py-4 sm:px-6 sm:py-5">
        <h3 className="text-[length:clamp(22px,2vw,28px)] !leading-[1.1] text-black">{p.nombre}</h3>
        <p className="mt-1 text-base font-medium text-black">{p.cargo[lang]}</p>
        <p className="mt-2 text-balance text-base text-black">{p.bio[lang]}</p>
        <a
          href={p.perfil.href}
          className="liga mt-2 inline-flex min-h-[44px] w-fit items-center gap-1 text-base !text-black sm:min-h-0"
        >
          {p.perfil[lang]} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
      <ul
        className={`col-span-2 grid border-t border-obsidian ${
          solo
            ? 'md:col-span-1 md:col-start-2 md:grid-cols-3 md:divide-x md:divide-y-0 md:divide-obsidian lg:col-start-3 lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:border-l lg:border-t-0'
            : 'sm:col-span-1 sm:col-start-2 divide-y'
        } ${solo ? 'max-md:divide-y' : ''} divide-obsidian`}
      >
        {p.credenciales.map((c, j) => (
          <li key={c.id} className={SUBIDA} style={{ animationDelay: `${orden * 90 + 120 + j * 70}ms` }}>
            <a
              href={c.href}
              className={`group flex h-full flex-col items-start gap-2 px-4 py-4 min-[440px]:grid min-[440px]:grid-cols-[9.0625rem_minmax(0,1fr)] min-[440px]:items-center min-[440px]:gap-x-4 sm:px-6 ${
                solo ? 'md:flex md:flex-col md:items-start md:justify-start md:gap-3 md:py-5 lg:flex-row lg:items-center lg:gap-4 lg:py-3' : ''
              }`}
            >
              {/* Hueco fijo para el logo: todos parten de la misma línea y el texto empieza a la misma altura. De 440 a
                  767 px el hueco mide lo mismo que la columna del retrato (145 px + 16 de margen), así el texto de cada
                  credencial arranca en la misma orilla que el nombre. */}
              <span className="flex h-[3.5em] shrink-0 items-center gap-2 lg:w-[10em]">
                <img
                  src={c.logo.src}
                  alt={c.logo.alt}
                  aria-hidden={c.rotulo ? 'true' : undefined}
                  width={c.logo.ancho}
                  height={c.logo.alto}
                  style={{ height: `${c.logo.alto / 16}em`, width: 'auto' }}
                  decoding="async"
                />
                {c.rotulo ? (
                  <span className="whitespace-nowrap text-[16px] font-semibold tracking-[-0.02em] text-black">{c.rotulo}</span>
                ) : null}
              </span>
              <span className="text-pretty text-base leading-[1.35] text-black underline-offset-[3px] group-hover:underline">
                <span className="block text-balance">{c[lang].dice}</span>
                {/* La prueba va en su renglón, con la flecha pegada: dice «esto se abre» sin quedarse sola. */}
                <span className="block text-balance font-semibold">
                  <Prueba texto={c[lang].prueba} />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

/** La prueba con su flecha: la última palabra y la flecha van juntas (sin nowrap el ícono puede bajar solo). */
function Prueba({ texto }: { texto: string }) {
  const corte = texto.search(/\S+$/);
  return (
    <>
      {texto.slice(0, corte)}
      <span className="whitespace-nowrap">
        {texto.slice(corte)}
        {'\u00a0'}
        <ArrowUpRight aria-hidden="true" className="inline h-4 w-4 align-[-2px]" />
      </span>
    </>
  );
}
