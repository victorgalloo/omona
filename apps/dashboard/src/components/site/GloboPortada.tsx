'use client';

import { useEffect, useRef, useState } from 'react';
import base from './Portada.module.css';
import s from './GloboPortada.module.css';

/**
 * Las tres que piden (Victor, 27-dic-2026). Omona NO tiene ninguna: aquí se dice que prepara a otros, nunca que cumple, certifica o garantiza,
 * y sin sellos ni logos. Mandan las reglas de `Seguridad.tsx`. «El 4200» que pidió Victor es ISO/IEC 42001: https://www.iso.org/standard/42001
 * La lista de Omona para SOC 2 tiene 56 controles y 12 políticas en borrador; 50 de los 56 se relacionan con ISO/IEC 27001 (relacionado,
 * no cumplido). De ISO 42001 no hay lista propia: solo se explica la norma.
 */
const NORMAS = [
  ['SOC 2', 'El informe que suelen pedir las empresas de Estados Unidos antes de contratarte. Dice cómo proteges los datos de tus clientes.'],
  ['ISO 27001', 'La norma internacional para cuidar la información. Buena parte de lo que preparas para SOC 2 también se relaciona con ella.'],
  ['ISO 42001', 'La norma internacional para gestionar la inteligencia artificial que ofreces o usas, agentes incluidos.'],
];
const PASOS = [
  ['Diagnóstico', 'Vemos qué ya tienes. Para SOC 2 usamos una lista de 56 controles, que son medidas de seguridad.'],
  ['Qué falta', 'Te decimos qué va primero, qué hacer y quién puede encargarse.'],
  ['Políticas y evidencias', 'Adaptamos 12 políticas base a tu empresa y juntamos las pruebas de que sí se siguen.'],
  ['Entrega al auditor', 'Recibe todo ordenado. El informe o el certificado lo emite un auditor independiente, no nosotros.'],
];

/**
 * Ciberseguridad y, aparte y con su propio rótulo, el globo de /datos/en-vivo: son dos cosas y ninguna se presenta como parte de la otra.
 * La pieza, el mapa y los datos bajan hasta que el globo se acerca; mientras, el hueco ya mide lo que va a medir y dibuja la orilla del
 * planeta. Sin JavaScript, o si la pieza no baja, queda eso y la liga.
 */
export function GloboPortada() {
  const hueco = useRef<HTMLDivElement>(null);
  const [Pieza, setPieza] = useState<typeof import('./envivo/Globo').Globo | null>(null), [falla, setFalla] = useState(false);

  useEffect(() => {
    if (!hueco.current) return;
    // Se espera un momento a que siga cerca: quien pasa de largo no baja nada.
    let espera: ReturnType<typeof setTimeout> | undefined;
    const vigia = new IntersectionObserver((xs) => {
      clearTimeout(espera);
      if (!xs[xs.length - 1].isIntersecting) return;
      espera = setTimeout(() => {
        vigia.disconnect();
        import('./envivo/Globo').then((m) => setPieza(() => m.Globo), () => setFalla(true));
      }, 350);
    }, { rootMargin: '700px 0px' });
    vigia.observe(hueco.current);
    return () => { clearTimeout(espera); vigia.disconnect(); };
  }, []);

  return (
    <section id="ciberseguridad" className={s.seccion}>
      <div className={`${base.marco} ${s.marco}`}>
        <div className={`${base.texto} ${s.texto}`}>
          <h2>Ciberseguridad</h2>
          <dl className={s.normas}>
            {NORMAS.map(([n, d]) => <div key={n}><dt>{n}</dt><dd>{d}</dd></div>)}
          </dl>
          <h3>Cómo te preparamos</h3>
          <ol className={s.pasos}>
            {PASOS.map(([n, d]) => <li key={n}><b>{n}.</b> {d}</li>)}
          </ol>
          <a className={`btn-fill ${base.boton}`} href="/seguridad">Ver cómo trabajamos</a>
        </div>
        <div id="en-vivo" className={s.vivo}>
          <h3>Datos MX en vivo: barcos, sismos y cámaras públicas</h3>
          <p>Son datos públicos. El globo no muestra ataques informáticos.</p>
          <div ref={hueco} className={s.hueco}>
            {Pieza && !falla ? <Pieza enPortada alFallar={() => setFalla(true)} /> : (
              <div className={s.espera}>
                <i aria-hidden="true" />
                {falla && <p>El globo no cargó. Ábrelo en su página.</p>}
                <noscript><p>El globo necesita JavaScript.</p></noscript>
              </div>
            )}
          </div>
          <a className={s.completo} href="/datos/en-vivo">Abrir el globo completo</a>
        </div>
      </div>
    </section>
  );
}
