/** Los tramos blancos de la página, en pixeles desde arriba: una pieza de vidrio cambia de tinta al pasar sobre ellos. */
export function clarosDe(): [de: number, a: number][] {
  // El arco de luz entre negro y blanco: el cambio de tinta va a la mitad.
  const mitad = (x: Element | null) => { const c = x?.getBoundingClientRect(); return c && c.top + scrollY + c.height * 0.46; };
  return [...document.querySelectorAll('main [data-tema="blanco"], .md[data-tema="blanco"]')].map((x) => [
    mitad(x.querySelector('[data-arco="amanece"]')) ?? 0,
    mitad(x.querySelector('[data-arco="anochece"]')) ?? Infinity,
  ]);
}
