import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';

export const metadata: Metadata = {
  // Texto legal del dashboard (sigue en /login). Fuera del sitemap y sin indexar.
  alternates: { canonical: '/privacidad' },
  robots: { index: false, follow: true },
  title: 'Política de Privacidad | Omona',
  description: 'Política de privacidad de Omona. Conoce cómo recopilamos, usamos y protegemos tu información.',
};

export default function PrivacidadPage() {
  return (
    <div className="md min-h-screen bg-paper text-obsidian">
      <LandingNav />

      {/* Content */}
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
        <p className="eyebrow">Legal · privacidad</p>
        <h1 className="text-heading-lg mb-4 text-obsidian">Política de Privacidad</h1>
        <p className="text-base text-muted mb-12">Última actualización: 13 de diciembre de 2026</p>

        <div className="space-y-10 text-muted-foreground text-body leading-[1.6]">
          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">1. Información que recopilamos</h2>
            <p className="mb-3">Omona, operado por Anthana ("nosotros", "nuestro"), recopila la siguiente información cuando usas nuestros servicios:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong className="text-foreground">Datos de cuenta:</strong> nombre, correo electrónico, contraseña (encriptada) y datos de perfil al registrarte.</li>
              <li><strong className="text-foreground">Datos de WhatsApp:</strong> número de teléfono, mensajes enviados y recibidos a través de la plataforma, nombre de contacto.</li>
              <li><strong className="text-foreground">Datos de leads:</strong> información de contacto, empresa, puntuación de lead, notas y campos personalizados que ingreses.</li>
              <li><strong className="text-foreground">Datos de uso:</strong> interacciones con el dashboard, configuraciones del agente IA, registros de actividad.</li>
              <li id="solicitudes"><strong className="text-foreground">Solicitudes desde el sitio:</strong> cuando pides un producto o servicio en omona.tech (por ejemplo, un kit), guardamos el correo, el dominio y los datos que escribes en el formulario, el país de la conexión y una huella cifrada de tu dirección IP (para limitar abusos). Solo se usan para contestarte y darte lo que pediste; no te inscribimos en listas de correo. Si te apuntas a la lista de espera de un curso (omona.tech/cursos), guardamos además tu nombre, el WhatsApp si lo das y lo que escribas, y solo te escribimos para avisarte de ese curso; te das de baja cuando quieras contestando «baja». Se guardan en Cloudflare y el aviso nos llega por Resend. Se conservan hasta dos años; pide que se borren antes escribiendo a <span className="text-obsidian font-semibold">victor@omona.tech</span>.</li>
              <li id="autorizaciones"><strong className="text-foreground">Autorizaciones de revisión de seguridad:</strong> cuando firmas en omona.tech/seguridad/autorizacion guardamos lo mínimo para probar tu firma: nombre, cargo, empresa, correo, dominio, sistemas y fechas que autorizas, contacto, la IP y el navegador al firmar y al confirmar, y una foto pública de tu dominio (servidores de nombres, correo, direcciones y emisor del certificado). Vive en la cuenta de Cloudflare de Omona; el correo de confirmación sale por Resend. Si no confirmas, se borra a los 7 días; si confirmas, se guarda 12 meses después del fin de tu ventana como evidencia del trabajo y del alcance, y no se edita. Puedes retirar la autorización escribiendo a victor@omona.tech.</li>
              <li><strong className="text-foreground">Datos del dispositivo:</strong> tipo de navegador, sistema operativo, dirección IP y tokens de notificaciones push.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">2. Cómo usamos tu información</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Proveer y mantener el servicio de automatización de ventas por WhatsApp.</li>
              <li>Procesar conversaciones con inteligencia artificial para generar respuestas automáticas.</li>
              <li>Calificar leads, gestionar el pipeline de ventas y agendar citas.</li>
              <li>Enviar notificaciones push sobre handoffs, nuevos mensajes y recordatorios de citas.</li>
              <li>Mejorar nuestros modelos de IA y la calidad del servicio.</li>
              <li>Comunicarnos contigo sobre actualizaciones, soporte y cambios en el servicio.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">3. Inteligencia artificial y procesamiento de datos</h2>
            <p>Omona utiliza modelos de inteligencia artificial de terceros (incluyendo Azure AI y otros proveedores) para procesar los mensajes de tus clientes y generar respuestas automatizadas. Los mensajes se envían a estos servicios de IA para su procesamiento en tiempo real. No usamos tus datos para entrenar modelos de IA de terceros. La configuración de tu agente (productos, FAQs, personalidad) se usa únicamente para personalizar las respuestas dentro de tu cuenta.</p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">4. Almacenamiento y seguridad</h2>
            <p>Tus datos se almacenan de forma segura en servidores gestionados por Supabase (PostgreSQL) con cifrado en tránsito y en reposo. Implementamos políticas de seguridad a nivel de fila (RLS) para garantizar el aislamiento de datos entre organizaciones. Las credenciales de sesión de WhatsApp se almacenan cifradas.</p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">5. Compartir información con terceros</h2>
            <p className="mb-3">No vendemos tu información personal. Compartimos datos únicamente con:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong className="text-foreground">Proveedores de IA:</strong> para procesar mensajes y generar respuestas (Azure AI, Groq).</li>
              <li><strong className="text-foreground">Supabase:</strong> para almacenamiento de datos y autenticación.</li>
              <li><strong className="text-foreground">Resend:</strong> para envío de correos electrónicos de notificación.</li>
              <li><strong className="text-foreground">Cloudflare:</strong> para guardar las solicitudes que llegan desde el sitio.</li>
              <li><strong className="text-foreground">Stripe:</strong> para cobrar con tarjeta cuando pagas un producto en el sitio. El pago se hace en la página de Stripe: recibe tu correo, tu nombre y los datos de tu tarjeta. Nosotros no vemos ni guardamos el número de tu tarjeta; solo recibimos el aviso de que el pago se hizo, con tu correo, el producto y el monto.</li>
              <li><strong className="text-foreground">Analítica web (Google Analytics):</strong> para medir de forma agregada las visitas al sitio público (páginas vistas, país, dispositivo, origen de la visita y si se usó una herramienta o se envió una solicitud, sin lo que escribiste en ella). Sin señales publicitarias ni personalización de anuncios; el panel de la plataforma no se mide con Google Analytics.</li>
              <li><strong className="text-foreground">Apple Push Notification Service (APNs):</strong> para notificaciones push en dispositivos iOS.</li>
              <li><strong className="text-foreground">Autoridades legales:</strong> cuando sea requerido por ley.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">6. Notificaciones push</h2>
            <p>Si usas nuestra aplicación móvil, podemos enviarte notificaciones push sobre nuevos mensajes, handoffs y recordatorios de citas. Puedes desactivar las notificaciones push en cualquier momento desde la configuración de tu dispositivo.</p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">7. Retención de datos</h2>
            <p>Conservamos tus datos mientras tu cuenta esté activa. Si cancelas tu cuenta, eliminaremos tus datos personales en un plazo de 30 días, excepto cuando la ley requiera que los conservemos por más tiempo. Los registros de conversaciones se pueden exportar en formato CSV antes de la eliminación.</p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">8. Tus derechos</h2>
            <p className="mb-3">De acuerdo con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México, tienes derecho a:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong className="text-foreground">Acceso:</strong> solicitar una copia de tus datos personales.</li>
              <li><strong className="text-foreground">Rectificación:</strong> corregir datos inexactos o incompletos.</li>
              <li><strong className="text-foreground">Cancelación:</strong> solicitar la eliminación de tus datos.</li>
              <li><strong className="text-foreground">Oposición:</strong> oponerte al tratamiento de tus datos para fines específicos.</li>
            </ul>
            <p className="mt-3">Para ejercer estos derechos (derechos ARCO), contacta a <span className="text-obsidian font-semibold">hello@omona.tech</span></p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">9. Menores de edad</h2>
            <p>Omona no está dirigido a menores de 18 años. No recopilamos intencionalmente información personal de menores de edad. Si descubrimos que hemos recopilado datos de un menor, los eliminaremos de inmediato. Si eres padre o tutor y crees que tu hijo nos ha proporcionado información personal, contáctanos en <span className="text-obsidian font-semibold">hello@omona.tech</span>.</p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">10. Eliminación de cuenta y datos</h2>
            <p className="mb-3">Puedes solicitar la eliminación de tu cuenta y todos tus datos personales en cualquier momento. Para hacerlo:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Desde la app o el dashboard, ve a Configuración y selecciona "Eliminar cuenta".</li>
              <li>Envía un correo a <span className="text-obsidian font-semibold">hello@omona.tech</span> con el asunto "Eliminar cuenta".</li>
            </ul>
            <p className="mt-3">Procesaremos la solicitud en un plazo máximo de 30 días. Se eliminarán: datos de perfil, conversaciones, leads, configuraciones del agente, citas y tokens de notificaciones push. Algunos datos pueden conservarse de forma anónima con fines estadísticos o cuando la ley lo requiera.</p>
          </section>

          <section>
            <h2 id="medicion" className="scroll-mt-24 text-sub font-semibold text-foreground mb-3">11. Rastreo y publicidad</h2>
            <p className="mb-3">PostHog (Estados Unidos) es opcional y está separado de Google Analytics. Si eliges «Solo medición», usamos un identificador aleatorio temporal, sin vincularlo a una cuenta, para entender qué páginas públicas visitas, en qué enlaces haces clic, hasta dónde bajas y dónde sales. Si aceptas también la grabación, PostHog puede reproducir tus clics y desplazamientos sobre un esquema de bloques enmascarados. No es un video de tu pantalla. La reproducción se conserva 30 días. No enviamos texto, imágenes, formularios, búsquedas, parámetros, trazas de red ni consola. Quedan fuera el acceso, el panel, los pagos y las herramientas con información sensible.</p>
            <p className="mb-3">No activamos PostHog sin permiso. Guardamos solo tu elección de privacidad en este navegador hasta que la cambies o borres los datos del sitio. En «Ajustes de privacidad» puedes pasar a «Solo medición» o «Rechazar todo» sin perder acceso. Retirar el permiso detiene la captura futura, no borra lo ya enviado. Para consultas o solicitudes de eliminación: victor@omona.tech.</p>
            <div lang="en" id="privacy" className="mb-3 scroll-mt-24">
              <h3 className="font-semibold">Optional analytics and session replay</h3>
              <p>PostHog (US) is separate from Google Analytics. We only start it with your permission. Analytics uses a temporary random ID, not your account, to measure public pages, link clicks, scrolling and exits. Optional recording replays clicks and scrolling on a masked outline, not a screen video. Replays are retained for 30 days. We exclude text, images, forms, searches, URL parameters, network logs, console output, sign-in, dashboards, payments and sensitive tools. We store your preference in this browser until you change it or clear site data. Choose “Analytics only” or “Reject all” in Privacy settings at any time without losing access. This stops future collection, not past processing. For questions or deletion requests: victor@omona.tech.</p>
            </div>
            <p>Omona no rastrea tu actividad en otras apps o sitios web. No utilizamos identificadores publicitarios (IDFA) ni participamos en redes publicitarias. No vendemos ni compartimos tus datos con fines publicitarios de terceros.</p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">12. Transferencias internacionales de datos</h2>
            <p>Tus datos pueden ser procesados en servidores ubicados fuera de México, incluyendo Estados Unidos (proveedores de IA y servicios en la nube). Al usar el Servicio, consientes la transferencia de tus datos a estos países. Nos aseguramos de que nuestros proveedores cumplan con estándares de protección de datos equivalentes o superiores a los requeridos por la legislación mexicana.</p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">13. Cambios a esta política</h2>
            <p>Podemos actualizar esta política de privacidad periódicamente. Te notificaremos sobre cambios significativos a través de correo electrónico o mediante un aviso en la plataforma.</p>
          </section>

          <section>
            <h2 className="text-sub font-semibold text-foreground mb-3">14. Contacto</h2>
            <p>Si tienes preguntas sobre esta política de privacidad, contáctanos en:</p>
            <p className="mt-2 font-semibold text-obsidian">hello@omona.tech</p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <HomeFooter />
    </div>
  );
}