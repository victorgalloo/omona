import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { BASE, ORG, ORG_ID } from '@/lib/entidad';
import { CORREO_CORRECCIONES } from '@/lib/datosMx';
import { versionImagen } from '@/lib/portada';
import { BASES, TEMAS, type Datos, type Municipio } from '@/lib/mapaMunicipal';
import { COLUMNA, RAIZ, SEQUIA, celda, descripcionDe, marcoDe, num, primero, ruta, rutaEstado, tituloDe, tituloEstado, voz } from '@/lib/mapaCifras';
import { ABIERTOS, ESTADOS, PAIS, TOTAL } from '@/lib/mapaMunicipalDatos';
import { CorreoTexto } from './CorreoTexto';
import { MapaEstado } from './MapaEstado';
import { MapaPais } from './MapaPais';
import { Wrap } from './Home';
import s from './MapaMunicipal.module.css';

const COMPLETO = ABIERTOS.length === PAIS.estados.length;
const TITULO = 'Mapa por municipio: México en datos';
const DESC = 'Busca tu municipio y mira sus negocios, empleo, remesas, pobreza, sequía y más, con fuente y fecha. Gratis y sin cuenta.';
const lista = (xs: string[]) => `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`;
const NOMBRES = PAIS.estados.map(({ c, s: slug, n }) => ({ c, s: slug, n }));
const descEstado = (d: Datos) => `${voz(d.ent).los === 'las' ? 'Las' : 'Los'} ${d.municipios.length} ${voz(d.ent).varios} de ${d.estado.n}: negocios, empleo, remesas, pobreza, sequía y más, con fuente y fecha. Gratis y sin cuenta.`;

/** Un municipio comparte la imagen de su estado. */
function meta(title: string, description: string, url: string, estado?: Datos): Metadata {
  const images = estado ? [{ url: `${BASE}${rutaEstado(estado.slug)}/opengraph-image/${versionImagen()}`, width: 1200, height: 630, alt: `Mapa de ${estado.estado.n} por ${voz(estado.ent).uno}` }] : undefined;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'website', siteName: 'Omona', locale: 'es_MX', ...(images && { images }) }, twitter: { card: 'summary_large_image', title, description, ...(images && { images }) } };
}
export const metadataPais = () => meta(TITULO, DESC, `${BASE}${RAIZ}`);
export const metadataEstado = (d: Datos) => meta(tituloEstado(d), descEstado(d), `${BASE}${rutaEstado(d.slug)}`, d);
export const metadataMunicipio = (d: Datos, m: Municipio) => meta(tituloDe(d, m), descripcionDe(m), `${BASE}${ruta(d, m)}`, d);

