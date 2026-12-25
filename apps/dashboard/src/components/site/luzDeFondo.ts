import { latir } from './latir';
import { cometa, suave, trazo, type Tono, type Trazo, type Turnos } from './luzFina';
import { CINTAS } from './trazosLuz';

/** Un brillo blanco, como los que las cintas ya traen dibujados: aclara el azul del filo, así que el texto de encima nunca pierde contraste. */
const TONO: Tono = [[9, '255 255 255', 0.3], [4, '255 255 255', 0.4], [1.6, '255 255 255', 0.95]];
/** Va por dentro del azul, a estos pixeles del filo. */
const ADENTRO = 5;
const PAUSA = 1.8;

/**
 * El reflejo que recorre el filo de una cinta del fondo blanco (`esmalte-*`), que ya está dibujada y no se mueve. En cada turno escoge una
 * cinta que se vea completa y pone el lienzo solo ahí. El fondo es de todo el bloque; cada sección enciende la parte que le toca.
 */
export function luzDeFondo(seccion: HTMLElement, l: HTMLCanvasElement, turno: Turnos): () => void {
  const g = l.getContext('2d');
  const bloque = seccion.parentElement;
  if (!g || !bloque) return () => {};
  let t: Trazo | null = null;
  let [d, va, antes, espera, cual] = [1, 0, 0, 0.6, 0];

  const escoger = () => {
    const [o, b, e] = [seccion.getBoundingClientRect(), bloque.getBoundingClientRect(), getComputedStyle(bloque, '::before')];
    if (!e.backgroundImage.includes('esmalte')) return null; // en fondo negro no hay cintas
    const { w, h, lineas } = CINTAS[e.backgroundImage.includes('esmalte-alto') ? 'alto' : 'ancho'];
    // El fondo se estira al bloque; el del final de la página conserva su proporción y se pierde hacia abajo (`Portada.module.css`).
    const [alto, y0] = [parseFloat(e.height), b.top - o.top + parseFloat(e.top)];
    const sx = b.width / w;
    const entero = e.backgroundSize.includes('auto');
    const sy = entero ? sx : alto / h;
    const arcos = [...bloque.children].filter((x) => x.getAttribute('aria-hidden')).map((x) => { const c = x.getBoundingClientRect(); return { de: c.top - o.top, h: c.height, sale: c.bottom > b.bottom - 2 }; });
    const seVe = (y: number) => arcos.reduce((a, { de, h: hh, sale }) => a * (sale ? 1 - suave(0.2, 0.42, (y - de) / hh) : suave(0.48, 0.68, (y - de) / hh)), entero ? 1 - suave(0.62, 0.9, (y - y0) / alto) : 1);

    const [arriba, abajo] = [Math.max(0, -o.top), Math.min(o.height, innerHeight - o.top)]; // lo que se ve de la sección
    const cintas = lineas.map(({ linea, azul }) => {
      const ys = linea.filter((_, i) => i % 2).map((y) => y0 + y * sy);
      const [a, z] = [Math.max(0, Math.min(...ys)), Math.min(o.height, Math.max(...ys))];
      return { linea, azul, a, z, parte: z - a > 60 ? (Math.min(z, abajo) - Math.max(a, arriba)) / (z - a) : 0, clara: seVe((a + z) / 2) };
    }).filter((x) => x.parte > 0.55 && x.clara > 0.5);
    if (!cintas.length) return null;
    const { linea, azul, a, z } = cintas[cual++ % cintas.length];
    const [y, al] = [a - 6, z - a + 12];
    Object.assign(l.style, { left: '0px', top: `${y}px`, width: `${o.width}px`, height: `${al}px`, visibility: 'visible' });
    d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1_300_000 / (o.width * al)));
    l.width = Math.round(o.width * d);
    l.height = Math.round(al * d);
    return trazo(linea, (x, yy) => { const q = y0 + yy * sy; return [x * sx * d, (q - y) * d, seVe(q)]; }, azul * ADENTRO * d);
  };
  const apagar = () => { t = null; va = 0; espera = 0.6; l.style.visibility = 'hidden'; };

  const parar = latir(seccion, (x) => {
    const paso = x - antes;
    antes = x;
    if (!turno.toca(seccion)) { if (t) apagar(); return; }
    if (!t) {
      espera -= paso;
      if (espera > 0) return;
      t = escoger();
      if (!t) { espera = PAUSA; turno.sigue(seccion); return; }
    }
    va += paso;
    const estela = Math.min(0.45 * t.largo, 320 * d);
    const dura = Math.min(10, Math.max(6, t.largo / d / 170));
    g.clearRect(0, 0, l.width, l.height);
    cometa(g, t, (va / dura) * (t.largo + estela), estela, d, TONO);
    if (va < dura && (va < 1 || turno.seVe(l))) return;
    apagar();
    turno.sigue(seccion);
  });
  const talla = new ResizeObserver(apagar);
  talla.observe(seccion);
  return () => { parar(); talla.disconnect(); };
}
