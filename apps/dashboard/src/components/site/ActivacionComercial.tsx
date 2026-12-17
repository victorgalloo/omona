"use client";
import { useRef, useState } from "react";
import s from "./ActivacionComercial.module.css";

const roles = ["Finanzas", "Operaciones", "Dirección"];
const temas = ["costos", "entregas", "crecimiento"];
const canales = ["Correo", "Anuncio", "WhatsApp"];
const mensajes = [
  [
    "Asunto: ¿Cuánto cuesta mover una tarima de León a Puebla?\n\nPodemos separar el flete, las maniobras y las horas de espera. ¿Comparamos el costo por tarima de dos salidas semanales contra una carga consolidada?",
    "¿Pagas por espacio vacío? Compara el costo por tarima de un camión dedicado y una carga compartida. Cotiza tu ruta León–Puebla.",
    "Hola, ¿el flete de León a Puebla ya incluye las maniobras? Te puedo preparar un desglose para comparar el costo total. ¿Te sirve?",
  ],
  [
    "Asunto: Entregas antes del cambio de turno en Puebla\n\nSi el almacén recibe hasta las dos, conviene fijar la salida de León desde la noche anterior. ¿Revisamos juntos el horario de carga y una alternativa para retrasos?",
    "¿Tu camión llega cuando el andén ya cerró? Planea la salida de planta según la cita de descarga. Pide un itinerario León–Puebla.",
    "Hola, para la entrega en Puebla, ¿reciben por cita o por orden de llegada? Con eso te propongo a qué hora cargar en León.",
  ],
  [
    "Asunto: Una ruta piloto para vender en Puebla\n\nAntes de abrir una bodega, podemos probar entregas semanales desde León. ¿Revisamos con qué volumen de pedidos convendría pasar a una ruta dedicada?",
    "Explora un nuevo mercado sin abrir otra bodega. Evalúa una ruta piloto desde tu planta en León hasta tus distribuidores en Puebla.",
    "Hola, ¿están evaluando crecer en Puebla? Podemos comparar entregas directas a tiendas con un solo punto de distribución. ¿Cuál les interesa explorar primero?",
  ],
];
const pasos = [
  "Datos",
  "Agentes",
  "Orquestación",
  "Activación",
  "Ciberseguridad",
];
export function ActivacionComercial({ explorar }: { explorar: () => void }) {
  const [paso, ir] = useState(3);
  const [rol, elegir] = useState(0);
  const [canal, cambiar] = useState(0);
  const [abierto, abrir] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const inicio = useRef<HTMLButtonElement>(null);
  function mostrar(n: number, demo = false) {
    ir(n);
    abrir(demo);
    requestAnimationFrame(() => {
      const destino = demo
        ? document.getElementById("instruccion")
        : panel.current;
      destino?.focus({ preventScroll: true });
      destino?.scrollIntoView({ block: "start" });
    });
  }
  function cerrar() {
    abrir(false);
    inicio.current?.focus();
  }
  return (
    <section className={s.banda} aria-label="Recorrido comercial">
      <div ref={panel} tabIndex={-1} className={s.panel}>
        <nav aria-label="Recorrido de Omona">
          {pasos.map((p, i) => (
            <button
              key={p}
              aria-current={paso === i ? "step" : undefined}
              onClick={() => mostrar(i)}
            >
              {p}
            </button>
          ))}
        </nav>
        {paso === 0 && (
          <>
            <h2>¿Qué empresas quieres conocer?</h2>
            <p>
              El mapa compara establecimientos. El explorador muestra otra
              fuente: padrones del Ayuntamiento de Puebla. Abre una ficha para
              revisar su origen y fecha.
            </p>
            <button onClick={explorar}>Explorar empresas</button>{" "}
            <button onClick={() => mostrar(1)}>
              Ver el ejemplo de agentes →
            </button>
          </>
        )}
        {paso === 1 && (
          <>
            <h2>¿Con quién hablarías en la planta?</h2>
            <p>
              Ejemplo ficticio · Un agente puede preparar un argumento distinto
              para cada área. Elige a quién ofrecerle transporte de León a
              Puebla.
            </p>
            <label>
              Área{" "}
              <select value={rol} onChange={(e) => elegir(+e.target.value)}>
                {roles.map((r, i) => (
                  <option key={r} value={i}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <p role="status">
              {
                [
                  "Finanzas compara el costo por tarima, incluidas las maniobras.",
                  "Operaciones necesita que el camión llegue antes del cambio de turno.",
                  "Dirección evalúa abrir una ruta sin invertir en otra bodega.",
                ][rol]
              }
            </p>
            <button onClick={() => mostrar(2)}>Elegir canal →</button>
          </>
        )}
        {paso === 2 && (
          <>
            <h2>Del argumento al borrador.</h2>
            <p>
              Ejemplo · Para {roles[rol]}, enfoca la conversación en{" "}
              {temas[rol]}. Elige dónde presentar la propuesta.
            </p>
            <label>
              Canal{" "}
              <select value={canal} onChange={(e) => cambiar(+e.target.value)}>
                {canales.map((c, i) => (
                  <option key={c} value={i}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <p role="status">
              {
                [
                  "Prepara el asunto y una pregunta para iniciar la conversación.",
                  "Resume la propuesta en un anuncio para el sector manufacturero.",
                  "Prepara un mensaje breve para quien aceptó recibirlo.",
                ][canal]
              }{" "}
              Ventas revisa el texto antes de usarlo.
            </p>
            <button onClick={() => mostrar(3, true)}>Revisar borrador →</button>
          </>
        )}
        {paso === 3 && (
          <>
            <div className={s.intro}>
              <div>
                <small>ACTIVACIÓN COMERCIAL</small>
                <h2>Una estrategia. Miles de conversaciones diferentes.</h2>
              </div>
              <div>
                <p>
                  Omona combina lo que sabe de tu negocio con la información de
                  cada prospecto para crear mensajes personalizados, preparar
                  campañas y dar seguimiento desde las herramientas que ya
                  utilizas.
                </p>
                <p>
                  <strong>
                    Nosotros construimos, operamos y mejoramos por ti.
                  </strong>
                </p>
                <button
                  ref={inicio}
                  className={s.cta}
                  aria-expanded={abierto}
                  onClick={() => (abierto ? cerrar() : mostrar(3, true))}
                >
                  Crea tu primera estrategia comercial
                </button>
                <p>Ejemplo ilustrativo. No se guarda ni se envía nada.</p>
              </div>
            </div>
            {abierto && (
              <div
                className={s.demo}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.stopPropagation();
                    cerrar();
                  }
                }}
              >
                <div id="instruccion" tabIndex={-1}>
                  <small>EJEMPLO · INSTRUCCIÓN</small>
                  <h3>
                    Vende servicios de logística a manufactureras mexicanas que
                    embarcan de León a Puebla.
                  </h3>
                </div>
                <div>
                  {[roles, canales].map((grupo, k) => (
                    <div
                      className={s.opciones}
                      key={k}
                      role="group"
                      aria-label={k ? "Canal" : "Rol"}
                    >
                      {grupo.map((x, i) => (
                        <button
                          key={x}
                          aria-pressed={i === (k ? canal : rol)}
                          onClick={() => (k ? cambiar : elegir)(i)}
                        >
                          {x}
                        </button>
                      ))}
                    </div>
                  ))}
                  <label htmlFor="borrador" aria-live="polite">
                    {roles[rol]} · {temas[rol]} → {canales[canal]} · Borrador
                    editable
                  </label>
                  <textarea
                    key={`${rol}-${canal}`}
                    id="borrador"
                    autoComplete="off"
                    spellCheck={false}
                    defaultValue={mensajes[rol][canal]}
                    aria-describedby="limite"
                  />
                  <p id="limite">
                    Sin datos personales. Edita solo aquí. Al cambiar de ejemplo
                    se descartan los cambios. Nada se guarda ni se envía.
                  </p>
                  <button onClick={() => mostrar(4)}>
                    Revisar seguridad →
                  </button>{" "}
                  <button onClick={cerrar}>Cerrar ejemplo</button>
                </div>
              </div>
            )}
          </>
        )}
        {paso === 4 && (
          <>
            <h2>Ciberseguridad en cada paso.</h2>
            <p>
              Antes de usar una campaña real, revisa la fuente de los datos,
              limita los permisos del agente y define quién aprueba cada
              mensaje.
            </p>
            <p>
              Aquí solo pruebas textos de ejemplo en tu navegador. No se
              conectan cuentas ni se usa IA para redactarlos.
            </p>
            <button onClick={() => mostrar(3, true)}>Volver al ejemplo</button>{" "}
            <button onClick={explorar}>Volver al explorador</button>
          </>
        )}
        {paso !== 4 && (
          <footer>
            <button onClick={() => mostrar(4)}>
              Ciberseguridad en cada paso ↗
            </button>
            <button onClick={explorar}>Abrir explorador</button>
          </footer>
        )}
      </div>
    </section>
  );
}