/** Lo que comparten las tres páginas: barra, datos para buscadores, migas y pie. */
function Hoja({ url, nombre, desc, lugar, clave, migas, children }: { url: string; nombre: string; desc: string; lugar: string; clave?: string; migas: { n: string; u: string }[]; children: React.ReactNode }) {
  const todas = [{ n: 'Datos MX', u: '/datos' }, { n: 'México', u: RAIZ }, ...migas];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset', '@id': `${url}#dataset`, name: nombre, description: desc, url, inLanguage: 'es-MX', isAccessibleForFree: true,
        creator: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, license: `${BASE}${RAIZ}#fuentes`, includedInDataCatalog: { '@id': `${BASE}/datos#catalogo` },
        spatialCoverage: { '@type': 'AdministrativeArea', name: lugar, ...(clave && { identifier: clave }) },
        isBasedOn: TEMAS.map((t) => t.url), variableMeasured: TEMAS.map((t) => `${t.medida} (${t.periodo})`),
      },
      { '@type': 'BreadcrumbList', itemListElement: todas.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.n, item: `${BASE}${x.u}` })) },
      ORG,
    ],
  };
  return (
    <div lang="es-MX" className={`md min-h-screen bg-paper text-obsidian ${s.pagina}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      {/* el botón flotante de WhatsApp tapaba «Ver en el mapa» y las cifras; solo se quita aquí */}
      <style>{'a.fixed[data-evento=whatsapp]{display:none!important}'}</style>
      <LandingNav lang="es" />
      <main>{children}</main>
      <HomeFooter />
    </div>
  );
}
const Migas = ({ de }: { de: { n: string; u: string }[] }) => <p className={s.migas}>{de.map((x, i) => <span key={x.u}>{i > 0 && ' · '}<a href={x.u} className="liga">{x.n}</a></span>)}</p>;
const cabeza = 'pb-[clamp(40px,5vw,72px)] pt-3 lg:pt-6', cuerpo = 'pb-[clamp(40px,5vw,72px)]', titular = 'titular-cartel !text-[length:clamp(26px,3vw,42px)] !leading-[1.1]';

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** La tabla va como texto: 570 renglones de componentes pesarían el triple. Los nombres salen de nuestros archivos. */
function Tabla({ id, primera, filas }: { id: string; primera: string; filas: { href?: string; n: string; pob: number | null; celdas: string[] }[] }) {
  const cuerpoTabla = filas.map((f) => `<tr><th scope="row">${f.href ? `<a href="${f.href}" class="liga">${esc(f.n)}</a>` : esc(f.n)}</th><td>${f.pob === null ? 'sin dato' : num(f.pob)}</td>${f.celdas.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
  const cab = `<th scope="col">${primera}</th><th scope="col">Habitantes<small>Censo 2020</small><small>INEGI</small></th>${TEMAS.map((t) => `<th scope="col">${COLUMNA[t.id]}<small>${t.periodo}</small><small>${t.institucion}</small></th>`).join('')}`;
  return <div className={s.tabla} data-larga={filas.length > 60 ? '' : undefined} role="region" aria-labelledby={id} tabIndex={0} dangerouslySetInnerHTML={{ __html: `<table><thead><tr>${cab}</tr></thead><tbody>${cuerpoTabla}</tbody></table>` }} />;
}
const COMO = 'Van en orden alfabético y son totales: donde hay más gente casi siempre salen números más grandes. Para comparar parejo, usa el mapa, que divide entre la población. Las columnas no son de la misma fecha.';

function Fuentes() {
  return (
    <section id="fuentes" className="pb-[clamp(48px,6vw,88px)]" aria-labelledby="titulo-fuentes">
      <Wrap>
        <h2 id="titulo-fuentes">De dónde sale cada dato</h2>
        <p className="mb-5 mt-2 max-w-[70ch]">
          Son datos públicos. Las sumas, tasas y comparaciones las hizo Omona, no las instituciones, y ninguna avala esta página. Que dos datos aparezcan juntos no quiere decir que uno cause al otro. Antes de decidir algo importante, revisa la fuente.
        </p>
        <ul className={s.creditos}>
          {[...TEMAS, ...BASES].map((t) => (
            <li key={t.producto}>
              <p><b>{t.nombre}.</b> Fuente: {t.institucion}, <a href={t.url} className="liga" target="_blank" rel="noopener noreferrer nofollow">{t.producto}</a>. Periodo: {t.periodo}.{'consultado' in t && ` Consultado el ${t.consultado}.`}</p>
              <p>{t.cambios} <a href={t.terminos} className="liga" target="_blank" rel="noopener noreferrer nofollow">Términos de uso</a></p>
            </li>
          ))}
        </ul>
        <Error_ />
      </Wrap>
    </section>
  );
}
const Error_ = () => <p className="mt-6">¿Ves un error? <CorreoTexto correo={CORREO_CORRECCIONES} /> · <a href="/datos/avisos" className="liga">avisos y correcciones</a></p>;

/** /datos/mapa: el país. */
export function PaisPagina() {
  const abiertos = Object.values(ESTADOS), orden = [...PAIS.estados].sort((a, b) => a.n.localeCompare(b.n, 'es'));
  return (
    <Hoja url={`${BASE}${RAIZ}`} nombre="Municipios de México en datos oficiales" desc={DESC} lugar="México" migas={[]}>
      <section className={cabeza}>
        <Wrap>
          <Migas de={[{ n: 'Datos MX', u: '/datos' }, { n: 'Globo en vivo', u: '/datos/en-vivo' }]} />
          <h1 className={titular}>Así está tu municipio</h1>
          <p className="!mb-5 !mt-2 !text-base">
            {COMPLETO
              ? `Búscalo por nombre o entra por tu estado. Están los 32 estados: ${num(TOTAL)} municipios y alcaldías.`
              : `Búscalo por nombre o entra por tu estado. Ya están ${lista(abiertos.map((d) => d.estado.n).sort((a, b) => a.localeCompare(b, 'es')))}: ${num(TOTAL)} municipios y alcaldías. Los demás vienen en camino.`}
          </p>
          <MapaPais pais={PAIS} abiertos={ABIERTOS} />
        </Wrap>
      </section>
      <section className={cuerpo} aria-labelledby="todos">
        <Wrap>
          <h2 id="todos">Los 32 estados</h2>
          <p className="mt-2 max-w-[70ch]">{COMO} En sequía va cuántos municipios la tienen.</p>
          <Tabla id="todos" primera="Estado" filas={orden.map((e) => ({ href: ESTADOS[e.s] && rutaEstado(e.s), n: e.n, pob: e.pob, celdas: TEMAS.map((t) => (t.id === 'seq' ? `${num(e.seq.d1)} de ${num(e.m)} con sequía` : celda(e, t.id))) }))} />
        </Wrap>
      </section>
      <Fuentes />
    </Hoja>
  );
}

/** /datos/mapa/<estado>: el mapa del estado y la tabla con todos sus municipios. */
export function EstadoPagina({ d }: { d: Datos }) {
  const V = voz(d.ent), orden = [...d.municipios].sort((a, b) => a.n.localeCompare(b.n, 'es'));
  return (
    <Hoja url={`${BASE}${rutaEstado(d.slug)}`} nombre={tituloEstado(d)} desc={descEstado(d)} lugar={`${d.estado.n}, México`} clave={d.ent} migas={[{ n: d.estado.n, u: rutaEstado(d.slug) }]}>
      <section className={cabeza}>
        <Wrap>
          <Migas de={[{ n: 'Datos MX', u: '/datos' }, { n: 'Todo México', u: RAIZ }]} />
          <h1 className={titular}>{d.estado.n}, {V.uno} por {V.uno}</h1>
          <p className="!mb-5 !mt-2 !text-base">Son {d.municipios.length} {V.varios}. Toca el mapa o busca por nombre.</p>
          <MapaEstado marco={marcoDe(d)} inicial={sinTrazo(primero(d))} estados={NOMBRES} titular="h2" />
        </Wrap>
      </section>
      <section className={cuerpo} aria-labelledby="todos">
        <Wrap>
          <h2 id="todos">{V.los === 'las' ? 'Las' : 'Los'} {d.municipios.length} {V.varios}</h2>
          <p className="mt-2 max-w-[70ch]">{COMO}</p>
          <Tabla id="todos" primera={V.uno[0].toUpperCase() + V.uno.slice(1)} filas={orden.map((x) => ({ href: ruta(d, x), n: x.n, pob: x.pob, celdas: TEMAS.map((t) => (t.id === 'seq' ? SEQUIA[x.seq!.v + 1] : celda(x, t.id))) }))} />
          {d.notas && <ul className={s.notas}>{TEMAS.filter((t) => d.notas![t.id]).map((t) => <li key={t.id}><b>{t.nombre}, sin dato.</b> {d.notas![t.id]}</li>)}</ul>}
        </Wrap>
      </section>
      <Fuentes />
    </Hoja>
  );
}
/** El contorno llega con el archivo del estado. */
const sinTrazo = (m: Municipio): Municipio => ({ ...m, d: '' });

/** /datos/mapa/<estado>/<municipio>: ligera, solo con su ficha. */
export function MunicipioPagina({ d, m }: { d: Datos; m: Municipio }) {
  const V = voz(d.ent);
  return (
    <Hoja url={`${BASE}${ruta(d, m)}`} nombre={tituloDe(d, m)} desc={descripcionDe(m)} lugar={`${m.n}, ${d.estado.n}, México`} clave={m.c} migas={[{ n: d.estado.n, u: rutaEstado(d.slug) }, { n: m.n, u: ruta(d, m) }]}>
      <section className={cabeza}>
        <Wrap>
          <Migas de={[{ n: 'Datos MX', u: '/datos' }, { n: 'Todo México', u: RAIZ }, { n: d.estado.n, u: rutaEstado(d.slug) }]} />
          <p className={titular}>Así está tu {V.uno}</p>
          <p className="!mb-5 !mt-2 !text-base">Toca otr{V.uno === 'alcaldía' ? 'a' : 'o'} en el mapa o busca por nombre en todo el país.</p>
          <MapaEstado marco={marcoDe(d)} inicial={sinTrazo(m)} estados={NOMBRES} titular="h1" />
        </Wrap>
      </section>
      <section className="pb-[clamp(48px,6vw,88px)]">
        <Wrap>
          <p><a href={`${rutaEstado(d.slug)}#todos`} className="liga">Ver la tabla con {V.los} {d.municipios.length} {V.varios} de {d.estado.n}</a></p>
          <p className="mt-3 max-w-[70ch]">Son datos públicos. Las tasas y comparaciones las hizo Omona, no las instituciones, y ninguna avala esta página. <a href={`${RAIZ}#fuentes`} className="liga">De dónde sale cada dato</a></p>
          <Error_ />
        </Wrap>
      </section>
    </Hoja>
  );
}
