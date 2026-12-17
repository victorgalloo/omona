'use client';

import { useState } from 'react';
import { CONTROLES_VISIBILIDAD, type BaseVisibilidad, type IdControl } from '@/lib/visibilidad';

type Control = { id: IdControl; pasa: boolean; peso: number; hallazgo: string; arreglo: string };
type Lector = { bot: string; de: string; permitido: boolean; grupo: 'propio' | '*' | null };

type Resultado = {
  dominio: string;
  fecha: string;
  urlFinal: string;
  puntaje: number;
  controles: Control[];
  rastreadores: Lector[];
  vista: { title: string | null; description: string | null; url: string };
  base: BaseVisibilidad | null;
  markdown: string;
};

const COPY = {
  es: {
    title: '¿Google y los asistentes de IA pueden leer tu sitio?',
    sub: 'Escribe el dominio de tu negocio. Leemos tu portada, robots.txt, llms.txt y, si hace falta, sitemap.xml —4 lecturas como máximo, sin formularios ni rutas ocultas— y te decimos qué arreglar.',
    placeholder: 'tunegocio.com',
    btnRun: 'Revisar mi sitio →',
    btnRunning: 'Leyendo el sitio…',
    de: 'de',
    controlesPasan: 'controles pasan',
    downloadBtn: 'Descargar entregable (.md)',
    copyBtn: 'Copiar reporte',
    copiedBtn: 'Copiado ✓',
    googleH: 'Así te ves en Google',
    googleNota: 'Vista aproximada con lo que trae tu HTML; Google puede reescribir título y descripción.',
    sinTitulo: '(sin título)',
    sinDesc: '(sin meta description)',
    tituloLbl: 'Título',
    descLbl: 'Descripción',
    chars: 'caracteres',
    sobran: (n: number) => `sobran ${n}`,
    faltan: (n: number) => `faltan ${n}`,
    enRango: 'en rango',
    falta: 'falta',
    lectoresH: 'Quién te puede leer',
    lectoresSub: 'Según tu robots.txt, para la raíz «/» de tu sitio.',
    cols: ['Rastreador', 'De', 'Estado'],
    permitido: 'Permitido',
    bloqueado: 'Bloqueado',
    grupo: { propio: 'grupo propio', '*': 'grupo *', ninguno: 'sin grupo' },
    controlesH: 'Los 10 controles',
    pasa: 'Pasa',
    noPasa: 'No pasa',
    pts: 'pts',
    base: (p: number, n: number) => `${p} % de ${n} negocios hispanos medidos lo cumple`,
    ctaTitle: '¿Quieres corregir lo que salió mal sin contratar una agencia?',
    ctaSub: 'Kit de visibilidad en IA bilingüe: los archivos y textos corregidos de tu sitio, en español e inglés, listos para subir. USD 149 una vez.',
    ctaBook: 'Pedir mi kit →',
    ctaMore: 'Escribir a victor@omona.tech',
    fichas: 'Siguiente paso: tus fichas en Bing Places, Apple Maps y Yelp, para que ChatGPT también te encuentre. USD 79 una vez',
    err: 'Error de red al revisar el sitio.',
  },
  en: {
    title: 'Can Google and AI assistants read your website?',
    sub: 'Enter your business domain. We read your homepage, robots.txt, llms.txt and, if needed, sitemap.xml —4 requests at most, no forms, no hidden paths— and tell you what to fix.',
    placeholder: 'yourbusiness.com',
    btnRun: 'Check my website →',
    btnRunning: 'Reading the site…',
    de: 'of',
    controlesPasan: 'checks pass',
    downloadBtn: 'Download deliverable (.md)',
    copyBtn: 'Copy report',
    copiedBtn: 'Copied ✓',
    googleH: 'How you look on Google',
    googleNota: 'Approximate preview from your HTML; Google may rewrite the title and description.',
    sinTitulo: '(no title)',
    sinDesc: '(no meta description)',
    tituloLbl: 'Title',
    descLbl: 'Description',
    chars: 'characters',
    sobran: (n: number) => `${n} too many`,
    faltan: (n: number) => `${n} short`,
    enRango: 'in range',
    falta: 'missing',
    lectoresH: 'Who can read you',
    lectoresSub: 'Based on your robots.txt, for the root "/" of your site.',
    cols: ['Crawler', 'Owner', 'Status'],
    permitido: 'Allowed',
    bloqueado: 'Blocked',
    grupo: { propio: 'own group', '*': '* group', ninguno: 'no group' },
    controlesH: 'The 10 checks',
    pasa: 'Pass',
    noPasa: 'Fail',
    pts: 'pts',
    base: (p: number, n: number) => `${p}% of ${n} Hispanic-owned businesses measured pass this`,
    ctaTitle: 'Want to fix what failed without hiring an agency?',
    ctaSub: 'Bilingual AI Visibility Fix Kit: the corrected files and copy for your website, in Spanish and English, ready to upload. USD 149, one time.',
    ctaBook: 'Get my kit →',
    ctaMore: 'Email victor@omona.tech',
    fichas: 'Next step: your Bing Places, Apple Maps and Yelp listings, so ChatGPT can find you too. USD 79, one time',
    err: 'Network error while checking the website.',
  },
};

