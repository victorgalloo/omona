'use client';

import { useEffect, useState, type ReactNode } from 'react';

/**
 * Formulario de solicitud de un producto → POST /api/interes (Worker `omona-interes`, aviso a Victor).
 * Reusable: cada producto pasa sus campos. `dominio` se llena solo con ?dominio= (lo manda el verificador).
 * Kits de pago único: con `pago` aparece además «Pagar USD … con tarjeta» (POST /api/pago → Stripe Checkout con los
 * mismos datos), SOLO si GET /api/pago dice activo: true. Si no, el formulario queda igual que siempre. Stripe
 * devuelve a la misma página con ?pago=ok o ?pago=cancelado (#pedir) y aquí se enseña el mensaje.
 */

type Lang = 'es' | 'en';
export type Campo =
  | {
      name: string;
      label: string;
      tipo: 'texto';
      placeholder?: string;
      requerido?: boolean;
      mono?: boolean;
      autoComplete?: string;
      inputMode?: 'text' | 'tel' | 'email';
    }
  | { name: string; label: string; tipo: 'opcion'; opciones: { v: string; l: string }[]; requerido?: boolean };

const TXT = {
  es: {
    correo: 'Tu correo',
    mensaje: 'Algo que debamos saber (opcional)',
    privacidad: (
      <>
        Acepto el{' '}
        <a href="/privacidad#solicitudes" className="text-azul underline underline-offset-4 hover:text-azul-fuerte">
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
      pago: 'No se pudo abrir el pago. Intenta otra vez o manda la solicitud.',
    } as Record<string, string>,
    pagar: (usd: number) => `Pagar USD ${usd} con tarjeta`,
    abriendo: 'Abriendo el pago…',
    pagoNota: 'Pagas en la página de Stripe y vuelves aquí.',
    pagado: 'Gracias. En cuanto Stripe confirme tu pago te escribimos a tu correo con los siguientes pasos.',
    cancelado: 'No se hizo ningún cargo. Puedes intentar otra vez o mandar la solicitud.',
  },
  en: {
    correo: 'Your email',
    mensaje: 'Anything we should know (optional)',
    privacidad: (
      <>
        I accept the{' '}
        <a href="/privacidad#solicitudes" className="text-azul underline underline-offset-4 hover:text-azul-fuerte">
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
      pago: 'Could not open the payment page. Try again or send the request.',
    } as Record<string, string>,
    pagar: (usd: number) => `Pay USD ${usd} by card`,
    abriendo: 'Opening payment…',
    pagoNota: "You pay on Stripe's page and come back here.",
    pagado: 'Thank you. As soon as Stripe confirms your payment, we will email you with the next steps.',
    cancelado: 'No charge was made. You can try again or send the request.',
  },
};

const inputCls =
  'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';

import { Pausa } from './Pausa';

export function FormularioInteres(props: Parameters<typeof FormularioInteresActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} solicitud />;
  return <FormularioInteresActivo {...props} />;
}

