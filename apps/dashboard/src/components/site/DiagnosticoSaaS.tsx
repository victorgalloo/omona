'use client';

import { useState } from 'react';

type Control = {
  id: string;
  categoria: string;
  control: string;
  estado: 'ok' | 'aviso' | 'brecha';
  detalle: string;
  recomendacion: string;
};

type Resultado = {
  dominio: string;
  fecha: string;
  puntaje: number;
  conteos: { ok: number; aviso: number; brecha: number };
  controles: Control[];
  pagos?: { proveedor: string; dkimDefecto: boolean | null; suplantable: boolean };
  seguro?: { senales: { id: string; ok: boolean | null }[]; cumple: number; medibles: number };
  markdown: string;
};

const PROVEEDOR: Record<string, string> = {
  microsoft365: 'Microsoft 365',
  google: 'Google Workspace',
  pasarela: 'Gateway',
  otro: '—',
  'sin-mx': '—',
};

const COPY = {
  es: {
    title: '¿Tu dominio en EE. UU. está protegido contra facturas falsas (BEC) y brechas web?',
    sub: 'Escribe el dominio de tu negocio (ej. tunegocio.com). En 2 segundos revisamos 9 candados públicos —sin tocar ni alterar tus sistemas— para saber si pueden suplantar tu correo en pagos ACH/wire, si tu web cumple higiene básica de FTC Safeguards / cyber insurance y si hay archivos expuestos.',
    placeholder: 'tunegocio.com',
    quickLabel: 'Probar ejemplo:',
    authLabel: 'Confirmo que soy propietario o tengo permiso para revisar la seguridad pública de este dominio.',
    btnRun: 'Revisar mi dominio →',
    btnRunning: 'Revisando correo y página web…',
    scoreLabel: 'Calificación',
    okLabel: 'en orden',
    warnLabel: 'avisos',
    failLabel: 'brechas',
    downloadBtn: 'Descargar entregable (.md)',
    copyBtn: 'Copiar reporte para sistemas',
    copiedBtn: 'Copiado ✓',
    ctaDeepTitle: '¿Quieres cerrar estas brechas para tu póliza cyber, regla FTC o agentes bilingües de IA?',
    ctaDeepSub:
      'Este diagnóstico revisa tu fachada pública. Si quieres blindar Google Workspace / Microsoft 365 contra desvío de pagos ACH, documentar controles WISP o conectar agentes bilingües en WhatsApp y CRM sobre AWS sin filtrar datos:',
    ctaBook: 'Agendar llamada con Omona →',
    ctaScope: 'Ver etapas de ciberseguridad',
    badge: { ok: 'OK', aviso: 'Aviso', brecha: 'Riesgo' },
  },
  en: {
    eyebrow: 'Passive architecture diagnostic · 0 tokens · Live',
    title: 'Inspect your US business domain posture in two seconds',
    sub: 'Passive read-only inspection covering DNS anti-spoofing (SPF, DMARC, CAA against BEC/wire invoice fraud), TLS/HSTS, HTTP security headers for FTC Safeguards & cyber insurance readiness, accidental file exposure, and AI governance (security.txt & llms.txt). Zero intrusive traffic.',
    placeholder: 'yourbusiness.com',
    authLabel: 'I confirm I own or am authorized to inspect the public posture of this domain.',
    btnRun: 'Analyze architecture →',
    btnRunning: 'Inspecting DNS & headers…',
    scoreLabel: 'Public surface posture',
    okLabel: 'passing',
    warnLabel: 'warnings',
    failLabel: 'gaps',
    downloadBtn: 'Download deliverable (.md)',
    copyBtn: 'Copy plain-text report',
    copiedBtn: 'Copied ✓',
    ctaDeepTitle: 'Running AI agents or cloud workloads on AWS / Cloudflare?',
    ctaDeepSub:
      'Public posture only covers the perimeter. To audit IAM least privilege, secrets management, private repositories, and prompt-injection resilience under a signed scope:',
    ctaBook: 'Schedule an architecture review with Omona →',
    ctaScope: 'See defensive audit scope',
    badge: { ok: 'Pass', aviso: 'Warn', brecha: 'Gap' },
  },
};

/**
 * Props opcionales (12-dic-2026, portada de ciberseguridad); apagadas, el verificador se ve igual que siempre:
 * - `id`: ancla de la sección (por defecto `diagnostico`; en la portada `verificador`).
 * - `boton`: texto del botón en lugar de `btnRun`.
 * - `campo`: solo el campo y el resultado, sin su titular, su párrafo ni el ejemplo (la frase la pone quien lo usa);
 *   el resultado sale en un panel blanco.
 * - `frase` (con `campo`): el renglón que nombra al campo, encima de él.
 * - `pie`: renglón chico bajo el campo, antes del resultado.
 */
import { Pausa } from './Pausa';

export function DiagnosticoSaaS(props: Parameters<typeof DiagnosticoSaaSActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} id={props.id ?? "diagnostico"} />;
  return <DiagnosticoSaaSActivo {...props} />;
}

