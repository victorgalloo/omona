'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** A qué hora hace clic Iván y en cuál, desde que la escena entra en pantalla. Termina donde empezó, antes de 5 s. */
const RECORRIDO: [number, string][] = [[1200, 'precisa'], [2700, 'atrevida'], [4200, 'calida']];
const VIAJE = 420;

/**
 * La elección vive en los radios y el CSS hace el cambio, así que funciona sin JavaScript. Esto solo agrega la primera
 * demostración: al entrar en pantalla, el cursor de Iván recorre las tres una vez. Se detiene en cuanto alguien interviene.
 */
export function MarketingVivo({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const escena = ref.current;
    if (!escena) return;
    // El lector de pantalla anuncia lo que elige la persona, no la demostración.
    const anunciar = () => escena.querySelector('[data-leido]')?.setAttribute('aria-live', 'polite');
    const quieta = !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (quieta) return anunciar();
    const relojes: number[] = [];
    const soltar = () => { relojes.forEach(clearTimeout); clearTimeout(calma); removeEventListener('scroll', esperar); delete escena.dataset.va; delete escena.dataset.clic; anunciar(); };
    const alto = () => { soltar(); ojo.disconnect(); escena.dataset.paso = 'entra'; };
    // El recorrido repinta el tablero entero: espera a que la página se quede quieta para no trabar el scroll.
    let calma = 0;
    const esperar = () => { clearTimeout(calma); calma = window.setTimeout(demostrar, 350); };
    const luego = (ms: number, fn: () => void) => relojes.push(window.setTimeout(fn, ms));
    const ojo = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      ojo.disconnect();
      escena.dataset.paso = 'entra';
      addEventListener('scroll', esperar, { passive: true });
      esperar();
    }, { threshold: Math.min(0.12, (0.12 * innerHeight) / escena.offsetHeight) });
    const demostrar = () => {
      removeEventListener('scroll', esperar);
      for (const [ms, valor] of RECORRIDO) {
        luego(ms - VIAJE, () => { escena.dataset.va = valor; });
        luego(ms, () => {
          escena.dataset.clic = '';
          escena.querySelector<HTMLInputElement>(`input[value=${valor}]`)!.checked = true;
        });
        // Tras el clic regresa a la tilde, a seguir dibujando.
        luego(ms + 180, () => { delete escena.dataset.clic; delete escena.dataset.va; });
      }
      luego(RECORRIDO[RECORRIDO.length - 1][0] + 260, soltar);
    };
    escena.dataset.paso = 'espera';
    ojo.observe(escena);
    const eventos = ['pointerdown', 'keydown', 'focusin'] as const;
    eventos.forEach((e) => escena.addEventListener(e, alto));
    return () => { alto(); eventos.forEach((e) => escena.removeEventListener(e, alto)); };
  }, []);
  return <figure ref={ref} data-ficticio="" className={className}>{children}</figure>;
}
