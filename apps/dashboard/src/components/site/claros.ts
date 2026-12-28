/** Los tramos blancos de la página, en pixeles desde arriba: una pieza de vidrio cambia de tinta al pasar de ahí a un bloque negro. */
export function clarosDe(): [de: number, a: number][] {
  const caja = (x: Element) => { const c = x.getBoundingClientRect(); return [c.top + scrollY, c.bottom + scrollY]; };
  // En el arco de luz que une un blanco con un negro, el cambio de tinta va a la mitad.
  const arcos = (cual: string) => [...document.querySelectorAll(`[data-arco="${cual}"]`)].map((x) => { const [de, a] = caja(x); return { de, a, mitad: de + (a - de) * 0.46 }; });
  const [baja, sube] = [arcos('anochece'), arcos('amanece')], junto = (x: number, y: number) => Math.abs(x - y) < 6;
  const noches = [...document.querySelectorAll('[data-tema="negro"]:not(header, a, button)')].map((x) => {
    const [de, a] = caja(x);
    return [baja.find((k) => junto(k.de, de) || junto(k.a, de))?.mitad ?? de, sube.find((k) => junto(k.de, a))?.mitad ?? a];
  }).sort(([a], [z]) => a - z);
  const claros: [number, number][] = [];
  let desde = 0;
  for (const [de, a] of noches) {
    if (de > desde) claros.push([desde, de]);
    desde = Math.max(desde, a);
  }
  return [...claros, [desde, Infinity]];
}
