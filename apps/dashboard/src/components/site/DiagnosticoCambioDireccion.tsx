'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import {
  CUANDO,
  FUENTES,
  GIROS,
  NO_HACER,
  PREGUNTAS,
  RIESGO_EN,
  diagnosticar,
  situaciones,
  type Lang,
  type Regla,
  type Respuestas,
} from '@/lib/cambioDireccion';

/**
 * Producto p-012 · revisión del cambio de dirección o de nombre en Google, en el navegador (0 tokens, sin servidor) +
 * solicitud del kit. Las reglas y sus citas salen de data/cambio-direccion/reglas.json (las mismas que usa la entrega).
 * Al dar el primer resultado manda un «uso» a /api/interes (sin datos personales); ?prueba=1 no lo manda.
 * Las secciones del medio (muestra, contexto, qué trae, entrega, qué no hace) llegan como children desde el servidor, para
 * que el formulario #pedir quede al final del pitch y aun así reciba las respuestas de la revisión en `extra`.
 * Molde: DiagnosticoVerificacion.tsx (p-008).
 */

const PRODUCTO = 'p-012';

/** Valores que se toman si una pregunta queda vacía (iguales a SUPUESTO de generar.py). */
const SUPUESTO: Respuestas = {
  ademas: 'nada',
  momento: 'antes',
  verificar: 'no',
  fichas: 'una',
  resenas: 'aqui',
  categoria: 'no',
  letrero: 'parte',
};

const TXT = {
  es: {
    elige: 'Elige…',
    ver: 'Ver mi caso',
    faltaCambio: 'Elige primero qué vas a cambiar: con eso sabemos qué regla de Google te toca.',
    caso: 'Tu caso',
    riesgo: 'Riesgo',
    tambien: 'También revisa',
    regla: 'Lo que dice Google',
    corregir: 'Qué hacer',
    pasos: 'Pasos, en este orden',
    fuente: 'Página oficial de Google',
    situacion: 'Antes de todo',
    opinion: 'Lo que reporta un dueño en el foro de Google, no regla de Google',
    hilo: 'Ver el hilo',
    noHacer: 'Qué no hacer',
    aviso: 'Esto compara tus respuestas con las reglas publicadas de Google. Google decide qué pasa con tus reseñas; esto no lo asegura.',
    pedirH: 'Pide tu kit — USD 49',
    pedirSub: 'Con tus respuestas armamos tu plan y tus textos. Sin pago en esta página: te escribimos con la forma de pago.',
    conDiag: 'Tus respuestas de la revisión viajan con tu solicitud.',
    sinDiag: 'Si haces la revisión de arriba primero, tus respuestas viajan con tu solicitud.',
    boton: 'Pedir mi kit',
    negocio: 'Nombre del negocio (como sale hoy en Google)',
    cambio: '¿Qué vas a cambiar?',
    nuevo: 'Dirección o nombre nuevo (si ya lo sabes)',
    giro: 'Tu giro',
    ficha: 'Liga de tu ficha en Google Maps (opcional)',
    web: 'Tu página web (opcional)',
    idioma: '¿En qué idioma quieres el kit?',
    idiomaOps: [
      { v: 'es', l: 'Español' },
      { v: 'en', l: 'Inglés' },
      { v: 'ambos', l: 'Los dos' },
    ],
  },
  en: {
    elige: 'Choose…',
    ver: 'See my case',
    faltaCambio: 'First choose what you are changing: that tells us which Google rule applies to you.',
    caso: 'Your case',
    riesgo: 'Risk',
    tambien: 'Also check',
    regla: 'What Google says',
    corregir: 'What to do',
    pasos: 'Steps, in this order',
    fuente: 'Official Google page',
    situacion: 'First',
    opinion: 'What an owner reports in the Google forum, not a Google rule',
    hilo: 'See the thread',
    noHacer: 'What not to do',
    aviso: 'This compares your answers with Google’s published rules. Google decides what happens to your reviews; this does not assure it.',
    pedirH: 'Get your kit — USD 49',
    pedirSub: 'With your answers we build your plan and your texts. No payment on this page: we email you the payment method.',
    conDiag: 'Your check answers travel with your request.',
    sinDiag: 'If you run the check above first, your answers travel with your request.',
    boton: 'Get my kit',
    negocio: 'Business name (as it shows on Google today)',
    cambio: 'What are you changing?',
    nuevo: 'New address or name (if you know it)',
    giro: 'Your type of business',
    ficha: 'Link to your Google Maps listing (optional)',
    web: 'Your website (optional)',
    idioma: 'Which language do you want the kit in?',
    idiomaOps: [
      { v: 'es', l: 'Spanish' },
      { v: 'en', l: 'English' },
      { v: 'ambos', l: 'Both' },
    ],
  },
};

const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const selCls = 'campo mt-1.5 w-full px-4 text-body font-normal text-obsidian';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

