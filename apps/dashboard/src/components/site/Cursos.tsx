import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { BotonCopiar } from '@/components/site/BotonCopiar';
import { FormularioCurso } from '@/components/site/PiezasCurso';
import { C, LEMA_CURSO } from '@/components/site/cursosTextos';
import { GRUPO, VerMas, sumCls } from '@/components/site/VerMas';
import { BASE, ORG, ORG_DESC_ES, ORG_ID } from '@/lib/entidad';
import { CURSO } from '@/lib/cursos';

/**
 * /cursos · curso «Pon a los agentes a hacer el trabajo» de Victor (pedido directo, 8-dic-2026). Solo español.
 * Patrón del sitio: una línea por idea y lo demás plegado en «ver más» (<details> nativo, todo en el HTML del
 * servidor). Sin tarjetas. Lista de espera = FormularioInteres con la clave c-001 (POST /api/interes → Worker
 * omona-interes). Textos en cursosTextos.ts. Sin PERSON en el JSON-LD (su worksFor nombra a una empresa) y pie sin
 * las ligas al caso: estas páginas no nombran empresas ni clientes.
 */

const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const contCls = 'mx-auto w-full max-w-[1080px] px-6 lg:px-12';
const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';

export function cursosMetadata(): Metadata {
  const url = `${BASE}${CURSO.ruta}`;
  return {
    title: C.title,
    description: C.desc,
    alternates: { canonical: url },
    openGraph: { title: C.title, description: C.desc, url, type: 'website', siteName: 'Omona', locale: 'es_MX' },
    twitter: { card: 'summary_large_image', title: C.title, description: C.desc },
  };
}

