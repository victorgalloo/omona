'use client';

import { useEffect, useRef, useState } from 'react';
import {
  HORARIO,
  MONEDAS,
  PASOS,
  calendario,
  carta,
  etiqueta,
  fecha,
  isoFecha,
  leerFecha,
  leerMonto,
  ligaCorreo,
  formatoMonto,
  ligaWa,
  pasoDeHoy,
  redactar,
  type Factura,
  type Lang,
  type Moneda,
} from '@/lib/cobranza';

/**
 * Producto p-009 · herramienta gratis: los 5 recordatorios de pago por WhatsApp y la carta de cobranza del día 30
 * (0 tokens, sin servidor). Plantillas y calendario: data/agente-cobranza/reglas.json vía src/lib/cobranza.ts (los
 * mismos que usa agente.py). El número del cliente no sale del navegador: solo arma la liga wa.me.
 * Al escribir los mensajes por primera vez manda un «uso» a /api/interes (sin datos); ?prueba=1 no lo manda.
 */

const PRODUCTO = 'p-009';

const TXT = {
  es: {
    cliente: 'Nombre del cliente',
    clientePh: 'Taller Mecánico Hernández',
    monto: 'Monto de la factura',
    montoPh: '4,850.00',
    moneda: 'Moneda',
    vence: 'Fecha de vencimiento',
    folio: 'Folio de la factura',
    folioPh: 'F-1187',
    idioma: 'Idioma del mensaje',
    idiomas: [
      ['es', 'Español'],
      ['en', 'Inglés'],
    ],
    firma: 'Tu nombre o el de tu negocio (va como firma, opcional)',
    firmaPh: 'Rogelio, Refaccionaria Los Treviño',
    numero: 'WhatsApp del cliente (opcional; no sale de tu navegador)',
    numeroPh: '81 1234 5678',
    pais: 'País del número',
    paises: [
      ['52', 'México (+52)'],
      ['1', 'EE. UU. (+1)'],
      ['', 'Ya trae código de país'],
    ],
    ver: 'Escribir mis 5 mensajes',
    errMonto: 'Escribe el monto de la factura, por ejemplo 4,850.00.',
    errVence: 'Elige la fecha de vencimiento.',
    resH: 'Tus recordatorios de pago',
    resSub: (n: number) =>
      `${n} mensajes, cada uno con su fecha. Mándalos entre las ${HORARIO.desde}:00 y las ${HORARIO.hasta}:00. Ninguno cae en domingo. Si te paga o pide hablar contigo, ahí paras.`,
    hoy: 'Hoy',
    copiar: 'Copiar',
    copiado: 'Copiado',
    abrir: 'Abrir en WhatsApp',
    correo: 'Email',
    cartaH: 'Carta de cobranza del día 30',
    cartaSub: 'Va con el último aviso. Cópiala o descárgala y mándala como archivo.',
    descargar: 'Descargar .txt',
    agente: 'Esto lo haces tú con cada factura. El agente lo hace por ti cada mañana con todas: ',
    agenteLiga: 'ver qué te llega',
  },
  en: {
    cliente: 'Customer name',
    clientePh: 'Mike Johnson',
    monto: 'Invoice amount',
    montoPh: '1,200.00',
    moneda: 'Currency',
    vence: 'Due date',
    folio: 'Invoice number',
    folioPh: 'INV-2041',
    idioma: 'Message language',
    idiomas: [
      ['en', 'English'],
      ['es', 'Spanish'],
    ],
    firma: 'Your name or business name (used as the signature, optional)',
    firmaPh: 'Luis, Rivera Comfort Heating & Air',
    numero: 'Customer’s WhatsApp (optional; never leaves your browser)',
    numeroPh: '713 555 0100',
    pais: 'Country of the number',
    paises: [
      ['1', 'US (+1)'],
      ['52', 'Mexico (+52)'],
      ['', 'Already has the country code'],
    ],
    ver: 'Write my 5 messages',
    errMonto: 'Enter the invoice amount, for example 1,200.00.',
    errVence: 'Pick the due date.',
    resH: 'Your invoice reminders',
    resSub: (n: number) =>
      `${n} messages, each with its date. Send them between ${HORARIO.desde} a.m. and ${HORARIO.hasta - 12} p.m. None falls on a Sunday. If they pay or ask to talk to you, you stop.`,
    hoy: 'Today',
    copiar: 'Copy',
    copiado: 'Copied',
    abrir: 'Open in WhatsApp',
    correo: 'Email',
    cartaH: 'Free collection letter template (day 30 final notice)',
    cartaSub: 'It goes with the final notice. Copy it or download it and send it as a file.',
    descargar: 'Download .txt',
    agente: 'You do this one invoice at a time. The agent does it for all of them every morning: ',
    agenteLiga: 'see what you get',
  },
};

