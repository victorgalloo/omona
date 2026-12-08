'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import {
  FUENTES,
  GIROS,
  NO_HACER,
  PASOS,
  PREGUNTAS,
  RESPUESTAS,
  diagnosticar,
  llenar,
  pasosDe,
  situaciones,
  visible,
  type ClavePasos,
  type Lang,
  type Regla,
  type Reportable,
  type Respuestas,
  type Situacion,
} from '@/lib/resenaGoogle';
import { contarUso } from '@/lib/usoGoogleResena';

/**
 * Producto p-017 · revisión de una reseña de Google en el navegador (0 tokens, sin servidor) + solicitud del kit.
 * Las reglas y sus ligas salen de data/resena-google/reglas.json (las mismas que usa la entrega).
 * Solo se muestran las preguntas que `visible()` deja pasar; las que no se muestran no se mandan.
 * Al dar el primer resultado manda un «uso» a /api/interes (lib/usoGoogleResena.ts, una vez por carga);
 * ?prueba=1 no lo manda. Las secciones del medio llegan como children desde el servidor, para que el formulario #pedir
 * quede al final del pitch y aun así reciba las respuestas en `extra`. Molde: DiagnosticoResenaYelp.tsx (p-014), sin
 * calculadora.
 */

const PRODUCTO = 'p-017';

