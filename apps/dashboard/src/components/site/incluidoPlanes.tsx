import { Fragment, type ReactNode } from 'react';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Los agentes de seguimiento y de ficha ya no tienen precio propio (Victor, 2-dic-2026: «Los absorben»): donde iba
 * el precio va `INCLUIDO_PLANES`. Los textos (FAQ, subtítulos) siguen siendo string para el JSON-LD; al pintarlos,
 * esto vuelve liga a `/#planes` la frase donde aparezca.
 */
export function conLigaPlanes(texto: string, cls: string): ReactNode {
  const frase = texto.includes(INCLUIDO_PLANES.es) ? INCLUIDO_PLANES.es : texto.includes(INCLUIDO_PLANES.en) ? INCLUIDO_PLANES.en : null;
  if (!frase) return texto;
  const [antes, ...resto] = texto.split(frase);
  return (
    <Fragment>
      {antes}
      <a href={INCLUIDO_PLANES.href} className={cls}>
        {frase}
      </a>
      {resto.join(frase)}
    </Fragment>
  );
}