const cortar = (s: string, n: number) => (Array.from(s).length > n ? `${Array.from(s).slice(0, n).join('').trimEnd()}…` : s);
const largo = (s: string | null) => (s ? Array.from(s).length : 0);

function migas(url: string): string {
  try {
    const u = new URL(url);
    const partes = u.pathname.split('/').filter(Boolean);
    return [u.hostname, ...partes].join(' › ');
  } catch {
    return url;
  }
}

/**
 * `campo` (portada, 1-dic-2026: el héroe y el cierre corren este verificador): solo el campo y el botón, sin título
 * ni ejemplo, alineado a la izquierda y con el resultado debajo; igual que `DiagnosticoEmbudo campo`. `id` cambia el
 * ancla (la portada lleva dos: `verificador` arriba y `empieza` al cierre) y `boton` el texto del botón. Sin `campo`
 * queda como en su página. Este verificador no pide casilla de autorización.
 */
import { Pausa } from './Pausa';

export function DiagnosticoVisibilidad(props: Parameters<typeof DiagnosticoVisibilidadActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} id={props.id ?? "verificador"} />;
  return <DiagnosticoVisibilidadActivo {...props} />;
}

function DiagnosticoVisibilidadActivo({
  lang = 'es',
  campo = false,
  id = 'verificador',
  boton,
  informe = false,
}: {
  lang?: 'es' | 'en';
  campo?: boolean;
  id?: string;
  boton?: string;
  /** /en/ai-visibility-checker: resumen tipo informe de auditoría (qué pasa, qué falla, siguiente paso). Mismos 10 controles. */
  informe?: boolean;
}) {
  const t = COPY[lang];
  const en = lang === 'en';
  const [dominio, setDominio] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<Resultado | null>(null);
  const [copiado, setCopiado] = useState(false);

  async function correr(d: string) {
    setError(null);
    setCargando(true);
    try {
      const r = await fetch('/api/visibilidad', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dominio: d, lang }),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) setError(j.error || t.err);
      else setRes(j);
    } catch {
      setError(t.err);
    } finally {
      setCargando(false);
    }
  }

  function descargarMd() {
    if (!res) return;
    const blob = new Blob([res.markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${en ? 'ai-visibility' : 'visibilidad-ia'}-omona-${res.dominio}-${res.fecha}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function copiarMd() {
    if (!res) return;
    await navigator.clipboard.writeText(res.markdown);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  const mailto = `mailto:victor@omona.tech?subject=${encodeURIComponent(
    res
      ? en
        ? `SEO + GEO visibility — ${res.dominio} (${res.puntaje}/100)`
        : `Visibilidad SEO + GEO — ${res.dominio} (${res.puntaje}/100)`
      : en
        ? 'SEO + GEO visibility — Omona'
        : 'Visibilidad SEO + GEO — Omona',
  )}`;

  /** «72 caracteres · sobran 12» según el rango del control. */
  function medida(s: string | null, min: number, max: number) {
    const n = largo(s);
    if (!n) return t.falta;
    const estado = n > max ? t.sobran(n - max) : n < min ? t.faltan(min - n) : t.enRango;
    return `${n} ${t.chars} · ${estado} (${min}–${max})`;
  }

  const nombre = (id: IdControl) => CONTROLES_VISIBILIDAD.find((c) => c.id === id)?.nombre[lang] ?? id;
  const pasan = res ? res.controles.filter((c) => c.pasa).length : 0;
  const fallan = res ? res.controles.filter((c) => !c.pasa).sort((a, b) => b.peso - a.peso) : [];

  return (
    <section id={id} aria-labelledby={campo ? undefined : `${id}-heading`} aria-label={campo ? t.title : undefined} className={campo ? 'scroll-mt-24' : undefined}>
      {!campo && (
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 id={`${id}-heading`} className="text-heading text-obsidian">
            {t.title}
          </h2>
          <p className="mt-2 max-w-[68ch] text-body text-charcoal">{t.sub}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-stone lg:shrink-0 lg:flex-nowrap lg:whitespace-nowrap">
          <span>{en ? 'Try example:' : 'Probar ejemplo:'}</span>
          <button
            type="button"
            onClick={() => {
              setDominio('omona.tech');
              void correr('omona.tech');
            }}
            className="liga min-h-[44px]"
          >
            omona.tech
          </button>
        </div>
      </div>
      )}

      <form
        toolname="check_ai_visibility"
        tooldescription="Checks whether Google and AI crawlers can read a website (robots.txt rules for 8 AI crawlers, sitemap, llms.txt, title, description, H1, JSON-LD, server-rendered text) and shows a 0-100 score with fixes. Read-only, free."
        onSubmit={(e) => {
          e.preventDefault();
          void correr(dominio);
        }}
        className={campo ? 'max-w-[680px]' : 'mt-6'}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="campo flex min-w-0 flex-1 items-center px-5">
            <span className="select-none text-body text-graphite">https://</span>
            <input
              type="text"
              name="domain"
              toolparamdescription="Domain to check, e.g. example.com"
              required
              value={dominio}
              onChange={(e) => setDominio(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              autoCapitalize="none"
              spellCheck={false}
              className="min-h-[46px] w-full min-w-0 bg-transparent text-body text-obsidian placeholder:text-graphite focus:outline-none"
            />
          </div>
          <button type="submit" disabled={cargando} className="btn-fill btn-campo shrink-0">
            {cargando ? t.btnRunning : boton ?? t.btnRun}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {error && (
          <p className="mt-4 text-base">
            <span className="pildora pildora-rojo">× {error}</span>
          </p>
        )}
      </div>

      {res && (
        <div className={campo ? 'mt-8 tabular-nums text-left' : 'mt-8 tabular-nums'}>
          {/* 1. Puntaje: el resultado principal, en la tarjeta de cifra */}
          <div className="bloque-cifra flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="text-display font-semibold leading-none">
              {res.puntaje}
              <span className="text-sub">/100</span>
            </p>
            <div className="min-w-0">
              <p className="break-all text-sub font-semibold">{res.dominio}</p>
              <p className="mt-0.5 text-base">
                {pasan} {t.de} {res.controles.length} {t.controlesPasan} · {res.fecha}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={descargarMd} className="btn-ghost">
              {t.downloadBtn}
            </button>
            <button type="button" onClick={copiarMd} className="btn-ghost">
              {copiado ? t.copiedBtn : t.copyBtn}
            </button>
          </div>

          {/* 1b. Informe de auditoría (solo en /en/ai-visibility-checker): no cambia lo que se mide. */}
          {informe && !campo && (
            <div className="mt-8" aria-labelledby={`${id}-informe`}>
              <h3 id={`${id}-informe`} className="titulo-seccion">
                Audit report
              </h3>
              <div className="mt-3 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-body font-semibold text-obsidian">What works ({pasan})</p>
                  <ul className="mt-1.5 space-y-1 text-base text-charcoal">
                    {res.controles.filter((c) => c.pasa).map((c) => (
                      <li key={c.id}>✓ {nombre(c.id)}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-body font-semibold text-obsidian">What fails ({fallan.length})</p>
                  <ul className="mt-1.5 space-y-1 text-base text-charcoal">
                    {fallan.length ? (
                      fallan.map((c) => (
                        <li key={c.id}>
                          × {nombre(c.id)} <span className="text-stone">· {c.peso} pts</span>
                        </li>
                      ))
                    ) : (
                      <li>Nothing failed.</li>
                    )}
                  </ul>
                </div>
              </div>
              <p className="mt-4 max-w-[68ch] text-base text-charcoal">
                <span className="font-semibold text-obsidian">Next step: </span>
                {fallan.length
                  ? `fix «${nombre(fallan[0].id)}» first (${fallan[0].peso} pts): ${fallan[0].arreglo}`
                  : 'all 10 checks pass. Run the audit again after every change to your site.'}
              </p>
            </div>
          )}

          {/* 2. Así te ves en Google */}
          <div className="mt-8">
            <h3 className="titulo-seccion">{t.googleH}</h3>
            <div className="ring-card mt-4 max-w-[640px] px-5 py-4">
              <p className="truncate text-base text-stone">{migas(res.vista.url)}</p>
              <p className="mt-1 text-sub text-obsidian">
                {res.vista.title ? cortar(res.vista.title, 60) : <span className="text-stone">{t.sinTitulo}</span>}
              </p>
              <p className="mt-1 text-base text-charcoal">
                {res.vista.description ? cortar(res.vista.description, 155) : <span className="text-stone">{t.sinDesc}</span>}
              </p>
            </div>
            <dl className="mt-3 grid gap-x-6 gap-y-1 text-base text-stone sm:grid-cols-[max-content_minmax(0,1fr)]">
              <dt className="font-semibold text-obsidian">{t.tituloLbl}</dt>
              <dd>{medida(res.vista.title, 15, 60)}</dd>
              <dt className="font-semibold text-obsidian">{t.descLbl}</dt>
              <dd>{medida(res.vista.description, 70, 160)}</dd>
            </dl>
            <p className="mt-2 text-base text-stone">{t.googleNota}</p>
          </div>

          {/* 3. Quién te puede leer */}
          <div className="mt-8">
            <h3 className="titulo-seccion">{t.lectoresH}</h3>
            <p className="mt-2 text-base text-stone">{t.lectoresSub}</p>
            <div className="mt-3 overflow-x-auto border-b border-hair">
              <table className="w-full min-w-[480px] border-collapse text-left text-base">
                <thead>
                  <tr className="border-b border-hair text-obsidian">
                    <th className="py-2.5 pr-6 text-base font-semibold">{t.cols[0]}</th>
                    <th className="py-2.5 pr-6 text-base font-semibold">{t.cols[1]}</th>
                    <th className="py-2.5 text-right text-base font-semibold">{t.cols[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {res.rastreadores.map((r) => (
                    <tr key={r.bot}>
                      <td className="py-2.5 pr-6 align-baseline">
                        <span className="font-mono text-base text-obsidian">{r.bot}</span>
                        <span className="ml-2 text-base text-stone">{t.grupo[r.grupo ?? 'ninguno']}</span>
                      </td>
                      <td className="py-2.5 pr-6 align-baseline text-charcoal">{r.de}</td>
                      <td className="py-2.5 text-right align-baseline">
                        <span className={`pildora ${r.permitido ? 'pildora-verde' : 'pildora-rojo font-semibold'}`}>
                          {r.permitido ? `✓ ${t.permitido}` : `× ${t.bloqueado}`}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Los 10 controles */}
          <div className="mt-8">
            <h3 className="titulo-seccion">{t.controlesH}</h3>
            <ul className="divide-y divide-hair border-b border-hair">
              {res.controles.map((c) => (
                <li key={c.id} className="grid gap-2 py-4 sm:grid-cols-[12ch_minmax(0,1fr)_8ch] sm:items-baseline sm:gap-6">
                  <span className={`pildora w-fit ${c.pasa ? 'pildora-verde' : 'pildora-rojo font-semibold'}`}>
                    {c.pasa ? `✓ ${t.pasa}` : `× ${t.noPasa}`}
                  </span>
                  <div className="min-w-0">
                    <p className="text-body font-semibold text-obsidian">{nombre(c.id)}</p>
                    <p className="mt-0.5 break-words text-base text-charcoal">{c.hallazgo}</p>
                    <p className="mt-1 text-base text-stone">→ {c.arreglo}</p>
                    {res.base && <p className="mt-1.5 text-base text-stone">{t.base(res.base.pasa[c.id], res.base.n)}</p>}
                  </div>
                  <span className="text-base text-stone sm:text-right">
                    {c.pasa ? c.peso : 0}/{c.peso} {t.pts}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 6. CTA: lo que le toca hacer al visitante, en la tarjeta de escenario */}
          {/* Con `campo` (héroe y cierre de la portada) va sin tarjeta: solo una línea abajo, como en DiagnosticoEmbudo. */}
          <div
            className={
              campo
                ? 'mt-8 flex flex-col justify-between gap-6 border-b border-hair pb-6 lg:flex-row lg:items-center'
                : 'escenario mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-center'
            }
          >
            <div className="max-w-[62ch]">
              <p className="text-sub font-semibold text-obsidian">{t.ctaTitle}</p>
              <p className="mt-1 text-body text-charcoal">{t.ctaSub}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a href={`${en ? '/en/ai-visibility-fix-kit' : '/kit-visibilidad-ia'}?dominio=${encodeURIComponent(res.dominio)}#pedir`} className="btn-fill">
                {t.ctaBook}
              </a>
              <a href={mailto} className="btn-ghost">
                {t.ctaMore}
              </a>
            </div>
          </div>
          {/* p-005: siguiente paso desde el resultado del verificador (solo en su página; la portada no cambia). */}
          {!campo && (
            <p className="mt-4 text-body">
              <a href={en ? '/en/bing-places-listing-kit' : '/kit-fichas-bing-apple-yelp'} className="font-medium text-obsidian underline underline-offset-4">
                {t.fichas} →
              </a>
            </p>
          )}
        </div>
      )}
    </section>
  );
}