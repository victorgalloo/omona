import { Encabezado } from '../site/Encabezado';

/**
 * El encabezado de las páginas interiores, con el nombre que ya usan. No dibuja nada propio: entrega el menú de la portada y el fondo de
 * vidrio (`Encabezado`). `lang="en"` cambia los rótulos y las ligas del menú; `fondo`, la composición, si no sale de la ruta; `claro`, a blanco.
 */
export function LandingNav({ lang, fondo, hasta, claro }: { lang?: 'es' | 'en'; fondo?: number; hasta?: 'lema'; claro?: boolean } = {}) {
  return <Encabezado lang={lang} fondo={fondo} hasta={hasta} claro={claro} />;
}
