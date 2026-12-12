import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { BotonCopiar } from '@/components/site/BotonCopiar';
import { VideoLeccion } from '@/components/site/VideoLeccion';
import { LEMA_CURSO, N0 } from '@/components/site/cursosTextos';
import { GRUPO, VerMas, sumCls } from '@/components/site/VerMas';
import { BASE, ORG, ORG_DESC_ES, ORG_ID } from '@/lib/entidad';
import { CURSO } from '@/lib/cursos';

/**
 * /cursos/nivel-0 · las lecciones publicadas del Nivel 0, en orden, dentro del sitio (pedido de Victor, 11-dic-2026).
 * Datos: data/cursos/nivel-0.json (título, qué sales sabiendo, video de YouTube, prompt y transcripción por lección).
 * Video con póster propio y carga al clic (youtube-nocookie). Una línea por idea; prompt y transcripción plegados.
 * Sin tarjetas, sin fecha, sin precio, sin promesas de resultado, sin clientes. Textos en cursosTextos.ts (N0).
 */

export type Leccion = {
  clave: string;
  modulo: string;
  moduloTitulo: string;
  leccion: number;
  titulo: string;
  linea: string;
  youtube: string;
  uploadDate: string;
  segundos: number;
  duracion: string;
  poster: string;
  prompt: string;
  transcripcion: string;
};

type Datos = { total: number; faltan: number; lecciones: Leccion[] };

export const RUTA_N0 = '/cursos/nivel-0';

export function getNivel0(): Datos {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', 'cursos', 'nivel-0.json'), 'utf8')) as Datos;
  for (const l of d.lecciones) {
    if (!/^[\w-]{11}$/.test(l.youtube)) throw new Error(`Lección ${l.clave} con ID de YouTube inválido`);
    if (!l.prompt || !l.transcripcion) throw new Error(`Lección ${l.clave} sin prompt o sin transcripción`);
  }
  return d;
}

