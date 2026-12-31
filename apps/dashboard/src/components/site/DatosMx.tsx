import { CorreoTexto } from '@/components/site/CorreoTexto';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Encabezado } from '@/components/site/Encabezado';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from './Home';
import { BASE, ORG, ORG_ID } from '@/lib/entidad';
import { agenda } from '@/lib/oferta';
import {
  CORREO_CORRECCIONES, DATOS, descripcionFuente, buscarEmpresas, enlaceBusqueda, fechaCorte, leer, ligaLicencia, metasDe,
  nombreLicencia, numero, totales, type ListaFuentes,
} from '@/lib/datosMx';
import { ExplorarMexico } from './ExplorarMexico';
import { DatosMercados } from './DatosMercados';
import { DatosBuscador } from './DatosBuscador';

export type Lang = 'es' | 'en';

/** Búsquedas de ejemplo comprobadas contra el servicio el 12-dic-2026 (cada una devuelve al menos una fuente). */
const EJEMPLOS = ['Bimbo', 'FEMSA', 'Cemex', 'El Puerto de Liverpool', 'Aeroméxico'];

export const T = {
  es: {
    path: '/datos',
    otro: { href: '/en/data', label: 'English' },
    title: 'Datos MX: busca empresas en fuentes oficiales',
    desc: 'Busca empresas por nombre o RFC y revisa sus registros con fuente, licencia y fecha de corte. Gratis.',
    ceja: 'Datos MX',
    h1: 'Empresas y mercados de México.',
    sub: 'Busca por razón social o RFC. Compara oportunidades de exportación por estado e industria. Gratis.',
    campo: 'Empresa o RFC de 12 caracteres',
    boton: 'Buscar',
    prueba: 'Prueba con',
    cifras: (f: string, r: string, c: string) => `${f} fuentes oficiales · ${r} registros · último corte: ${c}`,
    agentesH: 'Para agentes',
    agentesSub: 'La misma base, para que tu asistente de IA la consulte solo. Sin llave ni registro; 60 consultas por minuto.',
    conector: 'Liga del conector (MCP)',
    claude: 'Claude Code',
    chat: 'Claude o ChatGPT: Conectores → agregar conector personalizado → pega la liga del conector.',
    cursor: 'Cursor (~/.cursor/mcp.json)',
    openapi: 'Instrucciones para conectarte',
    llms: 'Guía para asistentes de IA',
    listaFuentes: 'Lista de fuentes para tu sistema',
    catH: 'Para programadores: conecta estos datos a tu sistema',
    catSub: '¿No programas? Sáltate esta parte. Si programas, hay una conexión gratis para consultar los datos desde otro sistema o con un asistente como ChatGPT o Claude.',
    ejemplo: 'Un ejemplo de lo que se averigua con estas fuentes:',
    algunas: 'Algunas de las instituciones:',
    fuentesH: 'De dónde salen los datos',
    fuentesSub: 'De cada fuente te decimos qué institución la publica, qué trae, hasta qué día llega y qué permiso da para usarla. También te damos la liga oficial.',
    fuentesLiga: 'Ver todas las fuentes',
    metodoH: 'Cómo cuidamos los datos',
    metodo: [
      'En la búsqueda por RFC solo hay empresas e instituciones. No guardamos RFC de personas: son los de 13 caracteres.',
      'Cada dato dice qué institución lo publicó y hasta qué día llega. También trae la liga oficial, para que lo revises tú.',
      'Esto no sustituye a la fuente oficial: confirma ahí antes de decidir. Si una empresa no aparece, eso no prueba nada. Si aparece, su situación pudo cambiar después de la fecha que ves.',
    ],
    correccion: '¿Es tu empresa y hay un error? Escríbenos a',
    avisos: 'avisos y correcciones',
    privacidad: 'aviso de privacidad',
    resH: (q: string) => `Empresas: «${q}»`,
    subCorto: 'Lo que publican el SAT, el INEGI, Profeco, Compras MX y otras fuentes oficiales, agrupado por empresa. Da clic en un renglón para ver cada dato con su institución, su fecha de corte y su liga oficial.',
    cifrasH: 'El servicio hoy',
    mejor: 'Coincidencia principal',
    registros: (n: number, t?: number) => (t && t > n ? `${numero(n)} de ${numero(t)} registros` : `${numero(n)} registro${n === 1 ? '' : 's'}`),
    corte: 'corte',
    ligaOficial: 'liga oficial',
    licencia: 'licencia',
    otras: 'Otras coincidencias',
    nada: 'No la encontramos en las fuentes que hoy están en línea. No estar en una fuente no prueba nada: solo dice que ese archivo no la trae en ese corte.',
    fisica: 'Solo empresas: un RFC de 13 caracteres es de persona física y aquí no se guarda ni se busca.',
    caida: 'El servicio no contestó a tiempo. Vuelve a intentar en un minuto.',
    cierreCeja: 'Seguridad',
    seg: { titular: '¿Tienes página o app? También la ponemos a prueba', frase: 'Esto es aparte del buscador. Con tu permiso, en Omona intentamos entrar a tu página como lo haría un hacker. Te decimos por dónde se puede y cómo cerrarlo. En una llamada gratis de 30 minutos vemos qué probar y te cotizamos.', boton: 'Agenda tu llamada gratis', href: agenda('datos') },
  },
  en: {
    path: '/en/data',
    otro: { href: '/datos', label: 'Español' },
    title: 'Datos MX: Mexico company lookup, official data',
    desc: 'Search a Mexican company by name or RFC and see what SAT, INEGI, Profeco and other official sources publish, with date and link. Free.',
    ceja: 'Datos MX',
    h1: 'Companies and markets in Mexico.',
    sub: 'Look up a Mexican company before you buy from it or sell to it. It’s free, with no sign-up. All you need is its name or its RFC, Mexico’s tax ID.',
    campo: 'Company or 12-character RFC',
    boton: 'Search',
    prueba: 'Try',
    cifras: (f: string, r: string, c: string) => `${f} official sources · ${r} records · data through ${c}`,
    agentesH: 'For agents',
    agentesSub: 'The same data, for your AI assistant to query on its own. No key, no sign-up; 60 queries per minute.',
    conector: 'Connector URL (MCP)',
    claude: 'Claude Code',
    chat: 'Claude or ChatGPT: Connectors → add custom connector → paste the connector URL.',
    cursor: 'Cursor (~/.cursor/mcp.json)',
    openapi: 'How to connect',
    llms: 'Guide for AI assistants',
    listaFuentes: 'Source list for your software',
    catH: 'For developers: connect this data to your software',
    catSub: 'Not a developer? Skip this part. If you are, there’s a free connection for looking up the data from your own software or an AI assistant.',
    ejemplo: 'An example of what these sources can tell you:',
    algunas: 'Some of the institutions, by their Spanish names:',
    fuentesH: 'Where the data comes from',
    fuentesSub: 'For each source, you see who publishes it, what’s in it, how recent it is and the license it comes with. You also get the official link, in Spanish.',
    fuentesLiga: 'See all the sources',
    metodoH: 'How we handle the data',
    metodo: [
      'The tax ID search only has companies and institutions. A 13-character RFC belongs to a person, so we don’t keep it.',
      'Every fact tells you who published it and how recent it is. It also links to the official page, so you can check it yourself.',
      'This doesn’t replace the official source, so check there before you decide. A company that isn’t listed here may still be real. And if it is listed, its status may have changed since the date shown.',
    ],
    correccion: 'Is it your company and something is wrong? Write to',
    avisos: 'notices and corrections',
    privacidad: 'privacy notice',
    resH: (q: string) => `Companies: “${q}”`,
    subCorto: 'What SAT, INEGI, Profeco, Compras MX and other official sources publish, grouped by company. Click a row to see each fact with its institution, cut-off date and official link.',
    cifrasH: 'The service today',
    mejor: 'Main match',
    registros: (n: number, t?: number) => (t && t > n ? `${numero(n, 'en')} of ${numero(t, 'en')} records` : `${numero(n, 'en')} record${n === 1 ? '' : 's'}`),
    corte: 'cut-off',
    ligaOficial: 'official link',
    licencia: 'license',
    otras: 'Other matches',
    nada: 'Not found in the sources online today. Not being in a source proves nothing: it only says that file does not list it at that cut-off.',
    fisica: 'Companies only: a 13-character RFC belongs to an individual and is neither stored nor searched here.',
    caida: 'The service did not answer in time. Try again in a minute.',
    cierreCeja: 'Security',
    seg: { titular: 'Have a website or app? We can test its security too', frase: 'This is separate from the free search. With your permission, our team at Omona tries to break into your website the way a hacker would. We show you how someone could get in and how to fix it. On a free 30-minute video call, we pick what to test and give you a quote.', boton: 'Book your free call', href: agenda('data-en') },
  },
} as const;

