'use client';

import { useEffect, useState } from 'react';

type Control = {
  id: string;
  control: string;
  estado: 'ok' | 'aviso' | 'brecha' | 'na';
  base: number;
  detalle: string;
  recomendacion: string;
};

type Rama = { nivel: number; dominio: string; via: string; consultas: number; propias: number; problema: string | null };

type Resultado = {
  dominio: string;
  fecha: string;
  veredicto: 'sin-spf' | 'roto' | 'debil' | 'valido';
  veredictoTexto: string;
  consultas: number;
  registros: string[];
  proveedor: string;
  conteos: { ok: number; aviso: number; brecha: number };
  controles: Control[];
  arbol: Rama[];
  propuesto: string | null;
  markdown: string;
};

const PROBLEMA: Record<string, [string, string]> = {
  nx: ['no existe', 'does not exist'],
  'sin-spf': ['sin SPF', 'no SPF'],
  multiple: ['varios SPF', 'multiple SPF'],
  bucle: ['bucle', 'loop'],
  sintaxis: ['error de sintaxis', 'syntax error'],
  tope: ['sin expandir', 'not expanded'],
  'error-dns': ['DNS sin respuesta', 'DNS timeout'],
};

const COPY = {
  es: {
    title: '¿Tu registro SPF funciona o devuelve permerror?',
    sub: 'Escribe el dominio de tu correo (lo que va después de la @). Leemos tu registro SPF por DNS público, seguimos cada include y contamos las consultas contra el tope de 10 que fija el estándar. No tocamos tu servidor ni enviamos correos.',
    placeholder: 'tunegocio.com',
    btnRun: 'Revisar SPF →',
    btnRunning: 'Leyendo DNS…',
    lookups: 'consultas DNS de 10',
    okLabel: 'en orden',
    warnLabel: 'avisos',
    failLabel: 'brechas',
    baseLabel: 'lo pasa',
    recordLabel: 'Registro publicado',
    treeLabel: 'Árbol de consultas',
    proposedLabel: 'Registro propuesto (un solo TXT en la raíz)',
    downloadBtn: 'Descargar entregable (.md)',
    copyBtn: 'Copiar reporte',
    copiedBtn: 'Copiado ✓',
    ctaTitle: '¿No sabes qué servicios envían correo a tu nombre?',
    ctaSub: 'Lo revisamos contigo junto con DMARC, DKIM y el flujo de aprobación de pagos para que una factura falsa con tu dominio no llegue a tus clientes:',
    ctaBook: 'Agendar revisión →',
    ctaMore: 'Revisar también DMARC',
    badge: { ok: 'OK', aviso: 'AVISO', brecha: 'BRECHA', na: '—' },
    err: 'Error de red al leer el DNS.',
  },
  en: {
    title: 'Does your SPF record work, or does it return permerror?',
    sub: 'Enter your email domain (what comes after the @). We read your SPF record over public DNS, follow every include and count lookups against the 10-lookup limit set by the standard. We never touch your server or send email.',
    placeholder: 'yourbusiness.com',
    btnRun: 'Check SPF →',
    btnRunning: 'Reading DNS…',
    lookups: 'of 10 DNS lookups',
    okLabel: 'passing',
    warnLabel: 'warnings',
    failLabel: 'gaps',
    baseLabel: 'pass',
    recordLabel: 'Published record',
    treeLabel: 'Lookup tree',
    proposedLabel: 'Proposed record (one TXT at the root)',
    downloadBtn: 'Download deliverable (.md)',
    copyBtn: 'Copy report',
    copiedBtn: 'Copied ✓',
    ctaTitle: 'Not sure which services send email as you?',
    ctaSub: 'We review it with you together with DMARC, DKIM and your payment approval flow, so a fake invoice from your domain never reaches your clients:',
    ctaBook: 'Book a review →',
    ctaMore: 'Also check DMARC',
    badge: { ok: 'PASS', aviso: 'WARN', brecha: 'GAP', na: '—' },
    err: 'Network error while reading DNS.',
  },
};

