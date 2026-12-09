import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { BotonCopiar } from '@/components/site/BotonCopiar';
import { C } from '@/components/site/cursosTextos';
import { CURSO, type Pieza } from '@/lib/cursos';

/**
 * Piezas compartidas de las páginas del curso: el formulario de la lista de espera (c-001 → POST /api/interes) y
 * una instrucción con su botón de copiar. Ningún campo se llama sitio, correo, mensaje ni privacidad: esos nombres
 * los usa FormularioInteres (trampa de bots, correo, mensaje libre y casilla del aviso).
 */

const CAMPOS: Campo[] = [
  { name: 'nombre', label: 'Tu nombre', tipo: 'texto', requerido: true, autoComplete: 'name' },
  { name: 'whatsapp', label: 'Tu WhatsApp (opcional)', tipo: 'texto', autoComplete: 'tel', inputMode: 'tel', placeholder: '+52 …' },
  { name: 'primero', label: '¿Qué quieres que tu agente haga primero? (opcional)', tipo: 'texto', placeholder: 'Una línea' },
  {
    name: 'nivel',
    label: '¿Qué nivel te interesa?',
    tipo: 'opcion',
    opciones: [
      { v: 'gratis', l: 'Solo lo gratis' },
      { v: 'principiante', l: 'Principiante' },
      { v: 'intermedio', l: 'Intermedio' },
      { v: 'avanzado', l: 'Avanzado' },
      { v: 'todo', l: 'Todo' },
    ],
  },
];

export function FormularioCurso({ ruta }: { ruta: string }) {
  return (
    <FormularioInteres
      lang="es"
      producto={CURSO.producto}
      ruta={ruta}
      campos={CAMPOS}
      correoTras="nombre"
      sinMensaje
      boton={C.formBoton}
      nota={C.formNota}
      listo={
        <p data-listo="curso">
          ✓ {C.listo1}{' '}
          <a href={CURSO.biblioteca} className="text-azul underline underline-offset-4 hover:text-azul-fuerte">
            {C.listoLiga}
          </a>
          . {C.listo2}
        </p>
      }
    />
  );
}

const punto = (x: string) => (/[.?!…»)]$/.test(x) ? x : `${x}.`);

/** Una instrucción del curso: módulo, título, para qué sirve, qué necesitas, el bloque con «Copiar» y qué regresa. */
export function PiezaCurso({ p, nivelVisible = true, Titulo = 'h2' }: { p: Pieza; nivelVisible?: boolean; Titulo?: 'h2' | 'h3' }) {
  const bloque = `instr-${p.id}`;
  return (
    <article id={p.id} className="scroll-mt-20 py-6" data-pieza={p.id}>
      <p className="mono-label text-graphite">
        {p.modulo}
        {nivelVisible ? ` · ${p.nivel}` : ''}
      </p>
      <Titulo className="mt-1 text-sub font-semibold text-obsidian">{p.titulo}</Titulo>
      <p className="mt-2 max-w-[72ch] text-base leading-[1.5] text-charcoal">
        <span className="font-semibold text-obsidian">Para qué sirve:</span> {punto(p.para)}{' '}
        <span className="font-semibold text-obsidian">Qué necesitas:</span> {punto(p.necesitas)}
      </p>
      <div className="mt-3 border-y border-obsidian py-3">
        <div className="flex items-center justify-between gap-3">
          <span className="mono-label text-graphite">Instrucción</span>
          <BotonCopiar texto={p.instruccion} para={bloque} />
        </div>
        <pre
          id={bloque}
          className="mt-3 whitespace-pre-wrap font-mono text-[15px] leading-[1.55] text-obsidian [overflow-wrap:anywhere]"
        >
          {p.instruccion}
        </pre>
      </div>
      <p className="mt-2 text-base text-charcoal">
        <span className="font-semibold text-obsidian">Qué te debe regresar:</span> {punto(p.regresa)}
      </p>
    </article>
  );
}
