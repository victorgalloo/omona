import { CorreoTexto } from '@/components/site/CorreoTexto';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from '@/components/site/Home';
import { ORG_ID } from '@/lib/entidad';
import { HERO_SEG } from '@/lib/portada';
import { CORREO_CORRECCIONES, DATOS, fechaCorte, leer, metasDe, type ListaFuentes } from '@/lib/datosMx';
import { clavesDe, fichaDe, type RespuestaEmpresa } from '@/lib/datosMxEmpresa';
import { relacionadas } from '@/lib/datosMxTanda';
import { RFC12 } from '@/lib/datosMxModelo';

// Una página por empresa (persona moral, RFC de 12). ISR: se pinta la primera vez que alguien (o Google) la pide y
// queda una semana en caché, igual que la lectura al Worker (1 petición por empresa por semana).
export const revalidate = 604800;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

const leerRfc = (p: string) => {
  try { return decodeURIComponent(p); } catch { return p; }
};
const ruta = (rfc: string) => `/datos/empresa/${encodeURIComponent(rfc)}`;

async function datos(rfc: string) {
  const [r, fs] = await Promise.all([
    leer<RespuestaEmpresa & { error?: string }>(`/v1/empresa?rfc=${encodeURIComponent(rfc)}&detalle=completo`),
    leer<ListaFuentes>('/v1/fuentes'),
  ]);
  const metas = metasDe(fs);
  const cortes = Object.fromEntries(Object.values(metas).map((m) => [m.slug, m.corte]));
  return { r, ficha: r ? fichaDe(rfc, r, cortes) : null };
}

export async function generateMetadata({ params }: { params: { rfc: string } }): Promise<Metadata> {
  const rfc = leerRfc(params.rfc).toUpperCase();
  if (!RFC12.test(rfc)) return { robots: { index: false } };
  const { ficha } = await datos(rfc);
  if (!ficha) return { title: 'Datos MX', robots: { index: false } };
  return {
    title: { absolute: `${ficha.titulo} | Datos MX` },
    description: ficha.descripcion,
    alternates: { canonical: `${DATOS}/empresa/${encodeURIComponent(rfc)}` },
    robots: ficha.indexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: ficha.titulo, description: ficha.descripcion, url: `${DATOS}/empresa/${encodeURIComponent(rfc)}`, type: 'article', locale: 'es_MX' },
  };
}

