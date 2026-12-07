'use client';

import { useEffect, useRef, useState } from 'react';
import { DEF, FUENTE_TASA, GIROS, OPCIONES, evaluar, hoyIso, type Datos, type Lang } from '@/lib/limpieza';

/**
 * Producto p-015 · herramienta gratis «¿Le entro o no?» / «Should I bid?» (0 tokens, sin servidor). Reglas:
 * data/agente-limpieza/reglas.json vía src/lib/limpieza.ts (la misma regla que la entrega en Python). El veredicto, la
 * cuenta, lo que falta y la propuesta en los dos idiomas se arman a la vista mientras el dueño llena los campos. Al
 * primer cambio (o al copiar, descargar o imprimir) manda un «uso» a /api/interes, una vez por carga y sin datos;
 * ?prueba=1 no lo manda. Mecanismo de copiar, .txt e impresión copiado de GeneradorContrato (p-011).
 */

const PRODUCTO = 'p-015';

type Clave = keyof Datos;
type Opc = 'fianza' | 'seguro' | 'salario' | 'registro';

const TXT = {
  es: {
    ejemplo: 'Los números ya escritos son de ejemplo. Cámbialos por los tuyos.',
    giro: 'Giro',
    negocio: 'Nombre de tu empresa',
    negocioPh: 'Limpieza Estrella',
    agencia: 'Quién compra',
    agenciaPh: 'National Park Service',
    titulo: 'Nombre de la licitación',
    tituloPh: 'Janitorial Services',
    pies: 'Pies cuadrados a limpiar',
    noches: 'Noches por semana',
    tasa: 'Pies cuadrados por hora por persona',
    tasaLiga: 'ejemplo público: 3,500 por hora',
    horas_visita: 'Horas de trabajo por visita, sumando a toda tu gente',
    visitas_mes: 'Visitas al mes',
    costo_hora: 'Lo que te cuesta una hora de trabajo, con impuestos y seguro (USD)',
    insumos: 'Insumos (% sobre la mano de obra)',
    margen: 'Margen (%)',
    personas: 'Cuántas personas puedes mandar',
    turno: 'Horas que trabajan por noche o por visita',
    cierre: 'Fecha límite',
    visita: 'Fecha de la visita obligatoria, si la piden',
    fianza: 'Fianza (bond)',
    fianzaNota: 'Una fianza es un seguro que respalda que vas a cumplir.',
    seguro: 'Seguro',
    salario: 'Salario prevaleciente',
    salarioNota: 'Es el pago mínimo por hora que fija el gobierno para ese trabajo.',
    registro: 'Registro como proveedor',
    err: {
      pies: 'Escribe los pies cuadrados a limpiar: un número entero entre 100 y 5,000,000.',
      noches: 'Las noches por semana van de 1 a 7.',
      tasa: 'Los pies cuadrados por hora por persona van de 500 a 20,000.',
      horas_visita: 'Escribe las horas por visita, por ejemplo 4 o 4.5 (hasta 24).',
      visitas_mes: 'Las visitas al mes van de 1 a 31.',
      costo_hora: 'Escribe lo que te cuesta una hora de trabajo, por ejemplo 22.50.',
      insumos: 'Los insumos van de 0 a 50 %.',
      margen: 'El margen va de 0 a 300 %.',
      personas: 'Las personas van de 1 a 200.',
      turno: 'Escribe las horas por noche o por visita, por ejemplo 4 o 4.5 (hasta 24).',
    } as Record<string, string>,
    errOtro: 'Revisa los números: hay uno que no se puede leer.',
    motivosH: 'Por qué',
    cuentaH: 'La cuenta',
    faltaH: 'Lo que te falta',
    propH: { es: 'Tu propuesta en español', en: 'Tu propuesta en inglés' } as Record<Lang, string>,
    copiar: 'Copiar',
    copiado: 'Copiado',
    descargar: 'Descargar .txt',
    imprimir: 'Imprimir / guardar en PDF',
    aviso: 'La propuesta y la cuenta son un punto de partida: el precio y lo que ofreces lo decides tú. No es asesoría legal ni de fianzas.',
    agente: 'Esto lo haces tú con un aviso. El agente revisa todos los de tu estado cada lunes: ',
    agenteLiga: 'ver qué te llega',
  },
  en: {
    ejemplo: 'The numbers already filled in are examples. Change them to yours.',
    giro: 'Trade',
    negocio: 'Your business name',
    negocioPh: 'Bright Star Cleaning',
    agencia: 'Who is buying',
    agenciaPh: 'National Park Service',
    titulo: 'Bid name',
    tituloPh: 'Janitorial Services',
    pies: 'Square feet to clean',
    noches: 'Nights per week',
    tasa: 'Square feet per hour per person',
    tasaLiga: 'public example: 3,500 per hour',
    horas_visita: 'Work hours per visit, adding up your whole crew',
    visitas_mes: 'Visits per month',
    costo_hora: 'What one hour of work costs you, with taxes and insurance (USD)',
    insumos: 'Supplies (% of labor)',
    margen: 'Markup (%)',
    personas: 'How many people you can send',
    turno: 'Hours they work per night or per visit',
    cierre: 'Deadline',
    visita: 'Date of the mandatory site visit, if there is one',
    fianza: 'Bond',
    fianzaNota: 'A bond is a kind of insurance that backs up that you will do the job.',
    seguro: 'Insurance',
    salario: 'Prevailing wage',
    salarioNota: 'It is the minimum hourly pay the government sets for that work.',
    registro: 'Vendor registration',
    err: {
      pies: 'Enter the square feet to clean: a whole number from 100 to 5,000,000.',
      noches: 'Nights per week go from 1 to 7.',
      tasa: 'Square feet per hour per person go from 500 to 20,000.',
      horas_visita: 'Enter the hours per visit, for example 4 or 4.5 (up to 24).',
      visitas_mes: 'Visits per month go from 1 to 31.',
      costo_hora: 'Enter what one hour of work costs you, for example 22.50.',
      insumos: 'Supplies go from 0 to 50%.',
      margen: 'Markup goes from 0 to 300%.',
      personas: 'People go from 1 to 200.',
      turno: 'Enter the hours per night or per visit, for example 4 or 4.5 (up to 24).',
    } as Record<string, string>,
    errOtro: 'Check the numbers: one of them can’t be read.',
    motivosH: 'Why',
    cuentaH: 'The math',
    faltaH: 'What you still need',
    propH: { en: 'Your proposal in English', es: 'Your proposal in Spanish' } as Record<Lang, string>,
    copiar: 'Copy',
    copiado: 'Copied',
    descargar: 'Download .txt',
    imprimir: 'Print / save as PDF',
    aviso: 'The proposal and the math are a starting point: you decide the price and what you offer. This is not legal or bonding advice.',
    agente: 'You do this with one notice. The agent goes through every notice in your state each Monday: ',
    agenteLiga: 'see what you get',
  },
};

