'use client';

import { useEffect, useState } from 'react';

/**
 * Formulario de solicitud de un producto → POST /api/interes (Worker `omona-interes`, aviso a Victor).
 * Reusable: cada producto pasa sus campos. `dominio` se llena solo con ?dominio= (lo manda el verificador).
 */

type Lang = 'es' | 'en';
export type Campo =
  | { name: string; label: string; tipo: 'texto'; placeholder?: string; requerido?: boolean; mono?: boolean }
  | { name: string; label: string; tipo: 'opcion'; opciones: { v: string; l: string }[]; requerido?: boolean };

const TXT = {
  es: {
    correo: 'Tu correo',
    mensaje: 'Algo que debamos saber (opcional)',
    privacidad: (
      <>
        Acepto el{' '}
        <a href="/privacidad#solicitudes" className="text-obsidian underline decoration-hair underline-offset-4 hover:decoration-obsidian">
          aviso de privacidad
        </a>
        : usan mis datos solo para contestarme.
      </>
    ),
    enviando: 'Enviando…',
    listo: 'Recibido. Te escribimos a tu correo con el pago y los siguientes pasos.',
    error: {
      correo: 'Revisa tu correo.',
      dominio: 'Revisa el dominio (ejemplo: tunegocio.com).',
      privacidad: 'Marca la casilla del aviso de privacidad.',
      autorizacion: 'Solo atendemos al dueño o administrador del dominio: marca la casilla.',
      tope: 'Demasiados envíos seguidos. Intenta en unos minutos o escribe a victor@omona.tech.',
      otro: 'No se pudo enviar. Escribe a victor@omona.tech.',
    } as Record<string, string>,
  },
  en: {
    correo: 'Your email',
    mensaje: 'Anything we should know (optional)',
    privacidad: (
      <>
        I accept the{' '}
        <a href="/privacidad#solicitudes" className="text-obsidian underline decoration-hair underline-offset-4 hover:decoration-obsidian">
          privacy notice (Spanish)
        </a>
        : my data is used only to reply to me.
      </>
    ),
    enviando: 'Sending…',
    listo: 'Received. We will email you with payment and next steps.',
    error: {
      correo: 'Check your email address.',
      dominio: 'Check the domain (example: yourbusiness.com).',
      privacidad: 'Tick the privacy notice box.',
      autorizacion: 'We only work with the owner or administrator of the domain: tick the box.',
      tope: 'Too many submissions in a row. Try again in a few minutes or email victor@omona.tech.',
      otro: 'Could not send. Email victor@omona.tech.',
    } as Record<string, string>,
  },
};

const inputCls =
  'mt-1.5 h-11 w-full border border-hair bg-white px-3 text-[15px] text-obsidian placeholder:text-graphite focus:border-obsidian focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/30';

export function FormularioInteres({
  lang,
  producto,
  ruta,
  campos,
  boton,
  casilla,
  extra,
}: {
  lang: Lang;
  producto: string;
  ruta: string;
  campos: Campo[];
  boton: string;
  /** Casilla extra obligatoria (p. ej. «soy dueño o administrador del dominio»). */
  casilla?: { name: string; label: string; error?: string };
  /** Datos que la página ya tiene (p. ej. respuestas de un diagnóstico): viajan con la solicitud. */
  extra?: Record<string, string>;
}) {
  const t = TXT[lang];
  const [vals, setVals] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<'listo' | 'enviando' | 'ok'>('listo');
  const [error, setError] = useState<string | null>(null);

  // Prellenado desde la URL (?dominio=…&proveedor=…): lo mandan los verificadores. Una opción solo si existe.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const pre: Record<string, string> = {};
    for (const c of campos) {
      const v = q.get(c.name);
      if (!v) continue;
      if (c.tipo === 'texto') pre[c.name] = v.slice(0, 120);
      else if (c.opciones.some((o) => o.v === v)) pre[c.name] = v;
    }
    if (Object.keys(pre).length) setVals((x) => ({ ...x, ...pre }));
  }, [campos]);

  const poner = (k: string, v: string) => setVals((x) => ({ ...x, [k]: v }));

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    const datos: Record<string, string> = { ...(extra || {}) };
    for (const c of campos) datos[c.name] = String(f.get(c.name) || '').trim();
    if (casilla) {
      if (!f.get(casilla.name)) {
        setError(casilla.error || t.error[casilla.name] || t.error.autorizacion);
        return;
      }
      datos[casilla.name] = 'sí';
    }
    setEstado('enviando');
    try {
      const r = await fetch('/api/interes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo: 'solicitud',
          producto,
          ruta,
          correo: String(f.get('correo') || ''),
          campos: { ...datos, idioma_pagina: lang },
          mensaje: String(f.get('mensaje') || ''),
          privacidad: f.get('privacidad') === 'on',
          sitio: String(f.get('sitio') || ''),
        }),
      });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; motivo?: string };
      if (r.ok && j.ok) {
        setEstado('ok');
        return;
      }
      setError(t.error[j.motivo || ''] || t.error.otro);
    } catch {
      setError(t.error.otro);
    }
    setEstado('listo');
  }

  if (estado === 'ok') {
    return (
      <p role="status" className="border-y border-obsidian bg-white px-4 py-5 text-[15px] leading-[1.55] text-obsidian">
        ✓ {t.listo}
      </p>
    );
  }

  return (
    <form onSubmit={enviar} className="grid gap-4 border-y border-obsidian bg-white px-4 py-5 sm:grid-cols-2 sm:px-5" noValidate>
      {campos.map((c) => (
        <label key={c.name} className="block text-[13.5px] font-medium text-obsidian">
          {c.label}
          {c.tipo === 'texto' ? (
            <input
              name={c.name}
              required={c.requerido}
              placeholder={c.placeholder}
              value={vals[c.name] ?? ''}
              onChange={(e) => poner(c.name, e.target.value)}
              maxLength={200}
              className={`${inputCls} ${c.mono ? 'font-mono' : ''}`}
            />
          ) : (
            <select
              name={c.name}
              required={c.requerido}
              value={vals[c.name] ?? c.opciones[0]?.v}
              onChange={(e) => poner(c.name, e.target.value)}
              className={inputCls}
            >
              {c.opciones.map((o) => (
                <option key={o.v} value={o.v}>
                  {o.l}
                </option>
              ))}
            </select>
          )}
        </label>
      ))}
      <label className="block text-[13.5px] font-medium text-obsidian">
        {t.correo}
        <input name="correo" type="email" required autoComplete="email" maxLength={254} className={inputCls} />
      </label>
      <label className="block text-[13.5px] font-medium text-obsidian sm:col-span-2">
        {t.mensaje}
        <textarea name="mensaje" rows={3} maxLength={2000} className={`${inputCls} h-auto py-2`} />
      </label>
      {/* Trampa para bots: invisible para personas. */}
      <input name="sitio" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {casilla && (
        <label className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-charcoal sm:col-span-2">
          <input type="checkbox" name={casilla.name} required className="mt-1 h-4 w-4 accent-obsidian" />
          <span>{casilla.label}</span>
        </label>
      )}
      <label className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-charcoal sm:col-span-2">
        <input type="checkbox" name="privacidad" required className="mt-1 h-4 w-4 accent-obsidian" />
        <span>{t.privacidad}</span>
      </label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={estado === 'enviando'} className="btn-fill disabled:opacity-50">
          {estado === 'enviando' ? t.enviando : boton}
        </button>
        {error && <p className="mt-3 border-l-2 border-obsidian pl-3 font-mono text-[13px] text-obsidian">× {error}</p>}
      </div>
    </form>
  );
}
