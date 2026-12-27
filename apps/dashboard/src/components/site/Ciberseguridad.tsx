import base from './Portada.module.css';
import s from './Ciberseguridad.module.css';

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

/** Lo que hay detrás del título de la entrada: las tres normas y cómo se prepara una empresa. */
export function Ciberseguridad() {
  return (
    <section id="ciberseguridad" className={s.seccion}>
      <div className={`${base.marco} ${s.marco}`}>
        <div>
          <h2>Ciberseguridad</h2>
          <dl className={s.normas}>
            {NORMAS.map(([n, d]) => <div key={n}><dt>{n}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
        <div>
          <h3>Cómo te preparamos</h3>
          <ol className={s.pasos}>
            {PASOS.map(([n, d]) => <li key={n}><b>{n}.</b> {d}</li>)}
          </ol>
          <a className={`btn-fill ${s.boton}`} href="/seguridad">Ver cómo trabajamos</a>
        </div>
      </div>
    </section>
  );
}
