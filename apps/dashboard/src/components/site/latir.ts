/**
 * Dibuja a 30 cuadros por segundo mientras el lienzo está en pantalla y la página quieta: el movimiento es lento, la pausa no se nota
 * y todo el equipo queda para el dedo; con el menú abierto (`data-menu`) o el globo en movimiento (`data-globo`) también se detiene. Lo único que mueve el dibujo es el tiempo. `lento` avisa si el equipo no da ni para eso.
 */
export function latir(lienzo: Element, pintar: (segundos: number) => void, lento?: () => void): () => void {
  let [cuadro, antes, t, cuenta, suma, movio] = [0, 0, 0, 0, 0, -1e4];
  const alMover = () => { movio = performance.now(); };
  const correr = (ahora: number) => {
    cuadro = requestAnimationFrame(correr);
    if (performance.now() - movio < 260 || 'menu' in document.documentElement.dataset || 'globo' in document.documentElement.dataset) { antes = 0; return; }
    const paso = antes ? ahora - antes : 34;
    if (paso < 30) return;
    antes = ahora;
    t += Math.min(paso, 100) / 1000;
    if (paso < 250) { suma += paso; cuenta++; }
    if (cuenta === 30) { if (suma / cuenta > 48) lento?.(); suma = cuenta = 0; }
    pintar(t);
  };
  const vigia = new IntersectionObserver(([x]) => {
    cancelAnimationFrame(cuadro);
    antes = 0;
    if (x.isIntersecting) cuadro = requestAnimationFrame(correr);
  });
  addEventListener('scroll', alMover, { passive: true });
  vigia.observe(lienzo);
  return () => { cancelAnimationFrame(cuadro); vigia.disconnect(); removeEventListener('scroll', alMover); };
}

export const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
