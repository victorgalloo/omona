import v from './Vidrio.module.css';

export type MapaLente = { mapa: string; w: number; h: number };

/** El filtro que dobla la luz en la orilla de un vidrio (`lente.ts`): uno por pieza, a su medida. */
export function Lente({ id, lente: { mapa, w, h } }: { id: string; lente: MapaLente }) {
  return (
    <svg aria-hidden="true" width="0" height="0" className={v.filtro}>
      <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={mapa} x="0" y="0" width={w} height={h} result="mapa" />
        <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="suave" />
        <feDisplacementMap in="suave" in2="mapa" scale="70" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
