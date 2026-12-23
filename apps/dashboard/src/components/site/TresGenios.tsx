import { Logo } from '@/components/shared/Logo';
import { agenda } from '@/lib/oferta';
import { AlEntrar } from './AlEntrar';
import { Collage, DibujoBase, DibujoFicha, DibujoFuentes } from './TresGeniosDibujos';
import { inter, manrope } from './tresGeniosFuentes';
import s from './TresGenios.module.css';

/** Lo que el agente deja resuelto después de la llamada, y de dónde sacó cada dato. */
const SEGUIMIENTO = [
  ['Quién aprueba:', 'Finanzas', 'De la llamada'],
  ['Fecha acordada:', 'martes', 'De la llamada'],
  ['Qué revisan:', 'la propuesta', 'Del CRM'],
];

/** Ventas: el relato a la izquierda y, a la derecha, el seguimiento ya hecho que solo espera el visto bueno. */
export function GenioVentas() {
  return (
    <section id="ventas" className={s.ventas}>
      <div className={s.marco}>
        <div className={s.ficha}>
          <div className={s.relato}>
            <p className={s.autor}>Victor Jiménez Gallo · Ventas</p>
            <h3>Escala<br />tu startup.</h3>
            <p className={s.apoyo}>Que cada «me interesa» tenga fecha para la siguiente reunión. Victor arma tu proceso de ventas, define el siguiente paso con cada prospecto y pone agentes de IA a dar el seguimiento.</p>
          </div>
          <AlEntrar className={s.prueba}>
            <div className={s.panel}>
              <figcaption>Seguimiento · llamada de ejemplo</figcaption>
              <ul>
                {SEGUIMIENTO.map(([dato, valor, origen]) => (
                  <li key={dato}>
                    <svg aria-hidden="true" viewBox="0 0 20 20" className={s.palomita}><circle cx="10" cy="10" r="10" /><path d="m5.8 10.4 2.8 2.8 5.6-6" pathLength="1" /></svg>
                    <span className={s.dato}>{dato} <b>{valor}</b></span>{' '}
                    <span className={s.origen}>{origen}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={s.aviso}>
              <span className={s.avatar}><Logo size={26} /></span>
              <p><b>Agente de seguimiento</b> <span>La invitación para Finanzas está lista.</span> Tú das el visto bueno.</p>
            </div>
          </AlEntrar>
        </div>
      </div>
    </section>
  );
}

/** Datos: lienzo casi negro, bordes finos y verde solo donde hay un dato. */
export function GenioDatos() {
  return (
    <section id="datos" className={`${s.datos} ${manrope.variable}`}>
      <div className={s.marco}>
        <p className={s.autor}>Juan José «Pepe» Cardona · Infraestructura de datos</p>
        <h3>De fuentes dispersas<br /><span>a una ficha por cliente.</span></h3>
        <p className={s.apoyo}>Conecta tus fuentes de datos para que tu equipo las consulte en un solo lugar.</p>
        <ol aria-label="Ejemplo de integración" className={s.flujo}>
          <li className={s.tarjeta}><DibujoFuentes /><span><span>Fuentes</span>Formularios + pagos</span></li>
          <li aria-hidden="true" className={s.flecha}><span>→</span></li>
          <li className={s.tarjeta}><DibujoBase /><span><span>Base de datos</span>Clientes por correo</span></li>
          <li aria-hidden="true" className={s.flecha}><span>→</span></li>
          <li className={s.tarjeta}><DibujoFicha /><span><span>Tu producto</span>Ficha con historial de pagos</span></li>
        </ol>
      </div>
    </section>
  );
}

/** Marketing: pared blanca, piezas de campaña dispersas y una sola tarjeta flotando encima. */
export function GenioMarketing() {
  return (
    <section id="marketing" className={`${s.marketing} ${inter.variable}`}>
      <Collage />
      <div className={s.tarjetaFlotante}>
        <p className={s.autor}>Iván Juárez · <a href="https://www.astranexgen.com/">Astra NexGen</a> · Marketing</p>
        <h3>¿Muchos clics<br />y pocas citas?</h3>
        <p className={s.apoyo}>Diseña la identidad de tu marca y crea campañas digitales.</p>
        <p className={s.oferta}>Trae tu anuncio. Te mostramos qué cambiaríamos en la oferta para que te pidan una demo.</p>
        <a className={s.boton} href={agenda('equipo')}>Hablemos de tu startup</a>
      </div>
    </section>
  );
}