const ARCHIVO: Record<Lang, string> = { es: 'propuesta-de-limpieza.txt', en: 'cleaning-proposal.txt' };

const selCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const lblCls = 'block text-base font-semibold text-grafito';

const INICIAL: Datos = {
  giro: 'limpieza',
  negocio: '',
  agencia: '',
  titulo: '',
  pies: '12000',
  noches: String(DEF.noches),
  tasa: String(DEF.tasa),
  horas_visita: String(DEF.horas_visita),
  visitas_mes: String(DEF.visitas_mes),
  costo_hora: String(DEF.costo_hora),
  insumos: String(DEF.insumos),
  margen: String(DEF.margen),
  personas: String(DEF.personas),
  turno: String(DEF.turno),
  cierre: '',
  visita: '',
  fianza: 'no',
  seguro: 'tengo',
  salario: 'no',
  registro: 'si',
};

function Copiar({ texto, t, alUsar }: { texto: string; t: (typeof TXT)['es']; alUsar: () => void }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={() => {
        alUsar();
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

export function LeEntroONo({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const [d, setD] = useState<Datos>(INICIAL);
  /** «Hoy» en Houston; se vuelve a leer al montar por si la página se armó otro día. */
  const [hoy, setHoy] = useState(hoyIso);
  useEffect(() => setHoy(hoyIso()), []);
  const usoEnviado = useRef(false);

  function usar() {
    if (usoEnviado.current || new URLSearchParams(window.location.search).has('prueba')) return;
    usoEnviado.current = true;
    fetch('/api/interes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
    }).catch(() => {});
  }

  /** Cada cambio del dueño cuenta como uso (una vez por carga). */
  const al = (k: Clave) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const v = e.target.value;
    setD((x) => ({ ...x, [k]: v }));
    usar();
  };

  /** Imprimir: marca la propuesta elegida con data-imprimir (el CSS de impresión oculta lo demás), imprime y quita la marca. */
  function imprimir(idioma: Lang) {
    usar();
    const pre = document.querySelector<HTMLElement>(`[data-resultado="limpieza"] [data-propuesta="${idioma}"]`);
    if (!pre) return;
    document.querySelectorAll('[data-imprimir]').forEach((x) => x.removeAttribute('data-imprimir'));
    pre.setAttribute('data-imprimir', '');
    window.addEventListener('afterprint', () => pre.removeAttribute('data-imprimir'), { once: true });
    window.print();
  }

  const r = evaluar(d, hoy);
  const lim = d.giro !== 'jardineria';
  const orden: Lang[] = lang === 'es' ? ['es', 'en'] : ['en', 'es'];

  function descargar(idioma: Lang) {
    if (!r.ok) return;
    usar();
    const blob = new Blob([r.propuesta[idioma]], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ARCHIVO[idioma];
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const campo = (k: Clave, label: string, extra: { modo?: 'decimal' | 'numeric'; ph?: string; max?: number; requerido?: boolean } = {}) => (
    <label className={lblCls}>
      {label}
      <input
        name={k}
        inputMode={extra.modo}
        maxLength={extra.max ?? 12}
        value={d[k] ?? ''}
        onChange={al(k)}
        placeholder={extra.ph}
        required={extra.requerido}
        className={inCls}
        autoComplete="off"
      />
    </label>
  );

  const opcion = (k: Opc, label: string, nota?: string) => (
    <label className={lblCls}>
      {label}
      <select name={k} value={d[k] ?? ''} onChange={al(k)} className={selCls}>
        {OPCIONES[k].map((x) => (
          <option key={x.id} value={x.id}>
            {x[lang]}
          </option>
        ))}
      </select>
      {nota && <span className="mt-1 block text-base font-normal text-charcoal">{nota}</span>}
    </label>
  );

  return (
    <>
      {/* Al imprimir, solo se ve la propuesta marcada con data-imprimir. Sin tocar globals.css. */}
      <style>{`@media print{body *{visibility:hidden!important}[data-imprimir],[data-imprimir] *{visibility:visible!important}[data-imprimir]{position:absolute;left:0;top:0;width:100%;border:0!important}}`}</style>
      <form onSubmit={(e) => e.preventDefault()} noValidate className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6" data-herramienta="limpieza">
        <p className="sm:col-span-2 text-base text-charcoal">{t.ejemplo}</p>
        <label className={lblCls}>
          {t.giro}
          <select name="giro" value={d.giro} onChange={al('giro')} className={selCls}>
            {GIROS.map((g) => (
              <option key={g.id} value={g.id}>
                {g[lang]}
              </option>
            ))}
          </select>
        </label>
        {campo('negocio', t.negocio, { ph: t.negocioPh, max: 80 })}
        {campo('agencia', t.agencia, { ph: t.agenciaPh, max: 120 })}
        {campo('titulo', t.titulo, { ph: t.tituloPh, max: 160 })}

        <fieldset className="sm:col-span-2 border-y border-hair py-4">
          <div className="grid gap-4 sm:grid-cols-3">
            {lim ? (
              <>
                {campo('pies', t.pies, { modo: 'numeric', requerido: true })}
                {campo('noches', t.noches, { modo: 'numeric', max: 2 })}
                <div>
                  {campo('tasa', t.tasa, { modo: 'numeric', max: 6 })}
                  <a href={FUENTE_TASA} target="_blank" rel="noopener" className="liga mt-1 block text-base">
                    {t.tasaLiga} ↗
                  </a>
                </div>
              </>
            ) : (
              <>
                {campo('horas_visita', t.horas_visita, { modo: 'decimal', max: 4 })}
                {campo('visitas_mes', t.visitas_mes, { modo: 'numeric', max: 2 })}
              </>
            )}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {campo('costo_hora', t.costo_hora, { modo: 'decimal' })}
            {campo('insumos', t.insumos, { modo: 'numeric', max: 3 })}
            {campo('margen', t.margen, { modo: 'numeric', max: 3 })}
            {campo('personas', t.personas, { modo: 'numeric', max: 3 })}
            {campo('turno', t.turno, { modo: 'decimal', max: 4 })}
          </div>
        </fieldset>

        <label className={lblCls}>
          {t.cierre}
          <input name="cierre" type="date" value={d.cierre ?? ''} onChange={al('cierre')} className={inCls} />
        </label>
        <label className={lblCls}>
          {t.visita}
          <input name="visita" type="date" value={d.visita ?? ''} onChange={al('visita')} className={inCls} />
        </label>
        {opcion('fianza', t.fianza, t.fianzaNota)}
        {opcion('seguro', t.seguro)}
        {opcion('salario', t.salario, t.salarioNota)}
        {opcion('registro', t.registro)}
      </form>

      <div aria-live="polite" className="mt-8" data-resultado="limpieza">
        {!r.ok ? (
          <p role="alert" className="text-base font-semibold text-obsidian">
            {t.err[r.error] || t.errOtro}
          </p>
        ) : (
          <>
            <div data-veredicto={r.veredicto}>
              <p className="text-titular-chico font-semibold text-obsidian">{r.titulo_veredicto[lang]}</p>
              {r.motivos.length > 0 && (
                <>
                  <h3 className="mt-4 text-body font-semibold text-obsidian">{t.motivosH}</h3>
                  <ul className="mt-2 divide-y divide-hair border-y border-hair">
                    {r.motivos.map((m) => (
                      <li key={m.id} className="py-3 text-base leading-[1.5] text-charcoal" data-motivo={m.id}>
                        {m[lang]}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="mt-8" data-cuenta>
              <h3 className="text-sub font-semibold text-obsidian">{t.cuentaH}</h3>
              <ul className="mt-3 divide-y divide-hair border-y border-hair">
                {r.cuenta[lang].map((x) => (
                  <li key={x} className="py-3 text-body leading-[1.5] text-obsidian tabular-nums">
                    {x}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8" data-falta>
              <h3 className="text-sub font-semibold text-obsidian">{t.faltaH}</h3>
              <ul className="mt-3 divide-y divide-hair border-y border-hair">
                {r.falta.map((f) => (
                  <li key={f.id} className="py-3 text-base leading-[1.5] text-charcoal">
                    {f[lang]}:{' '}
                    <a href={f.url} target="_blank" rel="noopener" className="liga">
                      {lang === 'es' ? f.liga_es : f.liga_en} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {orden.map((idioma) => (
              <div key={idioma} className="mt-8">
                <h3 className="text-sub font-semibold text-obsidian">{t.propH[idioma]}</h3>
                <pre
                  lang={idioma}
                  className="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] border-y border-hair py-4 font-sans text-body leading-[1.5] text-obsidian"
                  data-propuesta={idioma}
                >
                  {r.propuesta[idioma]}
                </pre>
                <p className="mt-3 flex flex-wrap items-center gap-3">
                  <Copiar texto={r.propuesta[idioma]} t={t} alUsar={usar} />
                  <button type="button" className="btn-ghost" onClick={() => descargar(idioma)}>
                    {t.descargar}
                  </button>
                  <button type="button" className="btn-ghost" onClick={() => imprimir(idioma)}>
                    {t.imprimir}
                  </button>
                </p>
              </div>
            ))}
          </>
        )}
        <p className="mt-6 max-w-[72ch] text-base leading-[1.5] text-charcoal">{t.aviso}</p>
        <p className="mt-3 max-w-[72ch] text-body leading-[1.5] text-charcoal">
          {t.agente}
          <a href="#muestra" className="liga">
            {t.agenteLiga} ↓
          </a>
        </p>
      </div>
    </>
  );
}
