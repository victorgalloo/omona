import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BANDA_EQUIPO,
  CREDENCIALES,
  ESPECIALIDAD_EQUIPO,
  EQUIPO,
  PROBADO,
  RENGLON_TALENTO,
  TALENTO,
  type Persona,
  PROTAGONISTAS_CON_RETRATO,
} from '@/lib/perfil';

/**
 * Corrida 6 (12-dic-2026): con los retratos de Victor y Pepe encendidos en «Protagonistas», justo arriba, la ficha de
 * credenciales va SIN retrato (la misma cara dos veces seguidas sobra). Con el interruptor apagado vuelve la foto.
 */
const FICHA_CON_FOTO = !PROTAGONISTAS_CON_RETRATO;

/**
 * Banda «Credenciales» de la portada (12-dic-2026, sistema «Trama»; antes «Detrás de Omona»). Fondo lavanda clara
 * (`.panel-lavanda`). Rótulo y h2 de `CREDENCIALES`; una ficha por persona de `EQUIPO` (lib/perfil.ts): retrato en
 * trama a dos tintas (sin filtros), nombre, cargo, liga a su perfil y sus credenciales con el arte OFICIAL de cada
 * marca (AWS, NVIDIA, Hermes, tal cual: no se recolorea), cada una ligada a su prueba. Después, los renglones «El
 * equipo viene de» y «Especialidad del equipo», y el bloque «Lo que Victor ya tiene probado» (`PROBADO`: cinco
 * renglones «#1…#5», cada uno liga a su prueba, filete punteado entre renglones). La tira de logos va APARTE, en papel
 * (`TiraMarcas` en la portada), sin texto de seguridad pegado.
 *
 * Con una sola ficha, la ficha va a todo lo ancho y sus credenciales en fila (tres columnas desde 768 px). Con dos o
 * más, las fichas van en columnas y las credenciales una debajo de otra: agregar a alguien no pide tocar este archivo.
 * El movimiento es solo una subida corta de 8 px al cargar (sin opacidad: el HTML del servidor siempre se ve) y se
 * apaga con `prefers-reduced-motion`.
 */
