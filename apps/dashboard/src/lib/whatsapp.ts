/**
 * Destino del botón flotante de WhatsApp (`components/site/BotonWhatsApp.tsx`), en un módulo sin `'use client'` para
 * que también lo use la portada desde el servidor (la ficha «¿No ves el tuyo? Escríbenos», 2-dic-2026). Abre el chat
 * con el número de Victor y un saludo que dice desde qué página llegan.
 */
export const WHATSAPP_NUMERO = '524779083304';

export const esIngles = (ruta: string) => ruta === '/about' || ruta === '/en' || ruta.startsWith('/en/');

export function whatsappHref(ruta: string) {
  const pagina = `omona.tech${ruta === '/' ? '' : ruta}`;
  const texto = esIngles(ruta) ? `Hi Victor, I'm coming from ${pagina}` : `Hola Victor, vengo de ${pagina}`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}
