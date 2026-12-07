import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { LeEntroONo } from '@/components/site/LeEntroONo';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, type Ejemplo, type ItemMuestra } from '@/lib/limpieza';
import { EN_PATH, ES_PATH, T, ligaCls, type Lang } from '@/components/site/agenteLimpiezaTextos';
import { conLigaPlanes } from '@/components/site/incluidoPlanes';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-015 «Agente de contratos de limpieza y jardinería» / «Cleaning Contracts Agent» (gerencia de producto).
 * Sin precio propio: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Pareja ES/EN con hreflang recíproco: /agente-contratos-de-limpieza ↔ /en/how-to-get-cleaning-contracts.
 * Herramienta gratis «¿Le entro o no?» en el navegador (0 tokens) con data/agente-limpieza/reglas.json; llamado =
 * solicitud a /api/interes (p-015). Muestra = data/agente-limpieza/muestra.json, salida real de
 * ~/.hermes/omona/pmf/entrega/p-015/agente.py muestra. Sin Offer en JSON-LD mientras no haya cobro.
 */

const PRODUCTO = 'p-015';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const SECCIONES = ['urgentes', 'caben', 'descartadas'] as const;

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'negocio', label: 'Nombre de tu empresa', tipo: 'texto', placeholder: 'Limpieza Estrella', requerido: true },
    {
      name: 'giro',
      label: 'Giro',
      tipo: 'opcion',
      opciones: [
        { v: 'limpieza', l: 'Limpieza comercial' },
        { v: 'jardineria', l: 'Jardinería' },
        { v: 'los_dos', l: 'Los dos' },
      ],
    },
    { name: 'zona', label: 'Condado o código postal', tipo: 'texto', placeholder: 'Harris County o 77002' },
    { name: 'estado', label: 'Estado', tipo: 'texto', placeholder: 'TX', mono: true },
    {
      name: 'tamano',
      label: '¿Cuántos empleados tienes?',
      tipo: 'opcion',
      opciones: [
        { v: '1-5', l: 'De 1 a 5' },
        { v: '6-20', l: 'De 6 a 20' },
        { v: '21-50', l: 'De 21 a 50' },
      ],
    },
    {
      name: 'contratos',
      label: '¿Ya tienes contratos?',
      tipo: 'opcion',
      opciones: [
        { v: 'ninguno', l: 'Ninguno todavía' },
        { v: 'privados', l: 'Privados' },
        { v: 'gobierno', l: 'De gobierno' },
      ],
    },
    {
      name: 'idiomas',
      label: 'Idiomas de tus clientes',
      tipo: 'opcion',
      opciones: [
        { v: 'es', l: 'Español' },
        { v: 'es_en', l: 'Español e inglés' },
        { v: 'en', l: 'Inglés' },
      ],
    },
    { name: 'web', label: 'Tu página web (si tienes)', tipo: 'texto', placeholder: 'limpiezaestrella.com' },
  ],
  en: [
    { name: 'negocio', label: 'Your business name', tipo: 'texto', placeholder: 'Bright Star Cleaning', requerido: true },
    {
      name: 'giro',
      label: 'Trade',
      tipo: 'opcion',
      opciones: [
        { v: 'limpieza', l: 'Commercial cleaning' },
        { v: 'jardineria', l: 'Landscaping' },
        { v: 'los_dos', l: 'Both' },
      ],
    },
    { name: 'zona', label: 'County or ZIP code', tipo: 'texto', placeholder: 'Harris County or 77002' },
    { name: 'estado', label: 'State', tipo: 'texto', placeholder: 'TX', mono: true },
    {
      name: 'tamano',
      label: 'How many employees do you have?',
      tipo: 'opcion',
      opciones: [
        { v: '1-5', l: '1 to 5' },
        { v: '6-20', l: '6 to 20' },
        { v: '21-50', l: '21 to 50' },
      ],
    },
    {
      name: 'contratos',
      label: 'Do you have contracts already?',
      tipo: 'opcion',
      opciones: [
        { v: 'ninguno', l: 'None yet' },
        { v: 'privados', l: 'Private' },
        { v: 'gobierno', l: 'Government' },
      ],
    },
    {
      name: 'idiomas',
      label: 'Your customers’ languages',
      tipo: 'opcion',
      opciones: [
        { v: 'es_en', l: 'English and Spanish' },
        { v: 'en', l: 'English' },
        { v: 'es', l: 'Spanish' },
      ],
    },
    { name: 'web', label: 'Your website (if you have one)', tipo: 'texto', placeholder: 'brightstarcleaning.com' },
  ],
};