export function datosMetadata(lang: Lang, q?: string): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: t.title,
    description: t.desc,
    // Una búsqueda (?q=) es una vista de la misma página: no se indexa, pero sus ligas sí se siguen.
    ...(q ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: url,
      languages: { 'es-MX': `${BASE}/datos`, 'es-US': `${BASE}/datos`, 'en-US': `${BASE}/en/data`, en: `${BASE}/en/data`, 'x-default': `${BASE}/datos` },
    },
    openGraph: { title: t.title, description: t.desc, url, type: 'website', siteName: 'Omona', locale: lang === 'es' ? 'es_MX' : 'en_US' },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

function Codigo({ children }: { children: React.ReactNode }) {
  return <code className="cli block max-w-full whitespace-pre-wrap [overflow-wrap:anywhere] px-3 py-2 text-[14px]">{children}</code>;
}

export async function DatosPage({ lang, q }: { lang: Lang; q?: string }) {
  const t = T[lang];
  const lista = await leer<ListaFuentes>('/v1/fuentes');
  const tot = totales(lista);
  const metas = metasDe(lista);
  const inicial = q ? await buscarEmpresas(q, metas) : null;
  // Si el Worker no contestó, error: Next no guarda la página y la siguiente visita vuelve a intentar.
  if (inicial?.tipo === 'error') throw new Error('Datos MX: el Worker no contestó');
  const mcp = `${DATOS}/mcp`;
  const INSTITUCIONES = [...new Set((lista?.fuentes || []).map((f) => f.institucion.split(/ [—(·]/)[0].trim()))].slice(0, 12);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DataCatalog',
        '@id': `${DATOS}#catalogo`,
        name: 'Datos MX',
        description: T.es.desc,
        url: DATOS,
        inLanguage: 'es-MX',
        isAccessibleForFree: true,
        publisher: { '@id': ORG_ID },
        creator: { '@id': ORG_ID },
        license: `${DATOS}/avisos`,
        spatialCoverage: { '@type': 'Place', name: 'México' },
        dataset: (lista?.fuentes || []).map((f) => ({
          '@type': 'Dataset',
          '@id': `${DATOS}/fuentes/${f.slug}#dataset`,
          name: f.nombre,
          description: descripcionFuente(f),
          url: `${DATOS}/fuentes/${f.slug}`,
          creator: { '@type': 'Organization', name: f.institucion },
          dateModified: (f.corte || '').slice(0, 10),
          ...(ligaLicencia(f.licencia) ? { license: ligaLicencia(f.licencia) } : {}),
          isAccessibleForFree: true,
        })),
      },
      ORG,
    ],
  };
  return (
    <div lang={lang === 'es' ? 'es-MX' : 'en-US'} className="md min-h-screen bg-paper text-obsidian">
      {!q && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />}
      <Encabezado lang={lang} {...(!q && lang === 'es' && { hasta: 'nada', tema: 'negro' })} />
      <main>
        {!q && lang === 'es' ? <ExplorarMexico /> : <section className={q ? 'pb-[clamp(32px,4vw,56px)] pt-6' : 'pb-[clamp(32px,4vw,56px)] pt-6'} aria-labelledby="titulo-datos">
          <div className={q ? 'mx-auto w-full max-w-[var(--ancho-web)] px-[var(--margen-web)]' : ''}>
            {q ? (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <Eyebrow>{t.ceja}</Eyebrow>
                  <Link href={inicial?.q ? enlaceBusqueda(inicial.q, lang === 'es' ? 'en' : 'es') : t.otro.href} prefetch={false} className="liga text-[14px]">{t.otro.label} →</Link>
                </div>
                <h1 id="titulo-datos" className="mt-1 text-[length:clamp(32px,3.4vw,44px)] !leading-[1.1]">{t.h1}</h1>
                <p className="mt-2 max-w-[90ch] text-[15px]">{t.sub}</p>
                <DatosMercados lang={lang}><DatosBuscador lang={lang} inicial={inicial} metas={metas} base={t.path} /></DatosMercados>
              </>
            ) : (
              <Wrap>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <Eyebrow>{t.ceja}</Eyebrow>
                  <Link href={t.otro.href} className="liga text-base">{t.otro.label} →</Link>
                </div>
                <h1 id="titulo-datos" className="mt-2 text-balance text-[length:clamp(36px,5vw,68px)] !leading-[1.1]">{t.h1}</h1>
                <p className="mt-3 max-w-[78ch] text-pretty text-base leading-[1.45]">{t.sub}</p>
                <p className="mt-3 text-base"><a className="liga" href={lang === 'es' ? '/showroom' : '/en/showroom'}>{lang === 'es' ? 'Demo: ¿a qué hoteles vender primero?' : 'See an example: which hotels would you pitch first?'} →</a></p>
                {process.env.NEXT_PUBLIC_READ_ONLY === '1' ? (
                  <p className="mt-4 text-base">
                    {lang === 'es' ? 'Consulta el directorio en español. ' : <>{'For each company, you see which official sources list it, its status there and the date of the record. It covers about 200,000 companies, not every one in Mexico. The search page is in Spanish: type a name or RFC and tap «Buscar», which means Search. '}<Link className="liga" href="/datos">Open the search (in Spanish)</Link> · </>}
                    <Link className="liga" href="/datos/fuentes">{lang === 'es' ? 'Explora las fuentes' : 'Browse sources'}</Link>
                  </p>
                ) : (
                <DatosMercados lang={lang}>
                  <div><DatosBuscador lang={lang} inicial={null} metas={metas} base={t.path} /></div>
                  <p className="mt-4 text-base">
                    {t.prueba}:{' '}
                    {EJEMPLOS.map((e, i) => (
                      <span key={e}>{i > 0 && ' · '}<Link prefetch={false} href={enlaceBusqueda(e, lang)} className="liga">{e}</Link></span>
                    ))}
                  </p>
                  <p className="mt-2 text-base" data-listados>
                    {lang === 'es' ? 'O explora un listado' : 'Or browse a list (Spanish)'}:{' '}
                    <Link href="/datos/listas/sat-69b-definitivo" className="liga">SAT 69-B · Definitivo</Link> ·{' '}
                    <Link href="/datos/listas/sat-69b-sentencia-favorable" className="liga">SAT 69-B · Sentencia favorable</Link> ·{' '}
                    <Link href="/datos/listas/sat-69-firmes" className="liga">SAT · Créditos fiscales firmes</Link> ·{' '}
                    <Link href="/datos/listas/compras-gobierno-federal" className="liga">{lang === 'es' ? 'Proveedores del gobierno federal' : 'Federal government suppliers'}</Link> ·{' '}
                    <Link href="/datos/listas" className="liga">{lang === 'es' ? 'todos los listados' : 'all lists'}</Link>
                  </p>
                </DatosMercados>)}
              </Wrap>
            )}
          </div>
        </section>}

        {tot && lang !== 'es' && (
          <section className="pb-[clamp(24px,3vw,40px)]" aria-label={t.cifrasH}>
            <Wrap>
              <p className="font-mono text-[15px]" data-cifras>
                {t.cifras(numero(tot.fuentes, lang), numero(tot.registros, lang), fechaCorte(tot.corte, lang))}
              </p>
            </Wrap>
          </section>
        )}

        <section className="panel-noche py-[clamp(40px,5vw,72px)]" aria-labelledby="agentes">
          <Wrap>
            {process.env.NEXT_PUBLIC_READ_ONLY === '1' ? <>
              <h2 id="agentes" className="text-heading">{t.catH}</h2>
              <p className="mt-3">{t.catSub}</p>
            </> : <><h2 id="agentes" className="text-heading">{t.agentesH}</h2>
            <p className="mt-3 max-w-[64ch] text-base text-white">{t.agentesSub}</p></>}
            <div className="mt-6 grid min-w-0 max-w-[900px] gap-5 text-white">
              {process.env.NEXT_PUBLIC_READ_ONLY !== '1' && <><div className="min-w-0"><p className="sello">{t.conector}</p><Codigo>{mcp}</Codigo><p className="mt-2 text-base">{t.chat}</p></div>
              <div className="min-w-0"><p className="sello">{t.claude}</p><Codigo>{`claude mcp add --transport http datos-mx ${mcp}`}</Codigo></div>
              <div className="min-w-0"><p className="sello">{t.cursor}</p><Codigo>{`{ "mcpServers": { "datos-mx": { "url": "${mcp}" } } }`}</Codigo></div></>}
              <p className="text-base">
                <a href="/datos/openapi.json" className="liga">{t.openapi}</a> · <a href="/datos/llms.txt" className="liga">{t.llms}</a> · <a href="/datos/v1/fuentes" className="liga">{t.listaFuentes}</a>
              </p>
            </div>
          </Wrap>
        </section>

        <section className="py-[clamp(40px,5vw,72px)]" aria-labelledby="fuentes">
          <Wrap>
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 id="fuentes" className="text-heading">{t.fuentesH}</h2>
                <p className="mt-3 max-w-[56ch] text-base">{t.fuentesSub}</p>
                {!q && <p className="mt-3 text-base">{t.ejemplo} <Link className="liga" href={lang === 'es' ? '/plantas-volkswagen-silao-puebla' : '/en/volkswagen-plants-silao-puebla'}>
                  {lang === 'es' ? '¿Qué abrió Volkswagen en Silao y en Puebla?' : 'What did Volkswagen open in Silao and Puebla?'}
                </Link></p>}
                {INSTITUCIONES.length > 0 && <p className="mt-3 max-w-[60ch] text-base">{t.algunas} {INSTITUCIONES.join(' · ')}…</p>}
                <p className="mt-4 text-base"><Link href="/datos/fuentes" className="liga">{t.fuentesLiga} →</Link></p>
              </div>
              <div>
                <h2 className="text-heading">{t.metodoH}</h2>
                <ul className="mt-3 divide-y text-base">
                  {t.metodo.map((m) => <li key={m} className="py-2">{m}</li>)}
                  <li className="py-2">
                    {t.correccion} <CorreoTexto correo={CORREO_CORRECCIONES} /> · <a href="/datos/avisos" className="liga">{t.avisos}</a> · <Link href="/privacidad" className="liga">{t.privacidad}</Link>
                  </li>
                </ul>
              </div>
            </div>
          </Wrap>
        </section>

        <section className="banda banda-cierre py-[clamp(48px,6vw,88px)]" aria-labelledby="seguridad">
          <Wrap>
            <Eyebrow>{t.cierreCeja}</Eyebrow>
            <h2 id="seguridad" className="text-titular text-white">{t.seg.titular}</h2>
            <p className="mt-4 max-w-[60ch] text-sub text-white">{t.seg.frase}</p>
            <p className="mt-8"><a href={t.seg.href} className="btn-fill inline-flex h-12 items-center px-8">{t.seg.boton}</a></p>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

export { nombreLicencia };
