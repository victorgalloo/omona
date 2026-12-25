import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { BASE, ORG, ORG_ID } from '@/lib/entidad';
import { CORREO_CORRECCIONES } from '@/lib/datosMx';
import { CorreoTexto } from './CorreoTexto';
import { BASES, INICIAL, TEMAS, SEQUIA, descripcionDe, num, ruta, tituloDe, valor, type Datos, type Municipio, type TemaId } from '@/lib/mapaMunicipal';
import { MapaMunicipal } from './MapaMunicipal';
import { Wrap, Eyebrow } from './Home';
import s from './MapaMunicipal.module.css';

const TITULO = 'Mapa por municipio: Guanajuato en datos';
const DESC = 'Toca un municipio de Guanajuato y mira sus negocios, empleo, remesas, pobreza, sequía y más, con fuente y fecha. Gratis y sin cuenta.';

export function mapaMetadata(d: Datos, m?: Municipio): Metadata {
  const title = m ? tituloDe(d, m) : TITULO, description = m ? descripcionDe(m) : DESC, url = `${BASE}${m ? ruta(d, m) : '/datos/mapa'}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'website', siteName: 'Omona', locale: 'es_MX' }, twitter: { card: 'summary_large_image', title, description } };
}

/** Lo que va en la tabla: el total y, donde toca, la tasa. */
function celda(m: Municipio, t: TemaId): string {
  if (m[t] === null) return 'sin dato';
  if (t === 'neg') return num(m.neg!.n);
  if (t === 'emp') return num(m.emp!.n);
  if (t === 'eco') return num(m.eco!.n);
  if (t === 'rem') return num(m.rem!.n, 1);
  if (t === 'seq') return SEQUIA[m.seq!.v + 1];
  if (t === 'fed') return `$${num(m.fed!.n, 1)}`;
  if (t === 'viv') return num(m.viv!.n);
  return valor(t, m.pbz!.v);
}
const COLUMNA: Record<TemaId, string> = {
  neg: 'Negocios y otros locales', emp: 'Empleos en el IMSS', eco: 'Personas ocupadas en negocios', rem: 'Remesas, millones de dólares', pbz: 'Población en pobreza', seq: 'Monitor de Sequía',
  fed: 'FAISMUN y FORTAMUN, millones de pesos', viv: 'Créditos y apoyos de vivienda',
};

export function MapaPagina({ d, m }: { d: Datos; m?: Municipio }) {
  const url = `${BASE}${m ? ruta(d, m) : '/datos/mapa'}`, orden = [...d.municipios].sort((a, b) => a.n.localeCompare(b.n, 'es')), total = d.municipios.length;
  const migas = [{ n: 'Datos MX', u: `${BASE}/datos` }, { n: 'Mapa por municipio', u: `${BASE}/datos/mapa` }, ...(m ? [{ n: `${m.n}, ${d.estado.n}`, u: url }] : [])];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset', '@id': `${url}#dataset`, name: m ? tituloDe(d, m) : `Municipios de ${d.estado.n} en datos oficiales`, description: m ? descripcionDe(m) : DESC, url, inLanguage: 'es-MX', isAccessibleForFree: true,
        creator: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, license: `${BASE}/datos/mapa#fuentes`, includedInDataCatalog: { '@id': `${BASE}/datos#catalogo` },
        spatialCoverage: { '@type': 'AdministrativeArea', name: m ? `${m.n}, ${d.estado.n}, México` : `${d.estado.n}, México`, identifier: m ? m.c : d.ent },
        isBasedOn: TEMAS.map((t) => ({ '@type': 'Dataset', name: t.producto, url: t.url, creator: { '@type': 'Organization', name: t.institucion }, description: `${t.medida}. Periodo: ${t.periodo}.`, license: t.terminos })),
        variableMeasured: TEMAS.map((t) => `${t.medida} (${t.periodo})`),
      },
      { '@type': 'BreadcrumbList', itemListElement: migas.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.n, item: x.u })) },
      ORG,
    ],
  };
  const Titulo = m ? 'p' : 'h1';
  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <LandingNav lang="es" />
      <main>
        <section className="pb-[clamp(40px,5vw,72px)] pt-3 lg:pt-6">
          <Wrap>
            <p className="mb-1 text-[15px]"><Link href="/datos" className="liga">Datos MX</Link>{m && <> · <Link href="/datos/mapa" prefetch={false} className="liga">Mapa por municipio</Link></>}</p>
            <Titulo className="titular-cartel !text-[length:clamp(26px,3vw,42px)] !leading-[1.1]">Así está tu municipio</Titulo>
            <p className="!mb-5 !mt-2 !text-base">Tócalo en el mapa o búscalo por nombre. Empezamos con {d.estado.n}: {total} municipios.</p>
            <MapaMunicipal datos={d} inicial={m?.s ?? INICIAL[d.slug]} titular={m ? 'h1' : 'h2'} />
          </Wrap>
        </section>

        <section className="pb-[clamp(40px,5vw,72px)]" aria-labelledby="todos">
          <Wrap>
            <h2 id="todos">Los {total} municipios</h2>
            {m ? (
              <>
                <ul className={s.lista}>{orden.map((x) => <li key={x.c}><a href={ruta(d, x)} className="liga" aria-current={x === m ? 'page' : undefined}>{x.n}</a></li>)}</ul>
                <p className="mt-4"><a href="/datos/mapa#todos" className="liga">Ver la tabla con las cifras de todos</a></p>
              </>
            ) : (
              <>
                <p className="mt-2 max-w-[70ch]">Van en orden alfabético y son totales: un municipio con más gente casi siempre tiene números más grandes. Para comparar parejo, usa el mapa, que divide entre la población. Las columnas no son de la misma fecha.</p>
                <div className={s.tabla} role="region" aria-labelledby="todos" tabIndex={0}>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Municipio</th>
                        <th scope="col">Habitantes<small>Censo 2020</small><small>INEGI</small></th>
                        {TEMAS.map((t) => <th key={t.id} scope="col">{COLUMNA[t.id]}<small>{t.periodo}</small><small>{t.institucion}</small></th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {orden.map((x) => (
                        <tr key={x.c}><th scope="row"><a href={ruta(d, x)} className="liga">{x.n}</a></th><td>{num(x.pob)}</td>{TEMAS.map((t) => <td key={t.id}>{celda(x, t.id)}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </Wrap>
        </section>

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
            <p className="mt-6">¿Ves un error? <CorreoTexto correo={CORREO_CORRECCIONES} /> · <a href="/datos/avisos" className="liga">avisos y correcciones</a></p>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
