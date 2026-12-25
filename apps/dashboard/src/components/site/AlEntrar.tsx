'use client';

import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';

/**
 * Figura que marca `data-paso` para que el CSS cuente su animación una sola vez: «espera» hasta que se ve buena parte
 * y entonces «entra». Sin JavaScript o con movimiento reducido no se marca y se queda completa.
 */
export function AlEntrar(props: ComponentPropsWithoutRef<'figure'>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const figura = ref.current;
    if (!figura || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    figura.dataset.paso = 'espera';
    // Quien se detiene a media figura ya la ve contarse: arranca a la mitad, o cuando llena cuatro décimos de la pantalla.
    const threshold = Math.min(0.5, (0.4 * innerHeight) / figura.offsetHeight);
    const ojo = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      figura.dataset.paso = 'entra';
      ojo.disconnect();
    }, { threshold });
    ojo.observe(figura);
    return () => ojo.disconnect();
  }, []);
  return <figure ref={ref} {...props} />;
}
