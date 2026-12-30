/**
 * Lo que dice y cuánto dura el ejemplo animado de la plataforma. Cada texto sale de la plataforma o de su catálogo: si allá cambia, se cambia
 * aquí. La empresa, Rosa, el archivo y los avances son ficticios.
 */
export const ROTULOS = ['Ejemplo con datos ficticios', 'ISO 27001, en desarrollo'] as const;

/** Une el pentest, que es de lo que habla la entrada, con el panel. Se ve todo el ciclo. No dice que el simulacro incluya la plataforma: es aparte. */
export const PUENTE = 'Tu pentesting también sirve como evidencia para SOC 2.';

/** El control del ejemplo es el pentest mismo, para que la entrada y el panel hablen de lo mismo. */
export const CONTROL = {
  titulo: 'Prueba de seguridad por un tercero',
  pide: 'Una vez al año, una empresa externa intenta encontrar fallas en tu servicio, con permiso por escrito, y entrega un reporte.',
  responsable: 'Tecnología',
  evidencias: ['Resumen de la prueba externa con fecha y alcance', 'Comprobación de que lo grave se corrigió'],
};
export const SOC2 = ['SOC 2 es el informe de seguridad que muchas empresas de Estados Unidos piden a sus proveedores.', 'Lo emite un auditor independiente.'];
export const ARCHIVO = 'arreglos-ejemplo.pdf';

/** Lo que la plataforma busca en la segunda evidencia: cuatro de sus cinco puntos. En celular, tres. */
export const PUNTOS = [
  'Nombra cada falla grave de la prueba',
  'Cada falla grave tiene fecha de corrección',
  'Dice cómo se comprobó la corrección',
  'Tiene fecha y sigue vigente',
];

/** Puntos de ISO 27001 a los que ayuda este control. Ninguno queda completo solo con él. */
export const ISO = ['Fallas conocidas', 'Pruebas de seguridad', 'Auditar sin causar daño'];
/** Este control va en el lugar 48 de 50: cuando toca, ya hay 47 listos. */
export const AVANCE = { soc2: 47, iso: 12, de: 50 };

/** Los momentos, en orden, con lo que dura cada uno en milisegundos. Una vuelta: 18.5 s. */
export const MOMENTOS = [
  ['inicio', 3200], ['apunta-inicio', 500], ['oprime-inicio', 300], ['control', 1900], ['apunta-control', 450], ['oprime-control', 300], ['leyendo', 600],
  ['punto-1', 500], ['punto-2', 500], ['punto-3', 500], ['punto-4', 500], ['espera', 1300], ['aprobada', 1600], ['listo', 450], ['suma', 5900],
] as const;
export type Momento = (typeof MOMENTOS)[number][0];

/** Lo mismo, contado una sola vez para quien usa lector de pantalla. */
export const EN_PALABRAS = `Ejemplo de la plataforma de Omona con datos ficticios. ${PUENTE} Una empresa prepara SOC 2 y la plataforma le dice qué atender primero: ${CONTROL.titulo.toLowerCase()}. Muestra qué evidencia falta y quién es responsable. Revisa el documento punto por punto, otra persona de la empresa lo aprueba y el control queda listo: ${AVANCE.soc2 + 1} de ${AVANCE.de}. La misma evidencia también cuenta, en parte, para ISO 27001, que está en desarrollo.`;
