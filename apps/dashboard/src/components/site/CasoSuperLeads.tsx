import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { Wrap } from '@/components/site/Home';
import { VideoCaso } from '@/components/site/VideoCaso';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { getVideo } from '@/lib/videos';
import { EN_INDICE, EN_PATH, ES_INDICE, ES_PATH, FECHA, FOTO_VICTOR, T, type Cifra, type Lang, type Renglon } from '@/components/site/casoSuperLeadsTextos';

/**
 * Página del caso SuperLeads: /casos/superleads ↔ /en/case-studies/superleads, con hreflang recíproco (encargo del
 * 3-dic-2026), y el índice mínimo /casos ↔ /en/case-studies (el video termina diciendo «omona.tech/casos»).
 * El video es el encabezado: ceja, h1 y bajada arriba (a la izquierda desde lg) y el reproductor de protagonista
 * (`VideoCaso`, datos en data/videos/caso-superleads.json, póster en public/casos/superleads/video.jpg). Debajo, una
 * sola columna de lectura (~44em). Textos FINALES en `casoSuperLeadsTextos.ts`. Estática.
 * Sistema «Contraste»: blanco, tinta, titulares 600, líneas de 1 px; el azul `--banda` solo en UNA banda a todo lo
 * ancho («Lo que sigue: la operación»). Sin tarjetas, sin íconos decorativos.
 */

const SLUG_VIDEO = 'caso-superleads';
const POSTER = '/casos/superleads/video.jpg';

const columnaCls = 'max-w-[44em]';
const h2Cls = 'max-w-[24em] text-balance text-titular text-obsidian';
const parrafoCls = 'mt-5 text-pretty text-[18px] leading-[1.6] text-obsidian';
const seccionCls = 'pb-[var(--section-gap)]';
/** Número grande en tinta (las cifras del caso). */
const numeroCls = 'block text-[length:clamp(40px,5vw,56px)] font-semibold leading-none tracking-[-0.045em] tabular-nums text-obsidian';

const ALTERNOS = (es: string, en: string) => ({
  'es-US': `${BASE}${es}`,
  'es-MX': `${BASE}${es}`,
  'en-US': `${BASE}${en}`,
  en: `${BASE}${en}`,
  'x-default': `${BASE}${es}`,
});

function metadatos(lang: Lang, title: string, desc: string, path: string, es: string, en: string, type: 'article' | 'website'): Metadata {
  const url = `${BASE}${path}`;
  return {
    title: { absolute: title },
    description: desc,
    alternates: { canonical: url, languages: ALTERNOS(es, en) },
    openGraph: {
      title,
      description: desc,
      url,
      type,
      siteName: 'Omona',
      locale: lang === 'es' ? 'es_US' : 'en_US',
      alternateLocale: lang === 'es' ? ['es_MX', 'en_US'] : ['es_US', 'es_MX'],
    },
    twitter: { card: 'summary_large_image', title, description: desc },
  };
}

export function casoMetadata(lang: Lang): Metadata {
  const t = T[lang];
  return metadatos(lang, t.title, t.desc, t.path, ES_PATH, EN_PATH, 'article');
}

export function casosIndiceMetadata(lang: Lang): Metadata {
  const t = T[lang];
  return metadatos(lang, t.indiceTitle, t.indiceDesc, t.indice, ES_INDICE, EN_INDICE, 'website');
}

function video() {
  const v = getVideo(SLUG_VIDEO);
  if (!v) throw new Error(`Falta data/videos/${SLUG_VIDEO}.json`);
  return v;
}

/** Una cifra: el número grande arriba y su etiqueta debajo, en el orden del texto. */
function CifraGrande({ c, className = '' }: { c: Cifra; className?: string }) {
  return (
    <p className={className}>
      <strong className={numeroCls}>{c.n}</strong>
      <span className="mt-2 block text-pretty text-[18px] leading-[1.45] text-obsidian">{c.t}</span>
    </p>
  );
}

