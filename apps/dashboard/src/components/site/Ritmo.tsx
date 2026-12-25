import type { ReactNode } from 'react';
import { Esmalte } from './Esmalte';
import s from './Portada.module.css';

/** Los dos fondos del sitio. Sus colores son variables: `[data-tema]` en `globals.css`. */
export type Tema = 'negro' | 'blanco';
export type Paso = [Tema, (p: { tema: Tema }) => ReactNode];

/**
 * El ritmo de la página: cada renglón es una sección con su tema. Las vecinas del mismo tema comparten un solo fondo, sin línea
 * entre ellas, y donde el tema cambia el bloque blanco dibuja el cambio en su orilla. Mover o repintar una sección es mover o
 * cambiar su renglón. El primero llega de los apoyos, que ya terminan en blanco (`une`).
 */
export function Ritmo({ pasos }: { pasos: Paso[] }) {
  const bloques: { tema: Tema; pasos: Paso[] }[] = [];
  for (const paso of pasos) {
    const ultimo = bloques[bloques.length - 1];
    if (ultimo?.tema === paso[0]) ultimo.pasos.push(paso);
    else bloques.push({ tema: paso[0], pasos: [paso] });
  }
  return bloques.map(({ tema, pasos: suyos }, i) => (
    <div key={i} data-tema={tema} data-amanece={(tema === 'blanco' && i > 0) || undefined} data-anochece={(tema === 'blanco' && i < bloques.length - 1) || undefined} data-une={(tema === 'blanco' && i === 0) || undefined} className={s.bloque}>
      {tema === 'blanco' && <Esmalte />}
      {suyos.map(([, Seccion], k) => <Seccion key={k} tema={tema} />)}
    </div>
  ));
}
