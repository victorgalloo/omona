import muestraJson from '../../data/kit-whatsapp/muestra.json';

/**
 * Producto p-004 «Kit de WhatsApp Business bilingüe» · funciones puras del generador gratis de link y QR
 * (sin servidor, 0 tokens) y la muestra real del kit: data/kit-whatsapp/muestra.json, salida tal cual de
 * ~/.hermes/omona/pmf/entrega/p-004/generar.py muestra (no se edita a mano).
 */

export type Pais = '1' | '52' | '';

/**
 * Número en formato wa.me (solo dígitos, con código de país) o `null` si no cuadra.
 * '1' EE. UU.: 10 dígitos (o 11 empezando en 1) · '52' México: 10 dígitos · '' ya trae código: 10 a 15 dígitos.
 */
export function numeroWa(numero: string, pais: string): string | null {
  const d = String(numero || '').replace(/\D/g, '');
  if (pais === '1') {
    if (d.length === 10) return `1${d}`;
    if (d.length === 11 && d.startsWith('1')) return d;
    return null;
  }
  if (pais === '52') return d.length === 10 ? `52${d}` : null;
  if (pais === '') return d.length >= 10 && d.length <= 15 ? d : null;
  return null;
}

/** Liga wa.me con el mensaje ya escrito (si hay mensaje). */
export function ligaWa(numero: string, mensaje: string): string {
  const m = mensaje.trim();
  return `https://wa.me/${numero.replace(/\D/g, '')}${m ? `?text=${encodeURIComponent(m)}` : ''}`;
}

export type Bilingue = { es: string; en: string };
export type RespuestaRapida = Bilingue & { atajo: string };
export type ServicioMuestra = Bilingue & { desde: string };

export type MuestraKit = {
  generado_por: string;
  ficticio: boolean;
  negocio: string;
  oficio: string;
  zona: string;
  horario: string;
  numero: string;
  numero_bonito: string;
  servicios: ServicioMuestra[];
  respuestas: RespuestaRapida[];
  ausencia: Bilingue;
  saludo: Bilingue;
  link: Bilingue;
  boton_html: string;
  total_respuestas: number;
  archivos: string[];
};

export const MUESTRA: MuestraKit = muestraJson;
