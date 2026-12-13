/**
 * Oferta para startups (corrida 12, Victor 12-dic-2026): la liga de agenda y los textos del encabezado, en un módulo
 * chico porque los lee también el menú (`LandingNav`, componente de cliente) y no debe arrastrar `lib/portada.ts`.
 * Contexto y reglas en el comentario de `lib/portada.ts` («Oferta para startups»).
 */
export const CALENDLY = 'https://calendly.com/victor-omona/30min';
/** La liga de agenda con `utm_source=omona.tech` y el bloque del que salió el clic (`utm_content`). */
export function agenda(bloque: string): string {
  return `${CALENDLY}?utm_source=omona.tech&utm_medium=web&utm_campaign=oferta-startups&utm_content=${encodeURIComponent(bloque)}`;
}
export const OFERTA = {
  es: {
    rotulo: 'Revisión defensiva',
    titular: 'Ciberseguridad para startups.',
    bajada:
      'Sabrás por dónde pueden entrar a tu startup antes de que lo sepa alguien más. Revisamos 4 frentes: tu código, tu nube, tu correo y tus agentes de IA, sin frenar a tu equipo ni tocar producción.',
    boton: 'Agenda tu videollamada',
    riesgo: 'Gratis. Si no hay nada que cerrar, te lo decimos y no cotizamos.',
    verificador: { pregunta: '¿Prefieres verlo tú ahora?', liga: 'Revisa tu dominio\u00a0gratis' },
  },
  en: {
    rotulo: 'Defensive review',
    titular: 'Cybersecurity for startups.',
    bajada:
      'Know where someone could get into your startup before anyone else does. We review 4 fronts: your code, your cloud, your email and your AI agents, without slowing your team down or touching production.',
    boton: 'Book a video call',
    riesgo: 'Free. If there’s nothing to fix, we’ll tell you and we won’t send a quote.',
    verificador: { pregunta: 'Rather see it yourself now?', liga: 'Check your domain\u00a0free' },
  },
} as const;