export default async function Page({ params }: { params: { rfc: string } }) {
  const crudo = leerRfc(params.rfc), rfc = crudo.toUpperCase();
  // piso: solo personas morales (RFC de 12). Un RFC de 13 (persona física) no tiene página.
  if (!RFC12.test(rfc)) notFound();
  if (crudo !== rfc) permanentRedirect(ruta(rfc));
  const { r, ficha } = await datos(rfc);
  // Si el Worker no contestó, error (no se guarda en caché) en lugar de un 404 que duraría una semana.
  if (!r) throw new Error(`Datos MX: el Worker no contestó para ${rfc}`);
  if (!ficha) notFound();
  const rel = relacionadas(rfc, clavesDe(ficha));
  const url = `${DATOS}/empresa/${encodeURIComponent(rfc)}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#pagina`, url, name: ficha.titulo, description: ficha.descripcion, inLanguage: 'es-MX',
        isPartOf: { '@id': `${DATOS}#catalogo` }, publisher: { '@id': ORG_ID }, dateModified: ficha.corte,
        about: { '@type': 'Organization', name: ficha.nombre, taxID: rfc },
        citation: ficha.bloques.filter((b) => b.liga).map((b) => ({ '@type': 'Dataset', name: b.nombreFuente, url: b.liga, creator: { '@type': 'Organization', name: b.institucion.split(';')[0] } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Datos MX', item: DATOS },
          { '@type': 'ListItem', position: 2, name: 'Listados', item: `${DATOS}/listas` },
          { '@type': 'ListItem', position: 3, name: ficha.nombre, item: url },
        ],
      },
    ],
  };
  const explica = ficha.explica;
  const correccion = (
    <p className="text-[15px]">
      <strong>¿Es tu empresa y hay un error?</strong> Escríbenos a <CorreoTexto correo={CORREO_CORRECCIONES} /> o
      lee <a href="/datos/avisos" className="liga">avisos y correcciones</a>.
    </p>
  );
  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian" data-empresa-pagina={ficha.molde} data-hechos={ficha.hechos}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {/* en celular el botón flotante de WhatsApp tapaba la liga de corrección */}
      <style>{'@media (max-width: 767px){a.fixed[data-evento="whatsapp"]{display:none!important}}'}</style>
      <LandingNav lang="es" />
      <main>
        <section className="pb-8 pt-[clamp(24px,3vw,48px)]" aria-labelledby="titulo-empresa">
          <Wrap>
            <nav aria-label="Ruta" className="text-[14px]">
              <Link href="/datos" className="liga">Datos MX</Link> › <Link href="/datos/listas" className="liga">Listados</Link>
              {rel.lista && rel.miembro && <> › <Link href={`/datos/listas/${rel.lista.clave}`} className="liga">{rel.lista.titulo}</Link></>}
            </nav>
            <div className="mt-4"><Eyebrow>Datos MX · Empresa</Eyebrow></div>
            <h1 id="titulo-empresa" className="mt-2 max-w-[30ch] text-balance text-[length:clamp(32px,4.2vw,56px)] !leading-[1.02]">{ficha.pregunta}</h1>
            <p className="mt-3 font-mono text-[14px]">{ficha.nombre} · RFC {rfc} · datos al corte del {fechaCorte(ficha.corte)}</p>
            <div className="mt-6 max-w-[78ch] border-l-4 border-electrico pl-5" data-respuesta>
              <p className="sello">Respuesta corta, con las palabras de la fuente</p>
              {ficha.respuesta.map((x) => <p key={x} className="mt-2 text-[18px] leading-[1.45]">{x}</p>)}
              {explica && <p className="mt-3 text-[15px] leading-[1.5]">{explica}</p>}
            </div>
            <p className="mt-5 max-w-[78ch] text-[15px]">
              No estar en una lista no prueba nada, y estar puede haber cambiado después del corte. Esto no sustituye a la fuente oficial: confirma en la liga
              oficial de cada dato antes de decidir.
            </p>
            <div className="mt-2 max-w-[78ch]">{correccion}</div>
          </Wrap>
        </section>

        <section className="pb-[clamp(32px,4vw,56px)]" aria-labelledby="fuentes-empresa">
          <Wrap>
            <h2 id="fuentes-empresa" className="text-heading">Lo que publican las fuentes oficiales</h2>
            <ol className="mt-4 max-w-[900px] divide-y divide-dotted divide-electrico border-y border-electrico">
              {ficha.bloques.map((b, i) => (
                <li key={`${b.fuente}-${i}`} className="py-5" data-fuente={b.fuente} data-favorable={b.favorable || undefined}>
                  <h3 className="!font-sans text-[20px] !font-semibold !leading-snug !tracking-normal">{b.titulo}</h3>
                  <p className="mt-1 text-[14px]">
                    {b.institucion} · <Link href={`/datos/fuentes/${b.fuente}`} className="liga">{b.nombreFuente}</Link>
                  </p>
                  <p className="mt-0.5 font-mono text-[13px]">
                    corte {fechaCorte(b.corte)}{b.liga && <> · <a href={b.liga} className="liga" target="_blank" rel="nofollow noopener noreferrer">liga oficial</a></>}
                  </p>
                  {b.frases.map((x) => <p key={x} className="mt-2 max-w-[78ch] text-[16px] leading-[1.5]">{x}</p>)}
                  {b.datos.length > 0 && (
                    <dl className="mt-3 grid max-w-[720px] gap-x-4 gap-y-1 text-[14px] sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
                      {b.datos.map(([k, v]) => (
                        <div key={k} className="contents"><dt className="font-mono text-[12px] uppercase tracking-[0.04em]">{k}</dt><dd className="m-0 mb-1 break-words sm:mb-0">{v}</dd></div>
                      ))}
                    </dl>
                  )}
                </li>
              ))}
            </ol>
            {ficha.no69b && ficha.molde !== '69b' && <p className="mt-4 max-w-[78ch] text-[15px]">{ficha.no69b} Eso tampoco prueba nada por sí solo.</p>}
          </Wrap>
        </section>

        {(rel.listas.length > 0 || rel.vecinas.length > 0 || rel.lista) && (
          <section className="pb-[clamp(32px,4vw,56px)]" aria-labelledby="relacionadas">
            <Wrap>
              <h2 id="relacionadas" className="text-heading">{rel.miembro ? 'Del mismo listado' : 'Otras empresas con la misma situación'}</h2>
              {rel.listas.length > 0 && (
                <p className="mt-3 max-w-[90ch] text-[15px]">
                  Aparece en: {rel.listas.map((l, i) => <span key={l.clave}>{i > 0 && ' · '}<Link href={`/datos/listas/${l.clave}`} className="liga">{l.titulo}</Link></span>)}
                </p>
              )}
              {rel.vecinas.length > 0 && (
                <ul className="mt-4 grid max-w-[1000px] gap-x-8 gap-y-2 text-[15px] sm:grid-cols-2">
                  {rel.vecinas.map((v) => (
                    <li key={v.rfc} className="min-w-0"><Link href={ruta(v.rfc)} className="liga">{v.nombre}</Link> <span className="font-mono text-[12px]">{v.rfc}</span></li>
                  ))}
                </ul>
              )}
              {rel.lista && <p className="mt-4 text-[15px]"><Link href={`/datos/listas/${rel.lista.clave}`} className="liga">Ver el listado «{rel.lista.titulo}» →</Link></p>}
            </Wrap>
          </section>
        )}

        <section className="pb-[clamp(32px,4vw,56px)]" aria-label="Método">
          <Wrap>
            <ul className="max-w-[78ch] divide-y text-[15px]">
              <li className="py-2">Solo empresas e instituciones (personas morales). Nunca personas físicas: un RFC de 13 caracteres no tiene página.</li>
              <li className="py-2">Cada dato lleva su institución, su fecha de corte y la liga oficial de donde salió. Omona no califica a las empresas ni añade adjetivos.</li>
              <li className="py-2">{correccion}</li>
            </ul>
          </Wrap>
        </section>

        <section className="banda banda-cierre py-[clamp(48px,6vw,88px)]" aria-labelledby="seguridad">
          <Wrap>
            <Eyebrow>Seguridad</Eyebrow>
            <h2 id="seguridad" className="text-titular text-white">¿Vas a hacer negocios con esta empresa o es la tuya?</h2>
            <p className="mt-4 max-w-[60ch] text-sub text-white">Revisa gratis qué tan expuesto está un negocio en internet.</p>
            <p className="mt-8"><Link href="/seguridad" className="btn-fill inline-flex h-12 items-center px-8">{HERO_SEG.boton}</Link></p>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