/** Renglones con el arranque en negrita, separados por líneas de 1 px. */
function Renglones({ items }: { items: Renglon[] }) {
  return (
    <ul className="mt-8 divide-y divide-linea border-y border-linea">
      {items.map((r) => (
        <li key={r.b} className="py-4 text-pretty text-[18px] leading-[1.55] text-obsidian">
          <strong className="font-semibold">{r.b}</strong>
          {r.t ? ` ${r.t}` : null}
        </li>
      ))}
    </ul>
  );
}

export function CasoSuperLeadsPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const inLanguage = en ? 'en-US' : 'es-US';
  const v = video();
  const embed = `https://www.youtube-nocookie.com/embed/${v.youtube}`;
  const corto = `https://www.youtube.com/shorts/${v.youtube}`;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      en ? ORG : { ...ORG, description: ORG_DESC_ES },
      PERSON,
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: t.h1,
        description: t.desc,
        url,
        mainEntityOfPage: url,
        inLanguage,
        datePublished: FECHA,
        dateModified: FECHA,
        image: `${BASE}${POSTER}`,
        author: { '@id': PERSON['@id'] },
        publisher: { '@id': ORG_ID },
        about: { '@type': 'Organization', name: 'SuperLeads', url: 'https://superleads.mx' },
        video: { '@id': `${url}#video` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        citation: t.fuentes.map((f) => f.href),
      },
      {
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: v.title,
        description: t.desc,
        thumbnailUrl: `${BASE}${POSTER}`,
        uploadDate: v.uploadDate,
        duration: `PT${v.seconds}S`,
        embedUrl: embed,
        contentUrl: corto,
        transcript: v.transcript,
        inLanguage: 'es',
        publisher: { '@id': ORG_ID },
        isPartOf: { '@id': `${url}#article` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.inicio, item: BASE },
          { '@type': 'ListItem', position: 2, name: t.casos, item: `${BASE}${t.indice}` },
          { '@type': 'ListItem', position: 3, name: 'SuperLeads', item: url },
        ],
      },
    ],
  };

  return (
    <div lang={inLanguage} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main className="[--section-gap:72px] lg:[--section-gap:112px]">
        {/* El encabezado ES el video. Celular: ceja + h1, el póster (300 px, centrado) y debajo bajada y pie; todo lo
            de arriba del botón de reproducir cabe en 390×844. Desde lg, dos columnas: texto a la izquierda y el
            reproductor (340 × 604) a la derecha, dentro de 1440×900. */}
        <header className="pb-[var(--section-gap)] pt-6 lg:pt-12">
          <Wrap>
            <div className="grid gap-y-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[1fr_auto] lg:gap-x-16 lg:gap-y-0 xl:gap-x-24">
              <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
                <p className="eyebrow mb-3">{t.ceja}</p>
                <h1 className="text-balance sm:max-w-[18ch] text-[28px] !leading-[1.06] !tracking-[-0.04em] text-obsidian sm:text-[40px] lg:text-[length:clamp(44px,4.2vw,60px)] lg:!tracking-[-0.05em]">
                  {t.h1}
                </h1>
              </div>
              <VideoCaso
                youtube={v.youtube}
                title={v.title}
                poster={POSTER}
                transcript={v.transcript}
                etiquetaBoton={t.reproducir}
                etiquetaTranscripcion={t.transcripcion}
                en={en}
                className="mx-auto w-full max-w-[300px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none"
              />
              <div className="lg:col-start-1 lg:row-start-2 lg:pb-10">
                <p className="mt-1 max-w-[32em] text-pretty text-sub font-medium text-obsidian lg:mt-6">{t.bajada}</p>
                <p className="mt-5 max-w-[36em] border-l border-obsidian pl-4 text-pretty text-body text-obsidian">{t.pie}</p>
              </div>
            </div>
          </Wrap>
        </header>

        <Wrap>
          <div className={columnaCls}>
            {/* En corto: justo debajo del encabezado. */}
            <section aria-labelledby="en-corto-h" className={seccionCls}>
              <h2 id="en-corto-h" className={h2Cls}>
                {t.enCortoH}
              </h2>
              <ul className="mt-6 divide-y divide-linea border-y border-linea">
                {t.enCorto.map((r) => (
                  <li key={r.b} className="py-4 text-pretty text-[18px] leading-[1.55] text-obsidian">
                    <strong className="font-semibold">{r.b}</strong> {r.t}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="problema-h" className={seccionCls}>
              <h2 id="problema-h" className={h2Cls}>
                {t.problemaH}
              </h2>
              {t.problemaIntro.map((p) => (
                <p key={p} className={parrafoCls}>
                  {p}
                </p>
              ))}
              <ul className="mt-8 grid border-y border-linea sm:grid-cols-2">
                {t.problemaCifras.map((c, i) => (
                  <li key={c.n} className={`py-6 ${i > 0 ? 'border-t border-linea sm:border-l sm:border-t-0 sm:pl-6' : 'sm:pr-6'}`}>
                    <CifraGrande c={c} />
                  </li>
                ))}
              </ul>
              {t.problemaParrafos.map((p) => (
                <p key={p} className={parrafoCls}>
                  {p}
                </p>
              ))}
              <p className="mt-5 text-body">
                <a href={t.problemaLiga.href} target="_blank" rel="noopener" className="liga">
                  {t.problemaLiga.label}
                </a>
              </p>
            </section>

            <section aria-labelledby="equipo-h" className={seccionCls}>
              <h2 id="equipo-h" className={h2Cls}>
                {t.equipoH}
              </h2>
              <ol className="mt-8 divide-y divide-linea border-y border-linea">
                {t.equipo.map((x, i) => (
                  <li key={x.b} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-6">
                    <span className="mono-label pt-[2px] tabular-nums text-obsidian">{String(i + 1).padStart(2, '0')}</span>
                    <p className="text-pretty text-[18px] leading-[1.55] text-obsidian">
                      <strong className="font-semibold">{x.b}</strong> {x.t}
                    </p>
                  </li>
                ))}
              </ol>
              <p className={parrafoCls}>{t.equipoCierre}</p>
            </section>

            <section aria-labelledby="dirige-h" className={seccionCls}>
              <h2 id="dirige-h" className={h2Cls}>
                {t.dirigeH}
              </h2>
              <p className={parrafoCls}>{t.dirigeIntro}</p>
              <Renglones items={t.dirige} />
              <p className="mt-5 text-pretty text-body">
                <a href={t.dirigeLiga.href} target="_blank" rel="noopener" className="liga">
                  {t.dirigeLiga.label}
                </a>
              </p>
            </section>
          </div>

          {/* Quién lo armó. Celular: título, foto (240 px) y debajo la frase y el texto. Desde lg, la foto a la
              izquierda (fija al bajar) y a la derecha la frase grande y el texto en la columna de lectura. Sale de la
              columna de 44em para que quepan las dos. Mismo lenguaje de la página: líneas de 1 px, sin tarjetas. */}
          <section aria-labelledby="quien-h" className={seccionCls}>
            <h2 id="quien-h" className={h2Cls}>
              {t.quienH}
            </h2>
            <div className="mt-8 grid gap-y-8 lg:grid-cols-[280px_minmax(0,44em)] lg:items-start lg:gap-x-16 xl:gap-x-20">
              <Image
                src={FOTO_VICTOR.src}
                alt={FOTO_VICTOR.alt}
                width={FOTO_VICTOR.ancho}
                height={FOTO_VICTOR.alto}
                sizes="(min-width: 1024px) 280px, 100vw"
                className="block h-auto w-full max-w-[420px] rounded-[4px] lg:sticky lg:top-24 lg:max-w-none"
              />
              <div>
                <p className="text-balance text-[length:clamp(28px,2.8vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em] text-obsidian">
                  {t.quienFrase}
                </p>
                <p className={`${parrafoCls} mt-8`}>{t.quienIntro}</p>
                <Renglones items={t.quienTramos} />
                {t.quienCierre.map((p) => (
                  <p key={p} className={parrafoCls}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>

          <div className={columnaCls}>
            <section aria-labelledby="mal-h" className={seccionCls}>
              <h2 id="mal-h" className={h2Cls}>
                {t.malH}
              </h2>
              <Renglones items={t.mal} />
            </section>
          </div>
        </Wrap>

        {/* La única banda azul de la página, a todo lo ancho, con letra blanca. */}
        <section aria-labelledby="sigue-h" className="banda py-[clamp(64px,8vw,112px)]">
          <Wrap>
            <div className={columnaCls}>
              <h2 id="sigue-h" className={`${h2Cls} !text-white`}>
                {t.sigueH}
              </h2>
              {t.sigue.map((p) => (
                <p key={p} className={`${parrafoCls} !text-white`}>
                  {p}
                </p>
              ))}
              <p className="mt-8 border-l-2 border-white pl-5 text-pretty text-[length:clamp(22px,2.4vw,28px)] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                {t.regla}
              </p>
              <p className={`${parrafoCls} mt-8 !text-white`}>{t.sigueCierre}</p>
            </div>
          </Wrap>
        </section>

        <Wrap>
          <div className={`${columnaCls} pt-[var(--section-gap)]`}>
            {/* Cierre: un solo botón. */}
            <section aria-labelledby="negocio-h" className={seccionCls}>
              <h2 id="negocio-h" className={h2Cls}>
                {t.negocioH}
              </h2>
              {t.negocio.map((p) => (
                <p key={p} className={parrafoCls}>
                  {p}
                </p>
              ))}
              <p className="mt-8">
                <Link href={t.boton.href} className="btn-fill">
                  {t.boton.label}
                </Link>
              </p>
            </section>

            <section aria-labelledby="fuentes-h" className="pb-4">
              <h2 id="fuentes-h" className="text-titular-chico text-obsidian">
                {t.fuentesH}
              </h2>
              <ul className="mt-5 divide-y divide-linea border-y border-linea">
                {t.fuentes.map((f) => (
                  <li key={f.href} className="py-3 text-body">
                    <a href={f.href} target="_blank" rel="noopener" className="liga">
                      {f.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-body">
                <Link href={t.otro.href} hrefLang={en ? 'es-US' : 'en-US'} className="liga">
                  {t.otro.label}
                </Link>
              </p>
            </section>
          </div>
        </Wrap>
      </main>
      <HomeFooter />
    </div>
  );
}

/** Índice mínimo: /casos ↔ /en/case-studies. Un h1, una frase y la liga al caso. */
export function CasosIndicePage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.indice}`;
  const inLanguage = en ? 'en-US' : 'es-US';
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: t.indiceH1,
        description: t.indiceDesc,
        inLanguage,
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        hasPart: [{ '@id': `${BASE}${t.path}#article` }],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.inicio, item: BASE },
          { '@type': 'ListItem', position: 2, name: t.casos, item: url },
        ],
      },
    ],
  };
  return (
    <div lang={inLanguage} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main className="[--section-gap:72px] lg:[--section-gap:112px]">
        <Wrap className="pb-[var(--section-gap)] pt-12 sm:pt-20">
          <h1 className="text-balance text-heading-lg text-obsidian">{t.indiceH1}</h1>
          <p className="mt-5 max-w-[44em] text-pretty text-sub font-medium text-obsidian">{t.indiceFrase}</p>
          <ul className="mt-10 max-w-[44em] border-y border-linea">
            <li className="py-5">
              <p className="eyebrow mb-2">{t.ceja}</p>
              <Link href={t.path} className="liga text-[20px] !font-semibold">
                {t.title}
              </Link>
            </li>
          </ul>
          <p className="mt-10 text-body">
            <Link href={en ? ES_INDICE : EN_INDICE} hrefLang={en ? 'es-US' : 'en-US'} className="liga">
              {en ? 'Casos, en español' : 'Case studies, in English'}
            </Link>
          </p>
        </Wrap>
      </main>
      <HomeFooter />
    </div>
  );
}
