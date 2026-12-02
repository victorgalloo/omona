import muestraJson from '../../data/kit-fichas/muestra.json';
import reglasJson from '../../data/kit-fichas/reglas.json';

/**
 * Producto p-005 «Kit de fichas en Bing Places, Apple Maps y Yelp» · datos de la página, tal cual salen de
 * ~/.hermes/omona/pmf/entrega/p-005/generar.py: data/kit-fichas/reglas.json (fuente única de límites, formatos y giros,
 * con la liga oficial de cada regla) y data/kit-fichas/muestra.json (salida de `generar.py muestra` para un negocio
 * ficticio). No se editan a mano: si cambia una regla, se cambia en reglas.json y se vuelve a generar la muestra.
 */

export type Bilingue = { es: string; en: string };
export type Plataforma = 'bing' | 'apple' | 'yelp' | 'chatgpt';
export const PLATAFORMAS: Plataforma[] = ['bing', 'apple', 'yelp', 'chatgpt'];

export type Giro = {
  es: string;
  en: string;
  yelp: string | null;
  buscar: string | null;
  domicilio: boolean | null;
  servicio_es: string | null;
  servicio_en: string | null;
};

export type Descripcion = { texto: string; caracteres: number; limite: number | null };

/** Un día de Yelp: [día, [[abre, cierra], …]]; sin turnos = cerrado. */
export type DiaYelp = [string, [string, string][]];

export type MuestraFichas = {
  generado_por: string;
  negocio: string;
  giro: Giro;
  entrada: { direccion: string; telefono: string; horario: string };
  direccion: {
    linea1: string;
    linea2: string;
    calle: string;
    ciudad: string;
    estado: string;
    zip: string;
    completa: string;
    bing1: string;
    bing2: string;
  };
  telefono: string;
  telefono_bonito: string;
  sitio: string;
  idiomas: Bilingue;
  horario: {
    maestra_es: string;
    maestra_en: string;
    bing: string[];
    bing_cerrado: string[];
    apple: string;
    yelp: DiaYelp[];
    chatgpt: string;
  };
  descripciones: Record<Plataforma, Record<'es' | 'en', Descripcion>>;
  categorias: Record<Plataforma, string>;
  archivos: string[];
};

export type ReglaPlataforma = {
  nombre: string;
  alta: string;
  fuente: string;
  campo_descripcion: Bilingue;
  horario: Bilingue;
  reglas_texto?: Bilingue;
  nota?: Bilingue;
};

export type ReglasFichas = {
  revisado: string;
  plataformas: Record<Plataforma, ReglaPlataforma>;
  idiomas: Record<string, Bilingue>;
  giros: Record<string, Giro>;
};

// El JSON infiere los días de Yelp como arreglos sueltos, no como tuplas: se fija el tipo aquí.
export const MUESTRA = muestraJson as unknown as MuestraFichas;
export const REGLAS: ReglasFichas = reglasJson;
