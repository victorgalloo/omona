import type { Metadata } from 'next';
import { Encabezado } from '@/components/site/Encabezado';
import { HomeFooter } from '@/components/home/HomeFooter';
import { BASE, ORG, ORG_ID } from '@/lib/entidad';
import { CORREO_CORRECCIONES } from '@/lib/datosMx';
import { versionImagen } from '@/lib/portada';
import { CorreoTexto } from '../CorreoTexto';
import { Wrap } from '../Home';
import { AntesDespues } from './AntesDespues';
import { Globo } from './Globo';
import { Sombra } from './Sombra';
import s from './EnVivo.module.css';

export const RAIZ_VIVO = '/datos/en-vivo';
export type Modo = 'vivo' | 'sombra' | 'antes';
const MODOS: { id: Modo; u: string; n: string; title: string; h1: string; desc: string; sub: string }[] = [
  { id: 'vivo', u: RAIZ_VIVO, n: 'En vivo', title: 'Barcos, sismos y cámaras en vivo', h1: 'El mundo, en este momento', desc: 'Gira el globo y mira barcos, sismos y cámaras públicas con la hora de cada dato. En español, gratis y sin cuenta.', sub: 'Gira el globo, acércate y toca un punto.' },
  { id: 'sombra', u: `${RAIZ_VIVO}/sombra`, n: 'La hora por la sombra', title: 'Saber la hora por la sombra', h1: 'La hora por la sombra', desc: 'Elige lugar y fecha, mueve la hora y mira girar la sombra. O marca la sombra de una foto y te decimos a qué hora se tomó.', sub: 'Con una sombra, un lugar y una fecha se sabe a qué hora se tomó una foto.' },
  { id: 'antes', u: `${RAIZ_VIVO}/antes-y-despues`, n: 'Antes y después', title: 'Antes y después desde satélite', h1: 'El mismo lugar, años después', desc: 'Busca un lugar, elige dos años desde 2017 y desliza para ver qué cambió. Fotos de satélite Sentinel-2, gratis y sin cuenta.', sub: 'Elige dos años y desliza para ver qué cambió.' },
];
const de = (m: Modo) => MODOS.find((x) => x.id === m)!;

export function metadataVivo(m: Modo): Metadata {
  const { title, desc: description, u } = de(m), url = BASE + u, images = [{ url: `${BASE}${RAIZ_VIVO}/opengraph-image/${versionImagen()}`, width: 1200, height: 630, alt: 'El mundo, en este momento' }];
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'website', siteName: 'Omona', locale: 'es_MX', images }, twitter: { card: 'summary_large_image', title, description, images } };
}

const Fuera = ({ u, children }: { u: string; children: React.ReactNode }) => <a href={u} className="liga" target="_blank" rel="noopener noreferrer nofollow">{children}</a>;
const EXPLICA: Record<Modo, React.ReactNode> = {
  vivo: (
    <>
      <h2>Qué estás viendo</h2>
      <p>Cada capa dice cuántos puntos hay y qué tan reciente es el dato. Si una fuente deja de contestar, su capa lo dice y las posiciones viejas se quitan. No hay puntos de ejemplo.</p>
      <ul>
        <li><b>Aviones.</b> Si la capa dice «en pausa», falta la llave de la fuente y no se muestra ninguno. Los captan antenas de voluntarios de la red <Fuera u="https://www.adsb.lol/">adsb.lol</Fuera>, con licencia <Fuera u="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</Fuera>. Donde no hay antenas no se ve el avión, aunque esté volando. Solo mostramos vuelos de aerolíneas: quitamos los particulares, los militares y los que pidieron no aparecer. No guardamos por dónde pasó ninguno.</li>
        <li><b>Barcos.</b> Los publica la autoridad de tráfico de Finlandia, <Fuera u="https://www.digitraffic.fi/en/marine-traffic/">Fintraffic / digitraffic.fi</Fuera>, con licencia <Fuera u="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</Fuera>. Dejamos los de carga, tanque y pasajeros. Para los mares de México no encontramos una fuente que permita publicarlos.</li>
        <li><b>Sismos.</b> De magnitud 2.5 o más en las últimas 24 horas, del <Fuera u="https://earthquake.usgs.gov/">Servicio Geológico de Estados Unidos</Fuera>. En México puede faltar alguno pequeño: el registro oficial es el del <Fuera u="http://www.ssn.unam.mx/">Servicio Sismológico Nacional</Fuera>.</li>
        <li><b>Cámaras.</b> Solo las que su operador publica para todos: boyas de la <Fuera u="https://www.ndbc.noaa.gov/buoycams.shtml">NOAA</Fuera>, incluidas la Bahía de Campeche y Cozumel; cruces de la frontera de <Fuera u="https://cwwp2.dot.ca.gov/vm/iframemap.htm">Caltrans</Fuera>; y volcanes del <Fuera u="https://www.usgs.gov/programs/VHP/volcano-webcams">USGS</Fuera>. Son la última imagen, no video. Las del Popocatépetl se abren en la página de <Fuera u="https://www.cenapred.unam.mx/reportesVolcanesMX/">CENAPRED</Fuera>. No hay cámaras privadas ni de casas.</li>
        <li><b>Puntos de calor.</b> Lo que los satélites vieron muy caliente en 24 horas en México, Centroamérica y el Caribe, de <Fuera u="https://firms.modaps.eosdis.nasa.gov/">NASA FIRMS</Fuera>. Puede ser un incendio, una quema agrícola, un volcán o una fábrica. Pasan pocas veces al día.</li>
      </ul>
      <p>No sirve para volar, navegar ni atender una emergencia.</p>
    </>
  ),
  sombra: (
    <>
      <h2>Cómo se sabe la hora</h2>
      <p>La sombra siempre cae del lado contrario al sol, y el sol recorre un camino conocido cada día en cada lugar. Con la dirección de la sombra, el lugar y la fecha se despeja la hora.</p>
      <ul>
        <li><b>Margen de error.</b> El cálculo del sol es muy exacto: comparado con el Observatorio Naval de Estados Unidos en ocho casos, difiere en centésimas de grado. Lo que mueve el resultado es cómo marcas la sombra. En el centro de México, 5 grados de error son de 15 a 40 minutos en diciembre y de 7 a 50 en marzo. En junio pueden ser hasta dos horas y media, porque la sombra casi no gira. Si marcas también el largo, el margen baja a unos 10 o 20 minutos.</li>
        <li><b>El largo es aproximado.</b> Vale para algo derecho sobre piso plano. En una foto tomada de lado se ve más corto o más largo de lo que es.</li>
        <li><b>Puede haber dos respuestas.</b> En buena parte de México, en verano, la sombra llega a apuntar dos veces al mismo lado el mismo día. El largo ayuda a decidir.</li>
        <li><b>La hora es la del lugar que elegiste,</b> no la de tu teléfono. Incluye el horario de verano de la frontera norte y el que México quitó en octubre de 2022. Justo en el límite entre dos zonas puede tocar la de al lado.</li>
      </ul>
      <p>El cálculo usa la biblioteca abierta <Fuera u="https://github.com/mourner/suncalc">SunCalc</Fuera> y se hace en tu aparato.</p>
    </>
  ),
  antes: (
    <>
      <h2>Qué tan bien se ve</h2>
      <p>Cada punto de la foto mide 10 metros en el suelo (20 en «Lejos»). Se distinguen carreteras, colonias, presas, pistas y bosques. No se distinguen coches, personas ni casas sueltas.</p>
      <ul>
        <li><b>De dónde salen.</b> Son fotos de los satélites Sentinel-2 del programa europeo <Fuera u="https://sentinels.copernicus.eu/web/sentinel/home">Copernicus</Fuera>, de uso libre, tomadas del <Fuera u="https://registry.opendata.aws/sentinel-2-l2a-cogs/">archivo abierto en AWS</Fuera>. Las recortamos sin cambiar los colores.</li>
        <li><b>Qué foto se escoge.</b> La más limpia de nubes de cada año, de preferencia en meses secos. La fecha exacta sale debajo. Si las dos son de meses distintos, parte del cambio puede ser la temporada: campos verdes o secos, presas llenas o bajas.</li>
        <li><b>Desde cuándo.</b> El archivo empieza en 2017.</li>
      </ul>
      <p>Que algo haya cambiado entre dos fotos no dice por qué cambió.</p>
    </>
  ),
};

