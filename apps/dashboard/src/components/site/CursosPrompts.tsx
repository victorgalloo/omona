import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { FormularioCurso, PiezaCurso } from '@/components/site/PiezasCurso';
import { B, P } from '@/components/site/cursosTextos';
import { GRUPO, VerMas, sumCls } from '@/components/site/VerMas';
import { BASE, ORG, ORG_DESC_ES, ORG_ID } from '@/lib/entidad';
import { CURSO, NIVELES, getPiezas, piezasDe } from '@/lib/cursos';

/**
 * /cursos/prompts (pública, indexable: los 7 del Arranque) y /cursos/biblioteca (los 68 por nivel, noindex, fuera
 * del sitemap y de llms.txt; se llega desde el mensaje de éxito del formulario). Datos: data/cursos/prompts-*.md vía
 * lib/cursos.ts. Sin PERSON en el JSON-LD y pie sin las ligas al caso (no se nombran empresas ni clientes).
 */

const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const contCls = 'mx-auto w-full max-w-[1080px] px-6 lg:px-12';
const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';

export function promptsMetadata(): Metadata {
  const url = `${BASE}${CURSO.prompts}`;
  return {
    title: P.title,
    description: P.desc,
    alternates: { canonical: url },
    openGraph: { title: P.title, description: P.desc, url, type: 'website', siteName: 'Omona', locale: 'es_MX' },
    twitter: { card: 'summary_large_image', title: P.title, description: P.desc },
  };
}

export function bibliotecaMetadata(): Metadata {
  const url = `${BASE}${CURSO.biblioteca}`;
  return {
    title: B.title,
    description: B.desc,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: { title: B.title, description: B.desc, url, type: 'website', siteName: 'Omona', locale: 'es_MX' },
  };
}

export function PromptsPage() {
  const url = `${BASE}${CURSO.prompts}`;
  const arranque = piezasDe('Arranque');
  const total = getPiezas().length;
  if (arranque.length !== 7 || total !== 68) throw new Error(`Se esperaban 7 del Arranque y 68 en total: ${arranque.length} / ${total}`);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...ORG, description: ORG_DESC_ES },
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: P.title,
        description: P.desc,
        inLanguage: 'es-MX',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        about: { '@id': `${BASE}${CURSO.ruta}#curso` },
        hasPart: arranque.map((p) => ({ '@type': 'CreativeWork', '@id': `${url}#${p.id}`, name: p.titulo, description: p.para })),
      },
    ],
  };

  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav />
      <main>
        <section className="pt-8 pb-6 sm:pt-16 sm:pb-8" data-seccion="heroe">
          <div className={contCls}>
            <p className="mono-label text-graphite">{P.rotulo}</p>
            <h1 className="mt-2 max-w-[24ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{P.h1}</h1>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian">{P.queEs}</p>
            <p className="mt-2 max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal tabular-nums">{P.dato}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#apuntarme" className="btn-fill">
                {P.boton}
              </a>
              <Link href={P.volver.href} className="liga text-base">
                {P.volver.label}
              </Link>
            </div>
            <p className="mt-4 text-base text-charcoal">{P.corchetes}</p>
            <p className="mt-2 text-base">
              <Link href={P.nivel0.href} className={ligaCls} data-liga="nivel-0">
                {P.nivel0.label} →
              </Link>
            </p>
          </div>
        </section>

        <section className="pb-8" aria-label="Los 7 del Arranque" data-seccion="prompts">
          <div className={contCls}>
            <div className="divide-y divide-hair border-y border-hair">
              {arranque.map((p) => (
                <PiezaCurso key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>

        <section id="apuntarme" className="scroll-mt-20 py-8 sm:py-10" aria-labelledby="apuntarme-h" data-seccion="formulario">
          <div className={contCls}>
            <h2 id="apuntarme-h" className={`${h2Cls} mb-5`}>
              {P.formH}
            </h2>
            <FormularioCurso ruta={CURSO.prompts} />
          </div>
        </section>
      </main>
      <HomeFooter sinCaso />
    </div>
  );
}

export function BibliotecaPage() {
  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <LandingNav />
      <main>
        <section className="pt-8 pb-6 sm:pt-14" data-seccion="heroe">
          <div className={contCls}>
            <p className="border-y border-obsidian py-2.5 text-base text-obsidian">
              {B.version}{' '}
              <Link href={B.versionLiga.href} className={ligaCls}>
                {B.versionLiga.label}
              </Link>
            </p>
            <p className="mono-label mt-6 text-graphite">{B.rotulo}</p>
            <h1 className="mt-2 max-w-[26ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{B.h1}</h1>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal">{B.queEs}</p>
          </div>
        </section>

        <section className="pb-10" aria-label="Biblioteca por nivel">
          <div className={contCls}>
            <div className="divide-y divide-hair border-y border-obsidian">
              {NIVELES.map((n) => {
                const ps = piezasDe(n);
                return (
                  <details key={n} id={n.toLowerCase()} className={`${GRUPO[0]} scroll-mt-20 py-4`}>
                    <summary className={`${sumCls} text-body leading-[1.5] text-obsidian`}>
                      <span className="font-semibold">{n}</span>
                      <span className="text-charcoal tabular-nums">
                        {' '}
                        · {ps.length} · {B.nivelesSub[n]}
                      </span>
                      <VerMas nivel={0} />
                    </summary>
                    <div className="mt-2 divide-y divide-hair border-t border-hair">
                      {ps.map((p) => (
                        <PiezaCurso key={p.id} p={p} nivelVisible={false} Titulo="h3" />
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <HomeFooter sinCaso />
    </div>
  );
}
