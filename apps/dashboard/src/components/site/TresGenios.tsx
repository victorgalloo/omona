import type { ReactNode } from 'react';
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

/** Lo que se queda la startup (siempre tres cosas) y, debajo, la prueba de quien lo hace. */
function TeQuedasCon({ id, cosas, children }: { id: string; cosas: [string, string, string]; children: ReactNode }) {
  return (
    <div className={s.entrega}>
      <p id={`${id}-entrega`} className={s.rotulo}>Te quedas con</p>
      <ul aria-labelledby={`${id}-entrega`}>{cosas.map((cosa) => <li key={cosa}>{cosa}</li>)}</ul>
      <div className={s.trayectoria}>{children}</div>
    </div>
  );
}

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
            <p className={s.segundo}>Un chatbot te contesta y ya. Un agente tiene manos: investiga al prospecto, escribe el correo y te lo deja listo para que lo apruebes.</p>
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
          <TeQuedasCon id="ventas" cosas={['Tu proceso de ventas, paso por paso', 'Seguimiento preparado por agentes, para que tú lo apruebes', 'Correos escritos para cada prospecto']}>
            <p>Victor opera más de 30 agentes, cada uno con una sola meta. Trayectoria: Globant, BanBajío y GBM (asesor afiliado independiente).</p>
          </TeQuedasCon>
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
        <p className={s.autor}>Juan José «Pepe» Cardona · Arquitectura e Ingeniería de Datos</p>
        <h3>Conoce a cada cliente <span>en una sola ficha.</span></h3>
        <p className={s.apoyo}>Pepe diseña la arquitectura de tus datos y construye las conexiones: tus formularios y tus pagos llegan a una sola base. Tu equipo abre una ficha y ve cuándo se registró un cliente, cuánto ha pagado y su historial.</p>
        <ol aria-label="Ejemplo de integración" className={s.flujo}>
          <li className={s.tarjeta}><DibujoFuentes /><span><span>Fuentes</span>Formularios + pagos</span></li>
          <li aria-hidden="true" className={s.flecha}><span>→</span></li>
          <li className={s.tarjeta}><DibujoBase /><span><span>Base de datos</span>Clientes por correo</span></li>
          <li aria-hidden="true" className={s.flecha}><span>→</span></li>
          <li className={s.tarjeta}><DibujoFicha /><span><span>Tu producto</span>Ficha con historial de pagos</span></li>
        </ol>
        <TeQuedasCon id="datos" cosas={['La arquitectura de tus datos', 'Tus fuentes conectadas a una sola base', 'Una ficha por cliente, con su historial']}>
          <p>En Omona ya lo hacemos con datos públicos: Datos MX junta 142 fuentes oficiales de México en un solo buscador. Pepe trabaja en datos e inteligencia artificial en Grupo Bimbo y se especializa en Databricks.</p>
          <p><a href="/datos">Busca una empresa en Datos MX</a></p>
        </TeQuedasCon>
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
        <h3>Dale personalidad a tu marca.</h3>
        <p className={s.especialidad}>Branding, personalidad, presencia, diseño e imagen.</p>
        <p className={s.apoyo}>Que tu startup se reconozca en cuanto la ven. Iván define cómo se ve y cómo se presenta tu marca, y lo lleva a tu página, tus videos y tu contenido.</p>
        <TeQuedasCon id="marketing" cosas={['El concepto y la personalidad de tu marca', 'Tu logotipo e identidad visual', 'Página web, video y contenido con la misma imagen']}>
          <p>Iván dirige Astra NexGen, su agencia de marketing en León, con una red de más de 100 colaboradores.</p>
        </TeQuedasCon>
        <p className={s.oferta}>Trae tu marca como está hoy. Te mostramos cómo darle más personalidad y presencia.</p>
        <a className={s.boton} href={agenda('equipo')}>Hablemos de tu startup</a>
      </div>
    </section>
  );
}
