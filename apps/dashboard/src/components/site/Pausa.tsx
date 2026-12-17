export function Pausa({ lang, id, solicitud }: { lang?: string; id?: string; solicitud?: boolean }) {
  const en = lang === 'en';
  return <p id={id} role="status" className="my-5 text-base">
    {solicitud ? (en ? 'Online requests and payments are paused.' : 'Las solicitudes y los pagos en línea están en pausa.')
      : (en ? 'This online tool is temporarily unavailable.' : 'Esta herramienta en línea está en pausa.')} {' '}
    <a className="liga" href="mailto:victor@omona.tech">{en ? 'Contact Omona' : 'Contactar a Omona'}</a>
  </p>;
}