const TXT = {
  es: {
    elige: 'Elige una opción',
    ver: 'Ver mi resultado',
    categoria: 'Categoría',
    situacion: 'Antes de todo',
    reportar: '¿Se puede reportar?',
    reportable: {
      si: 'Sí: rompe una regla clara.',
      con_evidencia: 'Sí, si juntas la prueba: sin prueba casi nunca pasa.',
      no: 'No: no rompe una regla de Google.',
    } as Record<Reportable, string>,
    regla: 'Lo que dice Google',
    pagina: 'Página de Google',
    queHacer: 'Qué hacer',
    prueba: 'Prueba que conviene juntar',
    reporte: 'Texto del reporte (en inglés, para pegarlo en Google)',
    traduccion: 'Traducción',
    copiar: 'Copiar',
    copiado: 'Copiado ✓',
    duenos: 'Lo que reportan dueños, no regla de Google',
    pasos: 'Paso a paso',
    pasosTit: {
      reportar: 'Para reportarla',
      apelar: 'Para apelar (una sola vez, hasta 10 reseñas juntas)',
      extorsion: 'Para el formulario de extorsión de Google',
    } as Record<ClavePasos, string>,
    tambien: 'También revisa',
    respuesta: 'Respuesta pública',
    noHacer: 'Qué no hacer',
    aviso: 'Esto compara tus respuestas con las reglas publicadas de Google. Google decide si quita una reseña; esto no lo asegura.',
    pedirLiga: 'Pide tu kit ↓',
    pedirH: 'Pide tu kit — USD 49',
    pedirSub:
      'Con tus respuestas armamos tu expediente. Sin pago en esta página: te escribimos con la forma de pago y te pedimos la liga de cada reseña.',
    conDiag: 'Tus respuestas de la revisión viajan con tu solicitud.',
    sinDiag: 'Si haces la revisión de arriba primero, tus respuestas viajan con tu solicitud.',
    boton: 'Pedir mi kit',
    negocio: 'Nombre del negocio (como sale en Google)',
    problema: '¿Qué te pasa?',
    cuantas: '¿Cuántas reseñas?',
    cuantasOps: [
      { v: '1', l: '1' },
      { v: '2-5', l: 'De 2 a 5' },
      { v: '6-10', l: 'De 6 a 10' },
      { v: 'mas10', l: 'Más de 10 (el kit trae hasta 10, el tope de una apelación)' },
    ],
    perfil: 'Liga de tu Perfil de Google (si la tienes a la mano)',
    giro: 'Tu giro',
    idioma: '¿En qué idioma quieres el kit?',
    idiomaOps: [
      { v: 'es', l: 'Español' },
      { v: 'en', l: 'Inglés' },
      { v: 'ambos', l: 'Los dos' },
    ],
  },
  en: {
    elige: 'Choose an option',
    ver: 'See my result',
    categoria: 'Category',
    situacion: 'First',
    reportar: 'Can it be reported?',
    reportable: {
      si: 'Yes: it breaks a clear rule.',
      con_evidencia: 'Yes, if you gather the proof: without proof it rarely works.',
      no: 'No: it does not break a Google rule.',
    } as Record<Reportable, string>,
    regla: 'What Google says',
    pagina: 'Google’s page',
    queHacer: 'What to do',
    prueba: 'Proof worth gathering',
    reporte: 'Report text (in English, to paste on Google)',
    traduccion: 'Translation',
    copiar: 'Copy',
    copiado: 'Copied ✓',
    duenos: 'What owners report, not a Google rule',
    pasos: 'Step by step',
    pasosTit: {
      reportar: 'To report it',
      apelar: 'To appeal (one time, up to 10 reviews together)',
      extorsion: 'For Google’s extortion form',
    } as Record<ClavePasos, string>,
    tambien: 'Also check',
    respuesta: 'Public reply',
    noHacer: 'What not to do',
    aviso: 'This compares your answers with Google’s published rules. Google decides whether a review comes down; this does not assure it.',
    pedirLiga: 'Get your kit ↓',
    pedirH: 'Get your kit — USD 49',
    pedirSub:
      'With your answers we build your file. No payment on this page: we email you the payment method and ask for the link to each review.',
    conDiag: 'Your answers from the check travel with your request.',
    sinDiag: 'If you run the check above first, your answers travel with your request.',
    boton: 'Get my kit',
    negocio: 'Business name (as it shows on Google)',
    problema: 'What is going on?',
    cuantas: 'How many reviews?',
    cuantasOps: [
      { v: '1', l: '1' },
      { v: '2-5', l: '2 to 5' },
      { v: '6-10', l: '6 to 10' },
      { v: 'mas10', l: 'More than 10 (the kit covers up to 10, the limit of one appeal)' },
    ],
    perfil: 'Link to your Google Business Profile (if you have it handy)',
    giro: 'Your type of business',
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
const preCls = 'whitespace-pre-wrap [overflow-wrap:anywhere] mt-1 text-base leading-[1.5] text-obsidian';

const INICIAL: Respuestas = Object.fromEntries(PREGUNTAS.map((p) => [p.id, '']));
const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function Fuente({ clave, children }: { clave: string; children: ReactNode }) {
  return (
    <a href={FUENTES[clave]} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
      {children}
    </a>
  );
}

function Copiar({ texto, lang }: { texto: string; lang: Lang }) {
  const t = TXT[lang];
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="liga text-base"
      onClick={() => {
        navigator.clipboard
          ?.writeText(texto)
          .then(() => setOk(true))
          .catch(() => {});
      }}
    >
      {ok ? t.copiado : t.copiar}
    </button>
  );
}

export function DiagnosticoResenaGoogle({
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
  const [causas, setCausas] = useState<Regla[] | null>(null);
  const [sits, setSits] = useState<Situacion[]>([]);
  // Respuestas visibles del último resultado (las que viajan con la solicitud) y su categoría.
  const [hecho, setHecho] = useState<{ r: Respuestas; categoria: string } | null>(null);
  const resultado = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (causas && resultado.current) resultado.current.focus();
  }, [causas]);

  const visibles = PREGUNTAS.filter((p) => visible(p, resp));

  function ver(e: React.FormEvent) {
    e.preventDefault();
    const r: Respuestas = Object.fromEntries(visibles.map((p) => [p.id, resp[p.id]]));
    if (Object.values(r).some((v) => !v)) return;
    const cs = diagnosticar(r);
    setCausas(cs);
    setSits(situaciones(r));
    setHecho({ r, categoria: cs[0].id });
    contarUso(ruta);
  }

  // Tope del Worker: 20 campos. Con revisión: 6 del formulario + hasta 7 respuestas (sin problema) + categoria
  // + correo + idioma_pagina = 16.
  const extra: Record<string, string> | undefined = hecho
    ? { ...Object.fromEntries(Object.entries(hecho.r).filter(([k]) => k !== 'problema')), categoria: hecho.categoria }
    : undefined;

  const problemaHecho = hecho?.r.problema;
  const campos = useMemo<Campo[]>(() => {
    const pp = PREGUNTAS.find((x) => x.id === 'problema');
    let ops = (pp?.opciones || []).map(([v, les, len]) => ({ v, l: es ? les : len }));
    // Prellenado con la respuesta de la revisión: la opción elegida va primero (el select toma la primera).
    if (problemaHecho) ops = [...ops.filter((o) => o.v === problemaHecho), ...ops.filter((o) => o.v !== problemaHecho)];
    return [
      { name: 'negocio', label: t.negocio, tipo: 'texto', placeholder: 'Salón Bella Rosa', requerido: true },
      { name: 'problema', label: t.problema, tipo: 'opcion', requerido: true, opciones: ops },
      { name: 'cuantas', label: t.cuantas, tipo: 'opcion', requerido: true, opciones: t.cuantasOps },
      { name: 'perfil', label: t.perfil, tipo: 'texto', placeholder: 'https://maps.google.com/…' },
      {
        name: 'giro',
        label: t.giro,
        tipo: 'opcion',
        requerido: true,
        opciones: Object.entries(GIROS).map(([v, g]) => ({ v, l: mayuscula(es ? g.es : g.en) })),
      },
      { name: 'idioma', label: t.idioma, tipo: 'opcion', opciones: t.idiomaOps },
    ];
  }, [es, t, problemaHecho]);

  const principal = causas?.[0];
  const pasos = principal && hecho ? pasosDe(principal, hecho.r) : [];
  const plantillaRespuesta = principal ? RESPUESTAS[principal.respuesta] : null;

  return (
    <>
      <section id="diagnostico" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="diagnostico-h">
        <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
          <h2 id="diagnostico-h" className={h2Cls}>
            {titulo}
          </h2>
          <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{sub}</p>

          <form onSubmit={ver} className="grid gap-4 border-y border-hair bg-white px-4 py-5 sm:grid-cols-2 sm:px-5">
            {visibles.map((p) => (
              <label key={p.id} className="block text-base font-medium text-obsidian">
                {es ? p.es : p.en}
                <select
                  name={p.id}
                  required
                  value={resp[p.id]}
                  onChange={(e) => {
                    setResp((x) => ({ ...x, [p.id]: e.target.value }));
                    setCausas(null);
                  }}
                  className={selCls}
                >
                  <option value="" disabled>
                    {t.elige}
                  </option>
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
            </div>
          </form>

          {principal && (
            <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8" data-categoria={principal.id} data-reportable={principal.reportable}>
              {sits.length > 0 && (
                <div className="mb-6">
                  <p className="mono-label text-graphite">{t.situacion}</p>
                  <ul className="mt-2 divide-y divide-hair border-y border-hair">
                    {sits.map((s) => (
                      <li key={s.id} className="py-4 text-base leading-[1.55]" data-situacion={s.id}>
                        <p className="text-body font-semibold text-obsidian">{es ? s.causa_es : s.causa_en}</p>
                        <p className="mt-1 text-charcoal">{es ? s.regla_es : s.regla_en}</p>
                        <p className="mt-1">
                          <Fuente clave={s.fuente}>{t.pagina} ↗</Fuente>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* La categoría es el resultado principal: va en la tarjeta de cifra. */}
              <div className="bloque-cifra">
                <p className="mono-label">{t.categoria}</p>
                <p className="mt-2 text-sub font-semibold">{es ? principal.categoria_es : principal.categoria_en}</p>
                <p className="mt-2 text-base leading-[1.55]">{es ? principal.causa_es : principal.causa_en}</p>
                <dl className="mt-4 grid gap-3 text-base leading-[1.55]">
                  <div>
                    <dt className="font-semibold">{t.reportar}</dt>
                    <dd>{t.reportable[principal.reportable]}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">{t.regla}</dt>
                    <dd>{es ? principal.regla_es : principal.regla_en}</dd>
                    <dd className="mt-1">
                      <Fuente clave={principal.fuente}>
                        {t.pagina}: {es ? principal.seccion_es : principal.seccion_en} ↗
                      </Fuente>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold">{t.queHacer}</dt>
                    <dd>{es ? principal.que_hacer_es : principal.que_hacer_en}</dd>
                  </div>
                  {(es ? principal.evidencia_es : principal.evidencia_en).length > 0 && (
                    <div>
                      <dt className="font-semibold">{t.prueba}</dt>
                      <dd>
                        <ul>
                          {(es ? principal.evidencia_es : principal.evidencia_en).map((x) => (
                            <li key={x} className="grid grid-cols-[1.5rem_minmax(0,1fr)] py-1">
                              <span aria-hidden className="tabular-nums">
                                ☐
                              </span>
                              <span>{x}</span>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                  {principal.duenos && (
                    <div>
                      <dt className="mono-label text-stone">{t.duenos}</dt>
                      <dd>
                        {principal.duenos[lang]} <Fuente clave={principal.duenos.fuente}>↗</Fuente>
                      </dd>
                    </div>
                  )}
                  {principal.reporte_en && (
                    <div>
                      <dt className="font-semibold">{t.reporte}</dt>
                      <dd>
                        <pre data-reporte="en" className={preCls}>{llenar(principal.reporte_en, {}, 'en')}</pre>
                        <p className="mt-1">
                          <Copiar texto={llenar(principal.reporte_en, {}, 'en')} lang={lang} />
                        </p>
                      </dd>
                      {es && principal.reporte_es && (
                        <>
                          <dt className="mt-3 font-semibold">{t.traduccion}</dt>
                          <dd>
                            <pre className={preCls}>{llenar(principal.reporte_es, {}, 'es')}</pre>
                          </dd>
                        </>
                      )}
                    </div>
                  )}
                  {pasos.map((k) => (
                    <div key={k} data-pasos={k}>
                      <dt className="font-semibold">
                        {t.pasos} · {t.pasosTit[k]}
                      </dt>
                      <dd>
                        <ol>
                          {PASOS[k][lang].map((x, i) => (
                            <li key={x} className="grid grid-cols-[1.5rem_minmax(0,1fr)] py-1">
                              <span className="tabular-nums">{i + 1}.</span>
                              <span>{x}</span>
                            </li>
                          ))}
                        </ol>
                      </dd>
                      <dd className="mt-1">
                        <Fuente clave={PASOS[k].fuente}>{t.pagina} ↗</Fuente>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {causas!.length > 1 && (
                <div className="mt-6">
                  <p className="mono-label text-graphite">{t.tambien}</p>
                  <ul className="mt-2 divide-y divide-hair border-y border-hair">
                    {causas!.slice(1).map((c) => (
                      <li key={c.id} className="py-3 text-base leading-[1.5] text-obsidian" data-categoria-tambien={c.id}>
                        {es ? c.categoria_es : c.categoria_en}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {plantillaRespuesta && (
                <div className="mt-6">
                  <p className="mono-label text-graphite">{t.respuesta}</p>
                  <pre className={`${preCls} border-y border-hair py-3`}>{llenar(plantillaRespuesta[lang], {}, lang)}</pre>
                  <p className="mt-1">
                    <Copiar texto={llenar(plantillaRespuesta[lang], {}, lang)} lang={lang} />
                  </p>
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
                      {es ? n.es : n.en} <Fuente clave={n.fuente}>↗</Fuente>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-base leading-[1.5] text-stone">{t.aviso}</p>
              <p className="mt-2">
                <a href="#pedir" className="liga text-base">
                  {t.pedirLiga}
                </a>
              </p>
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
