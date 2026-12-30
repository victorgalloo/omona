/**
 * Lo que dice y cuánto dura el ejemplo animado de la plataforma. Cada texto sale de la plataforma o de su catálogo: si allá cambia, se cambia
 * aquí. La empresa, Rosa, el archivo y los avances son ficticios.
 */
export const ROTULOS = ['Ejemplo con datos ficticios', 'ISO 27001, en desarrollo'] as const;

export const CONTROL = {
  titulo: 'Accesos de quien ya salió',
  listo: 'Nadie que ya salió conserva acceso.',
  porque: 'Va primero porque esa persona puede entrar hoy mismo.',
  responsable: 'Operaciones',
  prueba: 'Lista de todas las salidas del periodo, con la fecha en que se quitó cada acceso',
  otra: 'Lista de usuarios de tu correo comparada con las salidas',
};
export const SOC2 = 'SOC 2 es el informe de seguridad que muchas empresas de Estados Unidos piden a sus proveedores.';
export const ARCHIVO = 'salidas-ejemplo.pdf';

/** Lo que la plataforma busca en esa lista: cuatro de sus seis puntos. El último no sale en celular. */
export const PUNTOS = [
  'Cada salida tiene la fecha en que se quitó el acceso',
  'El acceso se quitó a más tardar el siguiente día hábil',
  'Dice de dónde salió la lista',
  'Dice qué periodo cubre y el periodo es reciente',
];

/** Puntos de ISO 27001 a los que esta prueba ayuda. Ninguno queda completo solo con ella. */
export const ISO = ['Dar y quitar permisos', 'Identidades de punta a punta', 'Obligaciones después de salir'];
export const AVANCE = { soc2: 31, iso: 12, de: 50 };

/** Los momentos, en orden, con lo que dura cada uno en milisegundos. Una vuelta: 15.8 s. */
export const MOMENTOS = [
  ['inicio', 2500], ['apunta-inicio', 500], ['oprime-inicio', 350], ['control', 2200], ['apunta-control', 500], ['oprime-control', 350], ['leyendo', 700],
  ['punto-1', 550], ['punto-2', 550], ['punto-3', 550], ['punto-4', 550], ['espera', 1300], ['aprobada', 1000], ['listo', 500], ['suma', 3700],
] as const;
export type Momento = (typeof MOMENTOS)[number][0];

/** Lo mismo, contado una sola vez para quien usa lector de pantalla. */
export const EN_PALABRAS = `Ejemplo de la plataforma de Omona con datos ficticios. Una empresa prepara SOC 2. La plataforma le dice qué atender primero: ${CONTROL.titulo.toLowerCase()}. Muestra qué prueba falta y quién es responsable. Revisa el documento punto por punto, otra persona de la empresa lo aprueba y el control queda listo: ${AVANCE.soc2 + 1} de ${AVANCE.de}. La misma prueba también cuenta, en parte, para ISO 27001, que está en desarrollo.`;
