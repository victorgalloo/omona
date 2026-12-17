import { CorreoTexto } from '@/components/site/CorreoTexto';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from './Home';
import { BASE, ORG, ORG_ID } from '@/lib/entidad';
import { CORREO_CORRECCIONES, DATOS, descripcionFuente, fechaCorte, leer, ligaLicencia, nombreLicencia, numero, type FuenteDetalle, type ListaFuentes } from '@/lib/datosMx';
import { ligaPublica } from '@/lib/datosMxIdentidad';

const NIVEL: Record<string, string> = {
  negocio: 'por empresa',
  agregado: 'cifras agregadas',
  catalogo: 'catálogo',
  norma: 'normas',
};

function Pie() {
  return (
    <section className="banda banda-cierre py-[clamp(40px,5vw,72px)]">
      <Wrap>
        <p className="max-w-[70ch] text-base text-white">
          Solo empresas e instituciones, nunca personas físicas. No sustituye a la fuente oficial: confirma ahí antes de
          decidir. ¿Hay un error? <CorreoTexto correo={CORREO_CORRECCIONES} /> ·{' '}
          <a href="/datos/avisos" className="liga">avisos y correcciones</a>
        </p>
        <p className="mt-6"><Link href="/datos" className="btn-fill inline-flex h-12 items-center px-8">Buscar una empresa</Link></p>
      </Wrap>
    </section>
  );
}

export const fuentesMetadata: Metadata = {
  title: 'Datos MX: directorio de fuentes oficiales',
  description: 'Las fuentes oficiales de Datos MX: institución, qué trae, fecha de corte, licencia y liga oficial de cada una (SAT, INEGI, Profeco, SE, CNBV y más).',
  alternates: { canonical: `${BASE}/datos/fuentes` },
};

export async function FuentesPage() {
  const lista = await leer<ListaFuentes>('/v1/fuentes');
  const fuentes = [...(lista?.fuentes || [])].sort((a, b) => a.institucion.localeCompare(b.institucion, 'es') || a.nombre.localeCompare(b.nombre, 'es'));
  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <LandingNav lang="es" />
      <main>
        <section className="py-[clamp(32px,4vw,64px)]">
          <Wrap>
            <Eyebrow>Datos MX · fuentes</Eyebrow>
            <h1 className="mt-2 max-w-[22ch] text-balance text-[length:clamp(44px,5.8vw,72px)] !leading-[0.95]">Directorio de fuentes oficiales</h1>
            <p className="mt-5 max-w-[66ch] text-sub leading-[1.45]">
              {numero(fuentes.length)} fuentes en línea. Cada una con su institución, qué trae, su fecha de corte, su licencia y la
              liga oficial. <Link href="/datos" className="liga">Volver al buscador</Link>
            </p>
            <ul className="mt-8 divide-y">
              {fuentes.map((f) => (
                <li key={f.slug} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,320px)]">
                  <div className="min-w-0">
                    <p className="text-[16px] font-semibold">{f.institucion}</p>
                    <p className="mt-1 text-base"><Link href={`/datos/fuentes/${f.slug}`} className="liga">{f.nombre}</Link></p>
                  </div>
                  <p className="m-0 font-mono text-[14px] leading-[1.6]">
                    corte {fechaCorte(f.corte)} · {numero(f.filas || 0)} registros · {NIVEL[f.nivel || ''] || f.nivel}
                    <br />
                    {nombreLicencia(f.licencia)}
                  </p>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
        <Pie />
      </main>
      <HomeFooter />
    </div>
  );
}

export async function fuenteMetadata(slug: string): Promise<Metadata> {
  const f = await leer<FuenteDetalle>(`/v1/fuentes/${encodeURIComponent(slug)}`);
  if (!f?.nombre) return { title: 'Fuente no encontrada', robots: { index: false } };
  const titulo = `${f.nombre.split('·').slice(-1)[0].trim()}`.slice(0, 36);
  return {
    title: `${titulo} · Datos MX`,
    description: `${f.institucion}: ${f.nombre}. Corte ${fechaCorte(f.corte)}, licencia y liga oficial.`.slice(0, 155),
    alternates: { canonical: `${BASE}/datos/fuentes/${f.slug}` },
  };
}