export function BandaEquipo({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = BANDA_EQUIPO[lang];
  const solo = EQUIPO.length === 1;
  const es = lang === 'es';
  return (
    <section data-seccion="credenciales" id="credenciales" aria-labelledby="equipo-h" className="pt-[calc(var(--section-gap)/2)]">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-12">
        <p className="sello">{es ? CREDENCIALES.rotulo : t.ceja}</p>
        <h2 id="equipo-h" className="mt-3 max-w-[22ch] text-balance text-titular">
          {es ? CREDENCIALES.titular : t.titular}
        </h2>
        <div className={`mt-10 grid gap-5 ${solo ? '' : 'lg:grid-cols-2'}`}>
          {EQUIPO.map((p, i) => (
            <Ficha key={p.id} p={p} lang={lang} solo={solo} orden={i} />
          ))}
        </div>
        <Talento lang={lang} solo={solo} />
        {es ? <Probado /> : null}
        <p className="mt-10 max-w-[72ch] text-pretty text-base text-grafito">
          {/* Con el renglón «Experiencia del equipo en» el aviso de logos se queda corto: va el que cubre las dos cosas. */}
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

/** «Lo que Victor ya tiene probado»: índice de cinco renglones con su número «#n» y filete punteado entre renglones. */
function Probado() {
  return (
    <div className="mt-12">
      {/* Rótulo de bloque, igual que «Experiencia del equipo en» y «Especialidad del equipo» (no un titular). */}
      <h3 className="sello">{CREDENCIALES.probado}</h3>
      <ol className="mt-3 border-y border-dotted border-linea">
        {PROBADO.map((x, i) => (
          <li key={x.href} className="border-b border-dotted border-linea last:border-b-0">
            <a
              href={x.href}
              className="group grid min-h-[56px] grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-3.5 text-obsidian"
            >
              <span className="paso-num text-electrico">#{i + 1}</span>
              <span className="text-pretty text-base font-medium underline decoration-electrico decoration-1 underline-offset-[3px] group-hover:decoration-2">
                {x.texto}
              </span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 self-center text-electrico" />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Renglón «Experiencia del equipo en» + «Especialidad del equipo» (`TALENTO`, `ESPECIALIDAD_EQUIPO` en perfil.ts), como pie
 * de las fichas: rótulo mono en mayúsculas y los nombres en texto de tinta al tamaño del cuerpo. No son logos a color
 * como la tira de logos ni van grandes: así no se leen como muro de clientes, y la nota de abajo lo dice. Los dos
 * grupos llevan el mismo trato. En celular los nombres van 2 + 2, sin puntos (ningún punto ni nombre suelto al partir).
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
      className={`${SUBIDA} mt-10 flex flex-col gap-5 lg:gap-0 ${
        solo
          ? FICHA_CON_FOTO
            ? 'lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)_minmax(0,1.6fr)]'
            : 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]'
          : 'lg:flex-row lg:items-baseline'
      }`}
      style={{ animationDelay: '260ms' }}
    >
      {grupos.map((g, i) => (
        <div
          key={g.id}
          className={`flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 lg:flex-col lg:items-start lg:gap-1 ${
            i === 0
              ? solo
                ? FICHA_CON_FOTO
                  ? 'lg:col-span-2 lg:pr-6'
                  : 'lg:pr-6'
                : 'lg:pr-8'
              : solo
                ? 'lg:border-l lg:border-dotted lg:border-linea lg:pl-6'
                : 'lg:border-l lg:border-dotted lg:border-linea lg:pl-8'
          }`}
        >
          <p className="sello">{g.rotulo}</p>
          <ul className="grid grid-cols-2 gap-x-4 text-base font-medium !leading-[1.45] text-obsidian sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-0">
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
      className={`${SUBIDA} tarjeta-blanca grid overflow-hidden ${
        FICHA_CON_FOTO
          ? `grid-cols-[8.5rem_minmax(0,1fr)] min-[440px]:grid-cols-[10rem_minmax(0,1fr)] ${
              solo ? 'md:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[13.5rem_minmax(0,1fr)_minmax(0,1.6fr)]' : ''
            }`
          : `grid-cols-1 ${solo ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]' : ''}`
      }`}
    >
      {/* Retrato en trama a dos tintas, al doble de tamaño del que se pinta: <img> normal y sin filtros. */}
      {FICHA_CON_FOTO ? <img
        src={p.foto.src}
        width={p.foto.ancho}
        height={p.foto.alto}
        alt={p.nombre}
        decoding="async"
        style={{ imageRendering: 'auto' }}
        className={`block h-full min-h-[9.5rem] w-full border-r border-linea bg-lavanda object-cover object-top ${
          solo ? 'md:row-span-2 lg:row-span-1' : 'sm:row-span-2'
        }`}
      /> : null}
      <div className="flex flex-col justify-center px-4 py-4 sm:px-6 sm:py-5">
        <h3 className="titular-cartel text-[length:clamp(32px,3vw,44px)] text-obsidian">{p.nombre}</h3>
        <p className="mt-2 text-base font-medium text-obsidian">{p.cargo[lang]}</p>
        <p className="mt-2 text-balance text-base text-obsidian">{p.bio[lang]}</p>
        <a href={p.perfil.href} className="liga mt-2 inline-flex min-h-[44px] w-fit items-center gap-1 text-base sm:min-h-0">
          {p.perfil[lang]} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
      <ul
        className={`grid border-t border-linea ${
          !FICHA_CON_FOTO
            ? solo
              ? 'md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-start-2 lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:border-l lg:border-t-0'
              : 'divide-y'
            : solo
              ? 'col-span-2 md:col-span-1 md:col-start-2 md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-start-3 lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:border-l lg:border-t-0'
              : 'col-span-2 sm:col-span-1 sm:col-start-2 divide-y'
        } ${solo ? 'max-md:divide-y' : ''} divide-linea`}
      >
        {p.credenciales.map((c, j) => {
          // Con `ligas` (los dos programas de apoyo) la credencial no es una sola liga: cada programa lleva la suya.
          const Caja = c.ligas ? 'div' : 'a';
          return (
          <li key={c.id} className={SUBIDA} style={{ animationDelay: `${orden * 90 + 120 + j * 70}ms` }}>
            <Caja
              {...(c.ligas ? {} : { href: c.href })}
              className={`group flex h-full flex-col items-start gap-2 px-4 py-4 min-[440px]:grid min-[440px]:grid-cols-[112px_minmax(0,1fr)] min-[440px]:items-center min-[440px]:gap-x-4 sm:px-6 ${
                solo ? 'md:flex md:flex-col md:items-start md:justify-start md:gap-3 md:py-5 lg:grid lg:grid-cols-[112px_minmax(0,1fr)] lg:items-center lg:gap-x-4 lg:py-3' : ''
              }`}
            >
              {/* Rejilla de logo de ancho fijo (112 px): el texto de las tres credenciales arranca en la misma x y el logo
                  va al centro de su hueco (el ícono de Hermes, chico, no deja un hueco de un lado). El arte es el
                  oficial de cada marca, tal cual (no se recolorea); el que pasa de 112 px se achica sin deformarse. */}
              <span className="flex h-[56px] w-[112px] shrink-0 items-center justify-center gap-2">
                <img
                  src={c.logo.src}
                  alt={c.logo.alt}
                  aria-hidden={c.rotulo ? 'true' : undefined}
                  width={c.logo.ancho}
                  height={c.logo.alto}
                  style={{ width: Math.min(c.logo.ancho, 112), height: 'auto' }}
                  decoding="async"
                />
                {c.rotulo ? (
                  <span className="whitespace-nowrap text-[16px] font-semibold tracking-[-0.02em] text-obsidian">{c.rotulo}</span>
                ) : null}
              </span>
              <span className="text-pretty text-base leading-[1.35] text-obsidian underline-offset-[3px] group-hover:underline">
                <span className="block text-balance">{c[lang].dice}</span>
                {/* La prueba va en su renglón, con la flecha pegada: dice «esto se abre» sin quedarse sola. */}
                <span className="block text-balance font-semibold text-electrico">
                  {c.ligas ? <PruebaLigas texto={c[lang].prueba} ligas={c.ligas} /> : <Prueba texto={c[lang].prueba} />}
                </span>
              </span>
            </Caja>
          </li>
          );
        })}
      </ul>
    </article>
  );
}

/** La prueba con varias ligas: cada `texto` (con espacios duros o normales) se vuelve su liga, con su flecha pegada. */
function PruebaLigas({ texto, ligas }: { texto: string; ligas: { texto: string; href: string }[] }) {
  const norm = (s: string) => s.replace(/\u00a0/g, ' ');
  const partes: ReactNode[] = [];
  let resto = texto;
  for (const l of ligas) {
    const i = norm(resto).indexOf(l.texto);
    if (i < 0) continue;
    if (i > 0) partes.push(<span key={`${l.href}-antes`} className="font-normal text-obsidian">{resto.slice(0, i)}</span>);
    partes.push(
      <a key={l.href} href={l.href} className="whitespace-nowrap underline-offset-[3px] hover:underline">
        {resto.slice(i, i + l.texto.length)}
        {' '}
        <ArrowUpRight aria-hidden="true" className="inline h-4 w-4 align-[-2px]" />
      </a>,
    );
    resto = resto.slice(i + l.texto.length);
  }
  if (resto) partes.push(<span key="resto" className="font-normal text-obsidian">{resto}</span>);
  return <>{partes}</>;
}

/** La prueba con su flecha: la última palabra y la flecha van juntas (sin nowrap el ícono puede bajar solo). */
function Prueba({ texto }: { texto: string }) {
  const corte = texto.search(/\S+$/);
  return (
    <>
      {texto.slice(0, corte)}
      <span className="whitespace-nowrap">
        {texto.slice(corte)}
        {' '}
        <ArrowUpRight aria-hidden="true" className="inline h-4 w-4 align-[-2px]" />
      </span>
    </>
  );
}
