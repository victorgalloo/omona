import { FRASES_SERVICIOS } from '@/lib/portada';
import { AlEntrar } from './AlEntrar';
import { Luces } from './Luces';
import type { Tema } from './Ritmo';
import s from './Portada.module.css';

/** La versión de cada foto para fondo blanco: recortada o pasada a tinta, sobre transparente. */
const CLARA = { torre: 'torre-dia', mexico: 'mexico-dia', fibra: 'fibra-dia' };

/**
 * La foto de una sección, a sangre: vertical arriba del texto en celular y tableta, horizontal detrás en escritorio.
 * Procedencia y licencia de cada una: `IMAGENES-CREDITOS.md`.
 */
export function Foto({ nombre, tema }: { nombre: keyof typeof CLARA; tema: Tema }) {
  const archivo = tema === 'blanco' ? CLARA[nombre] : nombre;
  return (
    <picture className={s.foto}>
      <source media="(max-width: 899px)" srcSet={`/portada/base/${archivo}-alto.webp`} width={960} height={1080} />
      <img src={`/portada/base/${archivo}.webp`} alt="" width={2400} height={1500} loading="lazy" decoding="async" />
    </picture>
  );
}

/**
 * El equipo de agentes, en el orden de una venta: puesto, cuándo trabaja, lo que entrega y qué decide la persona.
 * Horarios y entregas salen de las jugadas de GTM que aprobó Victor. `trazo` es el dibujo del puesto, en 24 × 24.
 */
const EQUIPO = [
  { puesto: 'clientes nuevos', cuando: 'Lunes, 7:00', trazo: 'M10.5 4.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm4.4 10.4 4.6 4.6', dice: 'Encontré empresas como tus\u00a0mejores clientes.', toca: 'Elige a cuáles contactar.' },
  { puesto: 'correos', cuando: 'Martes, 8:00', trazo: 'M4 6.5h16v11H4Zm0 .5 8 6 8-6', dice: 'Escribí un correo para cada una.', toca: 'Revisa cuáles se envían.' },
  { puesto: 'reuniones', cuando: '30 min antes', trazo: 'M4.5 6.5h15v13h-15Zm0 4h15M8.5 4v4M15.5 4v4', dice: 'Te digo quién viene a la llamada y\u00a0qué preguntarle.', toca: 'Tú llevas la plática.' },
  { puesto: 'seguimiento', cuando: 'Al colgar', trazo: 'm4.5 12.5 5 5 10-11', dice: 'Finanzas quiere ver la propuesta el\u00a0jueves. Ya\u00a0le preparé la cita.', toca: 'Aprueba la invitación.' },
  { puesto: 'propuestas', cuando: 'Tras la llamada', trazo: 'M6.5 4h7.5l3.5 3.5V20h-11ZM9.5 11h5M9.5 14.5h5', dice: 'Dejé la propuesta en borrador.', toca: 'Solo falta que pongas el precio.' },
];

/** Ventas: el relato y, junto, el equipo de agentes con el trabajo que ya entregó cada uno. */
export function GenioVentas({ tema }: { tema: Tema }) {
  return (
    <section id="ventas" className={`${s.seccion} ${s.ventas}`}>
      <Foto nombre="torre" tema={tema} />
      {tema === 'blanco' && <Luces foto="torre" />}
      <div className={s.marco}>
        <div className={s.texto}>
          <p className={s.autor}>Victor Jiménez Gallo · Ventas</p>
          <h3>Escala<br />tu startup.</h3>
          <p>{`${FRASES_SERVICIOS.ventas} Victor arma tu proceso de ventas y pone agentes de IA, programas que hacen solos una tarea. Un chatbot te contesta y ya. Un agente tiene manos. Los tuyos buscan empresas, escriben correos, preparan tus reuniones, dan seguimiento y dejan propuestas en borrador.`}</p>
        </div>
        <AlEntrar className={s.prueba}>
          <figcaption><b>Así trabajan tus agentes de ventas</b> <span>Ejemplo</span></figcaption>
          <ol>
            {EQUIPO.map(({ puesto, cuando, trazo, dice, toca }, i) => (
              <li key={puesto}>
                <svg aria-hidden="true" viewBox="-8 -8 40 40" className={s.cara}>
                  {/* El contorno que se enciende cuando le toca a este agente (`Luces.tsx`): medio aro que se desvanece hacia la cola. */}
                  {i === 0 && <defs><linearGradient id="luz-agente" gradientUnits="userSpaceOnUse" x1="30.8" y1="12" x2="-6.8" y2="12"><stop stopColor="#8fb0ff" stopOpacity="0" /><stop offset="0.85" stopColor="#8fb0ff" /><stop offset="1" stopColor="#8fb0ff" stopOpacity="0" /></linearGradient></defs>}
                  <circle cx="12" cy="12" r="20" /><path d={trazo} /><path d="M30.8 12a18.8 18.8 0 0 1-37.6 0" className={s.contorno} />
                </svg>
                <p className={s.puesto}><b>Agente de {puesto}</b> <span>{cuando}</span></p>
                <p className={s.recado}>{dice} <b>{toca}</b></p>
              </li>
            ))}
          </ol>
          <p className={s.trato}>Ellos adelantan el trabajo. <span>Tú apruebas lo que sale a tu nombre.</span></p>
        </AlEntrar>
      </div>
    </section>
  );
}

