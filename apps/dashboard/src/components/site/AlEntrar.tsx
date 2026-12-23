'use client';

import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';

/**
 * Figura que marca `data-paso` para que el CSS cuente su animación una sola vez: «espera» hasta que se ve casi entera
 * y entonces «entra». Sin JavaScript o con movimiento reducido no se marca y se queda completa.
 */
export function AlEntrar(props: ComponentPropsWithoutRef<'figure'>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const figura = ref.current;
    if (!figura || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    figura.dataset.paso = 'espera';
    // En pantallas bajas la figura no cabe entera: basta con que llene la mayor parte.
    const threshold = Math.min(0.9, (0.7 * innerHeight) / figura.offsetHeight);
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
