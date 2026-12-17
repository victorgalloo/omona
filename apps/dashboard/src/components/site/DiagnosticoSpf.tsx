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
    badge: { ok: 'OK', aviso: 'Aviso', brecha: 'Brecha', na: '—' },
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
    badge: { ok: 'Pass', aviso: 'Warn', brecha: 'Gap', na: '—' },
    err: 'Network error while reading DNS.',
  },
};

import { Pausa } from './Pausa';

export function DiagnosticoSpf(props: Parameters<typeof DiagnosticoSpfActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} />;
  return <DiagnosticoSpfActivo {...props} />;
}

function DiagnosticoSpfActivo({ lang = 'es' }: { lang?: 'es' | 'en' }) {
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
    <section id="verificador" aria-labelledby="verificador-heading">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 id="verificador-heading" className="text-heading text-obsidian">
            {t.title}
          </h2>
          <p className="mt-2 max-w-[68ch] text-body text-charcoal">{t.sub}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-stone lg:shrink-0 lg:flex-nowrap lg:whitespace-nowrap">
          <span>{en ? 'Try example:' : 'Probar ejemplo:'}</span>
          {['omona.tech', 'ushcc.com'].map((ej) => (
            <button
              key={ej}
              type="button"
              onClick={() => {
                setDominio(ej);
                void correr(ej);
              }}
              className="liga min-h-[44px]"
            >
              {ej}
            </button>
          ))}
        </div>
      </div>

      <form
        toolname="check_spf_record"
        tooldescription="Checks the SPF record of an email domain over public DNS (10-lookup limit, broken includes, the all ending, provider authorized) and shows the report with a proposed record. Read-only, free."
        onSubmit={(e) => {
          e.preventDefault();
          void correr(dominio);
        }}
        className="mt-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="campo flex min-w-0 flex-1 items-center px-5">
            <span className="select-none text-body text-graphite">@</span>
            <input
              type="text"
              name="domain"
              toolparamdescription="Email domain to check, e.g. example.com (the part after the @)"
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
            {cargando ? t.btnRunning : t.btnRun}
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
        <div className="mt-8 tabular-nums">
          <div className="bloque-cifra flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="text-display font-semibold leading-none">
              {res.consultas}
              <span className="ml-2 text-body font-normal tracking-normal">{t.lookups}</span>
            </p>
            <div className="min-w-0">
              <p className="text-sub font-semibold">
                {res.veredicto === 'valido' ? '✓ ' : ''}
                {res.veredictoTexto}
              </p>
              <p className="mt-0.5 break-words text-base">
                {res.dominio} · {res.conteos.ok} {t.okLabel} · {res.conteos.aviso} {t.warnLabel} · {res.conteos.brecha} {t.failLabel} · {res.fecha}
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

          {res.registros.length > 0 && (
            <div className="mt-6 border-t border-hair py-4">
              <p className="mono-label text-graphite">{t.recordLabel}</p>
              {res.registros.map((r) => (
                <p key={r} className="mt-1.5 break-all font-mono text-base leading-[1.5] text-obsidian">
                  {r}
                </p>
              ))}
            </div>
          )}

          <ul className="divide-y divide-hair border-y border-hair">
            {res.controles.map((c) => (
              <li key={c.id} className="grid gap-2 py-4 sm:grid-cols-[12ch_minmax(0,1fr)_12ch] sm:items-baseline sm:gap-6">
                <span
                  className={`pildora w-fit ${
                    c.estado === 'ok'
                      ? 'pildora-verde'
                      : c.estado === 'brecha'
                        ? 'pildora-rojo font-semibold'
                        : c.estado === 'aviso'
                          ? 'pildora-ambar'
                          : ''
                  }`}
                >
                  {c.estado === 'ok' ? '✓ ' : c.estado === 'aviso' ? '! ' : c.estado === 'brecha' ? '× ' : ''}
                  {t.badge[c.estado]}
                </span>
                <div className="min-w-0">
                  <p className="text-body font-semibold text-obsidian">{c.control}</p>
                  <p className="mt-0.5 break-words text-base text-charcoal">{c.detalle}</p>
                  {(c.estado === 'aviso' || c.estado === 'brecha') && c.recomendacion && (
                    <p className="mt-1 text-base text-stone">→ {c.recomendacion}</p>
                  )}
                </div>
                <span className="text-base text-stone sm:text-right">
                  {c.base}% {t.baseLabel}
                </span>
              </li>
            ))}
          </ul>

          {res.arbol.length > 1 && (
            <details className="border-b border-hair py-4">
              <summary className="liga min-h-[44px] cursor-pointer text-base">
                {t.treeLabel} ({res.arbol.length - 1} include)
              </summary>
              <pre className="mt-3 overflow-x-auto font-mono text-base leading-[1.6] text-charcoal">
                {res.arbol
                  .map((a) => `${'  '.repeat(a.nivel)}${a.nivel ? (a.via === 'redirect' ? 'redirect=' : 'include:') : ''}${a.dominio}  [${a.consultas}]${a.problema ? `  ← ${(PROBLEMA[a.problema] ?? [a.problema, a.problema])[en ? 1 : 0]}` : ''}`)
                  .join('\n')}
              </pre>
            </details>
          )}

          {res.propuesto && (
            <div className="border-b border-hair py-4">
              <p className="mono-label text-graphite">{t.proposedLabel}</p>
              <p className="mt-1.5 break-all font-mono text-base leading-[1.5] text-obsidian">{res.propuesto}</p>
            </div>
          )}

          <div className="escenario mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-[62ch]">
              <p className="text-sub font-semibold text-obsidian">{t.ctaTitle}</p>
              <p className="mt-1 text-body text-charcoal">{t.ctaSub}</p>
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