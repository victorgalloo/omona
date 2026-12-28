'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useId, useState, type RefObject } from 'react';
import { clarosDe } from './claros';
import { doblaLuz, mapaDeLente } from './lente';
import { Lente, type MapaLente } from './Lente';
import f from './Flotante.module.css';

/** Pixeles del filo que doblan la luz en una pieza de 48 de alto. */
const ORILLA = 20;

/**
 * La placa de un botón flotante: el mismo vidrio del menú, con su lente a la medida (solo Chromium) y la tinta según lo que tenga detrás.
 * Va como primer hijo del botón, que lleva `flotante` de `Flotante.module.css`.
 */
export function VidrioFlotante({ de }: { de: RefObject<HTMLElement> }) {
  const id = 'lente' + useId().replace(/\W/g, '');
  const ruta = usePathname();
  const [lente, setLente] = useState<MapaLente | null>(null);

  useEffect(() => {
    const b = de.current;
    if (!b) return;
    let [claros, cuadro] = [clarosDe(), 0];
    // La posición no cambia al bajar: se mide una vez y luego solo se comparan números.
    let centro = 0;
    const poner = () => {
      cuadro = 0;
      const y = scrollY + centro;
      const tema = claros.some(([a, z]) => y >= a && y < z) ? 'blanco' : 'negro';
      if (b.dataset.tema !== tema) b.dataset.tema = tema;
    };
    const medir = () => {
      claros = clarosDe();
      centro = b.getBoundingClientRect().top + b.offsetHeight / 2;
      const [w, h] = [b.offsetWidth, b.offsetHeight];
      if (w && doblaLuz()) setLente((x) => (x?.w === w && x.h === h ? x : { w, h, mapa: mapaDeLente(w, h, h / 2, ORILLA) }));
      poner();
    };
    const alBajar = () => { if (claros.length) cuadro ||= requestAnimationFrame(poner); };
    const talla = new ResizeObserver(medir);
    talla.observe(b);
    talla.observe(document.body);
    addEventListener('scroll', alBajar, { passive: true });
    addEventListener('resize', medir);
    return () => { cancelAnimationFrame(cuadro); talla.disconnect(); removeEventListener('scroll', alBajar); removeEventListener('resize', medir); };
  }, [de, ruta]);

  return (
    <>
      {lente && <Lente id={id} lente={lente} />}
      <span aria-hidden="true" className={f.vidrio} data-lente={lente ? 'propia' : undefined} style={lente ? ({ '--lente': `url(#${id})` } as React.CSSProperties) : undefined} />
      <span aria-hidden="true" className={f.toque} />
    </>
  );
}
