import { Logo } from '@/components/shared/Logo';
import { agenda } from '@/lib/oferta';
import { AlEntrar } from './AlEntrar';
import { DibujoBase, DibujoFicha, DibujoFuentes } from './TresGeniosDibujos';
import s from './Portada.module.css';

/**
 * La foto de una sección, a sangre: vertical arriba del texto en celular y tableta, horizontal detrás en escritorio.
 * Procedencia y licencia de cada una: `IMAGENES-CREDITOS.md`.
 */
export function Foto({ nombre }: { nombre: 'torre' | 'mexico' | 'trafico' | 'chispas' | 'ventanas' }) {
  return (
    <picture className={s.foto}>
      <source media="(max-width: 899px)" srcSet={`/portada/base/${nombre}-alto.webp`} width={960} height={1080} />
      <img src={`/portada/base/${nombre}.webp`} alt="" width={2400} height={1500} loading="lazy" decoding="async" />
    </picture>
  );
}

/** Lo que el agente deja resuelto después de la llamada, y de dónde sacó cada dato. */
const SEGUIMIENTO = [
  ['Quién aprueba:', 'Finanzas', 'De la llamada'],
  ['Fecha acordada:', 'martes', 'De la llamada'],
  ['Qué revisan:', 'la propuesta', 'Del CRM'],
];

/** Ventas: el relato y, debajo, el seguimiento ya hecho que solo espera el visto bueno. */
export function GenioVentas() {
  return (
    <section id="ventas" className={s.seccion}>
      <Foto nombre="torre" />
      <div className={s.marco}>
        <div className={s.texto}>
          <p className={s.autor}>Victor Jiménez Gallo · Ventas</p>
          <h3>Escala<br />tu startup.</h3>
          <p>Que cada «me interesa» tenga fecha para la siguiente reunión. Victor arma tu proceso de ventas, define el siguiente paso con cada prospecto y pone agentes de IA a dar el seguimiento.</p>
        </div>
        <AlEntrar className={s.prueba}>
          <figcaption>Seguimiento · llamada de ejemplo</figcaption>
          <ul>
            {SEGUIMIENTO.map(([dato, valor, origen]) => (
              <li key={dato}>
                <svg aria-hidden="true" viewBox="0 0 20 20" className={s.palomita}><path d="m3 10.6 4.4 4.4L17 5" pathLength="1" /></svg>
                <span className={s.dato}>{dato} <b>{valor}</b></span>{' '}
                <span className={s.origen}>{origen}</span>
              </li>
            ))}
          </ul>
          <div className={s.aviso}>
            <span className={s.avatar}><Logo size={20} /></span>
            <p><b>Agente de seguimiento</b> <span>La invitación para Finanzas está lista.</span> Tú das el visto bueno.</p>
          </div>
        </AlEntrar>
      </div>
    </section>
  );
}

/** Datos: México de noche desde órbita y, al pie, los tres pasos dibujados con línea de 1 px. */
export function GenioDatos() {
  return (
    <section id="datos" className={`${s.seccion} ${s.datos}`}>
      <Foto nombre="mexico" />
      <div className={s.marco}>
        <div className={s.texto}>
          <p className={s.autor}>Juan José «Pepe» Cardona · Infraestructura de datos</p>
          <h3>De fuentes dispersas<br /><span>a una ficha por cliente.</span></h3>
          <p>Conecta tus fuentes de datos para que tu equipo las consulte en un solo lugar.</p>
        </div>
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

/** Marketing: mucho tráfico que pasa de largo, y un solo botón. */
export function GenioMarketing() {
  return (
    <section id="marketing" className={s.seccion}>
      <Foto nombre="trafico" />
      <div className={s.marco}>
        <div className={s.texto}>
          <p className={s.autor}>Iván Juárez · <a href="https://www.astranexgen.com/">Astra NexGen</a> · Marketing</p>
          <h3>¿Muchos clics<br />y pocas citas?</h3>
          <p>Diseña la identidad de tu marca y crea campañas digitales.</p>
          <p>Trae tu anuncio. Te mostramos qué cambiaríamos en la oferta para que te pidan una demo.</p>
          <a className={`btn-fill ${s.boton}`} href={agenda('equipo')}>Hablemos de tu startup</a>
        </div>
      </div>
    </section>
  );
}
