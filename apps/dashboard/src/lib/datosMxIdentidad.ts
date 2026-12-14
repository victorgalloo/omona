// Validación estructural; no acredita inscripción, titularidad ni vigencia.
export const RFC12 = /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/;
export const RFC13 = /^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/;
const alfabeto = '0123456789ABCDEFGHIJKLMN&OPQRSTUVWXYZ Ñ';
export function rfcValido(rfc: string) {
  if (!RFC12.test(rfc) || /^X[AE]X010101/.test(rfc)) return false;
  const mes = Number(rfc.slice(5, 7)), dia = Number(rfc.slice(7, 9));
  const fecha = new Date(Date.UTC(2000 + Number(rfc.slice(3, 5)), mes - 1, dia));
  if (fecha.getUTCMonth() !== mes - 1 || fecha.getUTCDate() !== dia) return false;
  const suma = [...` ${rfc.slice(0, -1)}`].reduce((n, c, i) => n + alfabeto.indexOf(c) * (13 - i), 0);
  return '0123456789A'[(11 - suma % 11) % 11] === rfc[11];
}

export const sociedad = /\b(?:S ?A(?: ?B| ?S| ?P ?I)?|S ?DE ?R ?L|S ?C|A ?C|S ?R ?L|S ?C ?L|I ?A ?P)(?: DE C ?V)?$/;
export const excluido = (s: string) => /\b(?:UNIVERSI|ESCUELA|COLEGIO|EDUCACI|EDUCATIV|PREESCOLAR|PREPARATORIA|ACADEMIA|ARMAMENTO|ARMERIA|ARMAS|MUNICIONES|CARTUCHOS)|@|\d{7}|[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}/i.test(s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
export function validaConsulta(q: string): 'persona' | 'invalida' | null {
  if (q.length > 80 || /[\r\n\t]/.test(q)) return 'invalida';
  const s = q.trim().toUpperCase();
  if (RFC13.test(s.replace(/[ .-]/g, ''))) return 'persona';
  if (rfcValido(s)) return null;
  if (s.length > 80 || !/^[A-ZÁÉÍÓÚÜÑ][A-ZÁÉÍÓÚÜÑ .,&'-]+$/.test(s) || excluido(s)) return 'invalida';
  const n = s.replace(/[.,]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!/[A-ZÁÉÍÓÚÜÑ]{3}/.test(n)) return 'invalida';
  // Para varias palabras pedimos un indicador empresarial, no nombres de personas.
  return !n.includes(' ') || sociedad.test(n) || /\b(GRUPO|INDUSTRIAS|COMERCIALIZADORA|EMPRESAS|INDUSTRIAL|CONSTRUCTORA|ALIMENTOS|SEGUROS|TRANSPORTES|SERVICIOS|CORPORATIVO|BANCO|CONSEJO|DISTRIBUIDORA|MANUFACTURAS|INMOBILIARIA)\b/.test(n) || n === 'EL PUERTO DE LIVERPOOL' ? null : 'invalida';
}
export const ligaPublica = (url?: string) => url && /^https?:\/\/[a-z0-9.-]+\//i.test(url) ? url : '';
