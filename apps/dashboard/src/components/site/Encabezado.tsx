import { Fondo } from './Fondo';
import s from './Fondo.module.css';
import { Menu } from './Menu';

/** Lo de arriba de una página interior (`.md`): el menú de la portada, el fondo de vidrio que le toca y el lugar que la barra ocupa. */
export function Encabezado({ hasta }: { hasta?: 'cabeza' | 'globo' }) {
  return (
    <>
      <Fondo hasta={hasta} />
      <Menu />
      <div aria-hidden="true" className={s.aire} />
    </>
  );
}
