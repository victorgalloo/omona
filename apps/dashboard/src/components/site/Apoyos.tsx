import type { CSSProperties } from 'react';
import s from './Portada.module.css';

/**
 * Cada apoyo es un renglón: para quitar uno se borra su línea y la fila se vuelve a centrar sola.
 * El archivo es el original de su dueño, sin tocar (`LOGOS-CREDITOS.md`). `tinta` es dónde está el dibujo dentro del
 * archivo (x, y, ancho, alto, en sus pixeles) y `mide`, su ancho en pantalla a 1440: así pesan parejo sin recortarlos.
 * `sobreNegro`: NVIDIA solo publica su blanco sobre un fondo negro opaco; ese negro se funde con la escena al pintarse.
 */
const APOYOS = [
  { rotulo: 'AWS for Startups', alt: 'Logotipo de AWS', archivo: 'powered-by-aws-white.png', talla: [200, 72], tinta: [0, 0, 200, 72], mide: 200 },
  { rotulo: 'NVIDIA Inception', alt: 'Logotipo de NVIDIA', archivo: 'nvidia-logo-horiz-1cwht-16x9-prv.png', talla: [1920, 1080], tinta: [276, 410, 1368, 260], mide: 240, sobreNegro: true },
  { rotulo: 'PostHog', alt: 'Logotipo de PostHog', archivo: 'posthog-logo-white.svg', talla: [160, 28], tinta: [0, 0, 160, 28], mide: 240 }, // falta que Victor lo confirme
];

/** El segundo momento de la entrada. Los logos no se mueven ni cambian: solo entran con opacidad (`Entrada.tsx`). */
export function Apoyos() {
  return (
    <section aria-labelledby="apoyos" className={s.apoyos}>
      <p id="apoyos">Con el apoyo de</p>
      <ul>
        {APOYOS.map(({ rotulo, alt, archivo, talla: [w, h], tinta: [x, y, tw, th], mide, sobreNegro }) => (
          <li key={rotulo}>
            <span className={s.logo} data-sobre-negro={sobreNegro} style={{ '--ancha': mide / 16, '--alta': (mide * th) / tw / 16, '--entero': w / tw, '--x': x / tw, '--y': y / th } as CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element -- se sirve el archivo oficial tal cual, sin recomprimir */}
              <img src={`/logos/apoyos/${archivo}`} alt={alt} width={w} height={h} decoding="sync" />
            </span>
            <span className={s.rotulo}>{rotulo}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