/** Una franja plegada: rótulo en negritas + línea en el <summary>, «Ver más» al lado, el detalle adentro. */
function Pliegue({ titulo, linea, children, nombre }: { titulo: string; linea?: string; children: React.ReactNode; nombre?: string }) {
  return (
    <details className={`${GRUPO[0]} py-3.5`} name={nombre}>
      <summary className={`${sumCls} text-body leading-[1.5] text-obsidian`}>
        <span className="font-semibold">{titulo}</span>
        {linea ? <span className="text-charcoal"> {linea}</span> : null}
        <VerMas nivel={0} />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

export function CursosPage() {
  const url = `${BASE}${CURSO.ruta}`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...ORG, description: ORG_DESC_ES },
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: C.title,
        description: C.desc,
        inLanguage: 'es-MX',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': `${url}#curso` },
      },
      {
        '@type': 'Course',
        '@id': `${url}#curso`,
        name: 'Pon a los agentes a hacer el trabajo',
        description: C.desc,
        provider: { '@id': ORG_ID },
        instructor: { '@type': 'Person', name: 'Victor Jiménez Gallo', url: 'https://victorgallo.com' },
        inLanguage: 'es',
        url,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: C.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav />
      <main>
        {/* Arriba: rótulo → h1 (tensión) → bajada (chatbot contra agente) → dato → un botón. */}
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12" data-seccion="heroe">
          <div className={contCls}>
            <p className="mono-label text-graphite">{C.rotulo}</p>
            <h1 className="mt-2 max-w-[24ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{C.h1}</h1>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian">
              <Link href={C.nivel0.href} className={`${ligaCls} font-semibold`} data-liga="nivel-0">
                {C.nivel0.label} →
              </Link>{' '}
              <span className="text-charcoal">{C.nivel0.sub}</span>
            </p>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal">{C.bajada}</p>
            <p className="mt-3 max-w-[64ch] text-base leading-[1.5] text-obsidian tabular-nums">{C.dato}</p>
            <div className="mt-5">
              <a href="#apuntarme" className="btn-fill">
                {C.boton}
              </a>
            </div>
          </div>
        </section>

        {/* Qué te llevas hoy: tres líneas + una instrucción para probar, plegada. */}
        <section className="py-8 sm:py-10" aria-labelledby="hoy-h" data-seccion="hoy">
          <div className={contCls}>
            <h2 id="hoy-h" className={h2Cls}>
              {C.hoyH}
            </h2>
            <ul className="mt-5 divide-y divide-hair border-y border-hair">
              {C.hoy.map((x) => (
                <li key={x.b} className="py-3.5 text-body leading-[1.5] text-charcoal">
                  <span className="font-semibold text-obsidian">{x.b}</span> {x.t}
                  {'liga' in x && x.liga ? (
                    <>
                      {' '}
                      <Link href={x.liga.href} className={ligaCls}>
                        {x.liga.label}
                      </Link>
                      .
                    </>
                  ) : null}
                </li>
              ))}
              <li>
                <Pliegue titulo={C.pruebaH} linea={C.pruebaSub}>
                  <div className="border-y border-obsidian py-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="mono-label text-graphite">Instrucción</span>
                      <BotonCopiar texto={C.prueba} para="instr-prueba" />
                    </div>
                    <pre id="instr-prueba" className="mt-3 whitespace-pre-wrap font-mono text-[15px] leading-[1.55] text-obsidian [overflow-wrap:anywhere]">
                      {C.prueba}
                    </pre>
                  </div>
                </Pliegue>
              </li>
            </ul>
          </div>
        </section>

        {/* La escalera: un nivel por renglón, cada uno plegado. */}
        <section className="py-8 sm:py-10" aria-labelledby="escalera-h" data-seccion="escalera">
          <div className={contCls}>
            <h2 id="escalera-h" className={h2Cls}>
              {C.escaleraH}
            </h2>
            <p className="mt-2 text-body text-charcoal">{C.escaleraSub}</p>
            <div className="mt-5 divide-y divide-hair border-y border-hair">
              {C.escalera.map((n) => (
                <Pliegue key={n.n} titulo={n.n} linea={n.l}>
                  <ul className="grid gap-1.5 pl-1">
                    {n.m.map((m) => (
                      <li key={m} className="text-base leading-[1.5] text-charcoal">
                        – {m}
                      </li>
                    ))}
                  </ul>
                </Pliegue>
              ))}
            </div>
          </div>
        </section>

        {/* Formulario de la lista de espera (c-001). */}
        <section id="apuntarme" className="scroll-mt-20 py-8 sm:py-10" aria-labelledby="apuntarme-h" data-seccion="formulario">
          <div className={contCls}>
            <h2 id="apuntarme-h" className={`${h2Cls} mb-5`}>
              {C.formH}
            </h2>
            <FormularioCurso ruta={CURSO.ruta} />
          </div>
        </section>

        {/* Quién enseña + lo que no es. */}
        <section className="py-8 sm:py-10" aria-labelledby="quien-h" data-seccion="quien">
          <div className={contCls}>
            <h2 id="quien-h" className={h2Cls}>
              {C.quienH}
            </h2>
            <p className="mt-3 max-w-[64ch] text-body leading-[1.5] text-obsidian">{C.quien}</p>
            <p className="mt-2 max-w-[64ch] text-body leading-[1.5] text-charcoal">{C.quienIa}</p>
            <div className="mt-3 border-y border-hair">
              <Pliegue titulo={C.quienMasH}>
                <p className="max-w-[64ch] text-base leading-[1.5] text-charcoal">{C.quienMas}</p>
              </Pliegue>
            </div>

            <h2 className={`${h2Cls} mt-10`}>{C.noEsH}</h2>
            <div className="mt-3 border-y border-hair">
              <Pliegue titulo={C.noEs}>
                <ul className="grid gap-1.5 pl-1">
                  {C.noEsMas.map((m) => (
                    <li key={m} className="max-w-[72ch] text-base leading-[1.5] text-charcoal">
                      – {m}
                    </li>
                  ))}
                </ul>
              </Pliegue>
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes: cada respuesta plegada; el JSON-LD FAQPage trae las mismas. */}
        <section className="py-8 sm:py-10" aria-labelledby="faq-h" data-seccion="faq">
          <div className={contCls}>
            <h2 id="faq-h" className={h2Cls}>
              {C.faqH}
            </h2>
            <div className="mt-5 divide-y divide-hair border-y border-hair">
              {C.faq.map(([q, a]) => (
                <Pliegue key={q} titulo={q} nombre="faq">
                  <p className="max-w-[72ch] text-base leading-[1.5] text-charcoal">{a}</p>
                </Pliegue>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre: el lema, literal. */}
        <section className="pt-8 pb-4 sm:pt-10" data-seccion="cierre">
          <div className={contCls}>
            <p className="max-w-[64ch] text-body font-semibold leading-[1.5] text-obsidian">{LEMA_CURSO}</p>
            <p className="mt-1 text-body text-charcoal">{C.cierre}</p>
          </div>
        </section>
      </main>
      <HomeFooter sinCaso />
    </div>
  );
}
