import type { MetadataRoute } from 'next';
import { getNotas, notaLanguages } from '@/lib/notas';
import fuentesDatos from '../../data/datos-mx/fuentes.json';
import { ruta, rutaEstado } from '@/lib/mapaCifras';
import { ESTADOS } from '@/lib/mapaMunicipalDatos';

/** Slugs de las fuentes de Datos MX en línea (data/datos-mx/fuentes.json, copia de /datos/v1/fuentes). */
const FUENTES_DATOS: string[] = fuentesDatos.slugs;

export const dynamic = 'force-static';

/**
 * 22-nov-2026: solo el laboratorio (portada, open source ES/EN, blog, about y
 * las notas). Las rutas del producto responden 301 (next.config.js) y ya no
 * se anuncian; /privacidad y /terminos siguen para el dashboard, con noindex.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://omona.tech';
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          'es-US': baseUrl,
          'es-MX': baseUrl,
          'x-default': baseUrl,
        },
      },
    },
    ...['/servicios', '/soc-2-iso-27001', '/pentesting', '/cuanto-cuesta-un-pentest', '/ejemplo-reporte-pentest'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: { languages: { 'es-US': `${baseUrl}${p}`, 'es-MX': `${baseUrl}${p}`, 'x-default': `${baseUrl}${p}` } },
    })),
    ...['/open-source', '/en/open-source'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/open-source`,
          'es-MX': `${baseUrl}/open-source`,
          'en-US': `${baseUrl}/en/open-source`,
          en: `${baseUrl}/en/open-source`,
          'x-default': `${baseUrl}/open-source`,
        },
      },
    })),
    ...['/comercial-ia', '/en/commercial-ai'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/comercial-ia`,
          'es-MX': `${baseUrl}/comercial-ia`,
          'en-US': `${baseUrl}/en/commercial-ai`,
          en: `${baseUrl}/en/commercial-ai`,
          'x-default': `${baseUrl}/comercial-ia`,
        },
      },
    })),
    ...['/comercial-ia/contratistas', '/en/commercial-ai/contractors'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/comercial-ia/contratistas`,
          'es-MX': `${baseUrl}/comercial-ia/contratistas`,
          'en-US': `${baseUrl}/en/commercial-ai/contractors`,
          en: `${baseUrl}/en/commercial-ai/contractors`,
          'x-default': `${baseUrl}/comercial-ia/contratistas`,
        },
      },
    })),
    ...['/comercial-ia/seguros-e-impuestos', '/en/commercial-ai/insurance-agencies'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/comercial-ia/seguros-e-impuestos`,
          'es-MX': `${baseUrl}/comercial-ia/seguros-e-impuestos`,
          'en-US': `${baseUrl}/en/commercial-ai/insurance-agencies`,
          en: `${baseUrl}/en/commercial-ai/insurance-agencies`,
          'x-default': `${baseUrl}/comercial-ia/seguros-e-impuestos`,
        },
      },
    })),
    ...['/verificador-embudo-bilingue', '/en/speed-to-lead-checker'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/verificador-embudo-bilingue`,
          'es-MX': `${baseUrl}/verificador-embudo-bilingue`,
          'en-US': `${baseUrl}/en/speed-to-lead-checker`,
          en: `${baseUrl}/en/speed-to-lead-checker`,
          'x-default': `${baseUrl}/verificador-embudo-bilingue`,
        },
      },
    })),
    ...['/generador-saludo-buzon-de-voz', '/en/voicemail-greeting-generator'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/generador-saludo-buzon-de-voz`,
          'es-MX': `${baseUrl}/generador-saludo-buzon-de-voz`,
          'en-US': `${baseUrl}/en/voicemail-greeting-generator`,
          en: `${baseUrl}/en/voicemail-greeting-generator`,
          'x-default': `${baseUrl}/en/voicemail-greeting-generator`,
        },
      },
    })),
    ...['/mensaje-confirmacion-cita', '/en/appointment-reminder-template'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/mensaje-confirmacion-cita`,
          'es-MX': `${baseUrl}/mensaje-confirmacion-cita`,
          'en-US': `${baseUrl}/en/appointment-reminder-template`,
          en: `${baseUrl}/en/appointment-reminder-template`,
          'x-default': `${baseUrl}/en/appointment-reminder-template`,
        },
      },
    })),
    ...['/verificador-dmarc-spf', '/en/dmarc-spf-checker'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/verificador-dmarc-spf`,
          'es-MX': `${baseUrl}/verificador-dmarc-spf`,
          'en-US': `${baseUrl}/en/dmarc-spf-checker`,
          en: `${baseUrl}/en/dmarc-spf-checker`,
          'x-default': `${baseUrl}/verificador-dmarc-spf`,
        },
      },
    })),
    ...['/verificador-cabeceras-seguridad', '/en/security-headers-checker'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/verificador-cabeceras-seguridad`,
          'es-MX': `${baseUrl}/verificador-cabeceras-seguridad`,
          'en-US': `${baseUrl}/en/security-headers-checker`,
          en: `${baseUrl}/en/security-headers-checker`,
          'x-default': `${baseUrl}/verificador-cabeceras-seguridad`,
        },
      },
    })),
    ...['/seguridad/autorizacion', '/en/security/authorization'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/seguridad/autorizacion`,
          'es-MX': `${baseUrl}/seguridad/autorizacion`,
          'en-US': `${baseUrl}/en/security/authorization`,
          en: `${baseUrl}/en/security/authorization`,
          'x-default': `${baseUrl}/seguridad/autorizacion`,
        },
      },
    })),
    ...['/verificador-registro-spf', '/en/spf-record-checker'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/verificador-registro-spf`,
          'es-MX': `${baseUrl}/verificador-registro-spf`,
          'en-US': `${baseUrl}/en/spf-record-checker`,
          en: `${baseUrl}/en/spf-record-checker`,
          'x-default': `${baseUrl}/verificador-registro-spf`,
        },
      },
    })),
    ...['/verificador-visibilidad-ia', '/en/ai-visibility-checker'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/verificador-visibilidad-ia`,
          'es-MX': `${baseUrl}/verificador-visibilidad-ia`,
          'en-US': `${baseUrl}/en/ai-visibility-checker`,
          en: `${baseUrl}/en/ai-visibility-checker`,
          'x-default': `${baseUrl}/verificador-visibilidad-ia`,
        },
      },
    })),
    ...['/agente-seguimiento-whatsapp', '/en/quote-follow-up-agent'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/agente-seguimiento-whatsapp`,
          'es-US': `${baseUrl}/agente-seguimiento-whatsapp`,
          'en-US': `${baseUrl}/en/quote-follow-up-agent`,
          en: `${baseUrl}/en/quote-follow-up-agent`,
          'x-default': `${baseUrl}/agente-seguimiento-whatsapp`,
        },
      },
    })),
    ...['/agente-recordatorio-de-pago', '/en/invoice-reminder-agent'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/agente-recordatorio-de-pago`,
          'es-US': `${baseUrl}/agente-recordatorio-de-pago`,
          'en-US': `${baseUrl}/en/invoice-reminder-agent`,
          en: `${baseUrl}/en/invoice-reminder-agent`,
          'x-default': `${baseUrl}/agente-recordatorio-de-pago`,
        },
      },
    })),
    ...['/agente-de-anuncios', '/en/ai-marketing-agent'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/agente-de-anuncios`,
          'es-US': `${baseUrl}/agente-de-anuncios`,
          'en-US': `${baseUrl}/en/ai-marketing-agent`,
          en: `${baseUrl}/en/ai-marketing-agent`,
          'x-default': `${baseUrl}/agente-de-anuncios`,
        },
      },
    })),
    ...['/plan-de-marketing', '/en/small-business-marketing-plan'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/plan-de-marketing`,
          'es-US': `${baseUrl}/plan-de-marketing`,
          'en-US': `${baseUrl}/en/small-business-marketing-plan`,
          en: `${baseUrl}/en/small-business-marketing-plan`,
          'x-default': `${baseUrl}/plan-de-marketing`,
        },
      },
    })),
    ...['/agente-contratos-mantenimiento', '/en/hvac-maintenance-agreement'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/agente-contratos-mantenimiento`,
          'es-US': `${baseUrl}/agente-contratos-mantenimiento`,
          'en-US': `${baseUrl}/en/hvac-maintenance-agreement`,
          en: `${baseUrl}/en/hvac-maintenance-agreement`,
          'x-default': `${baseUrl}/agente-contratos-mantenimiento`,
        },
      },
    })),
    ...['/agente-contratos-de-limpieza', '/en/how-to-get-cleaning-contracts'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/agente-contratos-de-limpieza`,
          'es-US': `${baseUrl}/agente-contratos-de-limpieza`,
          'en-US': `${baseUrl}/en/how-to-get-cleaning-contracts`,
          en: `${baseUrl}/en/how-to-get-cleaning-contracts`,
          'x-default': `${baseUrl}/agente-contratos-de-limpieza`,
        },
      },
    })),
    ...['/agente-documentos-taxes', '/en/tax-organizer-agent'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/agente-documentos-taxes`,
          'es-US': `${baseUrl}/agente-documentos-taxes`,
          'en-US': `${baseUrl}/en/tax-organizer-agent`,
          en: `${baseUrl}/en/tax-organizer-agent`,
          'x-default': `${baseUrl}/agente-documentos-taxes`,
        },
      },
    })),
    ...['/kit-whatsapp-business', '/en/whatsapp-business-kit'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/kit-whatsapp-business`,
          'es-US': `${baseUrl}/kit-whatsapp-business`,
          'en-US': `${baseUrl}/en/whatsapp-business-kit`,
          en: `${baseUrl}/en/whatsapp-business-kit`,
          'x-default': `${baseUrl}/kit-whatsapp-business`,
        },
      },
    })),
    // Página de servicio del h1 de la portada (encargo del 2-dic-2026), pareja con hreflang recíproco.
    ...['/implementar-inteligencia-artificial-en-tu-negocio', '/en/ai-implementation-services'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.95,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/implementar-inteligencia-artificial-en-tu-negocio`,
          'es-MX': `${baseUrl}/implementar-inteligencia-artificial-en-tu-negocio`,
          'en-US': `${baseUrl}/en/ai-implementation-services`,
          en: `${baseUrl}/en/ai-implementation-services`,
          'x-default': `${baseUrl}/implementar-inteligencia-artificial-en-tu-negocio`,
        },
      },
    })),
    // Página de servicio del carril «Posicionamiento en Google e IA» (vigía del 10-dic-2026), pareja con hreflang recíproco.
    ...['/posicionamiento-en-ia', '/en/ai-seo-agency'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.95,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/posicionamiento-en-ia`,
          'es-US': `${baseUrl}/posicionamiento-en-ia`,
          'en-US': `${baseUrl}/en/ai-seo-agency`,
          en: `${baseUrl}/en/ai-seo-agency`,
          'x-default': `${baseUrl}/posicionamiento-en-ia`,
        },
      },
    })),
    // Caso SuperLeads y su índice (encargo del 3-dic-2026) y el Showroom (7-dic-2026), cada pareja con hreflang recíproco.
    ...[
      ['/showroom', '/en/showroom', 0.9],
      ['/casos/superleads', '/en/case-studies/superleads', 0.9],
      ['/casos', '/en/case-studies', 0.7],
    ].flatMap(([es, en, priority]) =>
      [es, en].map((p) => ({
        url: `${baseUrl}${p}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: priority as number,
        alternates: {
          languages: {
            'es-US': `${baseUrl}${es}`,
            'es-MX': `${baseUrl}${es}`,
            'en-US': `${baseUrl}${en}`,
            en: `${baseUrl}${en}`,
            'x-default': `${baseUrl}${es}`,
          },
        },
      })),
    ),
    ...['/kit-fichas-bing-apple-yelp', '/en/bing-places-listing-kit'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/kit-fichas-bing-apple-yelp`,
          'es-US': `${baseUrl}/kit-fichas-bing-apple-yelp`,
          'en-US': `${baseUrl}/en/bing-places-listing-kit`,
          en: `${baseUrl}/en/bing-places-listing-kit`,
          'x-default': `${baseUrl}/kit-fichas-bing-apple-yelp`,
        },
      },
    })),
    ...['/kit-seo-contratistas', '/en/roofing-seo-kit'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/kit-seo-contratistas`,
          'es-US': `${baseUrl}/kit-seo-contratistas`,
          'en-US': `${baseUrl}/en/roofing-seo-kit`,
          en: `${baseUrl}/en/roofing-seo-kit`,
          'x-default': `${baseUrl}/kit-seo-contratistas`,
        },
      },
    })),
    ...['/agente-ficha-google', '/en/google-my-business-management'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/agente-ficha-google`,
          'es-MX': `${baseUrl}/agente-ficha-google`,
          'en-US': `${baseUrl}/en/google-my-business-management`,
          en: `${baseUrl}/en/google-my-business-management`,
          'x-default': `${baseUrl}/agente-ficha-google`,
        },
      },
    })),
    ...['/perfil-google-suspendido', '/en/suspended-google-business-profile'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/perfil-google-suspendido`,
          'es-MX': `${baseUrl}/perfil-google-suspendido`,
          'en-US': `${baseUrl}/en/suspended-google-business-profile`,
          en: `${baseUrl}/en/suspended-google-business-profile`,
          'x-default': `${baseUrl}/perfil-google-suspendido`,
        },
      },
    })),
    ...['/verificacion-google-mi-negocio', '/en/google-my-business-verification'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/verificacion-google-mi-negocio`,
          'es-MX': `${baseUrl}/verificacion-google-mi-negocio`,
          'en-US': `${baseUrl}/en/google-my-business-verification`,
          en: `${baseUrl}/en/google-my-business-verification`,
          'x-default': `${baseUrl}/verificacion-google-mi-negocio`,
        },
      },
    })),
    ...['/quitar-resena-yelp', '/en/how-to-remove-yelp-review'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/quitar-resena-yelp`,
          'es-MX': `${baseUrl}/quitar-resena-yelp`,
          'en-US': `${baseUrl}/en/how-to-remove-yelp-review`,
          en: `${baseUrl}/en/how-to-remove-yelp-review`,
          'x-default': `${baseUrl}/quitar-resena-yelp`,
        },
      },
    })),
    ...['/informe-de-anuncios', '/en/google-ads-audit'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/informe-de-anuncios`,
          'es-MX': `${baseUrl}/informe-de-anuncios`,
          es: `${baseUrl}/informe-de-anuncios`,
          en: `${baseUrl}/en/google-ads-audit`,
          'x-default': `${baseUrl}/informe-de-anuncios`,
        },
      },
    })),
    ...['/seguridad-tienda-en-linea', '/en/ecommerce-security'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/seguridad-tienda-en-linea`,
          es: `${baseUrl}/seguridad-tienda-en-linea`,
          en: `${baseUrl}/en/ecommerce-security`,
          'x-default': `${baseUrl}/seguridad-tienda-en-linea`,
        },
      },
    })),
    ...['/quitar-resena-falsa-google', '/en/how-to-remove-google-reviews'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/quitar-resena-falsa-google`,
          'es-MX': `${baseUrl}/quitar-resena-falsa-google`,
          'en-US': `${baseUrl}/en/how-to-remove-google-reviews`,
          en: `${baseUrl}/en/how-to-remove-google-reviews`,
          'x-default': `${baseUrl}/quitar-resena-falsa-google`,
        },
      },
    })),
    ...['/cambiar-direccion-negocio-google', '/en/change-business-address-on-google'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/cambiar-direccion-negocio-google`,
          'es-MX': `${baseUrl}/cambiar-direccion-negocio-google`,
          'en-US': `${baseUrl}/en/change-business-address-on-google`,
          en: `${baseUrl}/en/change-business-address-on-google`,
          'x-default': `${baseUrl}/cambiar-direccion-negocio-google`,
        },
      },
    })),
    ...['/bookkeeping-en-espanol', '/en/monthly-bookkeeping-services'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/bookkeeping-en-espanol`,
          'es-US': `${baseUrl}/bookkeeping-en-espanol`,
          'en-US': `${baseUrl}/en/monthly-bookkeeping-services`,
          en: `${baseUrl}/en/monthly-bookkeeping-services`,
          'x-default': `${baseUrl}/bookkeeping-en-espanol`,
        },
      },
    })),
    ...['/kit-anti-desvio-pagos', '/en/wire-fraud-protection-kit'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/kit-anti-desvio-pagos`,
          'es-MX': `${baseUrl}/kit-anti-desvio-pagos`,
          'en-US': `${baseUrl}/en/wire-fraud-protection-kit`,
          en: `${baseUrl}/en/wire-fraud-protection-kit`,
          'x-default': `${baseUrl}/kit-anti-desvio-pagos`,
        },
      },
    })),
    ...['/kit-visibilidad-ia', '/en/ai-visibility-fix-kit'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/kit-visibilidad-ia`,
          'es-MX': `${baseUrl}/kit-visibilidad-ia`,
          'en-US': `${baseUrl}/en/ai-visibility-fix-kit`,
          en: `${baseUrl}/en/ai-visibility-fix-kit`,
          'x-default': `${baseUrl}/kit-visibilidad-ia`,
        },
      },
    })),
    ...['/seguridad', '/en/security'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/seguridad`,
          'es-MX': `${baseUrl}/seguridad`,
          'en-US': `${baseUrl}/en/security`,
          en: `${baseUrl}/en/security`,
          'x-default': `${baseUrl}/seguridad`,
        },
      },
    })),
    ...['/conocimiento', '/en/knowledge'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      alternates: {
        languages: {
          'es-US': `${baseUrl}/conocimiento`,
          'es-MX': `${baseUrl}/conocimiento`,
          'en-US': `${baseUrl}/en/knowledge`,
          en: `${baseUrl}/en/knowledge`,
          'x-default': `${baseUrl}/conocimiento`,
        },
      },
    })),
    // Curso de Victor (solo español). /cursos/biblioteca va con noindex y NO entra aquí.
    ...['/cursos', '/cursos/nivel-0', '/cursos/prompts'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    // Datos MX (12-dic-2026): buscador ES/EN y directorio de fuentes. Las páginas por empresa entran por tandas aparte.
    ...['/plantas-volkswagen-silao-puebla', '/en/volkswagen-plants-silao-puebla'].map((path) => ({
      url: baseUrl + path, lastModified: new Date('2026-12-16'),
      alternates: { languages: {
        'es-MX': baseUrl + '/plantas-volkswagen-silao-puebla', 'es-US': baseUrl + '/plantas-volkswagen-silao-puebla',
        'en-US': baseUrl + '/en/volkswagen-plants-silao-puebla', 'x-default': baseUrl + '/plantas-volkswagen-silao-puebla',
      } },
    })),
    ...['/datos', '/en/data'].map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      alternates: {
        languages: {
          'es-MX': `${baseUrl}/datos`,
          'es-US': `${baseUrl}/datos`,
          'en-US': `${baseUrl}/en/data`,
          en: `${baseUrl}/en/data`,
          'x-default': `${baseUrl}/datos`,
        },
      },
    })),
    ...['', '/sombra', '/antes-y-despues'].map((r) => ({ url: `${baseUrl}/datos/en-vivo${r}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${baseUrl}/datos/mapa`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    ...Object.values(ESTADOS).map((d) => ({ url: `${baseUrl}${rutaEstado(d.slug)}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...Object.values(ESTADOS).flatMap((d) => d.municipios.map((m) => ({ url: `${baseUrl}${ruta(d, m)}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 }))),
    ...['', ...FUENTES_DATOS.map((s) => `/${s}`)].map((s) => ({
      url: `${baseUrl}/datos/fuentes${s}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: s ? 0.6 : 0.8,
    })),
    { url: `${baseUrl}/now`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...getNotas().map((n) => ({
      url: `${baseUrl}/blog/${n.slug}`,
      lastModified: new Date(n.updated),
      changeFrequency: 'monthly' as const,
      priority: ['ciberseguridad-negocios-latinos-estados-unidos', 'plan-wisp-irs-ftc-safeguards-preparadores-impuestos', 'irs-wisp-ftc-safeguards-tax-preparers', 'wire-fraud-ach-fraud-small-business', 'fraude-ach-wire-facturas-falsas-contratistas', 'cyber-insurance-small-business-checklist', 'seguro-cibernetico-pequenas-empresas', 'hispanic-owned-business-digital-report-2026', 'informe-negocios-hispanos-estados-unidos-2026'].includes(n.slug) ? 0.9 : 0.8,
      alternates: { languages: notaLanguages(n, baseUrl) },
    })),
  ];
}