const INICIAL: Respuestas = Object.fromEntries(PREGUNTAS.map((p) => [p.id, '']));
const PREGUNTA_CAMBIO = PREGUNTAS.find((p) => p.id === 'cambio')!;
const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function riesgoTxt(r: Regla, lang: Lang): string {
  const v = r.riesgo || 'medio';
  return lang === 'es' ? v : RIESGO_EN[v];
}

function Cita({ r, lang }: { r: Regla; lang: Lang }) {
  const t = TXT[lang];
  if (r.opinion) {
    return (
      <a href={FUENTES[r.fuente]} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
        {t.hilo} ↗
      </a>
    );
  }
  return (
    <a href={`${FUENTES[r.fuente]}?hl=${lang}`} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
      {t.fuente}: {lang === 'es' ? r.seccion_es : r.seccion_en} ↗
    </a>
  );
}

export function DiagnosticoCambioDireccion({
  lang,
  ruta,
  titulo,
  sub,
  children,
  precio,
}: {
  lang: Lang;
  ruta: string;
  titulo: string;
  sub: string;
  children?: ReactNode;
  /** Precio en dólares que publica la página (botón de pago con tarjeta cuando el cobro está activo). */
  precio?: number;
}) {
  const t = TXT[lang];
  const es = lang === 'es';
  const [resp, setResp] = useState<Respuestas>(INICIAL);
  const [casos, setCasos] = useState<Regla[] | null>(null);
  const [sits, setSits] = useState<Regla[]>([]);
  const [hecho, setHecho] = useState(false);
  const [falta, setFalta] = useState(false);
  const [usadas, setUsadas] = useState<Respuestas | null>(null);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (casos && resultado.current) resultado.current.focus();
  }, [casos]);

  function ver(e: React.FormEvent) {
    e.preventDefault();
    if (!resp.cambio) {
      setFalta(true);
      setCasos(null);
      return;
    }
    setFalta(false);
    const r: Respuestas = { ...resp };
    for (const [k, v] of Object.entries(SUPUESTO)) if (!r[k]) r[k] = v;
    setCasos(diagnosticar(r));
    setSits(situaciones(r));
    setUsadas(r);
    setHecho(true);
    if (!usoEnviado.current && !new URLSearchParams(window.location.search).has('prueba')) {
      usoEnviado.current = true;
      fetch('/api/interes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
      }).catch(() => {});
    }
  }

  // Tope del Worker: 20 campos. Con revisión: 8 del formulario + 7 respuestas (sin `cambio`, que ya es campo) + idioma_pagina = 16.
  const extra: Record<string, string> | undefined = useMemo(() => {
    if (!hecho || !usadas) return undefined;
    return Object.fromEntries(Object.entries(usadas).filter(([k]) => k !== 'cambio'));
  }, [hecho, usadas]);

  const campos = useMemo<Campo[]>(() => {
    // El select del formulario toma su primera opción: la que eligió en la revisión va primero.
    const elegido = usadas?.cambio;
    const opsCambio = PREGUNTA_CAMBIO.opciones.map(([v, les, len]) => ({ v, l: es ? les : len }));
    if (elegido) opsCambio.sort((a, b) => (a.v === elegido ? -1 : b.v === elegido ? 1 : 0));
    return [
      { name: 'negocio', label: t.negocio, tipo: 'texto', placeholder: 'Hernández Auto Repair', requerido: true },
      { name: 'cambio', label: t.cambio, tipo: 'opcion', requerido: true, opciones: opsCambio },
      {
        name: 'cuando',
        label: es ? CUANDO.es : CUANDO.en,
        tipo: 'opcion',
        requerido: true,
        opciones: CUANDO.opciones.map(([v, les, len]) => ({ v, l: es ? les : len })),
      },
      { name: 'nuevo', label: t.nuevo, tipo: 'texto', placeholder: 'Airline Dr, Houston, TX' },
      {
        name: 'giro',
        label: t.giro,
        tipo: 'opcion',
        requerido: true,
        opciones: Object.entries(GIROS).map(([v, o]) => ({ v, l: mayuscula(es ? o.es : o.en) })),
      },
      { name: 'ficha', label: t.ficha, tipo: 'texto' },
      { name: 'web', label: t.web, tipo: 'texto' },
      { name: 'idioma', label: t.idioma, tipo: 'opcion', opciones: t.idiomaOps },
    ];
  }, [usadas, es, t]);

  const principal = casos?.[0];

  return (
    <>
      <section id="diagnostico" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="diagnostico-h">
        <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
          <h2 id="diagnostico-h" className={h2Cls}>
            {titulo}
          </h2>
          <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{sub}</p>

          <form onSubmit={ver} className="grid gap-4 border-y border-hair bg-white px-4 py-5 sm:grid-cols-2 sm:px-5">
            {PREGUNTAS.map((p) => (
              <label key={p.id} className="block text-base font-medium text-obsidian">
                {es ? p.es : p.en}
                <select
                  name={p.id}
                  value={resp[p.id]}
                  onChange={(e) => {
                    setResp((x) => ({ ...x, [p.id]: e.target.value }));
                    setCasos(null);
                    if (p.id === 'cambio' && e.target.value) setFalta(false);
                  }}
                  className={selCls}
                >
                  <option value="">{t.elige}</option>
                  {p.opciones.map(([v, les, len]) => (
                    <option key={v} value={v}>
                      {es ? les : len}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <div className="sm:col-span-2">
              <button type="submit" className="btn-fill">
                {t.ver}
              </button>
              {falta && (
                <p role="alert" className="mt-3 text-base leading-[1.5] text-obsidian">
                  {t.faltaCambio}
                </p>
              )}
            </div>
          </form>

          {principal && (
            <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8" data-caso={principal.id} data-riesgo={principal.riesgo || 'medio'}>
              {sits.length > 0 && (
                <div className="mb-6">
                  <p className="mono-label text-graphite">{t.situacion}</p>
                  <ul className="mt-2 divide-y divide-hair border-y border-hair">
                    {sits.map((s) => (
                      <li key={s.id} className="py-4 text-base leading-[1.55]" data-situacion={s.id}>
                        <p className="text-body font-semibold text-obsidian">{es ? s.causa_es : s.causa_en}</p>
                        {s.opinion && <p className="mono-label mt-1 text-stone">{t.opinion}</p>}
                        <p className="mt-1 text-charcoal">{es ? s.regla_es : s.regla_en}</p>
                        <p className="mt-1 text-obsidian">{es ? s.corregir_es : s.corregir_en}</p>
                        <p className="mt-1">
                          <Cita r={s} lang={lang} />
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {/* Tu caso es el resultado principal: va en la tarjeta de cifra. */}
              <div className="bloque-cifra">
                <p className="mono-label">{t.caso}</p>
                <p className="mt-2 text-sub font-semibold" data-causa={principal.id}>
                  {es ? principal.causa_es : principal.causa_en}
                </p>
                <p className="mono-label mt-2">
                  {t.riesgo}: {riesgoTxt(principal, lang)}
                </p>
                <dl className="mt-4 grid gap-3 text-base leading-[1.55]">
                  <div>
                    <dt className="font-semibold">{t.regla}</dt>
                    <dd>{es ? principal.regla_es : principal.regla_en}</dd>
                    <dd className="mt-1">
                      <Cita r={principal} lang={lang} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold">{t.corregir}</dt>
                    <dd>{es ? principal.corregir_es : principal.corregir_en}</dd>
                  </div>
                  {(es ? principal.pasos_es : principal.pasos_en)?.length ? (
                    <div>
                      <dt className="font-semibold">{t.pasos}</dt>
                      <dd>
                        <ol className="mt-1 grid gap-1">
                          {(es ? principal.pasos_es! : principal.pasos_en!).map((p, i) => (
                            <li key={p} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2">
                              <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ol>
                      </dd>
                    </div>
                  ) : null}
                  {principal.foro && (
                    <div>
                      <dt className="font-semibold">{t.opinion}</dt>
                      <dd>{es ? principal.foro_es : principal.foro_en}</dd>
                      <dd className="mt-1">
                        <a href={FUENTES[principal.foro]} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
                          {t.hilo} ↗
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {casos!.length > 1 && (
                <div className="mt-6">
                  <p className="mono-label text-graphite">{t.tambien}</p>
                  <ul className="mt-2 divide-y divide-hair border-y border-hair">
                    {casos!.slice(1).map((c) => (
                      <li key={c.id} className="py-3 text-base leading-[1.5] text-charcoal" data-causa={c.id}>
                        <span className="font-medium text-obsidian">{es ? c.causa_es : c.causa_en}</span> {es ? c.corregir_es : c.corregir_en}{' '}
                        <Cita r={c} lang={lang} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <p className="mono-label text-graphite">{t.noHacer}</p>
                <ul className="mt-2 divide-y divide-hair border-y border-hair">
                  {NO_HACER.map((n) => (
                    <li key={n.es} className="py-2.5 text-base leading-[1.5] text-charcoal">
                      <span aria-hidden className="mr-2 text-graphite">
                        –
                      </span>
                      {es ? n.es : n.en}{' '}
                      <a href={`${FUENTES[n.fuente]}?hl=${lang}`} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
                        ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-base leading-[1.5] text-stone">{t.aviso}</p>
            </div>
          )}
        </div>
      </section>

      {children}

      <section id="pedir" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="pedir-h">
        <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
          <h2 id="pedir-h" className={h2Cls}>
            {t.pedirH}
          </h2>
          <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.pedirSub}</p>
          <p className="mt-1 mb-6 text-base text-stone">{hecho ? t.conDiag : t.sinDiag}</p>
          <FormularioInteres
            lang={lang}
            producto={PRODUCTO}
            ruta={ruta}
            campos={campos}
            boton={t.boton}
            extra={extra}
            pago={precio ? { usd: precio } : undefined}
          />
        </div>
      </section>
    </>
  );
}
