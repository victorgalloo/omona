import type { Viewport } from 'next';
import type { ReactNode } from 'react';

/** Lo que se queda en negro completo, con el fondo de la ventana y los avisos incluidos (globals.css: `:root:has([data-pagina='negro'])`). */
export const viewportNegro: Viewport = { themeColor: '#000000', colorScheme: 'dark' };

/** El panel privado. */
export function Privado({ children }: { children: ReactNode }) {
  return <div data-pagina="negro" data-tema="negro" className="contents">{children}</div>;
}
