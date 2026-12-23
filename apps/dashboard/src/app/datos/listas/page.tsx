import { CorreoTexto } from '@/components/site/CorreoTexto';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from '@/components/site/Home';
import { DATOS, numero } from '@/lib/datosMx';
import { listas, type Lista } from '@/lib/datosMxTanda';

export const revalidate = 604800;
export const metadata: Metadata = {
  title: { absolute: 'Listados de empresas: SAT 69-B, art. 69, compras de gobierno y por estado | Datos MX' },
  description: 'Listados navegables de empresas (personas morales) en fuentes oficiales de México: listado 69-B del SAT por situación, listas del art. 69, proveedores del gobierno federal y por estado. Con fecha de corte y liga oficial.',
  alternates: { canonical: `${DATOS}/listas` },
};
const GRUPOS: { k: Lista['grupo']; titulo: string }[] = [
  { k: 'situacion', titulo: 'Por situación, con las palabras de la fuente' },
  { k: 'fuente', titulo: 'Por fuente' },
  { k: 'estado', titulo: 'Por estado de la República' },
];

export default function Page() {
  const ls = listas();
  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <LandingNav lang="es" />
      <main>
        <section className="pb-[clamp(32px,4vw,56px)] pt-[clamp(24px,3vw,48px)]" aria-labelledby="titulo-listas">
          <Wrap>
            <nav aria-label="Ruta" className="text-[14px]"><Link href="/datos" className="liga">Datos MX</Link> › Listados</nav>
            <div className="mt-4"><Eyebrow>Datos MX · Listados</Eyebrow></div>
            <h1 id="titulo-listas" className="mt-2 max-w-[24ch] text-balance text-[length:clamp(36px,4.6vw,64px)] !leading-[1.1]">Listados de empresas en fuentes oficiales</h1>
            <p className="mt-4 max-w-[70ch] text-[17px] leading-[1.5]">
              Cada listado junta empresas (personas morales) que aparecen en una misma lista oficial, en una misma fuente o en un mismo estado. Cada
              empresa tiene su página con lo que publican las fuentes, su fecha de corte y su liga oficial. Los listados crecen por tandas; hoy traen{' '}
              {numero(new Set(ls.flatMap((l) => l.rfcs)).size)} empresas. Para cualquier otra, usa el <Link href="/datos" className="liga">buscador</Link>.
            </p>
            {GRUPOS.map((g) => (
              <div key={g.k} className="mt-10">
                <h2 className="text-heading">{g.titulo}</h2>
                <ul className="mt-3 grid max-w-[1100px] gap-x-8 gap-y-1.5 text-[15px] sm:grid-cols-2 lg:grid-cols-3">
                  {ls.filter((l) => l.grupo === g.k).map((l) => (
                    <li key={l.clave}><Link href={`/datos/listas/${l.clave}`} className="liga">{l.titulo}</Link> <span className="font-mono text-[14px]">{numero(l.rfcs.length)}</span></li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-10 max-w-[70ch] text-[15px]">No estar en una lista no prueba nada, y estar puede haber cambiado después del corte. ¿Es tu empresa y hay un error? <CorreoTexto correo="victor@omona.tech" /> · <a href="/datos/avisos" className="liga">avisos y correcciones</a>.</p>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
