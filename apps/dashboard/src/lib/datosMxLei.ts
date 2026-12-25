/**
 * Datos MX · los estados de GLEIF en español. Son dos campos distintos: el del registro LEI (`situacion`) y el de la
 * entidad (`estado_entidad`). La API y el MCP conservan el valor original; aquí solo se traduce lo que se lee.
 * Significados: LEI-CDF 3.1, https://www.gleif.org/en/lei-data/access-and-use-lei-data/level-1-data-lei-cdf-3-1-format
 */
export const FUENTE_LEI = 'gleif-lei-mexico';

// Los seis primeros son los que hay en el corte de diciembre de 2026; los demás existen en la norma y podrían llegar.
const REGISTRO: Record<string, [string, string]> = {
  ISSUED: ['LEI vigente', 'GLEIF tiene este LEI validado y con su renovación al corriente.'],
  LAPSED: ['LEI sin renovar', 'El LEI no se renovó a tiempo. No significa que la empresa haya dejado de operar.'],
  RETIRED: ['LEI retirado', 'El LEI se retiró porque, según GLEIF, la entidad dejó de operar.'],
  DUPLICATE: ['LEI duplicado', 'La misma entidad tiene otro LEI. Este ya no debe usarse.'],
  ANNULLED: ['LEI anulado', 'El LEI se marcó como erróneo o inválido después de emitirse.'],
  PENDING_TRANSFER: ['LEI en cambio de emisor', 'Se pidió pasar el LEI a otra organización emisora.'],
  PENDING_ARCHIVAL: ['LEI en cambio de emisor', 'El LEI está por pasar a otra organización emisora.'],
  TRANSFERRED: ['LEI transferido', 'El LEI pasó a otra organización emisora.'],
  PENDING_VALIDATION: ['LEI en validación', 'La solicitud del LEI está en revisión.'],
  MERGED: ['LEI de entidad fusionada', 'Según GLEIF, la entidad se fusionó con otra.'],
};
const ENTIDAD: Record<string, string> = {
  ACTIVE: 'Activa en su último reporte',
  INACTIVE: 'Inactiva',
  NULL: 'No aplica',
};
const ALCANCE = 'Es el estado del identificador LEI, no la situación fiscal o legal de la empresa.';

/** Un código que no esté en la norma se muestra tal cual, con «LEI» delante. Lo que no es un código no se toca. */
export const situacionLei = (s: string) => REGISTRO[s]?.[0] || (/^[A-Z_]{4,}$/.test(s) ? 'LEI: ' + s : s);
export const significadoLei = (s: string) => [REGISTRO[s]?.[1], ALCANCE].filter(Boolean).join(' ');
export const entidadLei = (s: string) => ENTIDAD[s] || s;
