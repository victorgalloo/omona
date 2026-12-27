import { Fondo } from './Fondo';
import s from './Fondo.module.css';
import { Menu } from './Menu';

/**
 * Lo de arriba de una página interior (`.md`): el menú de la portada, el fondo de vidrio que le toca y el lugar que la barra ocupa.
 * `fondo`: el número de la composición, si no sale de la ruta (`lib/composiciones.ts`).
 */
export function Encabezado({ hasta, lang, fondo }: { hasta?: 'cabeza' | 'globo'; lang?: 'es' | 'en'; fondo?: number }) {
  return (
    <>
      <Fondo hasta={hasta} n={fondo} />
      <Menu lang={lang} />
      <div aria-hidden="true" className={s.aire} />
    </>
  );
}
