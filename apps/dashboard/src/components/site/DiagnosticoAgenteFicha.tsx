'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { PREGUNTAS_FICHA, diagnosticarFicha, type Accion, type Banda, type Lang, type Respuestas } from '@/lib/agenteFicha';
import { conLigaPlanes } from '@/components/site/incluidoPlanes';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-006 · diagnóstico gratis de la ficha de Google en el navegador (0 tokens, sin servidor) + solicitud.
 * Reglas y citas: data/agente-ficha/reglas.json (las mismas que usa agente.py al dar de alta al cliente).
 * Al dar el primer puntaje manda un «uso» a /api/interes (sin datos personales); ?prueba=1 no lo manda.
 * `children` son las secciones de la página (servidor) que van entre el diagnóstico y la solicitud: así las
 * respuestas del diagnóstico llegan al formulario de abajo sin volver la página entera un componente de cliente.
 */

const PRODUCTO = 'p-006';

const GIROS_ES = [
  ['plomeria', 'Plomería'],
  ['hvac', 'Aire acondicionado y calefacción (HVAC)'],
  ['techos', 'Techos (roofing)'],
  ['electricidad', 'Electricidad'],
  ['limpieza', 'Limpieza'],
  ['jardineria', 'Jardinería'],
  ['restaurante', 'Restaurante'],
  ['clinica', 'Clínica o consultorio'],
  ['taller', 'Taller mecánico'],
  ['salon', 'Salón de belleza'],
  ['otro', 'Otro'],
];
const GIROS_EN = ['Plumbing', 'HVAC', 'Roofing', 'Electrical', 'Cleaning', 'Landscaping', 'Restaurant', 'Clinic or practice', 'Auto repair', 'Salon', 'Other'];

const TXT = {
  es: {
    ver: 'Ver mi puntaje',
    puntaje: 'Tu ficha hoy',
    semana: 'Lo que haría el agente la primera semana',
    nada: 'Nada urgente: el agente arranca directo con la publicación semanal y las reseñas.',
    escala: 'Para darle tamaño: de cada 100 negocios con Perfil de Google, 35 lo mantienen activo (BrightLocal, 1,002 dueños, 2026).',
    aviso: 'El puntaje lee tus respuestas contra las páginas de ayuda de Google. No mide tu posición en Maps ni la promete.',
    pedirLiga: 'Pedir mi agente →',
    pedirH: 'Pedir mi agente',
    pedirSub: `${INCLUIDO_PLANES.es}. Aquí no pagas nada. Te escribimos desde victor@omona.tech con cómo pagar y los pasos para darnos acceso. Del resto nos encargamos: sabemos de ventas, no solo de tecnología. Cupo: 5 fichas en el primer grupo.`,
    conDiag: 'Tus respuestas del diagnóstico viajan con tu solicitud.',
    sinDiag: 'Si haces el diagnóstico de arriba primero, tus respuestas viajan con tu solicitud.',
    boton: 'Pedir mi agente',
    casilla: 'Soy el dueño del negocio o tengo su autorización por escrito para pedir que administren su ficha de Google.',
    casillaError: 'Solo atendemos al dueño del negocio o a quien tiene su autorización: marca la casilla.',
    campos: [
      { name: 'negocio', label: 'Nombre del negocio (como en tu ficha)', tipo: 'texto', placeholder: 'Jardines Morales', requerido: true },
      { name: 'ficha', label: 'Liga de tu ficha en Google Maps', tipo: 'texto', placeholder: 'https://maps.app.goo.gl/…', mono: true },
      { name: 'giro', label: 'Giro', tipo: 'opcion', opciones: GIROS_ES.map(([v, l]) => ({ v, l })) },
      { name: 'ciudad', label: 'Ciudad y estado o país', tipo: 'texto', placeholder: 'San Antonio, TX · Monterrey, NL' },
      {
        name: 'idiomas',
        label: 'Idiomas en que atiendes',
        tipo: 'opcion',
        opciones: [
          { v: 'es_en', l: 'Español e inglés' },
          { v: 'es', l: 'Solo español' },
          { v: 'en', l: 'Solo inglés' },
        ],
      },
      { name: 'whatsapp', label: 'WhatsApp del negocio', tipo: 'texto', placeholder: '+1 210 000 0000' },
    ] as Campo[],
  },
  en: {
    ver: 'See my score',
    puntaje: 'Your profile today',
    semana: 'What the agent would do in week one',
    nada: 'Nothing urgent: the agent starts straight with the weekly post and the reviews.',
    escala: 'For scale: out of every 100 businesses with a Google Business Profile, 35 keep it active (BrightLocal, 1,002 owners, 2026).',
    aviso: 'The score reads your answers against Google’s help pages. It does not measure or promise your position on Maps.',
    pedirLiga: 'Get my agent →',
    pedirH: 'Get my agent',
    pedirSub: `${INCLUIDO_PLANES.en}. You pay nothing on this page. We email you from victor@omona.tech with how to pay and the steps to add us as a manager. We handle the rest: selling is what we know best, not just the tech. Spots: 5 profiles in the first group.`,
    conDiag: 'Your diagnosis answers travel with your request.',
    sinDiag: 'If you run the diagnosis above first, your answers travel with your request.',
    boton: 'Get my agent',
    casilla: 'I am the business owner or have their written authorization to ask for their Google Business Profile to be managed.',
    casillaError: 'We only work with the business owner or someone with their authorization: tick the box.',
    campos: [
      { name: 'negocio', label: 'Business name (as on your profile)', tipo: 'texto', placeholder: 'Morales Landscaping', requerido: true },
      { name: 'ficha', label: 'Link to your profile on Google Maps', tipo: 'texto', placeholder: 'https://maps.app.goo.gl/…', mono: true },
      { name: 'giro', label: 'Industry', tipo: 'opcion', opciones: GIROS_ES.map(([v], i) => ({ v, l: GIROS_EN[i] })) },
      { name: 'ciudad', label: 'City and state or country', tipo: 'texto', placeholder: 'San Antonio, TX' },
      {
        name: 'idiomas',
        label: 'Languages you serve customers in',
        tipo: 'opcion',
        opciones: [
          { v: 'es_en', l: 'English and Spanish' },
          { v: 'en', l: 'English only' },
          { v: 'es', l: 'Spanish only' },
        ],
      },
      { name: 'whatsapp', label: 'Business WhatsApp', tipo: 'texto', placeholder: '+1 210 000 0000' },
    ] as Campo[],
  },
};

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const selCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

