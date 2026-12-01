/**
 * Autotest de lib/recordatorio.ts: arma los 8 giros × 5 momentos × 3 canales en los dos idiomas
 * (con datos completos y con los opcionales vacíos) y falla si algún texto sale vacío, trae
 * «undefined», llaves o doble espacio, o si algún SMS no termina con su línea STOP.
 * Uso: ../../node_modules/.bin/tsx scripts/recordatorio-selftest.ts
 */
import { CANALES, GIROS, MOMENTOS, armarMensaje, waLink, type DatosRecordatorio } from '../src/lib/recordatorio';
import { codificacionSms } from '../src/lib/buzon';

const STOP = ['Reply STOP to opt out.', 'Responda STOP para darse de baja.', 'Responde STOP para darte de baja.'];

const llenos: Partial<DatosRecordatorio> = {
  negocio: 'Clínica Dental Sonrisa',
  cliente: 'Ana',
  fecha: 'martes 9 de diciembre',
  fechaEn: 'Tuesday, Dec 9',
  hora: '10:00',
  direccion: '100 Main St, Houston, TX',
  telefono: '713-555-0100',
  horasAviso: 24,
  cuota: '25',
};
const vacios: Partial<DatosRecordatorio> = { negocio: '' };

const errores: string[] = [];
let n = 0;
let maxSeg = 0;

for (const base of [llenos, vacios]) {
  for (const g of GIROS)
    for (const m of MOMENTOS)
      for (const c of CANALES) {
        const d = { ...base, giro: g.id, momento: m.id, canal: c.id, orden: 'es-en' } as DatosRecordatorio;
        const r = armarMensaje(d);
        const id = `${g.id}/${m.id}/${c.id}/${base === llenos ? 'llenos' : 'vacios'}`;
        const textos: [string, string | undefined][] = [
          ['es', r.es],
          ['en', r.en],
          ['bilingue', r.bilingue],
        ];
        if (c.id === 'correo') textos.push(['asuntoEs', r.asuntoEs], ['asuntoEn', r.asuntoEn]);
        for (const [k, t] of textos) {
          n++;
          if (!t || !t.trim()) errores.push(`${id} ${k}: vacío`);
          else {
            if (t.includes('undefined')) errores.push(`${id} ${k}: undefined`);
            if (/[{}]/.test(t)) errores.push(`${id} ${k}: llaves`);
            if (/ {2}/.test(t)) errores.push(`${id} ${k}: doble espacio`);
            if (/\.\.|\s[.,]|,,/.test(t)) errores.push(`${id} ${k}: puntuación rara`);
            if (c.id === 'sms' && !STOP.some((s) => t.endsWith(s))) errores.push(`${id} ${k}: SMS sin STOP al final`);
            if (c.id !== 'sms' && t.includes('STOP')) errores.push(`${id} ${k}: STOP fuera de SMS`);
            if (c.id === 'sms' && k !== 'bilingue') maxSeg = Math.max(maxSeg, codificacionSms(t).segmentos);
          }
        }
        // Cada versión por separado debe venir sola en el orden de un idioma.
        for (const o of ['es', 'en'] as const) {
          const s = armarMensaje({ ...d, orden: o });
          if (!s[o] || s.bilingue) errores.push(`${id} orden ${o}: mal`);
        }
      }
}

if (waLink('Hola 1', '+52 (81) 1234-5678') !== 'https://wa.me/528112345678?text=Hola%201') errores.push('waLink con número');
if (waLink('a&b') !== 'https://wa.me/?text=a%26b') errores.push('waLink sin número');

if (errores.length) {
  console.error(errores.slice(0, 40).join('\n'));
  console.error(`\n${errores.length} errores en ${n} textos`);
  process.exit(1);
}
console.log(`ok: ${n} textos revisados; SMS más largo (un idioma): ${maxSeg} segmentos`);
