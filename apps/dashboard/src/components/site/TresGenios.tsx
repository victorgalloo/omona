import { agenda } from '@/lib/oferta';
import { Collage, DibujoBase, DibujoFicha, DibujoFuentes } from './TresGeniosDibujos';
import { garamond, inter, manrope } from './tresGeniosFuentes';
import s from './TresGenios.module.css';

/** Alturas del audio de la llamada; el tramo de la objeción va en el acento. */
const ONDA = [8, 14, 22, 12, 6, 16, 26, 18, 9, 20, 30, 36, 24, 34, 28, 14, 8, 5, 12, 22, 16, 28, 20, 10, 6, 14, 24, 32, 18, 26, 12, 7, 5, 10, 18, 26, 14, 20, 9, 6, 12, 8];
const OBJECION = [9, 15];

/** Ventas: papel cálido, titular sin gritar y la llamada dentro de una ventana de producto. */
export function GenioVentas() {
  return (
    <section id="ventas" className={`${s.ventas} ${inter.variable} ${garamond.variable}`}>
      <div className={`${s.marco} ${s.columnas}`}>
        <div>
          <p className={s.autor}>Victor Jiménez Gallo · Ventas</p>
          <h3>¿Qué frena<br />la venta?</h3>
          <p className={s.apoyo}>Arma tu proceso de ventas y automatiza el seguimiento a cada prospecto.</p>
        </div>
        <figure className={s.ventana}>
          <figcaption><span aria-hidden="true" className={s.puntos}><i /><i /><i /></span>Llamada de ejemplo</figcaption>
          <div aria-hidden="true" className={s.onda}>
            {ONDA.map((height, i) => <i key={i} style={{ height }} className={i >= OBJECION[0] && i <= OBJECION[1] ? s.freno : undefined} />)}
          </div>
          <div className={s.dialogo}>
            <p><b>Cliente:</b> Me interesa, pero <mark>lo aprueba Finanzas.</mark></p>
            <p><b>Victor:</b> ¿Revisamos la propuesta con ellos el martes?</p>
            <p><b>Cliente:</b> Sí, mándame la invitación.</p>
          </div>
          <p className={s.paso}><b>Siguiente paso:</b> Victor invita a Finanzas.</p>
        </figure>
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
