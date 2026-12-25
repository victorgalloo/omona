import { montarAnillo } from './anilloApoyos';

const ANIMADO = '(scripting: enabled) and (prefers-reduced-motion: no-preference)';
/** El giro es lento: con 30 cuadros por segundo se ve igual y deja libre la mitad del equipo. */
const PASO = 1000 / 31;

/**
 * Llama a `pintar` mientras `caja` está a la vista y la página está quieta. Durante el scroll no se dibuja nada: el lienzo sube
 * con la página como una imagen y todo el equipo queda para el dedo. `paso` son milisegundos desde el dibujo anterior.
 */
export function animarQuieto(caja: Element, pintar: (paso: number) => void): () => void {
  let [cuadro, antes, movio] = [0, 0, -1e4];
  const correr = (ahora: number) => {
    cuadro = requestAnimationFrame(correr);
    if (performance.now() - movio < 140) { antes = 0; return; }
    const paso = antes ? ahora - antes : PASO;
    if (paso < PASO - 2) return;
    antes = ahora;
    pintar(paso);
  };
  const alMover = () => { movio = performance.now(); };
  const vigia = new IntersectionObserver(([x]) => {
    cancelAnimationFrame(cuadro);
    antes = 0;
    if (x.isIntersecting) cuadro = requestAnimationFrame(correr);
  });
  addEventListener('scroll', alMover, { passive: true });
  vigia.observe(caja);
  return () => { cancelAnimationFrame(cuadro); vigia.disconnect(); removeEventListener('scroll', alMover); };
}

/** El anillo de los apoyos: siempre nítido y en su sitio, girando apenas con el tiempo. El scroll no lo mueve. */
export function girarAnillo(escena: HTMLElement, l: HTMLCanvasElement): () => void {
  if (!matchMedia(ANIMADO).matches) return () => {};
  let t = 0;
  let anillo = montarAnillo(l, () => pintar(), 0.88);
  const aro = escena.querySelector<HTMLElement>('[data-aro]')!;
  const pintar = () => anillo?.pintar({ azul: 1.3, aro: 1, baja: 0.003 * Math.sin(t * 0.5), giro: 1.4 - 0.4 * Math.cos(t * 0.16) });
  const medir = () => {
    const [o, c] = [l.getBoundingClientRect(), aro.getBoundingClientRect()];
    anillo?.medir({ x: c.left - o.left, y: c.top - o.top, w: c.width, h: c.height });
    pintar();
  };
  const perder = () => { anillo = null; l.hidden = true; };
  if (!anillo) { l.hidden = true; return () => {}; }
  escena.setAttribute('data-listo', '');
  const talla = new ResizeObserver(medir);
  talla.observe(l); talla.observe(aro);
  l.addEventListener('webglcontextlost', perder);
  const parar = animarQuieto(escena, (paso) => { t += Math.min(paso, 60) / 1000; pintar(); });
  return () => { parar(); talla.disconnect(); anillo?.soltar(); l.removeEventListener('webglcontextlost', perder); escena.removeAttribute('data-listo'); };
}
