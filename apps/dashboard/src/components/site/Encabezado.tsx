import { Fondo } from './Fondo';
import { FondoLargo } from './FondoLargo';
import s from './Fondo.module.css';
import { Menu } from './Menu';

/**
 * Lo de arriba de una página interior (`.md`): el menú de la portada, el fondo de vidrio que le toca y el lugar que la barra ocupa.
 * `fondo`: el número de la composición, si no sale de la ruta (`lib/composiciones.ts`). `hasta="lema"`: el vidrio baja por toda la página
 * hasta el lema del pie. `claro`: la página va en blanco (el blog); su raíz lleva `data-tema="blanco"` y su pie, `luz` (`HomeFooter`).
 */
export function Encabezado({ hasta, lang, fondo, claro }: { hasta?: 'cabeza' | 'globo' | 'lema'; lang?: 'es' | 'en'; fondo?: number; claro?: boolean }) {
  return (
    <>
      {hasta === 'lema' ? <FondoLargo /> : <Fondo hasta={hasta} n={fondo} claro={claro} />}
      {claro && <div aria-hidden="true" className={s.orilla} />}
      <Menu lang={lang} tema={claro ? 'blanco' : 'negro'} />
      <div aria-hidden="true" className={s.aire} />
    </>
  );
}