const INICIAL: Respuestas = Object.fromEntries(PREGUNTAS_FICHA.map((p) => [p.id, p.opciones[0][0]]));

export function DiagnosticoAgenteFicha({ lang, ruta, children }: { lang: Lang; ruta: string; children?: ReactNode }) {
  const t = TXT[lang];
  const es = lang === 'es';
  const [resp, setResp] = useState<Respuestas>(INICIAL);
  const [res, setRes] = useState<{ total: number; banda: Banda; acciones: Accion[] } | null>(null);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (res && resultado.current) resultado.current.focus();
  }, [res]);

  function ver(e: React.FormEvent) {
    e.preventDefault();
    setRes(diagnosticarFicha(resp, lang));
    if (!usoEnviado.current && !new URLSearchParams(window.location.search).has('prueba')) {
      usoEnviado.current = true;
      fetch('/api/interes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
      }).catch(() => {});
    }
  }

  // Tope del Worker: 20 campos. 10 respuestas + puntaje + 6 del formulario + autorizacion + idioma_pagina = 19.
  const extra: Record<string, string> | undefined = res ? { ...resp, puntaje: String(res.total) } : undefined;

  return (
    <>
      <form onSubmit={ver} className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6">
        {PREGUNTAS_FICHA.map((p) => (
          <label key={p.id} className="block text-base font-semibold text-grafito">
            {es ? p.es : p.en}
            <select
              name={p.id}
              value={resp[p.id]}
              onChange={(e) => {
                setResp((x) => ({ ...x, [p.id]: e.target.value }));
                setRes(null);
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
        <div className="sm:col-span-2">
          <button type="submit" className="btn-fill">
            {t.ver}
          </button>
        </div>
      </form>

      {res && (
        <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8 rounded-bloque">
          <div className="bloque-cifra flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <p className="mono-label w-full">{t.puntaje}</p>
            <p className="tabular-nums" data-puntaje={res.total} data-banda={res.banda.id}>
              <span className="text-titular font-semibold leading-none">{res.total}</span>
              <span className="ml-1 text-sub">/100</span>
            </p>
            <p className="text-sub font-semibold">{es ? res.banda.es : res.banda.en}</p>
            <p className="w-full max-w-[72ch] text-body leading-[1.5]">{es ? res.banda.lectura_es : res.banda.lectura_en}</p>
          </div>
          <p className="mono-label mt-6 text-graphite">{t.semana}</p>
          {res.acciones.length ? (
            <ol className="mt-2 divide-y divide-hair border-y border-hair">
              {res.acciones.map((a, i) => (
                <li key={a.id} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 py-3 text-base leading-[1.5]" data-accion={a.id}>
                  <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="text-charcoal">{a.texto}</span>{' '}
                    <a href={`${a.fuente}?hl=${lang}`} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
                      Google: {a.seccion} ↗
                    </a>
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-2 border-y border-hair py-3 text-body text-charcoal">{t.nada}</p>
          )}
          <p className="mt-4 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.escala}</p>
          <p className="mt-2 text-base leading-[1.5] text-stone">{t.aviso}</p>
          <p className="mt-4">
            <a href="#pedir" className="liga text-base">
              {t.pedirLiga}
            </a>
          </p>
        </div>
      )}

      {children}

      <section id="pedir" className="scroll-mt-20 pt-12" aria-labelledby="pedir-h">
        <h2 id="pedir-h" className={h2Cls}>
          {t.pedirH}
        </h2>
        <p className="mt-2 max-w-[72ch] text-base text-charcoal">{conLigaPlanes(t.pedirSub, ligaCls)}</p>
        <p className="mt-1 mb-6 text-base text-stone">{res ? t.conDiag : t.sinDiag}</p>
        <FormularioInteres
          lang={lang}
          producto={PRODUCTO}
          ruta={ruta}
          campos={t.campos}
          boton={t.boton}
          casilla={{ name: 'autorizacion', label: t.casilla, error: t.casillaError }}
          extra={extra}
        />
      </section>
    </>
  );
}
