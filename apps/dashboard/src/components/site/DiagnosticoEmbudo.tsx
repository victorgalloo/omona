'use client';

import { useState } from 'react';

type Control = {
  id: string;
  categoria: string;
  control: string;
  estado: 'ok' | 'aviso' | 'brecha';
  detalle: string;
  recomendacion: string;
  base: number;
};

type Resultado = {
  dominio: string;
  fecha: string;
  url: string;
  puntaje: number;
  conteos: { ok: number; aviso: number; brecha: number };
  controles: Control[];
  markdown: string;
};

const COPY = {
  es: {
    title: '¿Tu sitio contesta en el primer minuto y en el idioma de tu cliente?',
    sub: 'Escribe el dominio de tu negocio. En 2 segundos leemos tu portada pública —sin enviar formularios ni abrir chats— y te decimos si un cliente puede escribirte por texto al instante, llamarte con un toque, apartar cita y leerte en español y en inglés.',
    placeholder: 'tunegocio.com',
    authLabel: 'Confirmo que el sitio es de mi negocio o que tengo permiso para revisarlo.',
    btnRun: 'Revisar mi sitio →',
    btnRunning: 'Leyendo la portada…',
    okLabel: 'en orden',
    warnLabel: 'avisos',
    failLabel: 'brechas',
    baseLabel: 'de 593 negocios hispanos',
    downloadBtn: 'Descargar entregable (.md)',
    copyBtn: 'Copiar reporte',
    copiedBtn: 'Copiado ✓',
    ctaTitle: '¿Quieres que tu negocio conteste en menos de 60 segundos, en los dos idiomas?',
    ctaSub: 'Diseñamos el proceso y los agentes bilingües de IA que lo ejecutan en WhatsApp, SMS, web y CRM: solo cotizan precios de tu lista y pasan a tu vendedor con un resumen del caso.',
    ctaBook: 'Agendar revisión comercial →',
    ctaMore: 'Ver cómo funciona',
    badge: { ok: 'OK', aviso: 'Aviso', brecha: 'Brecha' },
    err: 'Error de red al revisar el sitio.',
    waLiga: { href: '/kit-whatsapp-business#generador', label: 'Haz gratis tu link de WhatsApp con el mensaje ya escrito' },
  },
  en: {
    title: 'Does your website answer in the first minute, in your customer’s language?',
    sub: 'Enter your business domain. In 2 seconds we read your public homepage —no forms submitted, no chats opened— and tell you whether a customer can text you instantly, call with one tap, book a visit, and read you in Spanish and English.',
    placeholder: 'yourbusiness.com',
    authLabel: 'I confirm this is my business website or I am authorized to review it.',
    btnRun: 'Check my website →',
    btnRunning: 'Reading the homepage…',
    okLabel: 'passing',
    warnLabel: 'warnings',
    failLabel: 'gaps',
    baseLabel: 'of 593 Hispanic businesses',
    downloadBtn: 'Download deliverable (.md)',
    copyBtn: 'Copy report',
    copiedBtn: 'Copied ✓',
    ctaTitle: 'Want your business to answer in under 60 seconds, in both languages?',
    ctaSub: 'We design the process and the bilingual AI agents that run it on WhatsApp, SMS, web and CRM: they only quote prices from your approved list and hand off to your rep with a case summary.',
    ctaBook: 'Book a commercial review →',
    ctaMore: 'See how it works',
    badge: { ok: 'Pass', aviso: 'Warn', brecha: 'Gap' },
    err: 'Network error while checking the website.',
    waLiga: { href: '/en/whatsapp-business-kit#generador', label: 'Make your free WhatsApp link with a pre-written message' },
  },
};

/** Línea corta para la portada (`compacto`): el límite de palabras visibles de `/` no deja usar `sub` entero. */
const SUB_COMPACTO = {
  es: 'Escribe tu sitio, como tunegocio.com. En 2 segundos ves si un cliente puede escribirte al momento, llamarte, apartar cita y leerte en dos idiomas.',
  en: 'Enter your domain. In 2 seconds see whether a customer can text you instantly, call with one tap, book a visit and read you in both languages, against 593 Hispanic businesses.',
};

/** Casilla corta para la variante `campo` (héroe y cierre de la portada: tope de 60 palabras visibles por sección). */
const AUTH_CORTO = {
  es: 'Es mi sitio o tengo permiso.',
  en: 'It is my site or I have permission.',
};

/**
 * `campo` (portada con la estructura de ClickFunnels, Hito 9, 1-dic-2026): solo el campo, el botón y la casilla,
 * sin título ni ejemplos, para empezar desde el héroe y desde el cierre. `id` cambia el ancla (la portada lleva
 * dos: `verificador` arriba y `empieza` al cierre) y `boton` el texto del botón (el mismo en toda la portada).
 */
import { Pausa } from './Pausa';

export function DiagnosticoEmbudo(props: Parameters<typeof DiagnosticoEmbudoActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} id={props.id ?? "verificador"} />;
  return <DiagnosticoEmbudoActivo {...props} />;
}

