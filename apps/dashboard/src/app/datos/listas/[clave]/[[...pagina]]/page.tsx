import { CorreoTexto } from '@/components/site/CorreoTexto';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from '@/components/site/Home';
import { DatosBuscador } from '@/components/site/DatosBuscador';
import { DATOS, leer, metasDe, numero, type ListaFuentes } from '@/lib/datosMx';
import { LISTA_NEGRA_69, LISTA_NEGRA_69B } from '@/lib/datosMxEmpresa';
import { POR_PAGINA_LISTA, lista, listas, pagina } from '@/lib/datosMxTanda';

// Listados navegables (por situación, fuente y estado): salen del disco del servidor (data/datos-mx/empresas), no del
// Worker; la tabla trae en el HTML los 100 renglones del tramo, con liga a la página de cada empresa.
export const revalidate = 604800;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}
type P = { params: { clave: string; pagina?: string[] } };
const tramo = (p: P['params']) => (p.pagina?.length === 1 && /^\d{1,4}$/.test(p.pagina[0]) ? +p.pagina[0] : p.pagina?.length ? NaN : 1);

export function generateMetadata({ params }: P): Metadata {
  const l = lista(params.clave), n = tramo(params);
  if (!l || !(n >= 1)) return { robots: { index: false } };
  const total = Math.ceil(l.rfcs.length / POR_PAGINA_LISTA);
  const ruta = `/datos/listas/${l.clave}${n > 1 ? `/${n}` : ''}`;
  return {
    title: { absolute: `${l.titulo}: empresas${total > 1 ? ` (tramo ${n} de ${total})` : ''} | Datos MX` },
    description: `${l.desc} ${numero(l.rfcs.length)} empresas, cada una con su fecha de corte y liga oficial.`,
    alternates: { canonical: `${DATOS}${ruta.slice('/datos'.length)}` },
  };
}

export default async function Page({ params }: P) {
  const l = lista(params.clave), n = tramo(params);
  if (!l || !(n >= 1)) notFound();
  const total = Math.ceil(l.rfcs.length / POR_PAGINA_LISTA);
  if (n > total) notFound();
  const metas = metasDe(await leer<ListaFuentes>('/v1/fuentes'));
  const empresas = pagina(l, n);
  const base = `/datos/listas/${l.clave}${n > 1 ? `/${n}` : ''}`;
  const ligaTramo = (k: number) => `/datos/listas/${l.clave}${k > 1 ? `/${k}` : ''}`;
  const tramos = Array.from({ length: total }, (_, i) => i + 1).filter((k) => total <= 30 || k <= 3 || k > total - 3 || Math.abs(k - n) <= 3);
  // «lista negra» solo en los listados que la gente busca así (no en desvirtuados, sentencias favorables ni «ya no aparecen»)
  const explica = /^sat-69b-(definitivo|presunto)$/.test(l.clave) ? LISTA_NEGRA_69B
    : /^sat-69-(firmes|exigibles|no-localizados|sentencias|cancelados|csd-sin-efectos|entes-publicos-omisos)$/.test(l.clave) ? LISTA_NEGRA_69 : null;
  const hermanas = listas().filter((x) => x.grupo === l.grupo && x.clave !== l.clave);
  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <LandingNav lang="es" />
      <main>
        <section className="pb-[clamp(32px,4vw,56px)] pt-6" aria-labelledby="titulo-lista">
          <div className="mx-auto w-full max-w-[var(--ancho-web)] px-[var(--margen-web)]">
            <nav aria-label="Ruta" className="text-[14px]"><Link href="/datos" className="liga">Datos MX</Link> › <Link href="/datos/listas" className="liga">Listados</Link> › {l.titulo}</nav>
            <div className="mt-3"><Eyebrow>Datos MX · Listado</Eyebrow></div>
            <h1 id="titulo-lista" className="mt-1 text-[length:clamp(30px,3.2vw,44px)] !leading-[1.1]">{l.titulo}</h1>
            <p className="mt-2 max-w-[90ch] text-[15px]">{l.desc} {explica}</p>
            <p className="mt-1 max-w-[90ch] text-[14px]">Da clic en un renglón para ver cada dato con su institución, su fecha de corte y su liga oficial. No estar en una lista no prueba nada, y estar puede haber cambiado después del corte.</p>
            <div className="mt-4">
              <DatosBuscador lang="es" inicial={{ q: '', tipo: 'texto', empresas, leidos: 0, total_aprox: 0 }} metas={metas} base={base} porInicial={100}
                nota={`en este tramo · el listado completo tiene ${numero(l.rfcs.length)} empresas${total > 1 ? ` en ${total} tramos (abajo)` : ''}`} />
            </div>
            {total > 1 && (
              <nav aria-label="Tramos del listado" className="mt-5 flex flex-wrap items-center gap-2 text-[14px]">
                {n > 1 && <Link href={ligaTramo(n - 1)} className="border border-electrico px-3 py-1 text-electrico" rel="prev">← Tramo anterior</Link>}
                {tramos.map((k, i) => (
                  <span key={k}>{i > 0 && k - tramos[i - 1] > 1 && <span className="mr-2">…</span>}
                    {k === n ? <strong className="font-mono">{k}</strong> : <Link href={ligaTramo(k)} className="liga font-mono">{k}</Link>}</span>
                ))}
                {n < total && <Link href={ligaTramo(n + 1)} className="border border-electrico px-3 py-1 text-electrico" rel="next">Tramo siguiente →</Link>}
              </nav>
            )}
            {hermanas.length > 0 && (
              <p className="mt-8 max-w-[120ch] text-[14px]">
                Otros listados: {hermanas.map((x, i) => <span key={x.clave}>{i > 0 && ' · '}<Link href={`/datos/listas/${x.clave}`} className="liga">{x.titulo}</Link></span>)}
              </p>
            )}
            <p className="mt-4 text-[14px]">¿Es tu empresa y hay un error? <CorreoTexto correo="victor@omona.tech" /> · <a href="/datos/avisos" className="liga">avisos y correcciones</a></p>
          </div>
        </section>
        <section className="banda banda-cierre py-[clamp(40px,5vw,72px)]" aria-labelledby="seguridad">
          <Wrap>
            <Eyebrow>Seguridad</Eyebrow>
            <h2 id="seguridad" className="text-titular text-white">¿Vas a hacer negocios con una de estas empresas o es la tuya?</h2>
            <p className="mt-4 max-w-[60ch] text-sub text-white">Revisa gratis qué tan expuesto está un negocio en internet.</p>
            <p className="mt-8"><Link href="/seguridad" className="btn-fill inline-flex h-12 items-center px-8">Revisa mi negocio gratis</Link></p>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
