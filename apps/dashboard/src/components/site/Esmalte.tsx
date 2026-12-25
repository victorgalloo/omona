import s from './Portada.module.css';

/**
 * El fondo de un bloque blanco: esmalte pulido en imagen fija y, en sus orillas, el cambio de tema ya dibujado. No lleva código
 * en el navegador a propósito: pintarlo por cuadro según el scroll se atrasaba del dedo y trababa la página en celular.
 */
export function Esmalte() {
  return <div aria-hidden="true" className={s.esmalte}><div /></div>;
}
