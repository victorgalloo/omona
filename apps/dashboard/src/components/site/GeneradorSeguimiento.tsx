'use client';

import { useEffect, useRef, useState } from 'react';
import { HORARIO, SITUACIONES, TOQUES, calendario, ligaWa, redactar, type Lang } from '@/lib/seguimiento';

/**
 * Producto p-007 · herramienta gratis: mensajes de seguimiento por WhatsApp (0 tokens, sin servidor).
 * Plantillas y calendario: data/agente-seguimiento/reglas.json vía src/lib/seguimiento.ts (los mismos que usa
 * agente.py). El número del cliente no sale del navegador: solo arma la liga wa.me.
 * Al escribir los mensajes por primera vez manda un «uso» a /api/interes (sin datos); ?prueba=1 no lo manda.
 */

const PRODUCTO = 'p-007';

const TXT = {
  es: {
    situacion: '¿Qué pasó?',
    nombre: 'Nombre del cliente',
    nombrePh: 'Laura',
    dias: '¿Hace cuántos días le escribiste por última vez?',
    firma: 'Tu nombre o el de tu negocio (va como firma)',
    firmaPh: 'Ana, Climas Rivera',
    que2: 'Lo mismo en inglés (opcional, para el mensaje en inglés)',
    numero: 'WhatsApp del cliente (opcional; no sale de tu navegador)',
    numeroPh: '81 1234 5678',
    pais: 'País del número',
    paises: [
      ['52', 'México (+52)'],
      ['1', 'EE. UU. (+1)'],
      ['', 'Ya trae código de país'],
    ],
    ver: 'Escribir mis 4 mensajes',
    resH: 'Tus mensajes de seguimiento',
    resSub: (n: number) =>
      `${n} mensajes en español y en inglés, cada uno con algo nuevo. Mándalos entre las ${HORARIO.desde}:00 y las ${HORARIO.hasta}:00 y nunca en domingo. Si te contesta, compra o te pide que no le escribas, ahí paras.`,
    lblEs: 'Español',
    lblEn: 'Inglés',
    copiar: 'Copiar',
    copiado: 'Copiado',
    abrir: 'Abrir en WhatsApp',
    hoy: 'hoy',
    manana: 'mañana',
    enDias: (n: number) => `en ${n} días`,
    cierre: 'Cierre amable',
    agente: 'Esto lo haces tú con cada prospecto. El agente lo hace por ti cada mañana con todos: ',
    agenteLiga: 'ver qué te llega',
    locale: 'es-MX',
  },
  en: {
    situacion: 'What happened?',
    nombre: 'Customer’s first name',
    nombrePh: 'Laura',
    dias: 'How many days since your last message to them?',
    firma: 'Your name or business name (used as the signature)',
    firmaPh: 'Ana, Rivera HVAC',
    que2: 'Same in Spanish (optional, for the Spanish message)',
    numero: 'Customer’s WhatsApp or cell (optional; never leaves your browser)',
    numeroPh: '210 555 0100',
    pais: 'Country of the number',
    paises: [
      ['1', 'US (+1)'],
      ['52', 'Mexico (+52)'],
      ['', 'Already has the country code'],
    ],
    ver: 'Write my 4 messages',
    resH: 'Your follow-up messages',
    resSub: (n: number) =>
      `${n} messages in English and Spanish, each with something new. Send them between ${HORARIO.desde} a.m. and ${HORARIO.hasta - 12} p.m., never on Sunday. If they reply, buy or ask you to stop, you stop.`,
    lblEs: 'Spanish',
    lblEn: 'English',
    copiar: 'Copy',
    copiado: 'Copied',
    abrir: 'Open in WhatsApp',
    hoy: 'today',
    manana: 'tomorrow',
    enDias: (n: number) => `in ${n} days`,
    cierre: 'Friendly close',
    agente: 'You do this for one lead at a time. The agent does it for all of them every morning: ',
    agenteLiga: 'see what you get',
    locale: 'en-US',
  },
};

const selCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const lblCls = 'block text-base font-semibold text-grafito';

type Res = { sid: string; nombre: string; que: string; que2: string; firma: string; numero: string; fechas: Date[] };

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