function DiagnosticoEmbudoActivo({
  lang = 'es',
  compacto = false,
  campo = false,
  id = 'verificador',
  boton,
}: {
  lang?: 'es' | 'en';
  compacto?: boolean;
  campo?: boolean;
  id?: string;
  boton?: string;
}) {
  const t = COPY[lang];
  const en = lang === 'en';
  const [dominio, setDominio] = useState('');
  const [autorizado, setAutorizado] = useState(true);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<Resultado | null>(null);
  const [copiado, setCopiado] = useState(false);

  async function correr(d: string, auth: boolean) {
    setError(null);
    setCargando(true);
    try {
      const r = await fetch('/api/embudo', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dominio: d, autorizado: auth, lang }),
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
    a.download = `${en ? 'speed-to-lead' : 'embudo-bilingue'}-omona-${res.dominio}-${res.fecha}.md`;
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
        ? `Bilingual commercial review — ${res.dominio} (${res.puntaje}/100)`
        : `Revisión comercial bilingüe — ${res.dominio} (${res.puntaje}/100)`
      : en
        ? 'Bilingual commercial review — Omona'
        : 'Revisión comercial bilingüe — Omona',
  )}`;

  return (
    <section id={id} aria-labelledby={campo ? undefined : `${id}-heading`} aria-label={campo ? t.title : undefined} className={campo ? 'scroll-mt-24' : undefined}>
      {/* En la portada (`compacto`) va centrado bajo el héroe, sin caja; en su página, a la izquierda. `campo`: sin título. */}
      {!campo && (
      <div className={compacto ? 'flex flex-col items-center gap-2 text-center' : 'flex flex-col justify-between gap-4 lg:flex-row lg:items-end'}>
        <div>
          <h2 id={`${id}-heading`} className={`text-balance text-obsidian ${compacto ? 'mx-auto max-w-[18em] text-titular' : 'text-heading'}`}>
            {t.title}
          </h2>
          <p className={`text-body text-charcoal ${compacto ? 'mx-auto mt-4 max-w-[56ch]' : 'mt-2 max-w-[68ch]'}`}>{compacto ? SUB_COMPACTO[lang] : t.sub}</p>
        </div>
        <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-stone ${compacto ? 'justify-center' : 'lg:shrink-0 lg:flex-nowrap lg:whitespace-nowrap'}`}>
          <span>{en ? 'Try example:' : 'Probar ejemplo:'}</span>
          {['omona.tech', 'ushcc.com'].map((ej) => (
            <button
              key={ej}
              type="button"
              onClick={() => {
                setDominio(ej);
                setAutorizado(true);
                void correr(ej, true);
              }}
              className="liga min-h-[44px]"
            >
              {ej}
            </button>
          ))}
        </div>
      </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void correr(dominio, autorizado);
        }}
        className={campo ? 'max-w-[680px]' : compacto ? 'mx-auto mt-6 max-w-[680px]' : 'mt-6'}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="campo flex min-w-0 flex-1 items-center px-5">
            <span className="select-none text-body text-graphite">https://</span>
            <input
              type="text"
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
        <label className={`flex cursor-pointer items-start gap-2.5 text-base text-stone ${campo ? 'mt-3 text-left' : 'mt-4'} ${compacto ? 'text-left sm:justify-center' : ''}`}>
          <input type="checkbox" checked={autorizado} onChange={(e) => setAutorizado(e.target.checked)} className="mt-0.5 h-4 w-4 accent-azul" />
          <span>{campo ? AUTH_CORTO[lang] : t.authLabel}</span>
        </label>
      </form>

      <div aria-live="polite">
        {error && (
          <p className="mt-4 text-base">
            <span className="pildora pildora-rojo">× {error}</span>
          </p>
        )}
      </div>

      {res && (
        <div className={`mt-8 tabular-nums ${campo ? 'text-left' : ''}`}>
          {/* El resultado principal va en la tarjeta de cifra: bruma, número en tinta. */}
          <div className="bloque-cifra flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <p className="text-display font-semibold leading-none">
                {res.puntaje}
                <span className="text-sub">/100</span>
              </p>
              <div className="min-w-0">
                <p className="break-all text-sub font-semibold">{res.dominio}</p>
                <p className="mt-0.5 text-base">
                  {res.conteos.ok} {t.okLabel} · {res.conteos.aviso} {t.warnLabel} · {res.conteos.brecha} {t.failLabel} · {res.fecha}
                </p>
              </div>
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

          <ul className="mt-6 divide-y divide-hair border-y border-hair">
            {res.controles.map((c) => (
              <li key={c.id} className="grid gap-2 py-4 sm:grid-cols-[12ch_16ch_minmax(0,1fr)_14ch] sm:items-baseline sm:gap-6">
                <span
                  className={`pildora w-fit ${
                    c.estado === 'ok' ? 'pildora-verde' : c.estado === 'aviso' ? 'pildora-ambar' : 'pildora-rojo font-semibold'
                  }`}
                >
                  {c.estado === 'ok' ? '✓ ' : c.estado === 'aviso' ? '! ' : '× '}
                  {t.badge[c.estado]}
                </span>
                <span className="mono-label text-graphite">{c.categoria}</span>
                <div className="min-w-0">
                  <p className="text-body font-semibold text-obsidian">{c.control}</p>
                  <p className="mt-0.5 break-words text-base text-charcoal">{c.detalle}</p>
                  {c.estado !== 'ok' && <p className="mt-1 text-base text-stone">→ {c.recomendacion}</p>}
                  {c.id === 'contexto-precargado' && c.estado !== 'ok' && (
                    <p className="mt-1 text-base">
                      <a href={t.waLiga.href} className="liga" data-liga="kit-whatsapp">
                        {t.waLiga.label} →
                      </a>
                    </p>
                  )}
                </div>
                <span className="text-base text-stone sm:text-right">
                  {c.base}% {t.baseLabel}
                </span>
              </li>
            ))}
          </ul>

          <div className={`mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-center ${compacto || campo ? 'border-b border-hair pb-6' : 'escenario'}`}>
            <div className="max-w-[62ch]">
              <p className="text-sub font-semibold text-obsidian">{t.ctaTitle}</p>
              <p className="mt-1 text-body text-charcoal">{t.ctaSub}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a href={mailto} className="btn-fill">
                {t.ctaBook}
              </a>
              <a href={en ? '/en/commercial-ai' : '/comercial-ia'} className="btn-ghost">
                {t.ctaMore}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}