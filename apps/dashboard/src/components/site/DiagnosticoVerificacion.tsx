'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import {
  DOCUMENTOS,
  FUENTES,
  NO_HACER,
  OFICIOS,
  PREGUNTAS,
  diagnosticar,
  situaciones,
  type Lang,
  type Regla,
  type Respuestas,
} from '@/lib/verificacionGoogle';

/**
 * Producto p-008 · diagnóstico de la verificación por video en el navegador (0 tokens, sin servidor) + solicitud del kit.
 * Las reglas y sus citas salen de data/verificacion-google/reglas.json (las mismas que usa la entrega).
 * Al dar el primer resultado manda un «uso» a /api/interes (sin datos personales); ?prueba=1 no lo manda.
 * Las secciones del medio (muestra, qué trae, entrega, qué no hace) llegan como children desde el servidor, para que el
 * formulario #pedir quede al final del pitch y aun así reciba las respuestas del diagnóstico en `extra`.
 */

const PRODUCTO = 'p-008';

const TXT = {
  es: {
    ver: 'Ver mi diagnóstico',
    docs: 'Marca todos los que tengas.',
    probable: 'Causa probable',
    tambien: 'También revisa',
    regla: 'Lo que dice Google',
    corregir: 'Qué corregir antes de grabar',
    fuente: 'Página oficial de Google',
    foro: 'Foro oficial de Google',
    caso: 'Caso en el foro de Google',
    situacion: 'Antes de todo',
    opinion: 'Lo que dice un Product Expert del foro (opinión, no regla de Google)',
    noHacer: 'Qué no hacer',
    aviso: 'Esto compara tus respuestas con las reglas publicadas de Google. Google decide la verificación; esto no la asegura.',
    pedirH: 'Pide tu kit — USD 39',
    pedirSub:
      'Con tus respuestas armamos tu guion, tu lista y el texto para soporte. Sin pago en esta página: te escribimos con la forma de pago.',
    conDiag: 'Tus respuestas del diagnóstico viajan con tu solicitud.',
    sinDiag: 'Si haces el diagnóstico de arriba primero, tus respuestas viajan con tu solicitud.',
    boton: 'Pedir mi kit',
    negocio: 'Nombre del negocio (como en tu camioneta o letrero)',
    oficio: 'Tu oficio',
    ciudad: 'Ciudad y estado',
    desde: '¿Desde cuándo lo intentas?',
    desdeOps: [
      { v: '<1', l: 'Menos de un mes' },
      { v: '1-3', l: 'De 1 a 3 meses' },
      { v: '3-6', l: 'De 3 a 6 meses' },
      { v: '6+', l: 'Más de 6 meses' },
    ],
  },
  en: {
    ver: 'See my diagnosis',
    docs: 'Tick every one you have.',
    probable: 'Likely cause',
    tambien: 'Also check',
    regla: 'What Google says',
    corregir: 'What to fix before you record',
    fuente: 'Official Google page',
    foro: 'Google’s official forum',
    caso: 'Case on Google’s forum',
    situacion: 'First',
    opinion: 'What a forum Product Expert says (opinion, not a Google rule)',
    noHacer: 'What not to do',
    aviso: 'This compares your answers with Google’s published rules. Google decides verification; this does not assure it.',
    pedirH: 'Get your kit — USD 39',
    pedirSub:
      'With your answers we build your script, your checklist and the support text. No payment on this page: we email you the payment method.',
    conDiag: 'Your diagnosis answers travel with your request.',
    sinDiag: 'If you run the diagnosis above first, your answers travel with your request.',
    boton: 'Get my kit',
    negocio: 'Business name (as on your truck or sign)',
    oficio: 'Your trade',
    ciudad: 'City and state',
    desde: 'How long have you been trying?',
    desdeOps: [
      { v: '<1', l: 'Less than a month' },
      { v: '1-3', l: '1 to 3 months' },
      { v: '3-6', l: '3 to 6 months' },
      { v: '6+', l: 'More than 6 months' },
    ],
  },
};

const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const selCls = 'campo mt-1.5 w-full px-4 text-body font-normal text-obsidian';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

const INICIAL: Respuestas = Object.fromEntries(PREGUNTAS.map((p) => [p.id, p.opciones[0][0]]));
const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function campoPregunta(id: string, lang: Lang): Campo | null {
  const p = PREGUNTAS.find((x) => x.id === id);
  if (!p) return null;
  return {
    name: p.id,
    label: lang === 'es' ? p.es : p.en,
    tipo: 'opcion',
    opciones: p.opciones.map(([v, les, len]) => ({ v, l: lang === 'es' ? les : len })),
  };
}