const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const contCls = 'mx-auto w-full max-w-[1080px] px-6 lg:px-12';
const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const min = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min`;

export function nivel0Metadata(): Metadata {
  const url = `${BASE}${RUTA_N0}`;
  return {
    title: N0.title,
    description: N0.desc,
    alternates: { canonical: url },
    openGraph: { title: N0.title, description: N0.desc, url, type: 'website', siteName: 'Omona', locale: 'es_MX' },
    twitter: { card: 'summary_large_image', title: N0.title, description: N0.desc },
  };
}

function Pliegue({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <details className={`${GRUPO[0]} py-3`}>
      <summary className={`${sumCls} text-base leading-[1.5] text-obsidian`}>
        <span className="font-semibold">{titulo}</span>
        <VerMas nivel={0} />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

export function Nivel0Page() {
  const url = `${BASE}${RUTA_N0}`;
  const { lecciones, total, faltan } = getNivel0();
  const videos = lecciones.map((l) => ({
    '@type': 'VideoObject',
    '@id': `${url}#${l.clave.toLowerCase()}`,
    name: l.titulo,
    description: l.linea,
    thumbnailUrl: `${BASE}${l.poster}`,
    uploadDate: l.uploadDate,
    duration: l.duracion,
    embedUrl: `https://www.youtube.com/embed/${l.youtube}`,
    url: `https://www.youtube.com/watch?v=${l.youtube}`,
    inLanguage: 'es',
    isAccessibleForFree: true,
    publisher: { '@id': ORG_ID },
  }));
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...ORG, description: ORG_DESC_ES },
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: N0.title,
        description: N0.desc,
        inLanguage: 'es-MX',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': `${url}#curso` },
      },
      {
        '@type': 'Course',
        '@id': `${url}#curso`,
        name: 'Pon a los agentes a hacer el trabajo · Nivel 0',
        description: N0.desc,
        provider: { '@id': ORG_ID },
        instructor: { '@type': 'Person', name: 'Victor Jiménez Gallo', url: 'https://victorgallo.com' },
        inLanguage: 'es',
        isAccessibleForFree: true,
        url,
        isPartOf: { '@id': `${BASE}${CURSO.ruta}#curso` },
        hasPart: videos.map((v) => ({ '@id': v['@id'] })),
      },
      ...videos,
    ],
  };

  return (
    <div lang="es-MX" className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav />
      <main>
        <section className="pt-8 pb-6 sm:pt-16 sm:pb-8" data-seccion="heroe">
          <div className={contCls}>
            <p className="mono-label text-graphite">{N0.rotulo}</p>
            <h1 className="mt-2 max-w-[26ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{N0.h1}</h1>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal">{N0.bajada}</p>
            <p className="mt-3 max-w-[64ch] text-base leading-[1.5] text-obsidian tabular-nums">
              {N0.cuenta(lecciones.length, total, faltan)}
            </p>
            <p className="mt-2 max-w-[64ch] text-base leading-[1.5] text-charcoal">{N0.queEs}</p>
            <p className="mt-2 max-w-[64ch] text-base leading-[1.5] text-charcoal">{N0.ia}</p>
          </div>
        </section>

        <section className="pb-8 sm:pb-10" aria-label="Lecciones del Nivel 0" data-seccion="lecciones">
          <div className={contCls}>
            <ol className="divide-y divide-hair border-y border-hair">
              {lecciones.map((l, i) => {
                const bloque = `prompt-${l.clave.toLowerCase()}`;
                return (
                  <li key={l.clave} id={l.clave.toLowerCase()} className="scroll-mt-20 py-8" data-leccion={l.clave}>
                    <p className="mono-label text-graphite">
                      {l.modulo} · Lección {l.leccion} · {l.moduloTitulo}
                    </p>
                    <h2 className={`${h2Cls} mt-1`}>{l.titulo}</h2>
                    <p className="mt-2 max-w-[68ch] text-body leading-[1.5] text-charcoal">{l.linea}</p>
                    <VideoLeccion youtube={l.youtube} titulo={l.titulo} poster={l.poster} minutos={min(l.segundos)} primero={i === 0} />
                    <div className="mt-4 flex max-w-[760px] flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <span className="text-base font-semibold text-obsidian">{N0.copiar}</span>
                      <BotonCopiar texto={l.prompt} para={bloque} />
                    </div>
                    <div className="mt-3 max-w-[760px] border-t border-hair">
                      <Pliegue titulo={N0.verPrompt}>
                        <pre id={bloque} className="whitespace-pre-wrap font-mono text-[15px] leading-[1.55] text-obsidian [overflow-wrap:anywhere]">
                          {l.prompt}
                        </pre>
                      </Pliegue>
                      <div className="border-t border-hair">
                        <Pliegue titulo={N0.transcripcion}>
                          <p className="max-w-[68ch] text-base leading-[1.6] text-charcoal">{l.transcripcion}</p>
                        </Pliegue>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            {faltan > 0 ? <p className="mt-6 max-w-[64ch] text-body leading-[1.5] text-charcoal">{N0.falta(faltan)}</p> : null}
          </div>
        </section>

        <section className="py-8 sm:py-10" data-seccion="sigue">
          <div className={contCls}>
            <h2 className={h2Cls}>{N0.sigueH}</h2>
            <p className="mt-3 max-w-[64ch] text-body leading-[1.5] text-charcoal">
              {N0.sigue}{' '}
              <Link href={CURSO.prompts} className={ligaCls}>
                {N0.ligaPrompts}
              </Link>{' '}
              ·{' '}
              <Link href={`${CURSO.ruta}#apuntarme`} className={ligaCls}>
                {N0.ligaCurso}
              </Link>
            </p>
          </div>
        </section>

        <section className="pt-4 pb-4" data-seccion="cierre">
          <div className={contCls}>
            <p className="max-w-[64ch] text-body font-semibold leading-[1.5] text-obsidian">{LEMA_CURSO}</p>
            <p className="mt-1 text-body text-charcoal">{N0.cierre}</p>
          </div>
        </section>
      </main>
      <HomeFooter sinCaso />
    </div>
  );
}
