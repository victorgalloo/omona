import { agendaNormas, BOTON_NORMAS } from '@/lib/portada';
import base from './Portada.module.css';
import s from './Ciberseguridad.module.css';

/**
 * Las tres que piden (Victor, 27-dic-2026). Omona NO tiene ninguna: aquí se dice que prepara a otros, nunca que cumple, certifica o garantiza,
 * y sin sellos ni logos. Mandan las reglas de `Seguridad.tsx`. «El 4200» que pidió Victor es ISO/IEC 42001: https://www.iso.org/standard/42001
 * La lista de Omona para SOC 2 tiene 56 controles y 12 políticas en borrador; 50 de los 56 se relacionan con ISO/IEC 27001 (relacionado,
 * no cumplido). Cubre los 33 criterios de seguridad de la AICPA y 5 opcionales. Los ejemplos salen de esa lista (CC6.1-01 y CC8.1-01). La privacidad queda fuera de ella. Solo la llamada es gratis: del diagnóstico, del plazo y de quién paga al
 * auditor no se dice nada, porque no está definido. De ISO 42001 no hay lista propia: solo se explica la norma.
 */
const NORMAS = [
  ['SOC 2', 'La piden sobre todo empresas de Estados Unidos. Un auditor revisa cómo cuidas lo que tus clientes te confían, como datos, planos o facturas, y escribe un informe.'],
  ['ISO 27001', 'Norma internacional para cuidar la información. Si la cumples, un auditor te da un certificado. Si también te piden SOC 2, parte del trabajo sirve para las dos, como ordenar quién entra a cada sistema.'],
  ['ISO 42001', 'Para empresas que venden o usan inteligencia artificial: programas que redactan, contestan o deciden por ti, como un asistente de chat. Si cumples, también hay certificado. ¿No es tu caso? Sáltatela.'],
];
const PASOS = [
  ['Llamada gratis de 30 minutos', 'Cuéntanos qué te pidió tu cliente: una de estas revisiones, un pentest o las dos cosas. Después te damos precio, según lo que haya que preparar.'],
  ['Vemos qué ya tienes', 'El auditor de SOC 2 revisa con los criterios de la AICPA, la asociación de contadores de Estados Unidos. Antes de que llegue, revisamos contigo una lista nuestra de 56 puntos, hecha a partir de esos criterios. Cubre todos los de seguridad; si tu cliente pide otro tema, como privacidad, dínoslo en la llamada. Dos ejemplos de la lista: que quien ya salió de tu empresa no pueda entrar a ningún sistema, y que otra persona apruebe cada cambio a tu programa antes de publicarlo. Te decimos cuáles ya tienes, qué va primero y quién de tu empresa puede encargarse.'],
  ['Reglas y pruebas', 'Adaptamos a tu empresa 12 documentos de reglas, como el de contraseñas. Juntamos pruebas de que se siguen: capturas de pantalla, listas de quién tiene acceso y documentos firmados.'],
  ['Le contestas a tu cliente', 'Le dices qué tienes listo y qué falta, y le enseñas las pruebas. Pregúntale si con eso puede avanzar mientras sale el informe o el certificado, que da un auditor independiente, no nosotros.'],
];

/** Lo que hay detrás del título de la entrada: las tres normas y cómo se prepara una empresa. */
export function Ciberseguridad() {
  return (
    <section id="ciberseguridad" className={s.seccion}>
      <div className={`${base.marco} ${s.marco}`}>
        <div>
          <h2>¿Cuál te toca?</h2>
          <dl className={s.normas}>
            {NORMAS.map(([n, d]) => <div key={n}><dt>{n}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
        <div>
          <h3>Cómo te preparamos</h3>
          <ol className={s.pasos}>
            {PASOS.map(([n, d]) => <li key={n}><b>{n}.</b> {d}</li>)}
          </ol>
          <a className={`btn-fill ${s.boton}`} href={agendaNormas('pasos')}>{BOTON_NORMAS}</a>
        </div>
      </div>
    </section>
  );
}
