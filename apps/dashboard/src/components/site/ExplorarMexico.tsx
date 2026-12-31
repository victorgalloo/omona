import { Cgtma } from './Cgtma';
import { Seduvi } from './Seduvi';
import { Srft } from './Srft';
import { Concesiones } from './Concesiones';
import { Buro } from './Buro';
import { Expendio } from './Expendio';
import { Logistica } from './Logistica';
import { Matrices } from './Matrices';
import { Actos } from './Actos';
import { Zapopan } from './Zapopan';
import { Usdot } from './Usdot';
import { Plantas } from './Plantas';
import { Estimulos } from './Estimulos';
import { Tarifas } from './Tarifas';
import { Precios } from './Precios';
import { Contratos } from './Contratos';
import { Establecimientos } from './Establecimientos';
import { Buscador } from './Buscador';
import { ConsultaMexico } from './ConsultaMexico';
import s from './Explorar.module.css';

export function ExplorarMexico({ portada = false }: { portada?: boolean }) {
  return (
    <>
      <section id="empresas" aria-labelledby="titulo-datos" className="pb-6">
        <Buscador
          cabeza={
            <>
              <div className="flex items-center justify-between gap-4 font-mono text-sm">
                <a className="liga" href="/datos/fuentes">
                  // DATOS MX
                </a>
                <a className="liga" href="/en/data">
                  English →
                </a>
              </div>
              <h1 id="titulo-datos" className="mt-2 text-balance !text-[length:clamp(30px,3.4vw,46px)] !leading-[1.1]">
                {portada ? '¿Y si pudieras hacerle una query a México?' : 'Empresas de México'}
              </h1>
              <p className="mb-4 mt-3 text-base">
                Encuentra negocios para ofrecerles lo tuyo, o mira qué hay publicado de un cliente o proveedor. Es gratis y sin registro. Aquí buscas por nombre o RFC; más abajo, por giro y municipio.
              </p>
            </>
          }
        />
        <div className={s.caja}>
        {!portada && (
          <p className="mt-6 text-base">
            ¿Te interesa una zona? <a className="liga" href="/datos/mapa">Mira cómo está tu municipio</a>. Lo que sigue son consultas para otros ramos, como gasolina, transporte o permisos: si no es lo tuyo, sáltatelas. Y si tienes curiosidad, <a className="liga" href="/datos/en-vivo">abre el globo en vivo</a>, con aviones y sismos.
          </p>
        )}
        <Establecimientos />
        <Contratos />
        <Precios />
        <Tarifas />
        <Estimulos />
        <Plantas />
        <Usdot />
        <Zapopan />
        <Cgtma />
        <Seduvi />
        <Srft />
        <Concesiones />
        <Actos />
        <Matrices />
        <Buro />
        <Expendio />
        <Logistica />
        </div>
      </section>
      <div id="mapa-mx" className="scroll-mt-20">
        <ConsultaMexico />
      </div>
    </>
  );
}