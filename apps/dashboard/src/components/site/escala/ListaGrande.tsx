'use client';

import { useEffect, useRef, useState } from 'react';
import { Reveal } from '@/components/home/Reveal';
import { latir, quieto } from '../latir';
import { cometa, suave, trazo, type Tono } from '../luzFina';
import { TRAZOS } from '../trazosLuz';
import s from './Escala.module.css';

export type Servicio = { href: string; nombre: string; linea: string; imagen: string; w: number; h: number; luz?: keyof typeof TRAZOS };

const [VUELTA, PAUSA] = [8, 1.8];
const TONO: Tono = [[6, '60 110 255', 0.16], [1.5, '20 70 255', 0.7]];

/** Una luz fina por los contornos que la imagen ya trae: los mismos recorridos de `/servicios` (`trazosLuz.ts`). */
function Luz({ foto, activa }: { foto: keyof typeof TRAZOS; activa: boolean }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const viva = useRef(activa);
  viva.current = activa;
  useEffect(() => {
    const [l, e] = [lienzo.current, TRAZOS[foto].alto];
    const g = l?.getContext('2d');
    if (!l || !g || quieto()) return;
    let [d, va, antes, cual] = [1, 0, 0, 0];
    let trazos: ReturnType<typeof trazo>[] = [];
    const talla = new ResizeObserver(() => {
      if (!l.clientWidth) return;
      d = Math.min(devicePixelRatio || 1, 2);
      [l.width, l.height] = [Math.round(l.clientWidth * d), Math.round(l.clientHeight * d)];
      const z = l.width / e.w;
      trazos = e.vueltas.map(({ linea }) => trazo(linea, (x, y) => [x * z, y * z, e.pie ? 1 - suave(e.pie[0], e.pie[1], y / e.h) : 1]));
    });
    talla.observe(l);
    const parar = latir(l, (t) => {
      const paso = t - antes;
      antes = t;
      g.clearRect(0, 0, l.width, l.height);
      const linea = trazos[cual % trazos.length];
      if (!linea || (!viva.current && matchMedia('(min-width: 1000px) and (hover: hover)').matches)) { va = 0; return; }
      va += paso;
      const estela = Math.min(0.4 * linea.largo, 230 * d);
      cometa(g, linea, (va / VUELTA) * (linea.largo + estela), estela, d, TONO);
      if (va > VUELTA + PAUSA) { va = 0; cual++; }
    });
    return () => { parar(); talla.disconnect(); };
  }, [foto]);
  return <canvas ref={lienzo} aria-hidden="true" />;
}

/**
 * Los servicios a escala de cartel. Con cursor, las imágenes comparten un lugar a la derecha y se ve la del nombre que tiene el cursor o el
 * foco; la última se queda. Sin cursor (celular, tableta), cada nombre lleva la suya debajo.
 */
export function ListaGrande({ rotulo, servicios }: { rotulo: string; servicios: Servicio[] }) {
  const [cual, setCual] = useState(0);
  return (
    <section className={s.lista}>
      <h2>{rotulo}</h2>
      <ul>
        {servicios.map(({ href, nombre, linea, imagen, w, h, luz }, i) => (
          <li key={href} data-activa={i === cual || undefined}>
            <a href={href} onPointerEnter={() => setCual(i)} onFocus={() => setCual(i)}>
              <Reveal><h3>{nombre}</h3><p>{linea}</p></Reveal>
              <span data-luz={luz} className={s.imagen} style={{ aspectRatio: `${w} / ${h}` }}>
                <img src={imagen} alt="" width={w} height={h} loading="lazy" decoding="async" />
                {luz && <Luz foto={luz} activa={i === cual} />}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
