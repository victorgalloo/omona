/**
 * Dirección de correo que se lee sin JavaScript. Cloudflare (proxy delante de omona.tech) cambia las direcciones del HTML
 * por /cdn-cgi/l/email-protection#… y solo las deja tal cual entre <!--email_off--> y <!--/email_off-->. React no pinta
 * comentarios, así que el enlace va como HTML. Solo para el correo de correcciones de Datos MX (el pie general no cambia).
 */
export function CorreoTexto({ correo, className = 'liga' }: { correo: string; className?: string }) {
  const c = correo.replace(/[^a-z0-9@._+-]/gi, '');
  return <span dangerouslySetInnerHTML={{ __html: `<!--email_off--><a href="mailto:${c}" class="${className}">${c}</a><!--/email_off-->` }} />;
}