function FormularioInteresActivo({
  lang,
  producto,
  ruta,
  campos,
  boton,
  casilla,
  extra,
  pago,
  correoTras,
  sinMensaje,
  listo,
  nota,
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
  /** Kit de pago único: precio en dólares que ya publica la página. El botón solo sale si el cobro está activo. */
  pago?: { usd: number };
  /** El campo de correo va justo después de este campo (por omisión, después de todos). */
  correoTras?: string;
  /** Sin la caja libre «Algo que debamos saber» (p. ej. listas de espera, que ya traen su propia pregunta). */
  sinMensaje?: boolean;
  /** Lo que se enseña al enviar, en lugar del «Recibido…» de los productos. */
  listo?: ReactNode;
  /** Una línea bajo el botón. */
  nota?: ReactNode;
}) {
  const t = TXT[lang];
  const [vals, setVals] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<'listo' | 'enviando' | 'ok' | 'pagando' | 'pagado'>('listo');
  const [error, setError] = useState<string | null>(null);
  const [cobro, setCobro] = useState(false);
  const [cancelado, setCancelado] = useState(false);

  // Cobro con tarjeta: el botón aparece solo si el Worker ya tiene las llaves. Al volver de Stripe, el mensaje.
  const usdPago = pago?.usd;
  useEffect(() => {
    if (!usdPago) return;
    const q = new URLSearchParams(window.location.search);
    const vuelta = q.get('pago');
    if (vuelta === 'ok' || vuelta === 'cancelado') {
      if (vuelta === 'ok') setEstado('pagado');
      else setCancelado(true);
      q.delete('pago');
      const resto = q.toString();
      window.history.replaceState(null, '', `${window.location.pathname}${resto ? `?${resto}` : ''}${window.location.hash}`);
    }
    let vivo = true;
    fetch('/api/pago')
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { activo?: unknown } | null) => {
        if (vivo && j?.activo === true) setCobro(true);
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, [usdPago]);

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
    const conPago = Boolean(pago && cobro && (e.nativeEvent as SubmitEvent).submitter?.hasAttribute('data-pago'));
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
    if (conPago) {
      setEstado('pagando');
      try {
        const r = await fetch('/api/pago', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            producto,
            idioma: lang,
            correo: String(f.get('correo') || ''),
            campos: { ...datos, idioma_pagina: lang },
            mensaje: String(f.get('mensaje') || ''),
            privacidad: f.get('privacidad') === 'on',
            sitio: String(f.get('sitio') || ''),
          }),
        });
        const j = (await r.json().catch(() => ({}))) as { ok?: boolean; motivo?: string; url?: string };
        if (r.ok && j.ok && typeof j.url === 'string' && j.url.startsWith('https://checkout.stripe.com/')) {
          window.location.assign(j.url);
          return;
        }
        setError(t.error[j.motivo || ''] || t.error.pago);
      } catch {
        setError(t.error.pago);
      }
      setEstado('listo');
      return;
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

  if (estado === 'pagado') {
    return (
      <p role="status" className="ring-card px-5 py-6 text-body leading-[1.5] text-obsidian sm:px-6">
        ✓ {t.pagado}
      </p>
    );
  }

  if (estado === 'ok') {
    return (
      <div role="status" className="ring-card px-5 py-6 text-body leading-[1.5] text-obsidian sm:px-6">
        {listo ?? <>✓ {t.listo}</>}
      </div>
    );
  }

  const campoCorreo = (
    <label key="__correo" className="block text-base font-semibold text-grafito">
      {t.correo}
      <input name="correo" type="email" required autoComplete="email" maxLength={254} className={inputCls} />
    </label>
  );
  const iCorreo = correoTras ? campos.findIndex((c) => c.name === correoTras) : -1;

  return (
    <form onSubmit={enviar} className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6" noValidate>
      {campos.map((c, i) => [
        <label key={c.name} className="block text-base font-semibold text-grafito">
          {c.label}
          {c.tipo === 'texto' ? (
            <input
              name={c.name}
              required={c.requerido}
              placeholder={c.placeholder}
              value={vals[c.name] ?? ''}
              onChange={(e) => poner(c.name, e.target.value)}
              maxLength={200}
              autoComplete={c.autoComplete}
              inputMode={c.inputMode}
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
        </label>,
        i === iCorreo ? campoCorreo : null,
      ])}
      {iCorreo < 0 && campoCorreo}
      {!sinMensaje && (
        <label className="block text-base font-semibold text-grafito sm:col-span-2">
          {t.mensaje}
          <textarea name="mensaje" rows={3} maxLength={2000} className={`${inputCls} py-3`} />
        </label>
      )}
      {/* Trampa para bots: invisible para personas. */}
      <input name="sitio" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {casilla && (
        <label className="flex items-start gap-2.5 text-base leading-[1.45] text-charcoal sm:col-span-2">
          <input type="checkbox" name={casilla.name} required className="mt-1 h-4 w-4 accent-obsidian" />
          <span>{casilla.label}</span>
        </label>
      )}
      <label className="flex items-start gap-2.5 text-base leading-[1.45] text-charcoal sm:col-span-2">
        <input type="checkbox" name="privacidad" required className="mt-1 h-4 w-4 accent-obsidian" />
        <span>{t.privacidad}</span>
      </label>
      <div className="sm:col-span-2">
        {pago && cobro ? (
          <>
            {cancelado && <p className="mb-3 text-base text-obsidian">{t.cancelado}</p>}
            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" data-pago="" disabled={estado !== 'listo'} className="btn-fill">
                {estado === 'pagando' ? t.abriendo : t.pagar(pago.usd)}
              </button>
              <button type="submit" disabled={estado !== 'listo'} className="btn-ghost">
                {estado === 'enviando' ? t.enviando : boton}
              </button>
            </div>
            <p className="mt-2 text-base text-grafito">{t.pagoNota}</p>
          </>
        ) : (
          <button type="submit" disabled={estado === 'enviando'} className="btn-fill">
            {estado === 'enviando' ? t.enviando : boton}
          </button>
        )}
        {nota && <p className="mt-3 text-base text-charcoal">{nota}</p>}
        {error && <p className="mt-3 border-l-2 border-obsidian pl-3 text-base text-obsidian">× {error}</p>}
      </div>
    </form>
  );
}