function DiagnosticoSaaSActivo({
  lang = 'es',
  showScopeLink = true,
  id = 'diagnostico',
  boton,
  campo = false,
  frase,
  pie,
}: {
  lang?: 'es' | 'en';
  showScopeLink?: boolean;
  id?: string;
  boton?: string;
  campo?: boolean;
  frase?: string;
  pie?: string;
}) {
  const t = COPY[lang];
  const headingId = `${id}-heading`;
  const [dominio, setDominio] = useState('');
  // Desmarcada de fábrica: la API la usa como permiso para leer /.env y /.git/HEAD del dominio (12-dic-2026).
  const [autorizado, setAutorizado] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<Resultado | null>(null);
  const [copiado, setCopiado] = useState(false);

  async function ejecutar(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCargando(true);
    try {
      const r = await fetch('/api/diagnostico', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dominio, autorizado, lang }),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) {
        setError(j.error || 'No se pudo completar el diagnóstico.');
      } else {
        setRes(j);
      }
    } catch {
      setError(lang === 'en' ? 'Network error while running diagnostic.' : 'Error de red al ejecutar el diagnóstico.');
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
    a.download = `diagnostico-omona-${res.dominio}-${res.fecha}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function copiarMd() {
    if (!res) return;
    await navigator.clipboard.writeText(res.markdown);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  const mailtoHref = res
    ? `mailto:victor@omona.tech?subject=${encodeURIComponent(
        lang === 'en'
          ? `Security & AI Agent Architecture Review — ${res.dominio} (${res.puntaje}/100)`
          : `Revisión de Arquitectura y Agentes IA — ${res.dominio} (${res.puntaje}/100)`,
      )}&body=${encodeURIComponent(
        lang === 'en'
          ? `Hello Omona team,\n\nWe ran the passive posture check on ${res.dominio} (score: ${res.puntaje}/100, ${res.conteos.brecha} gaps, ${res.conteos.aviso} warnings) and would like to schedule a call to scope a deep-dive security review (cloud IAM / AWS Bedrock / code / AI agents).\n\nCompany:\nRole:\nPreferred time:`
          : `Hola equipo de Omona,\n\nCorrimos el diagnóstico pasivo en ${res.dominio} (puntaje: ${res.puntaje}/100, ${res.conteos.brecha} brechas, ${res.conteos.aviso} avisos) y queremos agendar una llamada para cotizar una auditoría profunda bajo alcance firmado (nube IAM / AWS Bedrock / código / agentes de IA).\n\nEmpresa:\nCargo:\nHorario preferido:`,
      )}`
    : `mailto:victor@omona.tech?subject=${encodeURIComponent(
        lang === 'en' ? 'Schedule an AI Agent & Cloud Security Review' : 'Agendar Revisión de Seguridad para Agentes IA y Nube',
      )}`;

  return (
    <section
      id={id}
      aria-labelledby={campo ? (frase ? headingId : undefined) : headingId}
      aria-label={campo && !frase ? t.placeholder : undefined}
      className={campo ? 'scroll-mt-24' : 'border-t border-hair pt-6'}
    >
      {campo && frase ? (
        <p id={headingId} className="max-w-[52ch] text-pretty text-[18px] font-medium leading-[1.45] text-obsidian sm:text-[20px]">
          {frase}
        </p>
      ) : null}
      <div className={campo ? 'hidden' : 'flex flex-col justify-between gap-4 lg:flex-row lg:items-end'}>
        <div>
          <h2 id={campo ? undefined : headingId} className="text-heading text-obsidian">
            {t.title}
          </h2>
          <p className="mt-2 max-w-[68ch] text-body text-charcoal">{t.sub}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-stone lg:shrink-0 lg:flex-nowrap lg:whitespace-nowrap">
          <span>{lang === 'en' ? 'Try example:' : 'Probar ejemplo:'}</span>
          {/* Solo el dominio propio: el ejemplo marca la casilla por quien visita, y eso solo vale para omona.tech. */}
          {['omona.tech'].map((ej) => (
            <button
              key={ej}
              type="button"
              onClick={async () => {
                setDominio(ej);
                setAutorizado(true);
                setError(null);
                setCargando(true);
                try {
                  const r = await fetch('/api/diagnostico', {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify({ dominio: ej, autorizado: true, lang }),
                  });
                  const j = await r.json();
                  if (r.ok && j.ok) setRes(j);
                } finally {
                  setCargando(false);
                }
              }}
              className="liga min-h-[44px]"
            >
              {ej}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={ejecutar} className={campo ? (frase ? 'mt-4' : '') : 'mt-6'}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="campo flex min-w-0 flex-1 items-center px-5">
            {campo ? null : <span className="select-none text-body text-graphite">https://</span>}
            <input
              type="text"
              required
              value={dominio}
              onChange={(e) => setDominio(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              className="min-h-[46px] w-full min-w-0 bg-transparent text-body text-obsidian placeholder:text-graphite focus:outline-none"
            />
          </div>
          <button type="submit" disabled={cargando} className="btn-fill btn-campo shrink-0">
            {cargando ? t.btnRunning : boton ?? t.btnRun}
          </button>
        </div>
        <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-base text-stone">
          <input
            type="checkbox"
            checked={autorizado}
            onChange={(e) => setAutorizado(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-azul"
          />
          <span>{t.authLabel}</span>
        </label>
      </form>

      {pie ? <p className="mt-2 text-base font-medium text-obsidian">{pie}</p> : null}

      {error && (
        <p className="mt-4 text-base">
          <span className="pildora pildora-rojo">× {error}</span>
        </p>
      )}

      {res && (
        <div className={campo ? 'tarjeta-blanca mt-6 p-5 tabular-nums sm:p-6' : 'mt-8 tabular-nums'}>
          <div className="bloque-cifra flex flex-wrap items-baseline gap-x-6 gap-y-2">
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
              <li key={c.id} className="grid gap-2 py-4 sm:grid-cols-[12ch_18ch_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <span
                  className={`pildora w-fit ${
                    c.estado === 'ok'
                      ? 'pildora-verde'
                      : c.estado === 'aviso'
                        ? 'pildora-ambar'
                        : 'pildora-rojo font-semibold'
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
                </div>
              </li>
            ))}
          </ul>

          {res.pagos && (
            <div className="border-b border-hair py-4 text-body text-charcoal">
              <p className="mono-label text-graphite">{lang === 'en' ? 'ACH / wire payment diversion' : 'Desvío de pagos ACH / wire'}</p>
              <p className="mt-1 text-base">
                {lang === 'en' ? 'Mail' : 'Correo'}: {PROVEEDOR[res.pagos.proveedor] ?? '—'} · DKIM:{' '}
                {res.pagos.dkimDefecto === null ? 'n/a' : res.pagos.dkimDefecto ? 'OK' : lang === 'en' ? 'not found' : 'no encontrado'} ·{' '}
                {res.pagos.suplantable ? (lang === 'en' ? 'spoofable today' : 'suplantable hoy') : lang === 'en' ? 'DMARC enforced' : 'DMARC en bloqueo'}
              </p>
              <p className="mt-1">
                {lang === 'en'
                  ? 'The .md deliverable adds a step-by-step checklist: callback rule, dual approval, Positive Pay and the 2026 Nacha rules.'
                  : 'El entregable .md trae una lista paso a paso: regla de devolución de llamada, doble aprobación, Positive Pay y reglas Nacha 2026.'}{' '}
                <a
                  href={lang === 'en' ? '/blog/wire-fraud-ach-fraud-small-business' : '/blog/fraude-ach-wire-facturas-falsas-contratistas'}
                  className="liga underline underline-offset-4"
                >
                  {lang === 'en' ? 'Full guide' : 'Guía completa'}
                </a>
              </p>
              {res.pagos.suplantable && (
                <p className="mt-2">
                  <a
                    href={`${lang === 'en' ? '/en/wire-fraud-protection-kit' : '/kit-anti-desvio-pagos'}?dominio=${encodeURIComponent(res.dominio)}${
                      res.pagos.proveedor === 'google' || res.pagos.proveedor === 'microsoft365' ? `&proveedor=${res.pagos.proveedor}` : ''
                    }#pedir`}
                    className="liga underline underline-offset-4"
                  >
                    {lang === 'en' ? 'Wire Fraud Protection Kit: your exact records + the callback protocol, USD 199 →' : 'Kit anti-desvío de pagos: tus registros exactos + el protocolo de llamada, USD 199 →'}
                  </a>
                </p>
              )}
            </div>
          )}

          {res.seguro && (
            <div className="border-b border-hair py-4 text-body text-charcoal">
              <p className="mono-label text-graphite">{lang === 'en' ? 'Cyber insurance · outside-in scan' : 'Seguro cibernético · escaneo externo'}</p>
              <p className="mt-1 text-base tabular-nums">
                {res.seguro.cumple}/{res.seguro.medibles} {lang === 'en' ? 'signals in order (595 Hispanic businesses: 17.3% pass all 6)' : 'señales en orden (595 negocios hispanos: 17.3 % cumple las 6)'}
              </p>
              <p className="mt-1">
                {lang === 'en'
                  ? 'The .md deliverable adds the application questions to answer with evidence: MFA, EDR, offline backups, RDP and social engineering coverage.'
                  : 'El entregable .md agrega las preguntas de la solicitud que debes contestar con evidencia: MFA, EDR, respaldos fuera de línea, RDP y cobertura de ingeniería social.'}{' '}
                <a
                  href={lang === 'en' ? '/blog/cyber-insurance-small-business-checklist' : '/blog/seguro-cibernetico-pequenas-empresas'}
                  className="liga underline underline-offset-4"
                >
                  {lang === 'en' ? 'Full guide' : 'Guía completa'}
                </a>
              </p>
            </div>
          )}

          <div className="escenario mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-[62ch]">
              <p className="text-sub font-semibold text-obsidian">{t.ctaDeepTitle}</p>
              <p className="mt-1 text-body text-charcoal">{t.ctaDeepSub}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a href={mailtoHref} className="btn-fill">
                {t.ctaBook}
              </a>
              {showScopeLink && (
                <a href={lang === 'en' ? '/en/security#servicios' : '/seguridad#servicios'} className="btn-ghost">
                  {t.ctaScope}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}