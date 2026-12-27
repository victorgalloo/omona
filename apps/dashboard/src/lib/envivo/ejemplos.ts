/** Cuatro lugares revisados a ojo: las dos fotos son de la misma zona y el cambio se nota. */
export type Ejemplo = { id: string; n: string; la: number; lo: number; km: number; de: number; a: number; fechas: [string, string]; que: string };
export const EJEMPLOS: Ejemplo[] = [
  { id: 'aifa', n: 'Aeropuerto Felipe Ángeles', la: 19.745, lo: -99.025, km: 12, de: 2018, a: 2026, fechas: ['2018-03-28', '2026-02-09'], que: 'En 2018 se ve la pista de la base aérea de Santa Lucía. En 2026 ya está el aeropuerto con sus pistas nuevas.' },
  { id: 'dosbocas', n: 'Refinería de Dos Bocas, Tabasco', la: 18.425, lo: -93.2, km: 12, de: 2018, a: 2026, fechas: ['2018-01-11', '2026-02-03'], que: 'El terreno verde junto al puerto en 2018 es la refinería en 2026.' },
  { id: 'tulumaero', n: 'Aeropuerto de Tulum', la: 20.18, lo: -87.66, km: 12, de: 2018, a: 2026, fechas: ['2018-10-27', '2026-02-09'], que: 'Donde en 2018 solo había selva, en 2026 hay un aeropuerto y su camino.' },
  { id: 'cuitzeo', n: 'Lago de Cuitzeo, Michoacán', la: 19.95, lo: -101.1, km: 24, de: 2018, a: 2024, fechas: ['2018-01-10', '2024-02-28'], que: 'En enero de 2018 tenía agua. En febrero de 2024 casi todo lo que se ve es fondo seco.' },
];
