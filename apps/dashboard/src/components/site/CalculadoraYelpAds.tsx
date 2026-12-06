'use client';

import { useEffect, useState } from 'react';
import { CALCULADORA, FUENTES, calcular, type Lang } from '@/lib/resenaYelp';
import { contarUso } from '@/lib/usoYelp';

/**
 * Producto p-014 · calculadora de Yelp Ads en el navegador (cero fetch para la cuenta, 0 tokens).
 * Misma cuenta que calcular() de ~/.hermes/omona/pmf/entrega/p-014/generar.py, vía lib/resenaYelp.ts.
 * La PRIMERA vez que da resultado cuenta como «uso», con el mismo candado que la revisión (lib/usoYelp.ts).
 */

const TXT = {
  es: {
    presupuesto: 'Presupuesto al mes (USD)',
    cpc: 'Costo por clic (USD)',
    cpcPh: 'lo ves en tu panel de Yelp Ads',
    piden: '% de clics que te piden precio',
    cierras: '% de pedidos que cierras',
    fuente: 'Precios de Yelp',
    falta: 'Llena los cuatro números',
    resultado: 'La cuenta',
    clics: 'clics',
    pedidos: 'pedidos',
    clientes: 'clientes',
    porCliente: 'por cliente',
    compara: 'Compáralo con lo que te deja un cliente: si te deja menos, no conviene.',
    ninguno: 'Con estos números no te llega ningún cliente.',
  },
  en: {
    presupuesto: 'Monthly budget (USD)',
    cpc: 'Cost per click (USD)',
    cpcPh: 'see it in your Yelp Ads dashboard',
    piden: '% of clicks that ask you for a quote',
    cierras: '% of quote requests you close',
    fuente: 'Yelp pricing',
    falta: 'Fill in all four numbers',
    resultado: 'The math',
    clics: 'clicks',
    pedidos: 'quote requests',
    clientes: 'customers',
    porCliente: 'per customer',
    compara: 'Compare it with what one customer brings you: if it is less, it does not pay off.',
    ninguno: 'With these numbers, no customer reaches you.',
  },
};

const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const selCls = 'campo mt-1.5 w-full px-4 text-body font-normal text-obsidian';

const num = (v: string): number | null => {
  const s = v.replace(/[$,%\s]/g, '');
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
};
const fmt = (n: number, dec = 1) => n.toLocaleString('en-US', { maximumFractionDigits: dec });

export function CalculadoraYelpAds({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const es = lang === 'es';
  const [presupuesto, setPresupuesto] = useState(String(CALCULADORA.minimo));
  const [cpc, setCpc] = useState('');
  const [piden, setPiden] = useState('');
  const [cierras, setCierras] = useState('');

  const p = num(presupuesto);
  const c = num(cpc);
  const a = num(piden);
  const b = num(cierras);
  const listo = p !== null && p > 0 && c !== null && c > 0 && a !== null && a >= 0 && a <= 100 && b !== null && b >= 0 && b <= 100;
  const r = listo ? calcular(p!, c!, a!, b!) : null;

  useEffect(() => {
    if (listo) contarUso(ruta);
  }, [listo, ruta]);

  const campos: [string, string, (v: string) => void, string | undefined][] = [
    [t.presupuesto, presupuesto, setPresupuesto, undefined],
    [t.cpc, cpc, setCpc, t.cpcPh],
    [t.piden, piden, setPiden, undefined],
    [t.cierras, cierras, setCierras, undefined],
  ];

  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()} className="grid gap-4 border-y border-hair bg-white px-4 py-5 sm:grid-cols-2 sm:px-5">
        {campos.map(([label, v, set, ph]) => (
          <label key={label} className="block text-base font-medium text-obsidian">
            {label}
            <input inputMode="decimal" value={v} placeholder={ph} onChange={(e) => set(e.target.value)} className={selCls} />
          </label>
        ))}
        <p className="text-base leading-[1.5] text-stone sm:col-span-2">
          {es ? CALCULADORA.nota_es : CALCULADORA.nota_en}{' '}
          <a href={FUENTES[CALCULADORA.fuente]} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
            {t.fuente} ↗
          </a>
        </p>
      </form>

      <div aria-live="polite" className="mt-6">
        {!r ? (
          <p className="text-base text-charcoal">{t.falta}</p>
        ) : (
          <div className="bloque-cifra" data-costo-cliente={r.costoCliente ?? ''}>
            <p className="mono-label">{t.resultado}</p>
            <ul className="mt-2 grid gap-1 text-base leading-[1.55] tabular-nums">
              <li>
                {fmt(p!)} ÷ {fmt(c!, 2)} = {fmt(r.clics)} {t.clics}
              </li>
              <li>
                {fmt(r.clics)} × {fmt(a!)} % = {fmt(r.pedidos)} {t.pedidos}
              </li>
              <li>
                {fmt(r.pedidos)} × {fmt(b!)} % = {fmt(r.clientes)} {t.clientes}
              </li>
              {r.costoCliente !== null && r.clientes > 0 && (
                <li className="text-sub font-semibold">
                  {fmt(p!)} ÷ {fmt(r.clientes)} = USD {fmt(r.costoCliente, 2)} {t.porCliente}
                </li>
              )}
            </ul>
            <p className="mt-3 text-base leading-[1.5]">{r.costoCliente !== null && r.clientes > 0 ? t.compara : t.ninguno}</p>
          </div>
        )}
      </div>
    </div>
  );
}
