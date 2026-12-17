'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { PlanSemanas, TarjetaPieza } from '@/components/site/PiezasMarketing';
import { EN_PATH, ES_PATH, PRODUCTO, T, type Lang } from '@/components/site/planMarketingTextos';
import {
  EXCLUIDO,
  GIROS,
  REDES,
  armarPlan,
  completar,
  elegirGiro,
  giroDe,
  primerasPiezas,
  type DatosNegocio,
  type Extra,
  type Pieza,
} from '@/lib/planMarketing';

/**
 * p-023 «Agente de marketing y contenido» · «Pon tu sitio»: POST /api/investigar (el MISMO lector del investigador de la
 * portada, que ya devuelve `datos`) y con eso, en el navegador, el plan de 4 semanas y las 3 piezas con
 * lib/planMarketing.ts + data/plan-marketing/reglas.json (0 tokens). Lo que el dueño escribe gana sobre lo leído.
 * «Uso»: un POST /api/interes por cada «Ver mi plan» que sale bien («Rehacer» no cuenta); ?prueba=1 no lo manda.
 * El resumen (giro y servicios leídos) vive en un almacén del módulo y FormularioPlanMarketing lo manda en `extra`.
 * Molde: PreparadorAnuncios.tsx (p-022) y GeneradorCobranza.tsx (p-009).
 */

function contarUso(ruta: string): void {
  if (typeof window === 'undefined' || new URLSearchParams(window.location.search).has('prueba')) return;
  fetch('/api/interes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
  }).catch(() => {});
}

// ── resumen compartido con el formulario ──
type Resumen = { giro_leido: string; servicios_leidos: string };
let resumen: Resumen | null = null;
const oyentes = new Set<() => void>();
function ponerResumen(r: Resumen | null) {
  resumen = r;
  oyentes.forEach((f) => f());
}
function suscribir(f: () => void) {
  oyentes.add(f);
  return () => {
    oyentes.delete(f);
  };
}

/** Hoy en el navegador, AAAA-MM-DD (hora local). */
function hoyLocal(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

/** SVG en pantalla → PNG 1080×1080 descargado. */
function bajarPng(svgId: string, nombre: string) {
  const svg = document.getElementById(svgId);
  if (!svg) return;
  const xml = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1080;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 1080, 1080);
    ctx.drawImage(img, 0, 0, 1080, 1080);
    URL.revokeObjectURL(url);
    c.toBlob((b) => {
      if (!b) return;
      const u = URL.createObjectURL(b);
      const a = document.createElement('a');
      a.href = u;
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    }, 'image/png');
  };
  img.src = url;
}

const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'pieza';

type Respuesta = { ok: boolean; error?: string; dominio?: string; datos?: DatosNegocio };

function BotonCopiar({ texto, label, listo }: { texto: string; label: string; listo: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={async () => {
        if (await copiar(texto)) {
          setOk(true);
          setTimeout(() => setOk(false), 2000);
        }
      }}
    >
      {ok ? `✓ ${listo}` : label}
    </button>
  );
}

import { Pausa } from './Pausa';

export function GeneradorPlanMarketing(props: Parameters<typeof GeneradorPlanMarketingActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} />;
  return <GeneradorPlanMarketingActivo {...props} />;
}