/** Lo que Pepe arma, en orden: cada paso recibe lo que dejó el anterior y termina en una pregunta contestada. */
const PLATAFORMA = [
  { paso: 'Conecta', trazo: 'M9 4v5M15 4v5M6.5 9h11v3a5.5 5.5 0 0 1-11 0ZM12 17.5V21', hace: 'Tus formularios, pagos, lista de\u00a0clientes y\u00a0hojas de\u00a0cálculo.' },
  { paso: 'Une', trazo: 'm12 4 8.5 4.2L12 12.4 3.5 8.2ZM3.5 12 12 16.2l8.5-4.2M3.5 15.8 12 20l8.5-4.2', hace: 'Quita repetidos y deja una sola ficha por cliente.' },
  { paso: 'Protege', trazo: 'M6 11h12v9H6ZM8.5 11V8a3.5 3.5 0 0 1 7 0v3', hace: 'Cada persona y cada agente ve solo lo\u00a0que le\u00a0toca.' },
];
const RESPUESTA = [
  ['Taller Abedul', 'Venció el 12 dic', '$4,200'],
  ['Café Mirlo', 'Venció el 15 dic', '$2,900'],
  ['Estudio Brío', 'Venció el 19 dic', '$1,800'],
];

/** Datos: México de noche desde órbita y, al pie, el camino del dato hasta la respuesta. */
export function GenioDatos({ tema }: { tema: Tema }) {
  return (
    <section id="datos" className={`${s.seccion} ${s.datos}`}>
      <Foto nombre="mexico" tema={tema} />
      {tema === 'blanco' && <Luces foto="mexico" />}
      <div className={s.marco}>
        <div className={s.texto}>
          <p className={s.autor}>Juan José «Pepe» Cardona · Arquitectura e Ingeniería{'\u00a0'}de{'\u00a0'}Datos</p>
          <h3>{FRASES_SERVICIOS.datos[0]}<br /><span>{FRASES_SERVICIOS.datos[1]}</span></h3>
          <p>Pepe es especialista en Databricks, un programa para juntar y consultar datos. Reúne lo que hoy tienes en varios lugares y tu equipo pregunta en español. Cada respuesta dice de dónde salió.</p>
        </div>
        <AlEntrar className={s.plataforma}>
          <ol>
            {PLATAFORMA.map(({ paso, trazo, hace }) => (
              <li key={paso}>
                <svg aria-hidden="true" viewBox="-8 -8 40 40" className={s.cara}><circle cx="12" cy="12" r="20" /><path d={trazo} /></svg>
                <p><b>{paso}</b> <span>{hace}</span></p>
              </li>
            ))}
          </ol>
          <div className={s.consulta}>
            <p className={s.cabeza}><b>Pregunta</b> <span>Ejemplo</span></p>
            <p className={s.pregunta}>¿Quién no ha renovado este mes?</p>
            <div className={s.respuesta}>
              <p><b>3 clientes. Suman $8,900 al mes.</b></p>
              <ul>
                {RESPUESTA.map(([cliente, estado, monto]) => (
                  <li key={cliente}><b>{cliente}</b> <span>{estado}</span> <b>{monto}</b></li>
                ))}
              </ul>
              <p className={s.fuente}>Sale de: pagos y lista de clientes</p>
            </div>
            <p className={s.trato}>Tus agentes de ventas usan esos mismos datos. <span>El de seguimiento ya sabe a{'\u00a0'}quién escribirle. Tú apruebas el{'\u00a0'}mensaje.</span></p>
          </div>
        </AlEntrar>
      </div>
    </section>
  );
}
