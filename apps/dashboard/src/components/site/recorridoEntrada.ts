import { montarCielo } from './cieloApoyos';

/** La misma condición que activa el recorrido en `Portada.module.css`. Sin ella, los dos momentos son dos pantallas fijas. */
const RECORRIDO = '(scripting: enabled) and (prefers-reduced-motion: no-preference)';

const recta = (a: number, b: number, x: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const suave = (a: number, b: number, x: number) => { const t = recta(a, b, x); return t * t * (3 - 2 * t); };

/**
 * El scroll lleva la entrada del titular a los apoyos y de ahí a Ventas. `va` son pantallas bajadas desde el inicio: en 0
 * está el titular, de 0.8 a 1.5 los logos están quietos y de ahí la escena se suelta y sube con la página. El titular ya se
 * fue (0.4) cuando los logos empiezan a entrar (0.6): nunca se enciman, ni de ida ni de vuelta.
 */
export function seguirScroll(entrada: HTMLElement, escena: HTMLElement, l: HTMLCanvasElement): () => void {
  if (!matchMedia(RECORRIDO).matches) return () => {};
  let cielo = montarCielo(l);
  const fila = escena.querySelector('section')!;
  let [cuadro, antes, t, va] = [0, 0, 0, -1];
  const primera = entrada.firstElementChild as HTMLElement;
  // Si el titular no cabe en la pantalla (celular acostado), primero se termina de leer.
  const pantallas = () => Math.max(0, (-entrada.getBoundingClientRect().top - Math.max(0, primera.offsetHeight - escena.offsetHeight)) / escena.offsetHeight);
  const poner = (n: string, x: number) => entrada.style.setProperty(n, x.toFixed(4));
  const pintar = () => {
    const azul = suave(0.07, 0.55, va), noche = recta(1.3, 2.35, va);
    poner('--texto', 1 - suave(0.1, 0.4, va));
    poner('--vidrio', 1 - suave(0.1, 0.5, va));
    poner('--logos', suave(0.6, 0.8, va));
    poner('--azul', azul * (1 - noche)); // la imagen fija: solo se ve si no hay WebGL
    entrada.toggleAttribute('data-ido', va > 0.3); // el titular ya no recibe clics
    cielo?.pintar({ azul, noche, filo: suave(0.4, 0.85, va), barre: recta(0.05, 0.7, va), abre: suave(0.42, 0.74, va) }, t);
  };
  const correr = (ahora: number) => {
    const d = antes ? Math.min(ahora - antes, 50) / 1000 : 0;
    antes = ahora;
    t += d;
    // La rueda del ratón avanza a saltos: la luz la sigue con un pelo de inercia. La página nunca se detiene.
    const meta = pantallas();
    va = Math.abs(meta - va) < 0.0005 ? meta : va + (meta - va) * (1 - Math.exp(-d * 14));
    pintar();
    cuadro = requestAnimationFrame(correr);
  };
  const medir = () => {
    const [o, f] = [escena.getBoundingClientRect(), fila.getBoundingClientRect()];
    cielo?.medir({ centro: f.top + f.height / 2 - o.top, medio: f.height / 2 + 26 });
    if (va < 0) va = pantallas();
    pintar();
  };
  const vigia = new IntersectionObserver(([x]) => {
    cancelAnimationFrame(cuadro);
    antes = 0;
    if (x.isIntersecting) cuadro = requestAnimationFrame(correr);
  });
  const talla = new ResizeObserver(medir);
  const perder = () => { cielo = null; l.hidden = true; };
  if (!cielo) l.hidden = true;
  l.addEventListener('webglcontextlost', perder);
  // Con teclado, una liga del titular que recibe el foco ya apagada trae de vuelta la primera pantalla.
  const enfocar = (x: FocusEvent) => {
    if ((x.target as Element).matches(':focus-visible')) setTimeout(() => { if (pantallas() > 0.1) scrollTo({ top: scrollY + entrada.getBoundingClientRect().top }); });
  };
  primera.addEventListener('focusin', enfocar);
  entrada.setAttribute('data-listo', '');
  medir();
  vigia.observe(entrada); talla.observe(escena); talla.observe(fila);
  return () => {
    cancelAnimationFrame(cuadro); vigia.disconnect(); talla.disconnect();
    l.removeEventListener('webglcontextlost', perder);
    primera.removeEventListener('focusin', enfocar);
    for (const a of ['data-listo', 'data-ido', 'style']) entrada.removeAttribute(a);
  };
}
