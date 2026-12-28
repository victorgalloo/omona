import type { ReactNode } from 'react';
import s from './Portada.module.css';

/** Los dos fondos del sitio. Sus colores son variables: `[data-tema]` en `globals.css`. */
export type Tema = 'negro' | 'blanco';
export type Paso = [Tema, (p: { tema: Tema }) => ReactNode];

/**
 * El ritmo de la página: cada renglón es una sección con su tema. Las vecinas del mismo tema comparten un solo fondo, sin línea
 * entre ellas, y donde el tema cambia el bloque blanco lleva un arco de luz en su orilla. Mover o repintar una sección es mover o
 * cambiar su renglón. `tras`: el fondo de lo que va antes.
 */
export function Ritmo({ pasos, tras = 'blanco' }: { pasos: Paso[]; tras?: Tema }) {
  const bloques: { tema: Tema; pasos: Paso[] }[] = [];
  for (const paso of pasos) {
    const ultimo = bloques[bloques.length - 1];
    if (ultimo?.tema === paso[0]) ultimo.pasos.push(paso);
    else bloques.push({ tema: paso[0], pasos: [paso] });
  }
  return bloques.map(({ tema, pasos: suyos }, i) => {
    const [amanece, anochece] = [tema === 'blanco' && (i ? true : tras === 'negro'), tema === 'blanco' && i < bloques.length - 1];
    return (
      <div key={i} data-tema={tema} data-amanece={amanece || undefined} data-anochece={anochece || undefined} className={s.bloque}>
        {amanece && <div aria-hidden="true" data-arco="amanece" className={`${s.arco} ${s.amanece}`} />}
        {anochece && <div aria-hidden="true" data-arco="anochece" className={`${s.arco} ${s.anochece}`} />}
        {suyos.map(([, Seccion], k) => <Seccion key={k} tema={tema} />)}
      </div>
    );
  });
}