export function GeneradorSeguimiento({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const es = lang === 'es';
  const [sid, setSid] = useState(SITUACIONES[0].id);
  const [res, setRes] = useState<Res | null>(null);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);
  const sit = SITUACIONES.find((s) => s.id === sid) || SITUACIONES[0];

  useEffect(() => {
    if (res && resultado.current) resultado.current.focus();
  }, [res]);

  function escribir(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const dias = Math.max(0, Math.min(365, parseInt(String(f.get('dias') || '1'), 10) || 0));
    let numero = String(f.get('numero') || '').replace(/\D/g, '');
    const pais = String(f.get('pais') || '');
    if (numero.length === 10 && pais) numero = pais + numero;
    setRes({
      sid,
      nombre: String(f.get('nombre') || '').trim().slice(0, 40),
      que: String(f.get('que') || '').trim().slice(0, 80),
      que2: String(f.get('que2') || '').trim().slice(0, 80),
      firma: String(f.get('firma') || '').trim().slice(0, 60),
      numero,
      fechas: calendario(dias, new Date()),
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

  const fmt = new Intl.DateTimeFormat(t.locale, { weekday: 'short', day: 'numeric', month: 'short' });
  const cuando = (d: Date) => {
    const h = new Date();
    const hoy = new Date(h.getFullYear(), h.getMonth(), h.getDate());
    const n = Math.round((d.getTime() - hoy.getTime()) / 86400000);
    return `${n <= 0 ? t.hoy : n === 1 ? t.manana : t.enDias(n)} · ${fmt.format(d)}`;
  };

  return (
    <>
      <form onSubmit={escribir} className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6" data-herramienta="seguimiento">
        <label className={`${lblCls} sm:col-span-2`}>
          {t.situacion}
          <select
            name="situacion"
            value={sid}
            onChange={(e) => {
              setSid(e.target.value);
              setRes(null);
            }}
            className={selCls}
          >
            {SITUACIONES.map((s) => (
              <option key={s.id} value={s.id}>
                {es ? s.es : s.en}
              </option>
            ))}
          </select>
        </label>
        <label className={lblCls}>
          {t.nombre}
          <input name="nombre" maxLength={40} placeholder={t.nombrePh} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {es ? sit.que_es : sit.que_en}
          <input name="que" maxLength={80} placeholder={es ? sit.ejemplo_es : sit.ejemplo_en} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.que2}
          <input name="que2" maxLength={80} placeholder={es ? sit.ejemplo_en : sit.ejemplo_es} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.dias}
          <input name="dias" type="number" inputMode="numeric" min={0} max={365} defaultValue={1} className={inCls} />
        </label>
        <label className={lblCls}>
          {t.firma}
          <input name="firma" maxLength={60} placeholder={t.firmaPh} className={inCls} autoComplete="organization" />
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
        </div>
      </form>

      {res && (
        <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8" data-resultado={res.sid}>
          <h3 className="text-sub font-semibold text-obsidian">{t.resH}</h3>
          <p className="mt-1 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.resSub(TOQUES.length)}</p>
          <ol className="mt-4 divide-y divide-hair border-y border-hair">
            {TOQUES.map((tq, k) => {
              const nombre = res.nombre.split(/\s+/)[0] || '';
              const par = (['es', 'en'] as Lang[]).map((i) => ({ i, texto: redactar(res.sid, k, i, nombre, i === lang ? res.que : res.que2 || res.que, res.firma) }));
              if (!es) par.reverse();
              return (
                <li key={tq.n} className="py-4" data-toque={tq.n}>
                  <p className="mono-label text-graphite">
                    {tq.tipo === 'cierre' ? t.cierre : es ? tq.es : tq.en} · {cuando(res.fechas[k])}
                  </p>
                  <div className="mt-2 grid gap-x-8 gap-y-4 lg:grid-cols-2">
                    {par.map(({ i, texto }) => (
                      <div key={i} className="min-w-0">
                        <p className="mono-label text-graphite">{i === 'es' ? t.lblEs : t.lblEn}</p>
                        <pre lang={i} className="mt-1 whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]" data-idioma={i}>
                          {texto}
                        </pre>
                        <p className="mt-2 flex flex-wrap items-center gap-3">
                          <Copiar texto={texto} t={t} />
                          <a href={ligaWa(res.numero, texto)} target="_blank" rel="noopener" className="liga text-base" data-wa={i}>
                            {t.abrir} ↗
                          </a>
                        </p>
                      </div>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 max-w-[72ch] text-body leading-[1.5] text-charcoal">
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
