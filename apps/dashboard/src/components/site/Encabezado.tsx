import { Fondo } from './Fondo';
import { FondoLargo } from './FondoLargo';
import s from './Fondo.module.css';
import { Menu } from './Menu';
import type { Tema } from './Ritmo';

/**
 * Lo de arriba de una página interior (`.md`): el menú de la portada, el fondo de vidrio que le toca y el lugar que la barra ocupa.
 * `fondo`: el número de la composición, si no sale de la ruta (`lib/composiciones.ts`). `hasta="lema"`: el vidrio baja por toda la página
 * hasta el lema del pie; `"nada"`: la página abre con su propia imagen. `tema`: el del bloque con el que abre la página; blanco, si no se dice.
 */
export function Encabezado({ hasta, lang, fondo, tema = 'blanco' }: { hasta?: 'cabeza' | 'lema' | 'nada'; lang?: 'es' | 'en'; fondo?: number; tema?: Tema }) {
  return (
    <>
      {hasta === 'lema' ? <FondoLargo /> : hasta !== 'nada' && <Fondo n={fondo} claro={tema === 'blanco'} />}
      {tema === 'blanco' && <div aria-hidden="true" className={s.orilla} />}
      <Menu lang={lang} tema={tema} />
      <div aria-hidden="true" className={s.aire} />
    </>
  );
}