const ARCHIVO: Record<Lang, string> = { es: 'carta-de-cobranza', en: 'collection-letter' };

const selCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const lblCls = 'block text-base font-semibold text-grafito';

type Res = { factura: Factura; moneda: Moneda; idioma: Lang; numero: string; fechas: Date[]; hoy: number };

function Copiar({ texto, t }: { texto: string; t: (typeof TXT)['es'] }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={() => {
        navigator.clipboard?.writeText(texto).then(
          () => {
            setOk(true);
            setTimeout(() => setOk(false), 1800);
          },
          () => {},
        );
      }}
    >
      {ok ? t.copiado : t.copiar}
    </button>
  );
}

export function GeneradorCobranza({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const [vence, setVence] = useState('');
  const [error, setError] = useState('');
  const [res, setRes] = useState<Res | null>(null);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);

  // Por defecto: hoy + 3 días (en el navegador, para no fijar la fecha del build).
  useEffect(() => {
    const h = new Date();
    setVence(isoFecha(new Date(h.getFullYear(), h.getMonth(), h.getDate() + 3)));
  }, []);

  useEffect(() => {
    if (res && resultado.current) resultado.current.focus();
  }, [res]);

  function escribir(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const monto = leerMonto(String(f.get('monto') || ''));
    const dv = leerFecha(String(f.get('vence') || ''));
    if (monto === null) {
      setError(t.errMonto);
      setRes(null);
      return;
    }
    if (!dv) {
      setError(t.errVence);
      setRes(null);
      return;
    }
    setError('');
    let numero = String(f.get('numero') || '').replace(/\D/g, '');
    const pais = String(f.get('pais') || '');
    if (numero.length === 10 && pais) numero = pais + numero;
    const idioma: Lang = f.get('idioma') === 'en' ? 'en' : 'es';
    const moneda = (MONEDAS.includes(String(f.get('moneda')) as Moneda) ? String(f.get('moneda')) : MONEDAS[0]) as Moneda;
    const fechas = calendario(dv);
    setRes({
      factura: {
        cliente: String(f.get('cliente') || '').trim().slice(0, 60),
        folio: String(f.get('folio') || '').trim().slice(0, 30),
        monto,
        vence: dv,
        firma: String(f.get('firma') || '').trim().slice(0, 80),
      },
      moneda,
      idioma,
      numero,
      fechas,
      hoy: pasoDeHoy(fechas, new Date()),
    });
    if (!usoEnviado.current && !new URLSearchParams(window.location.search).has('prueba')) {
      usoEnviado.current = true;
      fetch('/api/interes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
      }).catch(() => {});
    }
  }

  const textoCarta = res ? carta(res.idioma, res.factura, res.fechas[res.fechas.length - 1]) : '';

  function descargar() {
    if (!res) return;
    const folio = res.factura.folio.replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '') || (res.idioma === 'es' ? 'factura' : 'invoice');
    const blob = new Blob([textoCarta], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ARCHIVO[res.idioma]}-${folio}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      <form onSubmit={escribir} noValidate className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6" data-herramienta="cobranza">
        <label className={lblCls}>
          {t.cliente}
          <input name="cliente" maxLength={60} placeholder={t.clientePh} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.folio}
          <input name="folio" maxLength={30} placeholder={t.folioPh} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.monto}
          <input name="monto" inputMode="decimal" maxLength={20} placeholder={t.montoPh} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.moneda}
          <select name="moneda" defaultValue={lang === 'es' ? 'MXN' : 'USD'} className={selCls}>
            {MONEDAS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <label className={lblCls}>
          {t.vence}
          <input name="vence" type="date" value={vence} onChange={(e) => setVence(e.target.value)} className={inCls} />
        </label>
        <label className={lblCls}>
          {t.idioma}
          <select name="idioma" defaultValue={lang} className={selCls}>
            {t.idiomas.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className={`${lblCls} sm:col-span-2`}>
          {t.firma}
          <input name="firma" maxLength={80} placeholder={t.firmaPh} className={inCls} autoComplete="organization" />
        </label>
        <label className={lblCls}>
          {t.numero}
          <input name="numero" inputMode="tel" maxLength={20} placeholder={t.numeroPh} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.pais}
          <select name="pais" defaultValue={t.paises[0][0]} className={selCls}>
            {t.paises.map(([v, l]) => (
              <option key={l} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <div className="sm:col-span-2">
          <button type="submit" className="btn-fill">
            {t.ver}
          </button>
          {error && (
            <p role="alert" className="mt-3 text-base font-semibold text-obsidian">
              {error}
            </p>
          )}
        </div>
      </form>

      {res && (
        <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8" data-resultado="cobranza">
          <h3 className="text-sub font-semibold text-obsidian">{t.resH}</h3>
          <p className="mono-label mt-1 text-graphite">
            {[res.factura.cliente, res.factura.folio, `${formatoMonto(res.factura.monto)} ${res.moneda}`].filter(Boolean).join(' · ')}
          </p>
          <p className="mt-1 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.resSub(PASOS.length)}</p>
          <ol className="mt-4 divide-y divide-hair border-y border-hair">
            {PASOS.map((p, k) => {
              const texto = redactar(p.id, res.idioma, res.factura, res.fechas[k]);
              return (
                <li key={p.id} className="py-4" data-paso={p.id}>
                  <p className="mono-label text-graphite">
                    {k === res.hoy && <span className="font-semibold text-obsidian">{t.hoy} · </span>}
                    {etiqueta(p.id, lang)} · {fecha(res.fechas[k], lang)}
                  </p>
                  <pre lang={res.idioma} className="mt-1.5 whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                    {texto}
                  </pre>
                  <p className="mt-2 flex flex-wrap items-center gap-3">
                    <Copiar texto={texto} t={t} />
                    <a href={ligaWa(res.numero, texto)} target="_blank" rel="noopener" className="liga text-base" data-wa={p.id}>
                      {t.abrir} ↗
                    </a>
                    {res.idioma === 'en' && (
                      <a href={ligaCorreo(res.idioma, res.factura.folio, texto)} className="liga text-base" data-correo={p.id}>
                        {t.correo} ↗
                      </a>
                    )}
                  </p>
                </li>
              );
            })}
          </ol>

          <h3 className="mt-8 text-sub font-semibold text-obsidian">{t.cartaH}</h3>
          <p className="mt-1 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.cartaSub}</p>
          <pre lang={res.idioma} className="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] border-y border-hair py-4 font-sans text-body leading-[1.5] text-obsidian" data-carta="mas30">
            {textoCarta}
          </pre>
          <p className="mt-3 flex flex-wrap items-center gap-3">
            <Copiar texto={textoCarta} t={t} />
            <button type="button" className="btn-ghost" onClick={descargar}>
              {t.descargar}
            </button>
          </p>

          <p className="mt-6 max-w-[72ch] text-body leading-[1.5] text-charcoal">
            {t.agente}
            <a href="#muestra" className="liga">
              {t.agenteLiga} ↓
            </a>
          </p>
        </div>
      )}
    </>
  );
}