export function DiagnosticoSpf({ lang = 'es' }: { lang?: 'es' | 'en' }) {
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
      const r = await fetch('/api/spf', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dominio: d, lang }),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) {
        setRes(null);
        setError(j.error || t.err);
      } else setRes(j);
    } catch {
      setError(t.err);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get('dominio');
    if (d) {
      setDominio(d);
      void correr(d);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function descargarMd() {
    if (!res) return;
    const blob = new Blob([res.markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spf-omona-${res.dominio}-${res.fecha}.md`;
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
    res ? (en ? `SPF review — ${res.dominio} (${res.consultas}/10)` : `Revisión SPF — ${res.dominio} (${res.consultas}/10)`) : en ? 'SPF review — Omona' : 'Revisión SPF — Omona',
  )}`;

  return (
    <section id="verificador" aria-labelledby="verificador-heading" className="border-t border-obsidian pt-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 id="verificador-heading" className="text-[22px] font-medium leading-[1.2] tracking-[-0.03em] text-obsidian sm:text-[26px]">
            {t.title}
          </h2>
          <p className="mt-2 max-w-[68ch] text-[15px] leading-[1.5] text-charcoal">{t.sub}</p>
        </div>
        <div className="mono-label flex items-center gap-2 text-stone">
          <span>{en ? 'Try example:' : 'Probar ejemplo:'}</span>
          {['omona.tech', 'ushcc.com'].map((ej) => (
            <button
              key={ej}
              type="button"
              onClick={() => {
                setDominio(ej);
                void correr(ej);
              }}
              className="underline decoration-hair underline-offset-4 transition-colors hover:text-obsidian hover:decoration-obsidian"
            >
              {ej}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void correr(dominio);
        }}
        className="mt-6"
      >
        <div className="flex flex-col border-y border-obsidian bg-white sm:flex-row sm:items-stretch">
          <div className="flex flex-1 items-center px-4 py-3">
            <span className="select-none font-mono text-[14px] text-graphite">@</span>
            <input
              type="text"
              required
              value={dominio}
              onChange={(e) => setDominio(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              autoCapitalize="none"
              spellCheck={false}
              className="w-full bg-transparent pl-1 font-mono text-[15px] text-obsidian placeholder:text-graphite focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={cargando}
            className="h-12 shrink-0 bg-obsidian px-6 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-90 disabled:opacity-50 sm:h-auto"
          >
            {cargando ? t.btnRunning : t.btnRun}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {error && <p className="mt-4 border-l-2 border-obsidian pl-3 font-mono text-[13px] text-obsidian">× {error}</p>}
      </div>

      {res && (
        <div className="mt-8 border-t border-hair pt-6 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <p className="text-[44px] font-semibold leading-none tracking-[-0.04em] text-obsidian">
                {res.consultas}
                <span className="ml-2 text-[15px] font-normal tracking-normal text-stone">{t.lookups}</span>
              </p>
              <div>
                <p className={`text-[16px] font-medium ${res.veredicto === 'valido' ? 'text-[#297a3a]' : 'text-obsidian'}`}>{res.veredictoTexto}</p>
                <p className="mono-label mt-0.5 text-stone">
                  {res.dominio} · {res.conteos.ok} {t.okLabel} · {res.conteos.aviso} {t.warnLabel} · {res.conteos.brecha} {t.failLabel} · {res.fecha}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={descargarMd} className="btn-ghost !h-8 text-[13px]">
                {t.downloadBtn}
              </button>
              <button type="button" onClick={copiarMd} className="btn-ghost !h-8 text-[13px]">
                {copiado ? t.copiedBtn : t.copyBtn}
              </button>
            </div>
          </div>

          {res.registros.length > 0 && (
            <div className="border-t border-hair py-4">
              <p className="mono-label text-graphite">{t.recordLabel}</p>
              {res.registros.map((r) => (
                <p key={r} className="mt-1.5 break-all font-mono text-[12.5px] leading-[1.5] text-obsidian">
                  {r}
                </p>
              ))}
            </div>
          )}

          <ul className="divide-y divide-hair border-y border-hair">
            {res.controles.map((c) => (
              <li key={c.id} className="grid gap-2 py-4 sm:grid-cols-[10ch_minmax(0,1fr)_12ch] sm:items-baseline sm:gap-6">
                <span
                  className={`mono-label inline-block w-fit text-[11.5px] ${
                    c.estado === 'ok' ? 'text-[#297a3a]' : c.estado === 'brecha' ? 'font-semibold text-obsidian' : 'text-charcoal'
                  }`}
                >
                  {c.estado === 'ok' ? '✓ ' : c.estado === 'aviso' ? '! ' : c.estado === 'brecha' ? '× ' : ''}
                  {t.badge[c.estado]}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-medium leading-[1.35] text-obsidian">{c.control}</p>
                  <p className="mt-0.5 break-words font-mono text-[12.5px] text-charcoal">{c.detalle}</p>
                  {(c.estado === 'aviso' || c.estado === 'brecha') && c.recomendacion && (
                    <p className="mt-1 text-[13.5px] leading-[1.45] text-stone">→ {c.recomendacion}</p>
                  )}
                </div>
                <span className="mono-label text-stone sm:text-right">
                  {c.base}% {t.baseLabel}
                </span>
              </li>
            ))}
          </ul>

          {res.arbol.length > 1 && (
            <details className="border-b border-hair py-4">
              <summary className="mono-label cursor-pointer text-graphite">
                {t.treeLabel} ({res.arbol.length - 1} include)
              </summary>
              <pre className="mt-3 overflow-x-auto font-mono text-[12px] leading-[1.6] text-charcoal">
                {res.arbol
                  .map((a) => `${'  '.repeat(a.nivel)}${a.nivel ? (a.via === 'redirect' ? 'redirect=' : 'include:') : ''}${a.dominio}  [${a.consultas}]${a.problema ? `  ← ${(PROBLEMA[a.problema] ?? [a.problema, a.problema])[en ? 1 : 0]}` : ''}`)
                  .join('\n')}
              </pre>
            </details>
          )}

          {res.propuesto && (
            <div className="border-b border-hair py-4">
              <p className="mono-label text-graphite">{t.proposedLabel}</p>
              <p className="mt-1.5 break-all font-mono text-[12.5px] leading-[1.5] text-obsidian">{res.propuesto}</p>
            </div>
          )}

          <div className="mt-6 flex flex-col justify-between gap-6 border-b border-hair pb-6 lg:flex-row lg:items-center">
            <div className="max-w-[62ch]">
              <p className="text-[17px] font-medium tracking-[-0.02em] text-obsidian">{t.ctaTitle}</p>
              <p className="mt-1 text-[14.5px] leading-[1.5] text-charcoal">{t.ctaSub}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a href={mailto} className="btn-fill">
                {t.ctaBook}
              </a>
              <a href={en ? '/en/dmarc-spf-checker' : '/verificador-dmarc-spf'} className="btn-ghost">
                {t.ctaMore}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
