import type { ReactNode } from 'react';
import { Reveal } from '@/components/home/Reveal';
import { getNota } from '@/lib/notas';
import { agendaPentest, PENTEST } from '@/lib/pentest';
import { FRASES_SERVICIOS, TITULAR_SEG } from '@/lib/portada';
import { DIRECTAS, GRUPOS } from '@/lib/secciones';
import { T as CASO } from '../casoSuperLeadsTextos';
import base from '../Portada.module.css';
import { RedViva } from '../RedViva';
import { Carrusel, type Pieza } from './Carrusel';
import { DemoPlataforma } from './DemoPlataforma';
import { ListaGrande, type Servicio } from './ListaGrande';
import s from './Escala.module.css';

/** La entrada de la portada: la red de fibra de noche a pantalla completa y el titular abajo, en lo negro. Su foto es lo primero que se pide. A un lado (en celular, debajo), la plataforma trabajando. */
export function EntradaNoche({ children }: { children: ReactNode }) {
  return (
    <div data-tema="negro" className={s.entrada}>
      <picture className={base.foto}>
        <source media="(max-width: 899px)" srcSet="/portada/base/fibra-alto.webp" width={960} height={1080} />
        <img src="/portada/base/fibra.webp" alt="" width={2400} height={1500} fetchPriority="high" />
      </picture>
      <RedViva />
      <div data-entrada className={`${base.marco} ${s.titular}`}>{children}</div>
      <div className={s.demo}><DemoPlataforma /></div>
    </div>
  );
}

const rotulo = (href: string) => GRUPOS.flatMap((g) => g.paginas).find((p) => p.href === href)?.label ?? '';
const NOTA = 'quien-le-vende-al-gobierno-mexico';

/** Páginas publicadas: su nombre en el menú y su título tal cual. La de las normas va al final porque el renglón de arriba (`Normas`) ya las nombra. Agregar una es un renglón. De dónde sale cada imagen: `IMAGENES-CREDITOS.md`. */
const PIEZAS: Pieza[] = [
  { href: `/blog/${NOTA}`, nombre: 'Blog', titulo: getNota(NOTA)?.title ?? '', imagen: '/portada/escala/proveedores.webp', forma: 'objeto', noche: true },
  { href: '/casos/superleads', nombre: rotulo('/casos/superleads'), titulo: CASO.es.h1, imagen: '/showroom/tablero.jpg', forma: 'pantalla' },
  { href: '/datos', nombre: 'Datos MX', titulo: 'Empresas de México', imagen: '/portada/base/mexico.webp', alta: '/portada/base/mexico-alto.webp', forma: 'fondo', noche: true },
  { href: '/datos/mapa', nombre: rotulo('/datos/mapa'), titulo: 'Así está tu municipio', imagen: '/portada/escala/mapa.webp', forma: 'objeto' },
  { href: '/soc-2-iso-27001', nombre: rotulo('/soc-2-iso-27001'), titulo: TITULAR_SEG.replace(/(SOC|ISO) /g, '$1\u00a0'), imagen: '/portada/escala/normas.webp', alta: '/portada/escala/normas-alto.webp', forma: 'objeto' },
];
export const Destacadas = () => <Reveal><Carrusel piezas={PIEZAS} /></Reveal>;

const SERVICIOS: Servicio[] = [
  { href: '/servicios#ventas', nombre: 'Ventas', linea: FRASES_SERVICIOS.ventas, imagen: '/portada/base/torre-dia-alto.webp', w: 960, h: 1080, luz: 'torre' },
  { href: '/servicios#datos', nombre: 'Datos', linea: FRASES_SERVICIOS.datos.join(' '), imagen: '/portada/base/mexico-dia-alto.webp', w: 960, h: 1080, luz: 'mexico' },
  { href: '/servicios#marketing', nombre: 'Marketing', linea: FRASES_SERVICIOS.marketing, imagen: '/portada/escala/marketing.webp', w: 1290, h: 1480 },
];
export const Servicios = () => <ListaGrande rotulo={DIRECTAS[0].label} servicios={SERVICIOS} />;

export function Cierre() {
  return (
    <section className={`${base.marco} ${s.cierre}`}>
      <Reveal>
        <p>{PENTEST.llamada}</p>
        <a className={`btn-fill ${s.boton}`} href={agendaPentest('cierre')}>{PENTEST.boton}</a>
      </Reveal>
    </section>
  );
}
