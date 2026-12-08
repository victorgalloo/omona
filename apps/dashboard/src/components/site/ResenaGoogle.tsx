import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { DiagnosticoResenaGoogle } from '@/components/site/DiagnosticoResenaGoogle';
import { ES_PATH, EN_PATH, PRECIO, T, type Lang } from '@/components/site/resenaGoogleTextos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { FUENTES, MUESTRA, textoGiro, type Caso } from '@/lib/resenaGoogle';

/**
 * Producto p-017 «Kit para quitar una reseña falsa de Google» (gerencia de producto, carril SEO/GEO).
 * Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Pareja ES/EN con hreflang recíproco: /quitar-resena-falsa-google ↔ /en/how-to-remove-google-reviews.
 * Revisión en el navegador (0 tokens) con las reglas de data/resena-google/reglas.json, cada una con su página oficial
 * de Google. Llamado = solicitud a /api/interes (producto p-017) con las respuestas de la revisión.
 * Entrega sin tokens: ~/.hermes/omona/pmf/entrega/p-017/generar.py (mismas reglas). La muestra (héroe y #muestra) es su
 * salida real, leída de data/resena-google/muestra.json: no se escribe a mano.
 * Molde: ResenaYelp.tsx (p-014), sin calculadora. Textos en resenaGoogleTextos.tsx.
 */

export { ES_PATH, EN_PATH, PRECIO };

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const preCls = 'whitespace-pre-wrap [overflow-wrap:anywhere] text-base leading-[1.5] text-obsidian';

export function resenaGoogleMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: {
      canonical: url,
      languages: {
        'es-US': `${BASE}${ES_PATH}`,
        'es-MX': `${BASE}${ES_PATH}`,
        'en-US': `${BASE}${EN_PATH}`,
        en: `${BASE}${EN_PATH}`,
        'x-default': `${BASE}${ES_PATH}`,
      },
    },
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

function Casilla({ children }: { children: ReactNode }) {
  return (
    <li className="grid grid-cols-[1.5rem_minmax(0,1fr)] py-1 text-body leading-[1.5] text-obsidian">
      <span aria-hidden className="tabular-nums">
        ☐
      </span>
      <span>{children}</span>
    </li>
  );
}