export async function FuentePage({ slug }: { slug: string }) {
  const f = await leer<FuenteDetalle>(`/v1/fuentes/${encodeURIComponent(slug)}`);
  if (!f?.nombre) return null;
  const tablas = (f.tablas || []).map((x) => (typeof x === 'string' ? { nombre: x } : x)) as { nombre: string; descripcion?: string; filas?: number; columnas?: { nombre: string; descripcion?: string }[] }[];
  const lic: { liga?: string; nombre?: string; frase?: string } = typeof f.licencia === 'object' ? { ...f.licencia, liga: ligaPublica(f.licencia?.liga) } : { nombre: f.licencia };
  const oficial = ligaPublica(f.liga_oficial) || ligaPublica(f.url_oficial);
  const url = `${DATOS}/fuentes/${f.slug}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset',
        '@id': `${url}#dataset`,
        name: f.nombre,
        description: descripcionFuente(f),
        url,
        sameAs: oficial || undefined,
        creator: { '@type': 'Organization', name: f.institucion },
        publisher: { '@id': ORG_ID },
        includedInDataCatalog: { '@type': 'DataCatalog', name: 'Datos MX', url: DATOS },
        dateModified: (f.corte || '').slice(0, 10),
        isAccessibleForFree: true,
        ...(ligaPublica(ligaLicencia(f.licencia) || "") ? { license: ligaPublica(ligaLicencia(f.licencia) || "") } : {}),
        spatialCoverage: { '@type': 'Place', name: 'México' },
        distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${DATOS}/v1/fuentes/${f.slug}` }],
      },
      ORG,
    ],
  };
  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <LandingNav lang="es" />
      <main>
        <section className="py-[clamp(32px,4vw,64px)]">
          <Wrap>
            <Eyebrow>Datos MX · fuente</Eyebrow>
            <p className="text-[17px] font-semibold">{f.institucion}</p>
            <h1 className="mt-2 max-w-[28ch] text-balance text-[length:clamp(40px,5vw,64px)] !leading-[0.98]">{f.nombre}</h1>
            <dl className="mt-8 grid max-w-[900px] gap-x-8 gap-y-3 text-base sm:grid-cols-[200px_minmax(0,1fr)]">
              <dt className="font-mono text-[14px] uppercase tracking-[0.06em]">Fecha de corte</dt>
              <dd className="m-0">{fechaCorte(f.corte)}{f.frecuencia ? ` · se actualiza ${f.frecuencia}` : ''}</dd>
              <dt className="font-mono text-[14px] uppercase tracking-[0.06em]">Registros</dt>
              <dd className="m-0">{numero(f.filas || 0)}{f.nivel ? ` · ${NIVEL[f.nivel] || f.nivel}` : ''}</dd>
              <dt className="font-mono text-[14px] uppercase tracking-[0.06em]">Licencia</dt>
              <dd className="m-0">{lic?.liga ? <a href={lic.liga} className="liga" rel="nofollow noopener">{lic.nombre}</a> : lic?.nombre}</dd>
              <dt className="font-mono text-[14px] uppercase tracking-[0.06em]">Liga oficial</dt>
              <dd className="m-0 break-all">{(oficial) && <a href={oficial} className="liga" rel="nofollow noopener">{oficial}</a>}</dd>
              {f.equivalente_eeuu && (<><dt className="font-mono text-[14px] uppercase tracking-[0.06em]">En EE. UU.</dt><dd className="m-0">{f.equivalente_eeuu}</dd></>)}
            </dl>
            {lic?.frase && <p className="mt-6 max-w-[80ch] text-[16px]">{lic.frase}</p>}

            <h2 className="mt-12 text-heading">Qué trae</h2>
            <ul className="mt-3 divide-y">
              {tablas.map((t) => (
                <li key={t.nombre} className="py-4">
                  <p className="font-mono text-[15px]">{t.nombre}{t.filas ? ` · ${numero(t.filas)} filas` : ''}</p>
                  {t.descripcion && <p className="mt-1 text-base">{t.descripcion}</p>}
                  {t.columnas && (
                    <p className="mt-2 text-[16px]">
                      Columnas: {t.columnas.filter((c) => !/_norm$/.test(c.nombre)).map((c) => (c.descripcion ? `${c.nombre} (${c.descripcion})` : c.nombre)).join(' · ')}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            {(f.avisos || []).length > 0 && (
              <>
                <h2 className="mt-12 text-heading">Cómo leerla</h2>
                <ul className="mt-3 divide-y text-base">{(f.avisos || []).map((a) => <li key={a} className="py-2">{a}</li>)}</ul>
              </>
            )}

            {(f.preguntas_ejemplo || []).length > 0 && (
              <>
                <h2 className="mt-12 text-heading">Preguntas que contesta</h2>
                <ul className="mt-3 divide-y text-base">{(f.preguntas_ejemplo || []).map((p) => <li key={p.pregunta} className="py-2">{p.pregunta}</li>)}</ul>
              </>
            )}
            <p className="mt-10 text-base">
              Para programas: <a href={`/datos/v1/fuentes/${f.slug}`} className="liga">/datos/v1/fuentes/{f.slug}</a> ·{' '}
              <Link href="/datos/fuentes" className="liga">todas las fuentes</Link> · <Link href="/datos" className="liga">buscador</Link>
            </p>
          </Wrap>
        </section>
        <Pie />
      </main>
      <HomeFooter />
    </div>
  );
}
