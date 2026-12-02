import { BASE, ORG_ID } from '@/lib/entidad';
import { IMPLEMENTAR, PLANES, PLANES_INCLUYE, PLANES_TITULAR } from '@/lib/portada';
import { PLANES_EN, PLANES_EN_INTRO } from '@/lib/planesEn';

/**
 * El servicio «Implementación de inteligencia artificial para negocios» en JSON-LD (encargo del 2-dic-2026). UN solo
 * nodo con el mismo `@id` en la portada, en /implementar-inteligencia-artificial-en-tu-negocio y en
 * /en/ai-implementation-services, para que buscadores y asistentes lo unan como una sola cosa. `provider` es la
 * organización de `lib/entidad.ts` (su `@id`). Planes y precios salen de `PLANES`: nada se copia a mano.
 */
export const SERVICIO_ID = `${BASE}${IMPLEMENTAR.es.href}#servicio`;

/** «USD 1,000 al mes» → 1000. */
export function precioNumero(precio: string): number {
  const m = precio.match(/[\d,]+(?:\.\d+)?/);
  return m ? Number(m[0].replace(/,/g, '')) : 0;
}

export function servicioIA() {
  return {
    '@type': 'Service',
    '@id': SERVICIO_ID,
    name: 'Implementación de inteligencia artificial para negocios',
    alternateName: 'AI implementation services for small business',
    serviceType: 'Implementación de inteligencia artificial',
    description: `Empleados digitales que operan procesos de tu negocio en español e inglés, llave en mano. ${PLANES_INCLUYE}`,
    url: `${BASE}${IMPLEMENTAR.es.href}`,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'Country', name: 'United States', identifier: 'US' },
      { '@type': 'Country', name: 'Mexico', identifier: 'MX' },
    ],
    availableLanguage: ['es', 'en'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: PLANES_TITULAR,
      itemListElement: PLANES.map((p) => {
        const price = precioNumero(p.precio);
        return {
          '@type': 'Offer',
          name: `Plan ${p.nombre}`,
          description: `${p.empleados}. ${p.uso}.`,
          url: `${BASE}${IMPLEMENTAR.es.href}#planes`,
          price,
          priceCurrency: 'USD',
          priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'USD', unitText: 'MONTH' },
        };
      }),
    },
  };
}

/**
 * Las dos entradas (una por idioma) de /llms.txt y /llms-full.txt, con los planes de `PLANES` / `PLANES_EN`. Mismo
 * texto en los dos archivos.
 */
export function lineasLlmsServicioIA(): string[] {
  const en = PLANES_EN.map((p) => `«${p.nombre}» ${p.precio} (${p.empleados}; ${p.uso})`).join('; ');
  const es = PLANES.map((p) => `«${p.nombre}» ${p.precio} (${p.empleados}; ${p.uso})`).join('; ');
  return [
    `- [AI Implementation Services for Small Business](${BASE}${IMPLEMENTAR.en.href}): turnkey AI implementation for Latino-owned small businesses in the US that serve customers in English and Spanish. Digital employees (AI agents) run any process of the sale: getting found on Google and AI assistants, first reply, missed calls, follow-up, appointments, Google listing and payment safety. ${PLANES_EN_INTRO} Plans: ${en}. Spanish: ${BASE}${IMPLEMENTAR.es.href}`,
    `- [Implementar inteligencia artificial en tu negocio](${BASE}${IMPLEMENTAR.es.href}) (es-US, es-MX): implementamos inteligencia artificial en tu negocio, en cualquier proceso y en cualquier industria, con empleados digitales en español e inglés, llave en mano. ${PLANES_INCLUYE} Planes: ${es}. English: ${BASE}${IMPLEMENTAR.en.href}`,
  ];
}

/**
 * Cifra de arriba de la página (paso 3 del pitch): ~/.hermes/omona/comercial/medicion_embudo_us_hispanos.json,
 * medido el 2026-11-26T14:24Z, `miembros.sitios_activos_html` = 593 y `canal_texto_inmediato.n` = 67 (11.3 %). La que
 * no lo tiene: 526 de 593 = 88.7 %. Es la misma base que ya publica /comercial-ia («67 de 593»). Si se re-mide, cambia
 * aquí y en ComercialIA.tsx. No mezclar con la del informe 2026 (534 negocios).
 */
export const BASE_EMBUDO = { n: 593, conTextoInmediato: 67, fecha: '2026-11-26' } as const;
export const SIN_TEXTO_PCT = (((BASE_EMBUDO.n - BASE_EMBUDO.conTextoInmediato) / BASE_EMBUDO.n) * 100).toFixed(1);
