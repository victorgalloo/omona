'use client';

import { useEffect, useRef, useState } from 'react';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import {
  DOCUMENTOS,
  FUENTES,
  NO_HACER,
  PREGUNTAS,
  YA_RECHAZADA,
  diagnosticar,
  type Lang,
  type Regla,
  type Respuestas,
} from '@/lib/perfilSuspendido';

/**
 * Producto p-003 · diagnóstico guiado en el navegador (0 tokens, sin servidor) + solicitud del expediente.
 * Las reglas y sus citas salen de data/perfil-suspendido/reglas.json (las mismas que usa la entrega).
 * Al dar el primer resultado manda un «uso» a /api/interes (sin datos personales); ?prueba=1 no lo manda.
 */

const PRODUCTO = 'p-003';

const TXT = {
  es: {
    ver: 'Ver mi diagnóstico',
    docs: 'Marca todos los que tengas.',
    probable: 'Causa probable',
    tambien: 'También revisa',
    regla: 'Lo que dice Google',
    corregir: 'Qué corregir antes de apelar',
    fuente: 'Página oficial de Google',
    evidencia: 'Evidencia para tu apelación',
    tienes: 'la tienes',
    falta: 'te falta',
    noHacer: 'Qué no hacer mientras esperas',
    aviso: 'Este diagnóstico lee tus respuestas contra las pautas publicadas de Google. Google decide la reinstalación; esto no la asegura.',
    pedirH: 'Pedir mi expediente — USD 99',
    pedirSub:
      'Con tus respuestas armamos tu carta de apelación en español e inglés, la lista de evidencias para tu causa y la revisión de nombre, categoría y zona. Sin pago en esta página: te escribimos con la forma de pago.',
    conDiag: 'Tus respuestas del diagnóstico viajan con tu solicitud.',
    sinDiag: 'Si haces el diagnóstico de arriba primero, tus respuestas viajan con tu solicitud.',
    boton: 'Pedir mi expediente',
    campos: [
      { name: 'negocio', label: 'Nombre del negocio (como en tu letrero)', tipo: 'texto', placeholder: 'Plomería Rivera', requerido: true },
      {
        name: 'oficio',
        label: 'Giro',
        tipo: 'opcion',
        opciones: [
          { v: 'plomeria', l: 'Plomería' },
          { v: 'hvac', l: 'Aire acondicionado y calefacción (HVAC)' },
          { v: 'roofing', l: 'Techos (roofing)' },
          { v: 'gruas', l: 'Grúas' },
          { v: 'cerrajeria', l: 'Cerrajería' },
          { v: 'limpieza', l: 'Limpieza' },
          { v: 'otro', l: 'Otro' },
        ],
      },
      { name: 'ciudad', label: 'Ciudad y estado', tipo: 'texto', placeholder: 'Houston, TX' },
    ] as Campo[],
  },
  en: {
    ver: 'See my diagnosis',
    docs: 'Tick every one you have.',
    probable: 'Probable cause',
    tambien: 'Also check',
    regla: 'What Google says',
    corregir: 'What to fix before you appeal',
    fuente: 'Official Google page',
    evidencia: 'Evidence for your appeal',
    tienes: 'you have it',
    falta: 'missing',
    noHacer: 'What not to do while you wait',
    aviso: 'This diagnosis reads your answers against Google’s published guidelines. Google decides on reinstatement; this does not assure it.',
    pedirH: 'Request my appeal kit — USD 99',
    pedirSub:
      'With your answers we build your appeal letter in English and Spanish, the evidence list for your cause and the review of name, category and service area. No payment on this page: we email you the payment method.',
    conDiag: 'Your diagnosis answers travel with your request.',
    sinDiag: 'If you run the diagnosis above first, your answers travel with your request.',
    boton: 'Request my appeal kit',
    campos: [
      { name: 'negocio', label: 'Business name (as on your signage)', tipo: 'texto', placeholder: 'Rivera Plumbing', requerido: true },
      {
        name: 'oficio',
        label: 'Industry',
        tipo: 'opcion',
        opciones: [
          { v: 'plomeria', l: 'Plumbing' },
          { v: 'hvac', l: 'HVAC' },
          { v: 'roofing', l: 'Roofing' },
          { v: 'gruas', l: 'Towing' },
          { v: 'cerrajeria', l: 'Locksmith' },
          { v: 'limpieza', l: 'Cleaning' },
          { v: 'otro', l: 'Other' },
        ],
      },
      { name: 'ciudad', label: 'City and state', tipo: 'texto', placeholder: 'Houston, TX' },
    ] as Campo[],
  },
};

const ligaCls = 'text-obsidian underline decoration-hair underline-offset-4 hover:decoration-obsidian';
const selCls =
  'mt-1.5 h-11 w-full border border-hair bg-white px-3 text-[15px] text-obsidian focus:border-obsidian focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/30';

const INICIAL: Respuestas = Object.fromEntries(PREGUNTAS.map((p) => [p.id, p.opciones[0][0]]));

function Cita({ r, lang }: { r: Regla; lang: Lang }) {
  const t = TXT[lang];
  return (
    <a href={`${FUENTES[r.fuente]}?hl=${lang}`} className={`${ligaCls} text-[13px]`} rel="noopener" target="_blank">
      {t.fuente}: {lang === 'es' ? r.seccion_es : r.seccion_en} ↗
    </a>
  );
}