function GeneradorPlanMarketingActivo({ lang }: { lang: Lang }) {
  const t = T[lang];
  const g = t.gen;
  const ruta = lang === 'en' ? EN_PATH : ES_PATH;
  const [dominio, setDominio] = useState('');
  const [leyendo, setLeyendo] = useState(false);
  const [error, setError] = useState('');
  const [base, setBase] = useState<{ datos: DatosNegocio; dominio: string; desde: string } | null>(null);
  const [aplicado, setAplicado] = useState<Extra>({});
  // Lo que el dueño va escribiendo (se aplica con «Rehacer mis piezas»).
  const [fNombre, setFNombre] = useState('');
  const [fGiro, setFGiro] = useState('');
  const [fServicios, setFServicios] = useState('');
  const [fCiudad, setFCiudad] = useState('');
  const [fRedes, setFRedes] = useState<string[]>([]);
  const caja = useRef<HTMLDivElement>(null);

  const datos = useMemo(() => (base ? completar(base.datos, aplicado) : null), [base, aplicado]);
  const eleccion = useMemo(() => (datos ? elegirGiro(datos) : null), [datos]);
  const plan = useMemo(() => (datos && eleccion && !eleccion.excluido ? armarPlan(datos, eleccion.giro, base!.desde, lang) : null), [datos, eleccion, base, lang]);
  const piezas = useMemo(() => (datos && eleccion && !eleccion.excluido ? primerasPiezas(datos, eleccion.giro, base!.desde, lang) : null), [datos, eleccion, base, lang]);

  useEffect(() => {
    if (!base || !eleccion) return;
    if (eleccion.excluido) return ponerResumen(null);
    ponerResumen({ giro_leido: eleccion.giro, servicios_leidos: base.datos.servicios.join(' | ').slice(0, 600) });
  }, [base, eleccion]);

  useEffect(() => {
    if (base && caja.current) caja.current.focus();
  }, [base]);

  async function ver(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLeyendo(true);
    try {
      const r = await fetch('/api/investigar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dominio, lang }),
      });
      const j = (await r.json().catch(() => ({ ok: false }))) as Respuesta;
      if (!j.ok || !j.datos) {
        setBase(null);
        ponerResumen(null);
        setError(j.error || g.errorRed);
      } else {
        const d = j.datos;
        setBase({ datos: d, dominio: j.dominio || dominio, desde: hoyLocal() });
        setAplicado({});
        setFNombre('');
        setFGiro(elegirGiro(d).giro);
        setFServicios('');
        setFCiudad('');
        setFRedes(d.redes.filter((x) => REDES.includes(x)));
        contarUso(ruta);
      }
    } catch {
      setError(g.errorRed);
    }
    setLeyendo(false);
  }

  function rehacer() {
    setAplicado({
      nombre: fNombre,
      giro: fGiro,
      servicios: fServicios.split('\n').slice(0, 3),
      ciudad: fCiudad,
      redes: fRedes,
    });
  }

  const sitio = base ? `https://${base.dominio}/` : '';
  const pubs = piezas?.piezas.filter((p) => p.tipo === 'publicacion') || [];
  const correo = piezas?.piezas.find((p) => p.tipo === 'correo');
  const faltaCampo = new Set((plan?.faltan || []).map((f) => f.campo));

  function acciones(p: Pieza, i: number) {
    if (p.tipo === 'publicacion') {
      return (
        <>
          <button type="button" className="btn-fill" onClick={() => bajarPng(`pm-img-${i}`, `${slug(datos?.nombre || 'pieza')}-${i + 1}.png`)}>
            {g.descargar}
          </button>
          <BotonCopiar texto={p.texto} label={g.copiar} listo={g.copiado} />
        </>
      );
    }
    if (p.tipo === 'correo') return <BotonCopiar texto={`${g.asunto}: ${p.asunto}\n\n${p.texto}`} label={g.copiarCorreo} listo={g.copiado} />;
    return <BotonCopiar texto={`${p.titular}\n${p.texto}`} label={g.copiar} listo={g.copiado} />;
  }

  return (
    <div>
      <form onSubmit={ver} className="grid gap-4 border-y border-hair bg-white px-4 py-5 sm:px-5">
        <label className="block text-base font-semibold text-obsidian">
          {g.campo}
          <input
            name="dominio"
            value={dominio}
            onChange={(e) => setDominio(e.target.value)}
            placeholder={g.placeholder}
            inputMode="url"
            autoComplete="url"
            maxLength={200}
            required
            className={`${inCls} font-mono`}
          />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn-fill" disabled={leyendo}>
            {leyendo ? g.leyendo : g.ver}
          </button>
          {leyendo && (
            <p role="status" className="text-base text-obsidian">
              {g.leyendo}
            </p>
          )}
        </div>
        {error && <p className="border-l-2 border-obsidian pl-3 text-base text-obsidian">× {error}</p>}
      </form>

      {base && datos && eleccion && (
        <div ref={caja} tabIndex={-1} aria-live="polite" className="mt-8 grid gap-8 outline-none" data-resultado="" data-giro={eleccion.excluido ? 'excluido' : eleccion.giro}>
          {eleccion.excluido ? (
            <p className="text-body font-semibold text-obsidian" data-excluido="">
              {EXCLUIDO[lang]}
            </p>
          ) : (
            <>
              {/* Esto vi en tu sitio */}
              <section className="grid gap-3">
                <h3 className="text-sub font-semibold text-obsidian">{g.viH}</h3>
                <dl className="divide-y divide-hair border-y border-hair">
                  {(
                    [
                      ['nombre', datos.nombre],
                      ['giro', eleccion.giro === 'otro' ? null : giroDe(eleccion.giro)[lang]],
                      ['servicios', datos.servicios.length ? datos.servicios.join(' · ') : null],
                      ['ciudad', datos.ciudad],
                      ['redes', datos.redes.filter((x) => REDES.includes(x)).join(' · ') || null],
                      ['whatsapp', /^\+\d{8,15}$/.test(datos.whatsapp || '') ? g.whatsappSi : null],
                    ] as [keyof typeof g.filas, string | null][]
                  ).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-x-4 py-2.5 text-base leading-[1.5]" data-falta={v ? undefined : k}>
                      <dt className="font-semibold text-obsidian">{g.filas[k]}</dt>
                      <dd className={v ? 'text-obsidian' : 'text-charcoal'}>{v || g.noVi[k]}</dd>
                    </div>
                  ))}
                </dl>
                {plan && plan.faltan.length > 0 && (
                  <>
                    <p className="mono-label mt-2 text-graphite">{g.faltanH}</p>
                    <ul className="grid gap-1">
                      {plan.faltan.map((f) => (
                        <li key={f.campo} className="text-base leading-[1.5] text-obsidian" data-falta={f.campo}>
                          {f.texto}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>

              {/* Completar */}
              <section className="grid gap-4 border-y border-hair bg-white px-4 py-5 sm:px-5">
                <div>
                  <h3 className="text-sub font-semibold text-obsidian">{g.completarH}</h3>
                  <p className="mt-1 text-base text-charcoal">{g.completarNota}</p>
                </div>
                {faltaCampo.has('nombre') && (
                  <label className="block text-base font-semibold text-obsidian">
                    {g.campos.nombre}
                    <input value={fNombre} onChange={(e) => setFNombre(e.target.value)} maxLength={80} className={inCls} />
                  </label>
                )}
                <label className="block text-base font-semibold text-obsidian">
                  {g.campos.giro}
                  <select value={fGiro} onChange={(e) => setFGiro(e.target.value)} className={inCls}>
                    {GIROS.map((x) => (
                      <option key={x.id} value={x.id}>
                        {x[lang]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-base font-semibold text-obsidian">
                  {g.campos.servicios}
                  <textarea
                    value={fServicios}
                    onChange={(e) => setFServicios(e.target.value)}
                    rows={3}
                    maxLength={200}
                    placeholder={datos.servicios.slice(0, 3).join('\n')}
                    className={`${inCls} py-3`}
                  />
                </label>
                <label className="block text-base font-semibold text-obsidian">
                  {g.campos.ciudad}
                  <input value={fCiudad} onChange={(e) => setFCiudad(e.target.value)} maxLength={60} placeholder={datos.ciudad || ''} className={inCls} />
                </label>
                <fieldset>
                  <legend className="text-base font-semibold text-obsidian">{g.campos.redes}</legend>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                    {REDES.map((r) => (
                      <label key={r} className="flex items-center gap-2 text-base text-obsidian">
                        <input
                          type="checkbox"
                          checked={fRedes.includes(r)}
                          onChange={(e) => setFRedes((xs) => (e.target.checked ? [...xs, r] : xs.filter((x) => x !== r)))}
                          className="h-4 w-4 accent-obsidian"
                        />
                        {r}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <button type="button" className="btn-ghost" onClick={rehacer}>
                    {g.rehacer}
                  </button>
                </div>
              </section>

              {/* Plan de 4 semanas */}
              {plan && (
                <section className="grid gap-4">
                  <h3 className="text-sub font-semibold text-obsidian">{g.planH}</h3>
                  <PlanSemanas plan={plan} lang={lang} />
                </section>
              )}

              {/* Las 3 piezas */}
              {piezas && (piezas.piezas.length > 0 || piezas.nota) && (
                <section className="grid gap-4">
                  <h3 className="text-sub font-semibold text-obsidian">{g.piezasH}</h3>
                  {pubs.map((p, i) => (
                    <TarjetaPieza key={`p-${i}`} pieza={p} negocio={datos.nombre || ''} ciudad={datos.ciudad} lang={lang} imagenId={`pm-img-${i}`} acciones={acciones(p, i)} />
                  ))}
                  {correo && <TarjetaPieza pieza={correo} negocio={datos.nombre || ''} ciudad={datos.ciudad} lang={lang} acciones={acciones(correo, 9)} />}
                  {piezas.nota && <TarjetaPieza pieza={piezas.nota} negocio={datos.nombre || ''} ciudad={datos.ciudad} lang={lang} acciones={acciones(piezas.nota, 10)} />}
                </section>
              )}

              {/* Ejemplo de cómo publicará él */}
              {pubs.length > 0 && (
                <section className="grid gap-3">
                  <h3 className="text-sub font-semibold text-obsidian">{g.compartirH}</h3>
                  <p className="text-base text-charcoal">{g.compartirNota}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(sitio)}`}
                      target="_blank"
                      rel="noopener"
                      className="btn-ghost"
                    >
                      {g.facebook}
                    </a>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={async () => {
                        await copiar(pubs[0].texto);
                        window.open('https://www.instagram.com/', '_blank', 'noopener');
                      }}
                    >
                      {g.instagram}
                    </button>
                  </div>
                </section>
              )}

              <p className="text-base">
                <a href="#pedir" className="liga">
                  {g.pedirLiga} →
                </a>
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/** Solicitud del agente (#pedir). Si la herramienta ya leyó un sitio, giro y servicios leídos viajan en `extra`. */
export function FormularioPlanMarketing({ lang }: { lang: Lang }) {
  const t = T[lang];
  const c = t.campos;
  const r = useSyncExternalStore(suscribir, () => resumen, () => null);
  // Tope del Worker: 20 campos. 5 del formulario + 2 del resumen + correo + idioma_pagina = 9.
  const campos = useMemo<Campo[]>(
    () => [
      { name: 'negocio', label: c.negocio, tipo: 'texto', requerido: true },
      { name: 'giro', label: c.giro, tipo: 'opcion', opciones: GIROS.map((x) => ({ v: x.id, l: x[lang] })) },
      { name: 'ciudad', label: c.ciudad, tipo: 'texto' },
      { name: 'web', label: c.web, tipo: 'texto' },
      { name: 'redes', label: c.redes, tipo: 'texto' },
    ],
    [c, lang],
  );
  return (
    <FormularioInteres
      lang={lang}
      producto={PRODUCTO}
      ruta={lang === 'en' ? EN_PATH : ES_PATH}
      campos={campos}
      boton={t.boton}
      extra={r || undefined}
    />
  );
}