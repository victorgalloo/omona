import guanajuato from '../../data/mapa/11.json';
import type { Datos } from './mapaMunicipal';

/** Solo servidor: cada página recibe nada más su estado. Para sumar uno: su JSON en data/mapa/ y su renglón aquí. */
export const ESTADOS: Record<string, Datos> = { guanajuato: guanajuato as unknown as Datos };
