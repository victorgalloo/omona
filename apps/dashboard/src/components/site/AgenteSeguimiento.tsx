import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { GeneradorSeguimiento } from '@/components/site/GeneradorSeguimiento';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, sinNumero, type ItemLista } from '@/lib/seguimiento';
import { EN_PATH, ES_PATH, T, ligaCls, type Lang } from '@/components/site/agenteSeguimientoTextos';
import { conLigaPlanes } from '@/components/site/incluidoPlanes';
import { IMPLEMENTAR, INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-007 «Agente de seguimiento por WhatsApp» (gerencia de producto, carril a1: agentes que operan el proceso
 * comercial). Pedido directo de Victor (30-nov-2026). Nombre y promesa: ~/.hermes/omona/pmf/productos.json. Sin precio propio desde el
 * 2-dic-2026: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Pareja ES/EN con hreflang recíproco: /agente-seguimiento-whatsapp ↔ /en/quote-follow-up-agent.
 * Herramienta gratis en el navegador (0 tokens) con data/agente-seguimiento/reglas.json; llamado = solicitud a
 * /api/interes (p-007). Muestra = data/agente-seguimiento/muestra.json, salida real de
 * ~/.hermes/omona/pmf/entrega/p-007/agente.py muestra. Sin Offer en JSON-LD mientras no haya cobro.
 */

const PRODUCTO = 'p-007';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'negocio', label: 'Nombre del negocio', tipo: 'texto', placeholder: 'Climas Rivera', requerido: true },
    {
      name: 'giro',
      label: 'Giro',
      tipo: 'opcion',
      opciones: [
        { v: 'oficios', l: 'Oficios a domicilio (plomería, climas, electricidad…)' },
        { v: 'taller', l: 'Taller' },
        { v: 'clinica', l: 'Clínica o consultorio' },
        { v: 'salon', l: 'Salón o estética' },
        { v: 'seguros', l: 'Agencia de seguros' },
        { v: 'inmobiliaria', l: 'Inmobiliaria' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    { name: 'ciudad', label: 'Ciudad y estado', tipo: 'texto', placeholder: 'Monterrey, NL · Houston, TX' },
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
    { name: 'whatsapp', label: 'Tu WhatsApp (ahí te llega la lista)', tipo: 'texto', placeholder: '81 1234 5678' },
    {
      name: 'prospectos',
      label: '¿Cuántos prospectos te dejaron en visto este mes?',
      tipo: 'opcion',
      opciones: [
        { v: '1-10', l: 'De 1 a 10' },
        { v: '11-30', l: 'De 11 a 30' },
        { v: '31+', l: 'Más de 30' },
      ],
    },
  ],
  en: [
    { name: 'negocio', label: 'Business name', tipo: 'texto', placeholder: 'Rivera HVAC', requerido: true },
    {
      name: 'giro',
      label: 'Industry',
      tipo: 'opcion',
      opciones: [
        { v: 'oficios', l: 'Home services (plumbing, HVAC, electrical…)' },
        { v: 'taller', l: 'Auto shop' },
        { v: 'clinica', l: 'Clinic or practice' },
        { v: 'salon', l: 'Salon' },
        { v: 'seguros', l: 'Insurance agency' },
        { v: 'inmobiliaria', l: 'Real estate' },
        { v: 'otro', l: 'Other' },
      ],
    },
    { name: 'ciudad', label: 'City and state', tipo: 'texto', placeholder: 'Houston, TX' },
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
    { name: 'whatsapp', label: 'Your WhatsApp (where the list arrives)', tipo: 'texto', placeholder: '+1 210 555 0100' },
    {
      name: 'prospectos',
      label: 'How many leads left you on read this month?',
      tipo: 'opcion',
      opciones: [
        { v: '1-10', l: '1 to 10' },
        { v: '11-30', l: '11 to 30' },
        { v: '31+', l: 'More than 30' },
      ],
    },
  ],
};

export function agenteSeguimientoMetadata(lang: Lang): Metadata {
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

function Item({ it, i, lang }: { it: ItemLista; i: number; lang: Lang }) {
  const t = T[lang];
  const sit = (lang === 'es' ? it.situacion_es : it.situacion_en).toLowerCase();
  const nombre = it.nombre.split(' ')[0];
  return (
    <li className="py-3.5" data-item={it.id}>
      <p className="mono-label text-graphite">
        {i}. {it.nombre} · {sit} · {it.etiqueta} · {t.idioma(it.idioma)}
      </p>
      <pre lang={it.idioma} className="mt-1.5 whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
        {it.texto}
      </pre>
      <a href={sinNumero(it.liga)} target="_blank" rel="noopener" className="liga mt-1.5 inline-block text-base">
        {t.enviar(nombre)}
      </a>
    </li>
  );
}

export function AgenteSeguimientoPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const items = MUESTRA.items;
  const primero = items.findIndex((x) => x.idioma === lang && x.toque === 1);
  const heroIdx = Math.max(0, primero >= 0 ? primero : items.findIndex((x) => x.idioma === lang));
  const hero = items[heroIdx];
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
        <header className="portada-agente">
          <p className="eyebrow">{en ? 'Agents / Sales / WhatsApp' : 'Agentes / Ventas / WhatsApp'}</p>
          <h1>{en ? 'You sent a quote on WhatsApp.' : 'Mandaste la cotización por WhatsApp.'}<span>{en ? 'Now what?' : '¿Y ahora qué?'}</span></h1>
          <div className="entrada-agente">
            <p>{en ? 'Each morning, Omona shows you who to follow up with and drafts the message. You decide whether to send it.' : 'Cada mañana, Omona te dice a quién escribirle y te deja el mensaje listo. Tú decides si lo envías.'}</p>
            <div>
              <a className="btn-fill" href="#muestra">{en ? 'See example' : 'Ver ejemplo'}</a>
              <a className="btn-ghost" href="#planes-agente">{en ? 'See pricing' : 'Ver precios'}</a>
            </div>
          </div>
          <svg className="flujo-agente" viewBox="0 0 1320 600" role="img" aria-hidden="true">
<defs>
<pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
<circle cx="2" cy="2" r="1" fill="var(--estrella)" opacity=".19"/>
</pattern>
<g id="slab" stroke="var(--estrella)" strokeLinejoin="round" strokeWidth="1.6">
<path d="M-156 0v24L0 110 156 24V0" fill="var(--negro)"/>
<path d="M0 86v24"/>
<path d="M-156 0L0-86 156 0 0 86Z" fill="var(--negro)"/>
</g>
<path id="line" d="M225 312H1095"/>
</defs>
<rect width="1320" height="600" fill="url(#dots)"/>
<use href="#line" stroke="var(--estrella)" strokeWidth="2"/>
<use className="signal" href="#line" stroke="var(--estrella)" strokeWidth="6"/>
<g transform="translate(225 325)">
<use href="#slab"/>
<g transform="matrix(1 .53 0 1 -67 -240)" stroke="var(--estrella)" strokeWidth="2" fill="var(--negro)">
<rect width="132" height="224" rx="13" x="-10" y="6"/>
<rect width="132" height="224" rx="13"/>
<path d="M14 30h104v166H14Z" fill="var(--negro)" stroke="none"/>
<path d="M50 15h32M54 210h24"/>
<g fill="var(--estrella)" stroke="none">
<path d="M23 55h75v37H36L23 104Z"/>
<path d="M38 114h71v47l-12-10H38Z"/>
</g>
<path stroke="var(--negro)" d="M33 68h55m-55 10h39m-24 49h50m-50 10h40"/>
</g>
</g>
<g transform="translate(660 325)">
<use href="#slab"/>
<g fill="var(--negro)">
<g transform="translate(0 -35) scale(.68)">
<use href="#slab"/>
<path d="M-155 0L0-85 155 0 0 85Z"/>
</g>
<g transform="translate(0 -70) scale(.68)">
<use href="#slab"/>
<path d="M-155 0L0-85 155 0 0 85Z"/>
</g>
<g transform="translate(0 -105) scale(.68)">
<use href="#slab"/>
<path d="M-155 0L0-85 155 0 0 85Z"/>
</g>
<g transform="translate(0 -140) scale(.68)">
<use href="#slab"/>
<path d="M-155 0L0-85 155 0 0 85Z"/>
</g>
<g transform="translate(0 -175) scale(.68)">
<use href="#slab"/>
<path d="M-155 0L0-85 155 0 0 85Z"/>
</g>
</g>
<g transform="matrix(2.6 1.43 -2.6 1.43 0 -221)" color="var(--estrella)">
<path d="M4.876 26.063A15 15 0 1 1 5.937 27.124L10.966 22.095A7.905 7.905 0 1 0 9.905 21.034Z" fill="currentColor"/>
</g>
</g>
<g transform="translate(1095 325)">
<use href="#slab"/>
<g transform="matrix(1 -.54 0 1 -97 -100)" stroke="var(--estrella)" strokeWidth="2" fill="var(--negro)">
<path d="M-8 5V120H180V10Z"/>
<path d="M0 0H194V112H55L20 142V112H0Z" fill="var(--negro)"/>
<path d="M21 29h144M21 48h105M21 67h82" strokeWidth="4"/>
<path d="M128 80l10 10 22-26m-16 16 10 10 22-26" strokeWidth="4"/>
</g>
</g>
<g textAnchor="middle" fill="var(--estrella)" fontSize="27" fontWeight="700">
<text x="225" y="515">WhatsApp</text>
<text x="660" y="515">Omona</text>
<text x="1095" y="515">{en ? 'Review' : 'Revisión'}</text>
</g>
</svg>
        </header>
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
          {/* Orden del pitch en el HTML: tensión (con la cifra) → h1 → zoom out → muestra → precio. En móvil el precio
              sube antes de la muestra (order) para quedar arriba del pliegue de 390×844, como pide el encargo. */}
          <div className="mx-auto grid w-full max-w-[1080px] gap-x-12 gap-y-6 px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:px-12">
            <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">
              <p className="text-body text-charcoal">{t.tension}</p>
              <h2 className="mt-3 text-balance text-heading text-obsidian">{t.h1}</h2>
              <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            </div>
            <p className="max-w-[62ch] text-pretty text-sub leading-[1.38] text-obsidian max-lg:order-3 lg:col-start-1 lg:row-start-2">{t.zoom}</p>
            <figure className="min-w-0 self-start border-y border-hair max-lg:order-4 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-1">
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraHeroCap}</figcaption>
              <p className="pt-3 text-body leading-[1.5] text-charcoal" lang="es">
                {MUESTRA.encabezado}
              </p>
              <ol className="mt-1 border-t border-hair">
                <Item it={hero} i={heroIdx + 1} lang={lang} />
              </ol>
              <p className="border-t border-hair py-2">
                <a href="#muestra" className="liga text-base">
                  {t.muestraHeroMas(items.length - 1)}
                </a>
              </p>
            </figure>
            <div className="max-lg:order-2 lg:col-start-1 lg:row-start-3">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
                <p id="planes-agente" className="scroll-mt-24 tabular-nums">
                  <span className="mono-label block text-graphite">{t.nombre}</span>
                  <a href={INCLUIDO_PLANES.href} className={`${ligaCls} mt-1 block text-body`}>
                    {INCLUIDO_PLANES[lang]}
                  </a>
                  <Link href={IMPLEMENTAR[lang].href} className={`${ligaCls} mt-1 block text-body`}>
                    {IMPLEMENTAR[lang].label}
                  </Link>
                </p>
                <p className="w-full text-base leading-[1.5] text-charcoal">{t.llega}</p>
                <a href="#pedir" className="btn-fill">
                  {t.pedir}
                </a>
                <a href="#herramienta" className="liga text-base">
                  {t.herrLiga}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="herramienta" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="herramienta-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="herramienta-h" className={h2Cls}>
              {t.herrH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.herrSub}</p>
            <GeneradorSeguimiento lang={lang} ruta={t.path} />
            <p className="mt-6 max-w-[72ch] text-base">
              <Link href={t.guia.href} className="liga">
                {t.guia.label}
              </Link>
            </p>
            <p className="mt-6 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.escala}</p>

            <div className="pt-14">
              <h2 className={h2Cls}>{t.diaH}</h2>
              <ol className="mt-6 divide-y divide-hair border-y border-hair">
                {t.dia.map(([n, d], i) => (
                  <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_26ch_minmax(0,1fr)]">
                    <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-base font-medium text-obsidian">{n}</span>
                    <span className="col-start-2 text-base leading-[1.5] text-charcoal sm:col-start-3">{d}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-14">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.muestraSub}</p>
              <figure className="mt-6 min-w-0 max-w-[72ch] border-y border-hair" data-muestra="lista">
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">
                  {MUESTRA.negocio} · {MUESTRA.ciudad} · {MUESTRA.fecha}
                </figcaption>
                <p className="pt-3 text-body leading-[1.5] text-obsidian" lang="es">
                  {MUESTRA.encabezado}
                </p>
                <ol className="mt-2 divide-y divide-hair border-y border-hair">
                  {items.map((it, i) => (
                    <Item key={it.id} it={it} i={i + 1} lang={lang} />
                  ))}
                </ol>
                {MUESTRA.detenidos.length > 0 && (
                  <p className="pt-3 text-body leading-[1.5] text-charcoal" lang="es">
                    Ya no les escribo: {MUESTRA.detenidos.map((x) => x.texto).join(', ')}.
                  </p>
                )}
                <p className="py-3 text-body leading-[1.5] text-charcoal" lang="es">
                  {MUESTRA.pie}
                </p>
              </figure>
            </div>

            <div className="grid gap-10 pt-14 lg:grid-cols-2">
              <div>
                <h2 className={h2Cls}>{t.candadosH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.candados.map((x) => (
                    <li key={x} className="py-3.5 text-body font-semibold text-obsidian">
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-base leading-[1.5] text-charcoal">{t.candadosCodigo}</p>
              </div>
              <div>
                <h2 className={h2Cls}>{t.datosH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.datos.map((x, i) => (
                    <li key={i} className="py-3.5 text-base leading-[1.55] text-charcoal">
                      {x}
                    </li>
                  ))}
                </ul>
                <h2 className={`${h2Cls} mt-10`}>{t.apiH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.api.map((x, i) => (
                    <li key={i} className="py-3.5 text-base leading-[1.55] text-charcoal">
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
              <Link href={t.cobranza.href} className="liga">
                {t.cobranza.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.mantenimiento.href} className="liga">
                {t.mantenimiento.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.limpieza.href} className="liga">
                {t.limpieza.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.taxes.href} className="liga">
                {t.taxes.label} →
              </Link>
            </p>
            <p className="mt-3 max-w-[72ch] text-base">{en ? 'Want someone to prepare your posts every week?' : '¿Quieres que alguien te prepare tus publicaciones cada semana?'} <Link href={en ? '/en/small-business-marketing-plan' : '/plan-de-marketing'} className="liga">{en ? 'Marketing Plan and Content Agent' : 'Agente de marketing y contenido'}</Link></p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