function Estrellas({ n, label }: { n: number; label: string }) {
  return (
    <span className="tabular-nums text-obsidian" aria-label={label} role="img">
      {'★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n))}
    </span>
  );
}

/** Primeros ~220 caracteres, cortados en un espacio, con «…». */
function recorte(s: string, n = 220): string {
  if (s.length <= n) return s;
  const corte = s.slice(0, n);
  const i = corte.lastIndexOf(' ');
  return `${(i > 0 ? corte.slice(0, i) : corte).replace(/[\s,;:]+$/, '')}…`;
}

function CasoCompleto({ c, lang }: { c: Caso; lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  return (
    <article className="min-w-0 border-y border-hair" data-caso={c.categoria}>
      <h3 className="mono-label border-b border-hair py-2 text-graphite">{`${c.negocio} · ${c.ciudad} · ${textoGiro(c.giro, lang)}`}</h3>
      <div className="grid gap-6 py-4 lg:grid-cols-2">
        <div className="min-w-0">
          <p className="mono-label text-graphite">{t.resenaLbl}</p>
          <p className="mt-1 text-base leading-[1.5] text-charcoal">
            <Estrellas n={c.resena.estrellas} label={t.estrellas(c.resena.estrellas)} />{' '}
            <span className="font-medium text-obsidian">{c.resena.autor}</span> · <span className="tabular-nums">{c.resena.fecha}</span>
          </p>
          <p className="mt-1 text-body leading-[1.5] text-obsidian" lang="en">
            “{c.resena.texto}”
          </p>
          {c.situaciones?.length > 0 && (
            <>
              <p className="mono-label mt-4 text-graphite">{t.situacionLbl}</p>
              <ul className="mt-1">
                {c.situaciones.map((s) => (
                  <li key={s.id} className="py-1 text-base leading-[1.5] text-charcoal" data-situacion={s.id}>
                    <span className="font-medium text-obsidian">{en ? s.causa_en : s.causa_es}</span> {en ? s.regla_en : s.regla_es}{' '}
                    <a href={FUENTES[s.fuente]} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
                      {t.paginaGoogle}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="mono-label mt-4 text-graphite">{t.categoriaLbl}</p>
          <p className="mt-1 text-body font-semibold text-obsidian">{en ? c.categoria_en : c.categoria_es}</p>
          <p className="mono-label mt-4 text-graphite">{t.reglaLbl}</p>
          <p className="mt-1 text-base leading-[1.5] text-charcoal">
            {en ? c.regla_en : c.regla_es}{' '}
            <a href={FUENTES[c.fuente]} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
              {t.paginaGoogle}
            </a>
          </p>
          <p className="mono-label mt-4 text-graphite">{t.pruebaLbl}</p>
          <ul className="mt-1">
            {(en ? c.evidencia_en : c.evidencia_es).map((x) => (
              <Casilla key={x}>{x}</Casilla>
            ))}
          </ul>
          {c.duenos && (
            <>
              <p className="mono-label mt-4 text-stone">{t.duenosLbl}</p>
              <p className="mt-1 text-base leading-[1.5] text-charcoal">
                {c.duenos[lang]}{' '}
                <a href={FUENTES[c.duenos.fuente]} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
                  ↗
                </a>
              </p>
            </>
          )}
        </div>
        <div className="min-w-0">
          <p className="mono-label text-graphite">{t.reporteLbl}</p>
          <pre className={`${preCls} mt-1`} lang="en">
            {c.reporte_en}
          </pre>
          {!en && (
            <>
              <p className="mono-label mt-4 text-graphite">{t.traduccionLbl}</p>
              <pre className={`${preCls} mt-1`}>{c.reporte_es}</pre>
            </>
          )}
          <p className="mono-label mt-4 text-graphite">{t.pasosLbl}</p>
          <ol className="mt-1">
            {(en ? c.pasos_en : c.pasos_es).map((x, i) => (
              <li key={x} className="grid grid-cols-[1.5rem_minmax(0,1fr)] py-1 text-base leading-[1.5] text-charcoal">
                <span className="tabular-nums text-graphite">{i + 1}.</span>
                <span>{x}</span>
              </li>
            ))}
          </ol>
          <p className="mono-label mt-4 text-graphite">{t.respuestaLbl}</p>
          <p className="mt-1 text-base leading-[1.5] text-charcoal">{en ? c.respuesta_en : c.respuesta_es}</p>
        </div>
      </div>
    </article>
  );
}

export function ResenaGooglePage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const heroe = MUESTRA.casos[0];
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      en ? ORG : { ...ORG, description: ORG_DESC_ES },
      PERSON,
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: t.title,
        description: t.desc,
        inLanguage: en ? 'en-US' : 'es-US',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: en ? 'en-US' : 'es-US',
        mainEntity: t.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-US'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
          {/* Orden del pitch en el HTML: nombre → h1 (tensión) → dato → por qué ahora → muestra real → precio.
              En móvil (order) el precio sube después del dato y el «por qué ahora» y la muestra bajan, para que precio y
              botón queden arriba del pliegue de 390×844. Molde: héroe de ResenaYelp.tsx. */}
          <div className="mx-auto grid w-full max-w-[1080px] gap-x-12 gap-y-3 px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:px-12">
            <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">
              <p className="text-body font-semibold text-obsidian sm:text-sub">{t.nombre}</p>
              <h1 className="mt-2 max-w-[24ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
              <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian" data-dato="google-2025">
                {t.dato}
              </p>
            </div>
            <p className="max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal max-lg:order-3 lg:col-start-1 lg:row-start-2">
              {t.ahora}
            </p>
            <figure
              className="min-w-0 self-start border-y border-hair max-lg:order-4 max-lg:mt-3 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-1"
              data-muestra="heroe"
            >
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraHeroCap}</figcaption>
              <p className="mono-label pt-3 text-graphite">{t.resenaLbl}</p>
              <p className="pt-1 text-base leading-[1.5] text-charcoal">
                <Estrellas n={heroe.resena.estrellas} label={t.estrellas(heroe.resena.estrellas)} />{' '}
                <span className="font-medium text-obsidian">{heroe.resena.autor}</span>
              </p>
              <p className="pt-1 text-body leading-[1.5] text-obsidian" lang="en">
                “{heroe.resena.texto}”
              </p>
              <dl className="mt-4 grid gap-2 border-t border-hair pt-2 text-body leading-[1.5]">
                <div className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-2">
                  <dt className="mono-label text-graphite">{t.categoriaLbl}</dt>
                  <dd className="font-semibold text-obsidian">{en ? heroe.categoria_en : heroe.categoria_es}</dd>
                </div>
                <div className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-2">
                  <dt className="mono-label text-graphite">{t.reportarLbl}</dt>
                  <dd className="text-obsidian">{t.reportableCorto[heroe.reportable]}</dd>
                </div>
              </dl>
              <p className="mono-label mt-4 border-t border-hair pt-2 text-graphite">{t.reporteCortoLbl}</p>
              <p className="pt-1 text-base leading-[1.5] text-charcoal [overflow-wrap:anywhere]" lang="en">
                {recorte(heroe.reporte_en)}
              </p>
              <p className="py-3">
                <a href="#muestra" className="liga text-base">
                  {t.verMuestra}
                </a>
              </p>
            </figure>
            <div className="max-lg:order-2 lg:col-start-1 lg:row-start-3 lg:mt-3">
              <div className="border-y border-hair py-3 sm:py-4">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <p className="tabular-nums">
                    <span className="text-titular-chico font-semibold leading-none text-obsidian">{`USD ${PRECIO}`}</span>
                    <span className="mono-label ml-2 text-grafito">{t.precioLbl}</span>
                  </p>
                  <a href="#diagnostico" className="btn-fill">
                    {t.diag}
                  </a>
                  <a href="#pedir" className="liga text-base">
                    {t.pedirLiga}
                  </a>
                </div>
                <p className="mt-2 max-w-[64ch] text-pretty text-base leading-[1.5] text-charcoal">{t.para}</p>
                <p className="mt-1 max-w-[64ch] text-pretty text-base leading-[1.5] text-stone">{t.diagNota}</p>
              </div>
            </div>
          </div>
        </section>

        <DiagnosticoResenaGoogle lang={lang} ruta={t.path} titulo={t.diagH} sub={t.diagSub} precio={PRECIO}>
          <section className="py-10 sm:py-12" aria-labelledby="muestra">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 text-base text-charcoal">{t.muestraSub}</p>
              <div className="mt-6 grid gap-8">
                {MUESTRA.casos.map((c) => (
                  <CasoCompleto key={c.negocio} c={c} lang={lang} />
                ))}
              </div>
              <p className="mt-8 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal" data-contexto="precios">
                {t.contexto}
              </p>
            </div>
          </section>

          <section className="py-10 sm:py-12" aria-labelledby="incluye">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <h2 id="incluye" className={h2Cls}>
                {t.incluyeH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.incluyeSub}</p>
              <ol className="mt-6 divide-y divide-hair border-y border-hair">
                {t.incluye.map((n, i) => (
                  <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                    <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-base leading-[1.5] text-obsidian">{n}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="py-10 sm:py-12" aria-labelledby="como">
            <div className="mx-auto grid w-full max-w-[1080px] gap-10 px-6 lg:grid-cols-2 lg:px-12">
              <div>
                <h2 id="como" className={h2Cls}>
                  {t.comoH}
                </h2>
                <ol className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.como.map(([n, h, d]) => (
                    <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                      <span className="mono-label tabular-nums text-graphite">{n}</span>
                      <span>
                        <span className="block text-base font-medium text-obsidian">{h}</span>
                        <span className="block text-base leading-[1.5] text-charcoal">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h2 className={h2Cls}>{t.noH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.no.map((x, i) => (
                    <li key={i} className="py-3.5 text-base leading-[1.5] text-charcoal">
                      <span aria-hidden className="mr-2 text-graphite">
                        –
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </DiagnosticoResenaGoogle>

        <section className="py-10 sm:py-12" aria-labelledby="faq">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq" className={h2Cls}>
              {t.faqH}
            </h2>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faq.map(({ q, a, fuente }) => (
                <div key={q} className="py-4">
                  <h3 className="text-body font-semibold text-obsidian">{q}</h3>
                  <p className="mt-1.5 max-w-[72ch] text-body leading-[1.5] text-charcoal">
                    {a}
                    {fuente && (
                      <>
                        {' '}
                        <a href={FUENTES[fuente]} className={ligaCls} rel="noopener" target="_blank">
                          {t.faqLiga}
                        </a>
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-[72ch] border-y border-hair py-4 text-pretty text-body leading-[1.5] text-charcoal" data-siguiente="p-014 p-006 p-003 p-012">
              {t.pie}
            </p>
            <p className="mt-8 text-base text-stone">
              <Link href={t.otro.href} className="liga">
                {t.otro.label} →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
