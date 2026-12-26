import { useEffect, useRef, useState } from 'react';
import LUZ from '../../../data/mapa-luz.json';
import s from './MapaMunicipal.module.css';

/** Cuadro del dibujo: x, y, ancho y alto, en unidades del mapa. */
export type Caja = [x: number, y: number, w: number, h: number];
export const cajaDe = (alto: number): Caja => [-6, -6, 1012, alto + 12];
/** Lo que la imagen sale del cuadro: ahí caen el canto, la sombra y el resplandor. Es `MARGEN` en la receta del render. */
const SALE = { izq: 46, der: 46, arr: 36, aba: 76 };
/** Por vista: los anchos que hay (`a`) y qué parte de la pantalla se pide (`f`; con muchos municipios la imagen pesa y se pide menos). */
const VISTAS = LUZ as Record<string, { a: number[]; f: number }>;

/**
 * El mapa como placa de metal. Abajo, los trazos de siempre con el color del dato (lo que se toca y lo que lee un lector de pantalla);
 * encima, una sola imagen con la luz, la sombra y el canto, que sirve para los ocho temas; arriba, lo elegido y los nombres.
 * La cámara del render está puesta para que cada cara caiga exacta sobre su trazo. Sin imagen queda el mapa plano.
 */
export function Placa({ clave, alto, caja = cajaDe(alto), arriba, children }: { clave: string; alto: number; caja?: Caja; arriba?: React.ReactNode; children: React.ReactNode }) {
  const img = useRef<HTMLImageElement>(null), [lista, setLista] = useState(false), { a: anchos, f: parte } = VISTAS[clave] ?? { a: null, f: 1 }, [x, y, w, h] = caja, cerca = 1012 / w;
  const W = 1012 + SALE.izq + SALE.der, H = alto + 12 + SALE.arr + SALE.aba, pct = (v: number) => `${Math.round(1e4 * v) / 100}%`, prop = 1012 / (alto + 12);
  useEffect(() => { if (img.current?.complete && img.current.naturalWidth) setLista(true); }, []);
  const mide = (v: string) => `calc(${v} * ${Math.round((1000 * cerca * parte * W) / 1012) / 1000})`;
  const tope = alto > 850 ? 30 : 45;
  const sizes = `(min-width: 960px) ${mide(`min(48vw, max(360px, 100vh - 490px) * ${Math.round(1000 * prop) / 1000})`)}, ${mide(`min(100vw - 40px, ${tope}vh * ${Math.round(1000 * prop) / 1000})`)}`;
  const liga = (a: number, f: string) => `/images/mapa/${clave}-${a}.${f}`;
  return (
    <div className={s.placa} data-luz={lista ? '' : undefined} data-cerca={cerca > 1 ? '' : undefined} data-alta={alto > 850 ? '' : undefined} style={{ '--prop': prop } as React.CSSProperties}>
      {children}
      {anchos && (
        <picture>
          <source type="image/avif" srcSet={anchos.map((a) => `${liga(a, 'avif')} ${a}w`).join(', ')} sizes={sizes} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img} src={liga(anchos[1], 'webp')} alt="" width={W} height={H} decoding="async" onLoad={() => setLista(true)} className={s.luz}
            style={{ left: pct((-6 - SALE.izq - x) / w), top: pct((-6 - SALE.arr - y) / h), width: pct(W / w), height: pct(H / h) }}
          />
        </picture>
      )}
      {arriba}
    </div>
  );
}

/** Un bloque que se levanta de la placa: el elegido o el que está bajo el cursor. */
export const Alzado = ({ d, clase, elegido }: { d: string; clase: number; elegido?: boolean }) => (
  <g className={s.alzado} data-elegido={elegido ? '' : undefined}>
    <path d={d} data-base="" />
    <g>
      <path d={d} data-c={clase} fill={clase < 0 ? 'url(#sin-dato)' : undefined} />
      <path d={d} fill="url(#satin)" data-filo="" />
    </g>
  </g>
);
export const Satin = () => (
  <defs>
    <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#00001e" stopOpacity=".22" /></linearGradient>
  </defs>
);