export function agenteLimpiezaMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: {
      canonical: url,
      languages: {
        'es-MX': `${BASE}${ES_PATH}`,
        'es-US': `${BASE}${ES_PATH}`,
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
      locale: lang === 'es' ? 'es_MX' : 'en_US',
      alternateLocale: lang === 'es' ? ['es_US', 'en_US'] : ['es_MX', 'es_US'],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

function Item({ it, lang }: { it: ItemMuestra; lang: Lang }) {
  const t = T[lang];
  const renglon = lang === 'es' ? it.renglon_es : it.renglon_en;
  const marca = lang === 'es' ? it.marca_es : it.marca_en;
  const motivo = lang === 'es' ? it.motivo_es : it.motivo_en;
  return (
    <li className="py-3.5" data-item={it.id}>
      <p lang="en" className="text-base font-medium text-obsidian [overflow-wrap:anywhere]">
        {it.titulo}
      </p>
      <p className="mono-label mt-1 text-graphite">{[it.agencia, it.lugar].filter(Boolean).join(' · ')}</p>
      <p className="mt-1.5 text-base leading-[1.5] text-charcoal">{renglon}</p>
      {marca && <p className="mt-1.5 text-base font-semibold text-obsidian">{marca}</p>}
      {motivo && <p className="mt-1.5 text-base font-semibold text-obsidian">→ {motivo}</p>}
      <p className="mt-1.5">
        <a href={it.liga} target="_blank" rel="noopener" className="liga text-base">
          {t.verAviso}
        </a>
      </p>
    </li>
  );
}

function Correo({ ej, lang }: { ej: Ejemplo; lang: Lang }) {
  const c = ej.correo;
  return (
    <figure className="mt-6 min-w-0 max-w-[72ch] border-y border-hair" data-ejemplo={ej.estado}>
      <figcaption className="mono-label border-b border-hair py-2 text-graphite">
        {ej.cliente.negocio} · {ej.cliente.zona} · {c.asunto[lang]}
      </figcaption>
      <p className="pt-3 text-base leading-[1.5] text-charcoal">{ej.por_que_estado[lang]}</p>
      <p className="pt-3 text-body leading-[1.5] text-obsidian">{c.encabezado[lang]}</p>
      {SECCIONES.filter((k) => c[k].length > 0).map((k) => (
        <div key={k} className="pt-4" data-seccion={k}>
          <h3 className="text-body font-semibold text-obsidian">{c.secciones[k][lang]}</h3>
          <ol className="mt-2 divide-y divide-hair border-y border-hair">
            {c[k].map((it) => (
              <Item key={it.id} it={it} lang={lang} />
            ))}
          </ol>
        </div>
      ))}
      <p className="pt-4 text-base leading-[1.5] text-charcoal">{c.fuera_zona_txt[lang]}</p>
      {c.vacio && <p className="pt-3 text-body leading-[1.5] text-obsidian">{c.vacio[lang]}</p>}
      {c.carta && (
        <div className="pt-4" data-seccion="carta">
          <h3 className="text-body font-semibold text-obsidian">{T[lang].cartaH}</h3>
          <pre className="mt-2 whitespace-pre-wrap [overflow-wrap:anywhere] border-y border-hair py-3.5 font-sans text-body leading-[1.5] text-obsidian">
            {c.carta[lang]}
          </pre>
        </div>
      )}
      <p className="py-3 text-body leading-[1.5] text-charcoal">{c.pie[lang]}</p>
    </figure>
  );
}

export function AgenteLimpiezaPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const ej0 = MUESTRA.ejemplos[0];
  const vistaItem = ej0 ? (ej0.correo.urgentes[0] || ej0.correo.caben[0]) : undefined;
  const vista = vistaItem
    ? (() => {
        const partes = (lang === 'en' ? vistaItem.renglon_en : vistaItem.renglon_es).split(' · ');
        return { titulo: vistaItem.titulo, lugar: vistaItem.lugar, linea: [partes[0], partes[4]].filter(Boolean).join(' · ') };
      })()
    : null;
  const tuyos0 = ej0 ? ej0.correo.urgentes.length + ej0.correo.caben.length + ej0.correo.descartadas.length : 0;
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
        inLanguage: en ? 'en-US' : 'es-MX',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': `${url}#service` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: t.nombre,
        description: t.desc,
        serviceType: en ? 'Government cleaning and landscaping bid alerts' : 'Agente de contratos de limpieza y jardinería',
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'Country', name: 'US' }],
        availableLanguage: ['es', 'en'],
        url,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: en ? 'en-US' : 'es-MX',
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-MX'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
          {/* Orden del pitch: nombre → h1 (tensión) → para quién y qué llega → cifra con fuente → por qué ahora →
              precio y un botón. En celular el precio y el botón suben (order) para quedar arriba del pliegue de 390×844;
              el HTML conserva el orden del pitch. */}
          <div className="mx-auto flex w-full max-w-[1080px] flex-col px-6 lg:px-12">
            <p className="mono-label text-graphite">{t.nombre}</p>
            <h1 className="mt-3 text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
            <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal max-sm:order-2">{t.cifra}</p>
            <p className="mt-3 max-w-[62ch] text-pretty text-base leading-[1.5] text-charcoal max-sm:order-2">{t.ahora}</p>
            {vista ? (
              <figure className="mt-5 max-w-[62ch] border-y border-hair py-3 max-sm:order-2" data-vista="hero">
                <figcaption className="mono-label text-graphite">{t.vistaH}</figcaption>
                <p lang="en" className="mt-1.5 text-pretty text-body font-medium leading-[1.5] text-obsidian">
                  {vista.titulo} · {vista.lugar}
                </p>
                <p className="mt-1 text-pretty text-base leading-[1.5] text-charcoal">{vista.linea}</p>
              </figure>
            ) : null}
            <div className="mt-6 flex max-w-[72ch] flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4 max-sm:order-1">
              <p className="tabular-nums">
                <a href={INCLUIDO_PLANES.href} className={`${ligaCls} block text-body`}>
                  {INCLUIDO_PLANES[lang]}
                </a>
              </p>
              <a href="#pedir" className="btn-fill">
                {t.pedir}
              </a>
              <p className="basis-full text-base leading-[1.5] text-charcoal">{t.llave}</p>
            </div>
          </div>
        </section>

        <section id="herramienta" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="herramienta-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="herramienta-h" className={h2Cls}>
              {t.herrH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.herrSub}</p>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.palabras}</p>
            <LeEntroONo lang={lang} ruta={t.path} />
            {ej0 && (
              <p className="mt-6 max-w-[72ch] text-body leading-[1.5] text-charcoal">
                {t.escala(ej0.cliente.negocio, tuyos0, ej0.correo.fuera_zona)}
              </p>
            )}

            <div className="pt-14">
              <h2 className={h2Cls}>{t.diaH}</h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.diaIntro}</p>
              <ol className="mt-6 divide-y divide-hair border-y border-hair">
                {t.dia.map(([n, d], i) => (
                  <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_26ch_minmax(0,1fr)]">
                    <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-base font-medium text-obsidian">{n}</span>
                    <span className="col-start-2 text-base leading-[1.5] text-charcoal sm:col-start-3">{d}</span>
                  </li>
                ))}
              </ol>
              <h3 className="mt-6 text-body font-semibold text-obsidian">{t.fueraH}</h3>
              <ul className="mt-2 divide-y divide-hair border-y border-hair">
                {t.fuera.map((x) => (
                  <li key={x} className="py-3 text-base leading-[1.5] text-charcoal">
                    <span aria-hidden className="mr-2 text-graphite">
                      –
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-14" data-muestra={MUESTRA.lunes}>
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mono-label mt-3 text-graphite">
                {MUESTRA.rotulo[lang]} {t.muestraCorreo(MUESTRA.lunes_txt[lang])}
              </p>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.muestraSub}</p>
              {MUESTRA.ejemplos.map((ej) => (
                <Correo key={ej.estado} ej={ej} lang={lang} />
              ))}
            </div>

            <div className="grid gap-10 pt-14 lg:grid-cols-2">
              <div>
                <h2 className={h2Cls}>{t.datosH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.datos.map((x, i) => (
                    <li key={i} className="py-3.5 text-base leading-[1.55] text-charcoal">
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-base leading-[1.5] text-charcoal">{t.diferencia}</p>
              </div>
              <div>
                <h2 className={h2Cls}>{t.candadosH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.candados.map((x) => (
                    <li key={x} className="py-3.5 text-body font-semibold text-obsidian">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-10 pt-14 lg:grid-cols-2">
              <div>
                <h2 className={h2Cls}>{t.comoH}</h2>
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
                <p className="mt-3 text-base font-semibold text-obsidian">{t.cupo}</p>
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

            <section id="pedir" className="scroll-mt-20 pt-14" aria-labelledby="pedir-h">
              <h2 id="pedir-h" className={h2Cls}>
                {t.pedirH}
              </h2>
              <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{conLigaPlanes(t.pedirSub, ligaCls)}</p>
              <FormularioInteres lang={lang} producto={PRODUCTO} ruta={t.path} campos={CAMPOS[lang]} boton={t.pedir} />
            </section>
          </div>
        </section>

        <section className="pb-12" aria-labelledby="faq">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq" className={h2Cls}>
              {t.faqH}
            </h2>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faq.map(([q, a]) => (
                <div key={q} className="py-4">
                  <h3 className="text-body font-semibold text-obsidian">{q}</h3>
                  <p className="mt-1.5 max-w-[72ch] text-body leading-[1.5] text-charcoal">{conLigaPlanes(a, ligaCls)}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-base text-stone">
              <Link href={t.otro.href} className="liga">
                {t.otro.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.mantenimiento.href} className="liga">
                {t.mantenimiento.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.seguimiento.href} className="liga">
                {t.seguimiento.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.contratistas.href} className="liga">
                {t.contratistas.label} →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
