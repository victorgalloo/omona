import Image from 'next/image';

/**
 * El grabado del héroe (7-dic-2026; Victor: «que tenga la misma aura que el de te encuentran y empleados digitales»):
 * la máquina diferencial de Charles Babbage, la primera máquina hecha para hacer cuentas sola. Grabado en madera de
 * 1853 sobre un dibujo de B. H. Babbage, frontispicio de «Passages from the Life of a Philosopher» (1864). Dominio
 * público; ver LOGOS-CREDITOS.md. Es de la misma familia que el faro y el buzo: grabado del siglo XIX, en tinta.
 *
 * - `/portada/motor-blanco.webp` (1040 × 1355) trae el papel en 255 y la tinta en #171717, con su raya de suelo y sin la firma.
 * - `mix-blend-multiply`: el blanco del papel desaparece contra el lienzo, igual que en el buzo.
 * - Va con `priority`: en escritorio está arriba del pliegue, junto al titular.
 * - Lo genera `web.py` del taller (`~/Recursos-Omona/anuncios/motor/`). En líneas blancas sobre la banda azul se
 *   probó y no sirve: el rayado fino se vuelve bruma y vibra.
 */
export function MotorHero({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`aspect-[1040/1355] ${className}`}>
      <Image
        src="/portada/motor-blanco.webp"
        alt=""
        width={1040}
        height={1355}
        priority
        sizes="(min-width: 1024px) 430px, 260px"
        className="h-full w-full select-none mix-blend-multiply"
        draggable={false}
      />
    </div>
  );
}
