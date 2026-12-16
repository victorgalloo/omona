import { HotelDemo } from './HotelDemo';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { Wrap } from '@/components/site/Home';
import { BASE, ORG_ID } from '@/lib/entidad';
import { EN_PATH, ES_PATH, IMAGEN, T, VIDEO, type Columna, type Lang, type Renglon } from '@/components/site/showroomTextos';

/**
 * Página «Showroom»: /showroom ↔ /en/showroom, con hreflang recíproco (encargo del 7-dic-2026). Componente de servidor,
 * estática, sin JavaScript propio. Textos FINALES en `showroomTextos.ts`.
 * Una columna: encabezado (con el video vertical a la derecha desde lg, bajo el h1 en celular; sin `VIDEO` queda
 * como antes) → Sala 1 (la diferencia: el mismo mensaje con un chatbot y con un agente) → Sala 2 (el recorrido por un
 * equipo real: la pantalla difuminada, las 7 paradas con su «Así se ve» plegado, un día del equipo, cómo se dirige y
 * lo que todavía no hace) → seguridad (un renglón entre líneas) → preguntas del dueño → cierre en la ÚNICA banda azul
 * de la página, con un solo botón.
 * Sistema «Contraste»: blanco, tinta, titulares 600, líneas de 1 px. Sin tarjetas con fondo, sin íconos decorativos.
 */

const columnaCls = 'max-w-[44em]';
const h2Cls = 'max-w-[24em] text-balance text-titular text-obsidian';
const h3Cls = 'text-balance text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-obsidian';
const parrafoCls = 'mt-5 text-pretty text-[18px] leading-[1.6] text-obsidian';
const seccionCls = 'scroll-mt-20 pb-[var(--section-gap)]';
const pasoNumCls = 'mono-label pt-[2px] tabular-nums text-obsidian';

/** Parte un texto en oraciones (punto + espacio) sin tocar ni una letra: cada una va en su renglón. */
const oraciones = (t: string) => t.split(/(?<=\.)\s+/);

const ALTERNOS = {
  'es-US': `${BASE}${ES_PATH}`,
  'es-MX': `${BASE}${ES_PATH}`,
  'en-US': `${BASE}${EN_PATH}`,
  en: `${BASE}${EN_PATH}`,
  'x-default': `${BASE}${ES_PATH}`,
};