export function EnVivoPagina({ modo }: { modo: Modo }) {
  const m = de(modo), url = BASE + m.u;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebApplication', '@id': `${url}#app`, name: m.h1, description: m.desc, url, inLanguage: 'es-MX', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Cualquier navegador', isAccessibleForFree: true, publisher: { '@id': ORG_ID }, offers: { '@type': 'Offer', price: 0, priceCurrency: 'MXN' } },
      { '@type': 'BreadcrumbList', itemListElement: [{ n: 'Datos MX', u: '/datos' }, { n: 'En vivo', u: RAIZ_VIVO }, ...(modo === 'vivo' ? [] : [m])].map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.n, item: BASE + x.u })) },
      ORG,
    ],
  };
  return (
    <div lang="es-MX" data-pagina="negro" data-tema="negro" className={`md min-h-screen bg-paper text-obsidian ${s.pagina}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      {/* el botón flotante tapaba los controles del globo; solo se quita aquí, igual que en el mapa */}
      <style>{'a.fixed[data-evento=whatsapp]{display:none!important}'}</style>
      <Encabezado hasta="globo" tema="negro" />
      <main>
        <section className="pb-[clamp(40px,5vw,72px)] pt-5">
          <Wrap>
            <div className={s.titulo}>
              <div>
                <p className="text-base"><a href="/datos" className="liga">Datos MX</a></p>
                <h1 className="titular-cartel !text-[length:clamp(26px,3vw,42px)] !leading-[1.1]">{m.h1}</h1>
                <p className="!mb-0 !mt-2 !text-base">{m.sub}</p>
              </div>
              <nav className={s.modos} aria-label="Modos">{MODOS.map((x) => <a key={x.id} href={x.u} aria-current={x.id === modo ? 'page' : undefined}>{x.n}</a>)}</nav>
            </div>
            <noscript><p className="mb-4">Esta herramienta necesita JavaScript. Abajo se explica qué hace y de dónde salen los datos.</p></noscript>
            {modo === 'vivo' ? <Globo /> : modo === 'sombra' ? <Sombra /> : <AntesDespues />}
          </Wrap>
        </section>
        <section className="pb-[clamp(48px,6vw,88px)]">
          <Wrap>
            <div className="max-w-[74ch] [&_h2]:mb-3 [&_li]:mt-3 [&_p]:mt-3">{EXPLICA[modo]}<p>¿Ves un error? <CorreoTexto correo={CORREO_CORRECCIONES} /> · <a href="/datos/mapa" className="liga">Mapa por municipio</a></p></div>
          </Wrap>
        </section>
      </main>
      <HomeFooter trasBanda />
    </div>
  );
}
