import { Cgtma } from './Cgtma';
import { Seduvi } from './Seduvi';
import { Srft } from './Srft';
import { Gas } from './Gas';
import { Reservas } from './Reservas';
import { Concesiones } from './Concesiones';
import { Buro } from './Buro';
import { Expendio } from './Expendio';
import { Logistica } from './Logistica';
import { Siem } from './Siem';
import { Prosoft } from './Prosoft';
import { Ambiental } from './Ambiental';
import { Matrices } from './Matrices';
import { Actos } from './Actos';
import { Pozos } from './Pozos';
import { Zapopan } from './Zapopan';
import { Usdot } from './Usdot';
import { Plantas } from './Plantas';
import { Estimulos } from './Estimulos';
import { Tarifas } from './Tarifas';
import { Precios } from './Precios';
import { Contratos } from './Contratos';
import { Establecimientos } from './Establecimientos';
import { Directorio } from './Directorio';
import { ConsultaMexico } from './ConsultaMexico';

export function ExplorarMexico({ portada = false }: { portada?: boolean }) {
  return (
    <>
      <section
        id="empresas"
        aria-labelledby="titulo-datos"
        className="mx-auto w-full max-w-[var(--ancho-web)] px-[var(--margen-web)] pb-6 pt-10"
      >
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
          Busca por nombre o RFC. Abre una empresa para ver sus fuentes y fechas de corte.
        </p>
        <Directorio />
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
        <Pozos />
        <Gas />
        <Reservas />
        <Concesiones />
        <Actos />
        <Matrices />
        <Buro />
        <Ambiental />
        <Prosoft />
        <Siem />
        <Expendio />
        <Logistica />
      </section>
      <div id="mapa-mx">
        <ConsultaMexico />
      </div>
    </>
  );
}