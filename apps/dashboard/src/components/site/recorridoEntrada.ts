import { montarAnillo } from './anilloApoyos';
import type { Tema } from './Ritmo';

/** La misma condición que activa el recorrido en `Portada.module.css`. Sin ella, los dos momentos son dos pantallas fijas. */
const RECORRIDO = '(scripting: enabled) and (prefers-reduced-motion: no-preference)';

/** Donde cabe el recorrido fijo. En celular no: al parar a medio camino solo se veía el anillo borroso, sin titular ni logos. */
const AMPLIA = '(min-width: 900px) and (min-height: 521px)';

const recta = (a: number, b: number, x: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const suave = (a: number, b: number, x: number) => { const t = recta(a, b, x); return t * t * (3 - 2 * t); };

/**
 * El scroll lleva la entrada del titular a los apoyos y de ahí a lo que sigue. `va` son pantallas bajadas desde el inicio: en 0
 * está el titular, de 0.8 a 1.5 los logos están quietos y de ahí la escena se suelta y sube con la página. El titular ya se
 * fue (0.4) cuando los logos empiezan a entrar (0.6): nunca se enciman, ni de ida ni de vuelta.
 *
 * `sale` es el tema de lo que sigue. Hacia el blanco la escena espera un tercio de pantalla más: los logos se apagan sobre el azul (1.52),
 * la luz del anillo crece hasta blanquear la orilla de abajo (1.85) y ahí se suelta, con el resto terminando de encenderse.
 */
export function seguirScroll(entrada: HTMLElement, escena: HTMLElement, l: HTMLCanvasElement, sale: Tema): () => void {
  if (!matchMedia(RECORRIDO).matches) return () => {};
  const amplia = matchMedia(AMPLIA);
  // En celular el anillo nunca pasa por el desenfoque: esos cuadros no se bajan.
  let anillo = montarAnillo(l, () => pintar(), amplia.matches ? 0 : 0.8);
  const aro = escena.querySelector<HTMLElement>('[data-aro]')!;
  let [cuadro, antes, t, va] = [0, 0, 0, -1];
  const primera = entrada.firstElementChild as HTMLElement;
  const alto = () => escena.offsetHeight - franja; // sin la franja donde amanece en celular
  // Si el titular no cabe en la pantalla (celular acostado), primero se termina de leer.
  const pantallas = () => Math.max(0, (-entrada.getBoundingClientRect().top - Math.max(0, primera.offsetHeight - alto())) / alto());
  const blanco = sale === 'blanco';
  let franja = 0;
  const poner = (n: string, x: number) => entrada.style.setProperty(n, x.toFixed(4));
  const pintar = () => {
    if (!amplia.matches) {
      // Dos pantallas normales: titular y logos siempre a la vista, el anillo nítido y girando apenas con el scroll.
      for (const n of ['--texto', '--vidrio', '--logos', '--azul']) entrada.style.removeProperty(n);
      for (const a of ['data-ido', 'data-sin-vidrio']) entrada.removeAttribute(a);
      anillo?.pintar({ azul: 1, noche: 0, alba: blanco ? recta(0.95, 1.95, va) : 0, franja, aro: 1, baja: 0.003 * Math.sin(t * 0.5), giro: 0.88 + 0.28 * Math.max(0, va) + 0.045 * Math.sin(t * 0.36) });
      return;
    }
    const azul = suave(0.07, 0.55, va), noche = blanco ? 0 : recta(1.3, 2.35, va), alba = blanco ? recta(1.3, 2.7, va) : 0;
    poner('--texto', 1 - suave(0.1, 0.4, va));
    poner('--vidrio', 1 - suave(0.08, 0.42, va));
    poner('--logos', suave(0.6, 0.8, va) * (blanco ? 1 - suave(1.3, 1.52, va) : 1));
    poner('--alba', suave(0.12, 0.39, alba)); // solo se ve si no hay WebGL
    poner('--azul', azul * (1 - noche)); // el anillo fijo: solo se ve si no hay WebGL
    entrada.toggleAttribute('data-ido', va > 0.3); // el titular ya no recibe clics
    entrada.toggleAttribute('data-sin-vidrio', va >= 0.42); // el vidrio negro ya no se ve: `Entrada` deja de dibujarlo
    // El anillo llega a su sitio en 0.88, con los logos ya a la vista; de ahí gira apenas con el scroll y, quieto, con una deriva.
    const llega = recta(0.18, 0.88, va), reposo = suave(0.7, 0.95, va);
    anillo?.pintar({
      azul, noche, alba, franja: 0, aro: suave(0.14, 0.42, va), baja: 0.34 * (1 - llega) ** 2 + 0.003 * Math.sin(t * 0.5) * reposo,
      giro: llega + Math.max(0, va - 0.88) * 0.5 + 0.045 * Math.sin(t * 0.36) * reposo,
    });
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
    const [o, c] = [escena.getBoundingClientRect(), aro.getBoundingClientRect()];
    franja = parseFloat(getComputedStyle(escena).paddingBottom) || 0;
    anillo?.medir({ x: c.left - o.left, y: c.top - o.top, w: c.width, h: c.height });
    if (va < 0) va = pantallas();
    pintar();
  };
  const vigia = new IntersectionObserver(([x]) => {
    cancelAnimationFrame(cuadro);
    antes = 0;
    if (x.isIntersecting) cuadro = requestAnimationFrame(correr);
  });
  const talla = new ResizeObserver(medir);
  const perder = () => { anillo = null; l.hidden = true; };
  if (!anillo) l.hidden = true;
  l.addEventListener('webglcontextlost', perder);
  // Con teclado, una liga del titular que recibe el foco ya apagada trae de vuelta la primera pantalla.
  const enfocar = (x: FocusEvent) => {
    if ((x.target as Element).matches(':focus-visible')) setTimeout(() => { if (amplia.matches && pantallas() > 0.1) scrollTo({ top: scrollY + entrada.getBoundingClientRect().top }); });
  };
  primera.addEventListener('focusin', enfocar);
  entrada.setAttribute('data-listo', '');
  medir();
  vigia.observe(entrada); talla.observe(escena); talla.observe(aro);
  return () => {
    cancelAnimationFrame(cuadro); vigia.disconnect(); talla.disconnect(); anillo?.soltar();
    l.removeEventListener('webglcontextlost', perder);
    primera.removeEventListener('focusin', enfocar);
    for (const a of ['data-listo', 'data-ido', 'data-sin-vidrio', 'style']) entrada.removeAttribute(a);
  };
}