export function showroomMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: { canonical: url, languages: ALTERNOS },
    openGraph: {
      title: t.title,
      description: t.desc,
      url,
      type: 'website',
      siteName: 'Omona',
      locale: lang === 'es' ? 'es_US' : 'en_US',
      alternateLocale: lang === 'es' ? ['es_MX', 'en_US'] : ['es_US', 'es_MX'],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

const dosCifras = (i: number) => String(i + 1).padStart(2, '0');

/** Una columna de la Sala 1: título, pasos numerados y cierre. Mide lo que su contenido (la del chatbot queda corta). */
function ColumnaPasos({ c }: { c: Columna }) {
  return (
    <>
      <h3 className={h3Cls}>{c.titulo}</h3>
      <ol className="mt-5 space-y-3">
        {c.pasos.map((p, i) => (
          <li key={p} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3">
            <span className={pasoNumCls}>{dosCifras(i)}</span>
            <span className="text-pretty text-[18px] leading-[1.55] text-obsidian">{p}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-pretty text-[18px] font-semibold leading-[1.5] text-obsidian">{c.cierre}</p>
    </>
  );
}

/** Renglones con el arranque en negrita, separados por líneas de 1 px. */
function Renglones({ items }: { items: Renglon[] }) {
  return (
    <ul className="mt-6 divide-y divide-linea border-y border-linea">
      {items.map((r) => (
        <li key={r.b} className="py-4 text-pretty text-[18px] leading-[1.55] text-obsidian">
          <strong className="font-semibold">{r.b}</strong>
          {r.t ? ` ${r.t}` : null}
        </li>
      ))}
    </ul>
  );
}

export function ShowroomPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const s1 = t.sala1;
  const s2 = t.sala2;
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const inLanguage = en ? 'en-US' : 'es-US';

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: t.title,
        headline: t.h1,
        description: t.desc,
        inLanguage,
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        primaryImageOfPage: `${BASE}${IMAGEN.src}`,
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.inicio, item: BASE },
          { '@type': 'ListItem', position: 2, name: t.nombre, item: url },
        ],
      },
    ],
  };

  return (
    <div lang={inLanguage} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main className="[--section-gap:72px] lg:[--section-gap:112px]">
        <Wrap><HotelDemo lang={lang} /></Wrap>
        <header className="pb-[var(--section-gap)] pt-10 lg:pt-16">
          <Wrap>
            {/* Con video: desde lg, el texto a la izquierda y el video a la derecha, a la altura del h1. En celular, el video va bajo el h1. */}
            <div className={VIDEO ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:grid-rows-[auto_1fr] lg:gap-x-16' : undefined}>
              <div>
                <p className="eyebrow mb-3">{t.ceja}</p>
                <h2 className="max-w-[18em] text-balance text-[32px] !leading-[1.06] !tracking-[-0.04em] text-obsidian sm:text-[44px] lg:text-[length:clamp(48px,4.4vw,60px)] lg:!tracking-[-0.05em]">
                  {t.h1}
                </h2>
              </div>
              {VIDEO ? (
                <figure className="mx-auto mt-8 w-[300px] max-w-full lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0 lg:w-[320px]">
                  {/* Autoalojado y sin JavaScript: no se descarga hasta que se pulsa reproducir. */}
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={VIDEO.poster}
                    width={VIDEO.ancho}
                    height={VIDEO.alto}
                    aria-label={t.videoAria}
                    className="block aspect-[9/16] h-auto w-full rounded-[3px] border border-linea bg-white"
                  >
                    <source src={VIDEO.src} type="video/mp4" />
                  </video>
                  <figcaption className="mt-3 text-pretty text-base text-grafito">{t.videoPie(VIDEO.segundos)}</figcaption>
                </figure>
              ) : null}
              <div className={VIDEO ? 'lg:col-start-1 lg:row-start-2' : undefined}>
                {/* Sin video, desde lg: a la izquierda las dos oraciones y la explicación; a la derecha, el dato. Con video, en orden. */}
                <div className={`mt-8 grid gap-y-8 lg:mt-10 ${VIDEO ? '' : 'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-x-16'}`}>
                  <div>
                    {/* Las dos oraciones del dueño, tal cual, en 600: una por renglón. */}
                    <p className="text-[length:clamp(24px,2.6vw,32px)] font-semibold leading-[1.2] tracking-[-0.03em] text-obsidian">
                      {oraciones(t.bajada).map((o) => (
                        <span key={o} className="block text-balance">
                          {o}
                        </span>
                      ))}
                    </p>
                    <p className={`${parrafoCls} max-w-[30em] text-pretty`}>{t.explicacion}</p>
                  </div>
                  <div className={`border-l border-obsidian pl-4 lg:self-start ${VIDEO ? 'max-w-[34em]' : ''}`}>
                    <p className="text-pretty text-[18px] leading-[1.55] text-obsidian">{t.dato}</p>
                    <p className="mt-2 text-pretty text-base text-grafito">{t.datoPie}</p>
                  </div>
                </div>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[18px]">
                  {t.ligasInternas.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="liga inline-block py-2">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Wrap>
        </header>

        <Wrap>
          {/* B. Sala 1 · La diferencia. */}
          <section id={s1.id} aria-labelledby={`${s1.id}-h`} className={seccionCls}>
            <div className={columnaCls}>
              <h2 id={`${s1.id}-h`} className={h2Cls}>
                {s1.h2}
              </h2>
              {/* Se dice que es un ejemplo ANTES del caso. */}
              <p className="eyebrow mb-0 mt-8">{s1.rotuloEjemplo}</p>
              <p className={`${parrafoCls} !mt-2`}>{s1.entrada}</p>
              {/* Lo que escribe la clienta: burbuja del sistema (blanca con contorno negro, a la izquierda). */}
              <div className="mt-6 flex justify-start">
                <p className="max-w-[36rem] rounded-[3px] bg-white px-4 py-3 text-pretty text-[18px] leading-[1.5] text-obsidian shadow-anillo [overflow-wrap:anywhere]">
                  {s1.mensaje}
                </p>
              </div>
            </div>

            {/* Dos columnas desde md, arrancan a la misma altura; la del chatbot queda corta a propósito. */}
            <div className="mt-10 grid border-y border-linea md:grid-cols-2">
              <div className="py-8 md:border-r md:border-linea md:pr-10">
                <ColumnaPasos c={s1.chatbot} />
              </div>
              <div className="border-t border-linea py-8 md:border-t-0 md:pl-10">
                <ColumnaPasos c={s1.agente} />
              </div>
            </div>

            <div className={columnaCls}>
              {/* Qué es ejemplo y qué ya es real, de frente; el último párrafo lleva la liga a cómo funciona. */}
              {s1.nota.map((n, i) => (
                <p key={n} className={`${parrafoCls} ${i === 0 ? 'font-semibold' : ''}`}>
                  {n}
                  {i === s1.nota.length - 1 ? (
                    <>
                      {' '}
                      <Link href={s1.notaLiga.href} className="liga">
                        {s1.notaLiga.label}
                      </Link>
                    </>
                  ) : null}
                </p>
              ))}

              <h3 className={`${h3Cls} mt-14`}>{s1.manosH}</h3>
              <p className={parrafoCls}>{s1.manosIntro}</p>
              <ul className="mt-6 grid border-t border-linea sm:grid-cols-2 sm:gap-x-8">
                {s1.manos.map((m) => (
                  <li key={m} className="border-b border-linea py-3 text-pretty text-[18px] leading-[1.5] text-obsidian">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* C. Sala 2 · El recorrido. */}
          <section id={s2.id} aria-labelledby={`${s2.id}-h`} className={seccionCls}>
            <div className={columnaCls}>
              <h2 id={`${s2.id}-h`} className={h2Cls}>
                {s2.h2}
              </h2>
              <p className={parrafoCls}>{s2.entrada}</p>
              <p className={`${parrafoCls} font-semibold`}>{s2.puente}</p>
            </div>

            <figure className="mt-10">
              <Image
                src={IMAGEN.src}
                alt={s2.imagenAlt}
                width={IMAGEN.ancho}
                height={IMAGEN.alto}
                sizes="(min-width: 1280px) 1184px, (min-width: 1024px) calc(100vw - 96px), calc(100vw - 48px)"
                className="block h-auto w-full rounded-[3px] border border-linea"
              />
              <figcaption className="mt-3 max-w-[44em] text-pretty text-base text-grafito">{s2.imagenPie}</figcaption>
            </figure>

            <h3 className={`${h3Cls} mt-14`}>{s2.paradasH}</h3>
            <ol className="mt-6 divide-y divide-linea border-y border-linea">
              {s2.paradas.map((p, i) => (
                <li key={p.nombre} className="grid gap-y-4 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-x-12">
                  <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3">
                    <span className={pasoNumCls}>{dosCifras(i)}</span>
                    <h4 className="text-balance text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-obsidian">{p.nombre}</h4>
                  </div>
                  <dl className="grid gap-y-4 text-[18px] leading-[1.55] text-obsidian">
                    <div>
                      <dt className="font-semibold">{s2.rotuloHace}</dt>
                      <dd className="mt-1 text-pretty">{p.hace}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">{s2.rotuloImporta}</dt>
                      <dd className="mt-1 text-pretty">{p.importa}</dd>
                    </div>
                  </dl>
                  {/* «Así se ve»: <details> nativo, cerrado; sin JavaScript y Ctrl+F encuentra el texto. */}
                  {p.asi ? (
                    <details className="group text-[18px] leading-[1.55] text-obsidian md:col-start-2">
                      <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-2 font-semibold [&::-webkit-details-marker]:hidden">
                        <span aria-hidden className="inline-block transition-transform group-open:rotate-90">
                          &rsaquo;
                        </span>
                        <span className="liga !font-semibold">{s2.rotuloAsi}</span>
                      </summary>
                      <p className="mb-1 mt-1 border-l border-obsidian pl-4 text-pretty">{p.asi}</p>
                    </details>
                  ) : null}
                </li>
              ))}
            </ol>

            {/* Un día de este equipo: la hora y qué pasa. Solo lo que corre hoy. */}
            <h3 id={s2.dia.id} className={`${h3Cls} mt-14 scroll-mt-20`}>
              {s2.dia.h}
            </h3>
            <p className={`${parrafoCls} !mt-3`}>{s2.dia.intro}</p>
            <ol className="mt-6 divide-y divide-linea border-y border-linea">
              {s2.dia.momentos.map((m) => (
                <li key={m.hora} className="grid gap-y-1 py-4 text-[18px] leading-[1.55] text-obsidian md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-x-12">
                  <span className="font-semibold tabular-nums">{m.hora}</span>
                  <span className="text-pretty">{m.que}</span>
                </li>
              ))}
            </ol>

            <div className={columnaCls}>
              <h3 className={`${h3Cls} mt-14`}>{s2.dirige.h}</h3>
              <Renglones items={s2.dirige.items} />

              <h3 className={`${h3Cls} mt-14`}>{s2.faltaH}</h3>
              <Renglones items={s2.falta} />

              <ul className="mt-8 space-y-3 text-[18px] leading-[1.5]">
                <li>
                  <Link href={s2.ligaCaso.href} className="liga">
                    {s2.ligaCaso.label}
                  </Link>
                </li>
                <li>
                  <a href={s2.ligaMedicion.href} target="_blank" rel="noopener" className="liga">
                    {s2.ligaMedicion.label}
                  </a>
                </li>
                <li>
                  <a href={s2.ligaGithub.href} target="_blank" rel="noopener" className="liga">
                    {s2.ligaGithub.label}
                  </a>
                </li>
              </ul>
            </div>
          </section>

          {/* D. Seguridad: un renglón entre líneas de 1 px. No es banda. */}
          <section aria-label={t.seguridadAria} className="pb-[var(--section-gap)]">
            <p className="border-y border-linea py-5 text-pretty text-[18px] leading-[1.55] text-obsidian">
              {t.seguridad.texto}{' '}
              <Link href={t.seguridad.liga.href} className="liga">
                {t.seguridad.liga.label}
              </Link>
            </p>
          </section>

          {/* E. Preguntas del dueño: respuestas cortas, a la vista, solo con hechos ya publicados en el sitio. */}
          <section id={t.preguntas.id} aria-labelledby={`${t.preguntas.id}-h`} className={seccionCls}>
            <div className={columnaCls}>
              <h2 id={`${t.preguntas.id}-h`} className={h2Cls}>
                {t.preguntas.h2}
              </h2>
              <dl className="mt-8 divide-y divide-linea border-y border-linea">
                {t.preguntas.items.map((q) => (
                  <div key={q.p} className="py-5">
                    <dt className="text-balance text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-obsidian">{q.p}</dt>
                    <dd className="mt-2 text-pretty text-[18px] leading-[1.55] text-obsidian">{q.r}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </Wrap>

        {/* F. Cierre: la única banda azul de la página, con un solo botón. */}
        <section aria-labelledby="cierre-h" className="banda py-[clamp(64px,8vw,112px)]">
          <Wrap>
            <div className={columnaCls}>
              <h2 id="cierre-h" className={`${h2Cls} !text-white`}>
                {t.cierre.h2}
              </h2>
              <p className={`${parrafoCls} !text-white`}>{t.cierre.texto}</p>
              <p className={`${parrafoCls} !text-white`}>{t.cierre.gana}</p>
              <p className="mt-6 text-[20px] font-semibold leading-[1.4] tracking-[-0.01em] tabular-nums text-white">{t.cierre.precio}</p>
              <p className="mt-3 text-[18px]">
                <Link href={t.cierre.planes.href} className="liga">
                  {t.cierre.planes.label}
                </Link>
              </p>
              <p className="mt-8">
                <a href={t.cierre.boton.href} target="_blank" rel="noopener" className="btn-fill">
                  {t.cierre.boton.label}
                </a>
              </p>
            </div>
          </Wrap>
        </section>
      </main>
      <HomeFooter trasBanda />
    </div>
  );
}