export function DiagnosticoPerfilSuspendido({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const es = lang === 'es';
  const [resp, setResp] = useState<Respuestas>(INICIAL);
  const [docs, setDocs] = useState<string[]>([]);
  const [causas, setCausas] = useState<Regla[] | null>(null);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (causas && resultado.current) resultado.current.focus();
  }, [causas]);

  function ver(e: React.FormEvent) {
    e.preventDefault();
    const r = { ...resp, docs: docs.join(',') };
    setCausas(diagnosticar(r));
    if (!usoEnviado.current && !new URLSearchParams(window.location.search).has('prueba')) {
      usoEnviado.current = true;
      fetch('/api/interes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
      }).catch(() => {});
    }
  }

  const extra: Record<string, string> | undefined = causas
    ? { ...resp, docs: docs.join(',') || 'ninguno', causas: causas.map((c) => c.id).join(',') }
    : undefined;
  const principal = causas?.[0];
  const necesarias = principal ? Array.from(new Set(causas!.flatMap((c) => c.evidencia))) : [];

  return (
    <>
      <form onSubmit={ver} className="grid gap-4 border-y border-obsidian bg-white px-4 py-5 sm:grid-cols-2 sm:px-5">
        {PREGUNTAS.map((p) => (
          <label key={p.id} className="block text-[13.5px] font-medium text-obsidian">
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
          <legend className="text-[13.5px] font-medium text-obsidian">
            {es ? DOCUMENTOS.es : DOCUMENTOS.en} <span className="font-normal text-stone">{t.docs}</span>
          </legend>
          <div className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {DOCUMENTOS.opciones.map(([v, les, len]) => (
              <label key={v} className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-charcoal">
                <input
                  type="checkbox"
                  checked={docs.includes(v)}
                  onChange={(e) => {
                    setDocs((d) => (e.target.checked ? [...d, v] : d.filter((x) => x !== v)));
                    setCausas(null);
                  }}
                  className="mt-1 h-4 w-4 accent-obsidian"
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
        <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8 outline-none focus-visible:ring-2 focus-visible:ring-obsidian/30">
          <div className="border-y border-obsidian py-5">
            <p className="mono-label text-graphite">{t.probable}</p>
            <p className="mt-2 text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-obsidian" data-causa={principal.id}>
              {es ? principal.causa_es : principal.causa_en}
            </p>
            <dl className="mt-4 grid gap-3 text-[14.5px] leading-[1.55]">
              <div>
                <dt className="font-medium text-obsidian">{t.regla}</dt>
                <dd className="text-charcoal">{es ? principal.regla_es : principal.regla_en}</dd>
                <dd className="mt-1">
                  <Cita r={principal} lang={lang} />
                </dd>
              </div>
              <div>
                <dt className="font-medium text-obsidian">{t.corregir}</dt>
                <dd className="text-charcoal">{es ? principal.corregir_es : principal.corregir_en}</dd>
              </div>
            </dl>
          </div>

          {causas!.length > 1 && (
            <div className="mt-6">
              <p className="mono-label text-graphite">{t.tambien}</p>
              <ul className="mt-2 divide-y divide-hair border-y border-hair">
                {causas!.slice(1).map((c) => (
                  <li key={c.id} className="py-3 text-[14px] leading-[1.5] text-charcoal" data-causa={c.id}>
                    <span className="font-medium text-obsidian">{es ? c.causa_es : c.causa_en}</span> {es ? c.corregir_es : c.corregir_en}{' '}
                    <Cita r={c} lang={lang} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div>
              <p className="mono-label text-graphite">{t.evidencia}</p>
              <ul className="mt-2 divide-y divide-hair border-y border-hair">
                {necesarias.map((v) => {
                  const o = DOCUMENTOS.opciones.find((x) => x[0] === v);
                  const la = docs.includes(v);
                  return (
                    <li key={v} className="flex justify-between gap-4 py-2.5 text-[14px] text-charcoal">
                      <span>{o ? (es ? o[1] : o[2]) : v}</span>
                      <span className={`mono-label shrink-0 ${la ? 'text-obsidian' : 'text-stone'}`}>{la ? `✓ ${t.tienes}` : `× ${t.falta}`}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <p className="mono-label text-graphite">{t.noHacer}</p>
              <ul className="mt-2 divide-y divide-hair border-y border-hair">
                {NO_HACER.map((n) => (
                  <li key={n.es} className="py-2.5 text-[14px] leading-[1.5] text-charcoal">
                    <span aria-hidden className="mr-2 font-mono text-ash">
                      –
                    </span>
                    {es ? n.es : n.en}{' '}
                    <a href={`${FUENTES[n.fuente]}?hl=${lang}`} className={`${ligaCls} text-[13px]`} rel="noopener" target="_blank">
                      ↗
                    </a>
                  </li>
                ))}
                {resp.apelaciones !== '0' && (
                  <li className="py-2.5 text-[14px] leading-[1.5] text-charcoal">
                    <span aria-hidden className="mr-2 font-mono text-ash">
                      –
                    </span>
                    {es ? YA_RECHAZADA.es : YA_RECHAZADA.en}{' '}
                    <a href={FUENTES[YA_RECHAZADA.fuente]} className={`${ligaCls} text-[13px]`} rel="noopener" target="_blank">
                      ↗
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
          <p className="mt-4 text-[13px] leading-[1.5] text-stone">{t.aviso}</p>
        </div>
      )}

      <section id="pedir" className="scroll-mt-20 pt-12" aria-labelledby="pedir-h">
        <h2 id="pedir-h" className="text-[24px] font-semibold leading-[1.2] tracking-[-0.03em] text-obsidian">
          {t.pedirH}
        </h2>
        <p className="mt-2 max-w-[72ch] text-[14.5px] text-charcoal">{t.pedirSub}</p>
        <p className="mt-1 mb-6 text-[13px] text-stone">{causas ? t.conDiag : t.sinDiag}</p>
        <FormularioInteres lang={lang} producto={PRODUCTO} ruta={ruta} campos={t.campos} boton={t.boton} extra={extra} />
      </section>
    </>
  );
}