function Cita({ r, lang }: { r: Regla; lang: Lang }) {
  const t = TXT[lang];
  return (
    <>
      <a href={`${FUENTES[r.fuente]}?hl=${lang}`} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
        {r.opinion ? t.foro : t.fuente}: {lang === 'es' ? r.seccion_es : r.seccion_en} ↗
      </a>
      {r.foro && (
        <>
          {' · '}
          <a href={`${FUENTES[r.foro]}?hl=${lang}`} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
            {t.caso} ↗
          </a>
        </>
      )}
    </>
  );
}

export function DiagnosticoVerificacion({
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
  const [docs, setDocs] = useState<string[]>([]);
  const [causas, setCausas] = useState<Regla[] | null>(null);
  const [sits, setSits] = useState<Regla[]>([]);
  const [hecho, setHecho] = useState(false);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (causas && resultado.current) resultado.current.focus();
  }, [causas]);

  function ver(e: React.FormEvent) {
    e.preventDefault();
    const r = { ...resp, docs: docs.join(',') };
    setCausas(diagnosticar(r));
    setSits(situaciones(r));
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

  // Tope del Worker: 20 campos. Con diagnóstico: 9 respuestas + docs + 4 del formulario + idioma_pagina = 15.
  // Sin diagnóstico: 6 del formulario (con pidio y rechazos) + idioma_pagina = 7.
  const extra: Record<string, string> | undefined = hecho ? { ...resp, docs: docs.join(',') || 'ninguno' } : undefined;

  const campos = useMemo<Campo[]>(() => {
    const base: Campo[] = [
      { name: 'negocio', label: t.negocio, tipo: 'texto', placeholder: 'Garza Roofing', requerido: true },
      {
        name: 'oficio',
        label: t.oficio,
        tipo: 'opcion',
        requerido: true,
        opciones: Object.entries(OFICIOS).map(([v, o]) => ({ v, l: mayuscula(es ? o.es : o.en) })),
      },
      { name: 'ciudad', label: t.ciudad, tipo: 'texto', placeholder: 'San Antonio, TX', requerido: true },
      { name: 'desde', label: t.desde, tipo: 'opcion', opciones: t.desdeOps },
    ];
    if (hecho) return base;
    return [...base, ...(['pidio', 'rechazos'].map((id) => campoPregunta(id, lang)).filter(Boolean) as Campo[])];
  }, [hecho, lang, es, t]);

  const principal = causas?.[0];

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
                    setCausas(null);
                  }}
                  className={selCls}
                >
                  {p.opciones.map(([v, les, len]) => (
                    <option key={v} value={v}>
                      {es ? les : len}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <fieldset className="sm:col-span-2">
              <legend className="text-base font-medium text-obsidian">
                {es ? DOCUMENTOS.es : DOCUMENTOS.en} <span className="font-normal text-stone">{t.docs}</span>
              </legend>
              <div className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {DOCUMENTOS.opciones.map(([v, les, len]) => (
                  <label key={v} className="flex items-start gap-2.5 text-base leading-[1.45] text-charcoal">
                    <input
                      type="checkbox"
                      checked={docs.includes(v)}
                      onChange={(e) => {
                        setDocs((d) => (e.target.checked ? [...d, v] : d.filter((x) => x !== v)));
                        setCausas(null);
                      }}
                      className="mt-1 h-4 w-4 accent-azul"
                    />
                    <span>{es ? les : len}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="sm:col-span-2">
              <button type="submit" className="btn-fill">
                {t.ver}
              </button>
            </div>
          </form>

          {principal && (
            <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8">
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
              {/* La causa probable es el resultado principal: va en la tarjeta de cifra. */}
              <div className="bloque-cifra">
                <p className="mono-label">{t.probable}</p>
                <p className="mt-2 text-sub font-semibold" data-causa={principal.id}>
                  {es ? principal.causa_es : principal.causa_en}
                </p>
                <dl className="mt-4 grid gap-3 text-base leading-[1.55]">
                  <div>
                    <dt className="font-semibold">{principal.opinion ? t.opinion : t.regla}</dt>
                    <dd>{es ? principal.regla_es : principal.regla_en}</dd>
                    <dd className="mt-1">
                      <Cita r={principal} lang={lang} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold">{t.corregir}</dt>
                    <dd>{es ? principal.corregir_es : principal.corregir_en}</dd>
                  </div>
                </dl>
              </div>

              {causas!.length > 1 && (
                <div className="mt-6">
                  <p className="mono-label text-graphite">{t.tambien}</p>
                  <ul className="mt-2 divide-y divide-hair border-y border-hair">
                    {causas!.slice(1).map((c) => (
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
          <FormularioInteres lang={lang} producto={PRODUCTO} ruta={ruta} campos={campos} boton={t.boton} extra={extra} pago={precio ? { usd: precio } : undefined} />
        </div>
      </section>
    </>
  );
}
