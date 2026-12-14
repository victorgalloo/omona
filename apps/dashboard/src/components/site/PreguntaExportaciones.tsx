'use client';
import { useState } from 'react';
import series from '../../../data/datos-mx/etef-anual.json';
import {
  interpret,
  calculate,
  labels,
  industries,
  metrics,
  zones,
  years,
  valid,
  type Plan,
} from '../../lib/preguntaEtEf';
const initial: Plan = { sector: 'all', metric: 'growth', zone: 'all', from: 2022, to: 2025 };
const examples = [
  ['¿Qué sector creció más de 2022 a 2025?', 'Which industry grew most from 2022 to 2025?'],
  [
    'Promedio de exportaciones de alimentos en la frontera norte en 2025',
    'Average exports of food on the northern border in 2025',
  ],
  [
    'Compara exportaciones de muebles entre 2023 y 2025',
    'Compare exports of furniture between 2023 and 2025',
  ],
];
export function PreguntaExportaciones({ en }: { en: boolean }) {
  const [plan, set] = useState(initial),
    [text, edit] = useState(''),
    [error, fail] = useState(false);
  const lang = en ? 1 : 0;
  const choose = (p: Plan | null) => {
    edit('');
    if (!valid(p)) {
      fail(true);
      return;
    }
    fail(false);
    set(p);
  };
  const ask = (s: string) => choose(interpret(s));
  const result = calculate(plan, series);
  const num = (n: number) => n.toLocaleString(en ? 'en-US' : 'es-MX', { maximumFractionDigits: 2 });
  const names = metrics.map(
    (_, i) =>
      (en
        ? ['Panel sum', 'Mean per state', 'Growth (%)']
        : ['Suma del panel', 'Promedio por estado', 'Crecimiento (%)'])[i],
  );
  const regions = en
    ? ['All covered states', 'Northern border', 'Outside the northern border']
    : ['Estados cubiertos', 'Frontera norte', 'Resto del país'];
  const span = plan.from !== plan.to;
  function field(key: keyof Plan, title: string, items: readonly (string | number)[], titles?: string[]) {
    return (
      <label className="block min-w-0">
        {title}
        <select
          className="campo mt-1 block h-11 w-full min-w-0 px-2 text-base"
          value={plan[key]}
          onChange={(e) => {
            const next = { ...plan, [key]: items[e.target.selectedIndex] };
            if (next.from > next.to) {
              if (key === 'from') next.to = next.from;
              else next.from = next.to;
            }
            if (next.from === next.to && next.metric === 'growth') {
              if (key === 'metric') {
                if (next.to === 2022) next.to++;
                next.from = next.to - 1;
              } else next.metric = 'sum';
            }
            choose(next);
          }}
        >
          {items.map((v, i) => (
            <option key={v} value={v}>
              {titles?.[i] ?? v}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <section
      data-panel-etef
      className="ph-no-capture ph-mask [overflow-wrap:anywhere]"
      aria-labelledby="ask-etef"
    >
      <h2 id="ask-etef" className="text-2xl">
        {en ? 'Ask about Mexican exports' : 'Pregunta sobre las exportaciones de México'}
      </h2>
      <p className="my-2 text-sm">
        {en
          ? 'Four industries · 2022–2025 · Local calculation, no AI. Try a question or change the filters.'
          : 'Cuatro industrias · 2022–2025 · Cálculo local, sin IA. Prueba una pregunta o ajusta los filtros.'}
      </p>
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          ask(text);
        }}
      >
        <input
          className="campo ph-no-capture h-12 min-w-0 flex-[1_1_16rem] px-3 text-base"
          aria-label={en ? 'Export question' : 'Pregunta de exportaciones'}
          placeholder={examples[0][lang]}
          autoComplete="off"
          spellCheck={false}
          maxLength={140}
          value={text}
          onChange={(e) => edit(e.target.value)}
        />
        <button className="campo min-h-12 px-4 font-semibold" type="submit">
          {en ? 'Calculate' : 'Calcular'}
        </button>
      </form>
      <div className="my-3 flex flex-wrap gap-x-5 text-sm">
        {examples.map((pair) => (
          <button
            className="liga min-h-11 text-left"
            key={pair[0]}
            type="button"
            onClick={() => ask(pair[lang])}
          >
            {pair[lang]}
          </button>
        ))}
      </div>
      <div className="grid min-w-0 items-start gap-5 text-sm lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {field('metric', en ? 'Measure' : 'Medida', metrics, names)}
          {field(
            'sector',
            en ? 'Industry' : 'Industria',
            ['all', ...industries],
            [en ? 'All four' : 'Las cuatro', ...industries.map((i) => labels[i][lang])],
          )}
          {field('zone', en ? 'Region' : 'Región', zones, regions)}
          <div className="grid grid-cols-2 gap-2">
            {field('from', en ? 'From' : 'Desde', years)}
            {field('to', en ? 'To' : 'Hasta', years)}
          </div>
          <button className="liga min-h-11 justify-self-start" type="button" onClick={() => choose(initial)}>
            {en ? 'Reset filters' : 'Quitar filtros'}
          </button>
        </div>
        <div className="min-w-0" role="status" aria-live="polite">
          {error ? (
            <p>
              {en
                ? 'Unsupported question. Try an example or use the filters. No personal data.'
                : 'Pregunta no admitida. Usa un ejemplo o los filtros. No incluyas datos personales.'}
            </p>
          ) : !result.length ? (
            <p>{en ? 'No verifiable comparison available.' : 'No hay una comparación verificable.'}</p>
          ) : (
            <>
              <p className="font-semibold">
                {names[metrics.indexOf(plan.metric)]} · {regions[zones.indexOf(plan.zone)]} ·{' '}
                {span ? `${plan.from} → ` : ''}
                {plan.to}
              </p>
              <p className="my-2">
                {en ? 'Thousands of USD. Sorted by ' : 'Miles de USD. Orden por '}
                {plan.metric === 'growth'
                  ? en
                    ? 'percentage change.'
                    : 'variación porcentual.'
                  : en
                    ? 'final value.'
                    : 'valor final.'}
              </p>
              <ol className="divide-y divide-dotted divide-electrico border-y border-electrico">
                {result.map((r) => (
                  <li key={r.sector} className="py-3">
                    <div className="flex flex-wrap justify-between gap-2">
                      <strong>
                        {labels[r.sector][lang]} · {r.series.length} {en ? 'states' : 'estados'}
                      </strong>
                      <span className="font-mono">
                        {span ? `${num(r.start)} → ` : ''}
                        {num(r.end)}
                      </span>
                    </div>
                    {span && (
                      <p className="mt-1 font-mono">
                        Δ {num(r.change)} · {num(r.rate)}%
                      </p>
                    )}
                    <details className="mt-1">
                      <summary className="cursor-pointer underline">
                        {en ? 'Check figures' : 'Verificar cifras'} · SCIAN {r.sector}
                      </summary>
                      <div className="flex flex-wrap gap-x-3">
                        {r.series.map((id, i) => (
                          <a
                            key={id}
                            className="liga py-2"
                            href={`/datos/v1/inegi-balanza-comercial/observaciones?serie_id=${id}&limite=100`}
                          >
                            {en ? 'Series' : 'Serie'} {i + 1}
                          </a>
                        ))}
                      </div>
                    </details>
                  </li>
                ))}
              </ol>
              <p className="mt-3">
                {en
                  ? 'Only states with figures for all four years in that industry. Coverage varies by industry. Not national totals, orders or company sales. Changes compare endpoints, not annual rates.'
                  : 'Solo estados con cifras los cuatro años en esa industria. La cobertura varía por industria. No son totales nacionales, pedidos ni ventas de empresas. El cambio compara los extremos, no es una tasa anualizada.'}
              </p>
              <p className="mt-2">
                {en
                  ? 'Northern border: the six states bordering the US. Furniture includes mattresses and blinds.'
                  : 'Frontera norte: los seis estados limítrofes con EE. UU. Muebles incluye colchones y persianas.'}
              </p>
              <p className="mt-2">
                <a className="liga" href="https://www.inegi.org.mx/programas/exporta_ef/" rel="noreferrer">
                  INEGI · ETEF
                </a>{' '}
                · SAT, SE, Banxico · {en ? 'cut-off' : 'corte'} 2026-12-12 ·{' '}
                <a className="liga" href="/datos/fuentes/inegi-balanza-comercial">
                  {en ? 'Terms (ES)' : 'Términos'}
                </a>{' '}
                · {en ? 'Omona calculations, not official figures.' : 'Cálculos de Omona, no oficiales.'}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
