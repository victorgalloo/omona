'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Alarma } from '@/lib/alarma/focos';
import { FormularioInteres } from '@/components/site/FormularioInteres';
import { ResultadoAlarma } from '@/components/site/ResultadoAlarma';
import { PRODUCTO, T, type Lang } from '@/components/site/vigilanciaTiendaTextos';

/**
 * Producto p-020 · la Alarma de tu tienda (POST /api/alarma) y, abajo, la solicitud de la Vigilancia
 * (FormularioInteres → /api/interes, casilla `autorizacion`). Las secciones del medio llegan del servidor como `children`,
 * así el resultado de la alarma viaja con la solicitud (extra) y el dominio se prellena (?dominio= + remontar el formulario).
 * El primer resultado cuenta un «uso» (una vez por carga); con ?prueba=1 no se cuenta.
 */

const COPY = {
  es: {
    campo: 'Dirección de tu tienda',
    placeholder: 'tutienda.mx',
    autorizo: 'Es mi tienda o tengo permiso de su dueño.',
    correr: 'Correr la alarma gratis',
    corriendo: 'Revisando tu tienda…',
    falta: 'Marca la casilla: es tu tienda o tienes permiso de su dueño.',
    err: 'No pude terminar la revisión. Intenta otra vez.',
    pedir: (d: string) => `Pedir la vigilancia de ${d}`,
    pedirNota: 'Tu alarma viaja con tu solicitud.',
  },
  en: {
    campo: 'Your store address',
    placeholder: 'yourstore.mx',
    autorizo: 'It is my store or I have the owner’s permission.',
    correr: 'Run the free alarm',
    corriendo: 'Checking your store…',
    falta: 'Tick the box: it is your store or you have the owner’s permission.',
    err: 'I could not finish the check. Try again.',
    pedir: (d: string) => `Get Store Watch for ${d}`,
    pedirNota: 'Your alarm travels with your request.',
  },
};

type Respuesta = Alarma & { ok: true; leido: string };

import { Pausa } from './Pausa';

export function AlarmaTienda(props: Parameters<typeof AlarmaTiendaActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <>{props.children}<Pausa lang={props.lang} /></>;
  return <AlarmaTiendaActivo {...props} />;
}

function AlarmaTiendaActivo({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = T[lang];
  const c = COPY[lang];
  const [dominio, setDominio] = useState('');
  const [autorizo, setAutorizo] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<Respuesta | null>(null);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get('dominio');
    if (d) setDominio(d.slice(0, 120));
  }, []);
  useEffect(() => {
    if (res && resultado.current) resultado.current.focus();
  }, [res]);

  async function correr(e: React.FormEvent) {
    e.preventDefault();
    if (!autorizo) return setError(c.falta);
    setError(null);
    setRes(null);
    setCargando(true);
    try {
      const r = await fetch('/api/alarma', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ dominio, lang, autorizo: true }) });
      const j = await r.json();
      if (!r.ok || !j.ok) return setError(j.error || c.err);
      setRes(j as Respuesta);
      const q = new URLSearchParams(window.location.search);
      q.set('dominio', j.dominio);
      window.history.replaceState(null, '', `${window.location.pathname}?${q.toString()}#alarma`);
      if (!usoEnviado.current && !q.has('prueba')) {
        usoEnviado.current = true;
        fetch('/api/interes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta: t.path }) }).catch(() => {});
      }
    } catch {
      setError(c.err);
    } finally {
      setCargando(false);
    }
  }

  // Tope del Worker: 20 campos. 6 del formulario + autorizacion + idioma_pagina + 7 de la alarma = 15.
  const extra: Record<string, string> | undefined = res
    ? {
        alarma_dominio: res.dominio,
        alarma_fecha: res.fecha,
        alarma_plataforma: res.plataforma || '',
        alarma_rojos: String(res.rojos),
        alarma_amarillos: String(res.amarillos),
        alarma_focos: res.focos.map((f) => `${f.id}:${f.nivel}`).join(' '),
        alarma_parecidos: (res.focos.find((f) => f.id === 'parecidos')?.lista || []).join(', ').slice(0, 580),
      }
    : undefined;

  return (
    <>
      <section id="alarma" aria-labelledby="alarma-h" className="scroll-mt-20 py-10 sm:py-12">
        <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
          <h2 id="alarma-h" className="text-titular-chico font-semibold text-obsidian">
            {t.alarmaH}
          </h2>
          <p className="mt-2 max-w-[64ch] text-base leading-[1.5] text-charcoal">{t.alarmaSub}</p>
          <form onSubmit={correr} className="mt-6 max-w-[720px]" noValidate>
            <label className="block text-base font-semibold text-grafito" htmlFor="alarma-dominio">
              {c.campo}
            </label>
            <div className="mt-1.5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="campo flex min-w-0 flex-1 items-center px-5">
                <span className="select-none text-body text-graphite">https://</span>
                <input
                  id="alarma-dominio"
                  name="dominio"
                  type="text"
                  required
                  value={dominio}
                  onChange={(e) => setDominio(e.target.value)}
                  placeholder={c.placeholder}
                  autoCapitalize="none"
                  spellCheck={false}
                  className="min-h-[46px] w-full min-w-0 bg-transparent text-body text-obsidian placeholder:text-graphite focus:outline-none"
                />
              </div>
              <button type="submit" disabled={cargando} className="btn-fill btn-campo shrink-0">
                {cargando ? c.corriendo : c.correr}
              </button>
            </div>
            <label className="mt-3 flex items-start gap-2.5 text-base leading-[1.45] text-charcoal">
              <input type="checkbox" name="autorizo" checked={autorizo} onChange={(e) => setAutorizo(e.target.checked)} className="mt-1 h-4 w-4 accent-obsidian" />
              <span>{c.autorizo}</span>
            </label>
          </form>
          <p className="mt-4 max-w-[72ch] text-base leading-[1.5] text-charcoal">
            {t.legal}{' '}
            <a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/CPF.pdf" className="liga text-base" rel="noopener" target="_blank">
              {t.legalLiga}
            </a>
          </p>
          <div aria-live="polite" className="sr-only">
            {cargando ? c.corriendo : error ? error : res ? `${res.dominio}: ${res.rojos}` : ''}
          </div>
          {error && <p className="mt-4 border-l-2 border-obsidian pl-3 text-body font-semibold text-obsidian">{error}</p>}
          {res && (
            <div ref={resultado} tabIndex={-1} className="mt-8 max-w-[820px] outline-none" data-resultado="alarma">
              <ResultadoAlarma a={res} lang={lang} />
              <p className="mt-3 text-base text-graphite">{res.leido}</p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
                <a href="#pedir" className="btn-fill">
                  {c.pedir(res.dominio)}
                </a>
                <span className="text-base text-charcoal">{c.pedirNota}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {children}

      <section id="pedir" aria-labelledby="pedir-h" className="scroll-mt-20 py-10 sm:py-12">
        <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
          <h2 id="pedir-h" className="text-titular-chico font-semibold text-obsidian">
            {t.pedirH}
          </h2>
          <p className="mt-2 text-base text-charcoal">{t.pedirSub}</p>
          <div className="mt-6 max-w-[820px]">
            <FormularioInteres key={res?.dominio || 'sin-alarma'} lang={lang} producto={PRODUCTO} ruta={t.path} campos={t.campos} boton={t.pedir} casilla={t.casilla} extra={extra} />
          </div>
        </div>
      </section>
    </>
  );
}