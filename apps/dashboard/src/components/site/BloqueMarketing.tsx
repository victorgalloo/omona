import { agenda } from '@/lib/oferta';
import { PENTEST } from '@/lib/pentest';
import { FRASES_SERVICIOS } from '@/lib/portada';
import { Defs, Estado, Gota, Logotipo, Menu, Nodos, PERSONALIDADES, Planta, Regadera, type Personalidad } from './BloqueMarketingDibujos';
import { MarketingVivo } from './BloqueMarketingVivo';
import base from './Portada.module.css';
import s from './BloqueMarketing.module.css';

const NOMBRE: Record<Personalidad, string> = { calida: 'Cálida', precisa: 'Precisa', atrevida: 'Atrevida' };
const COLORES: Record<Personalidad, [string, string][]> = {
  calida: [['#FFC6D3', 'tinta'], ['#F75F3C', 'tinta'], ['#9CC23C', 'tinta'], ['#4A0F26', 'fondo']],
  precisa: [['#DDEFE6', 'tinta'], ['#9FD0BB', 'tinta'], ['#0B7A57', 'luz'], ['#0A3A2D', 'luz']],
  atrevida: [['#FFDC00', 'tinta'], ['#6F22F5', 'luz'], ['#FFFFFF', 'tinta'], ['#111111', 'luz']],
};
const RELATO: Record<Personalidad, string> = {
  calida: 'Ñilo es una tienda de plantas inventada. En versión cálida: letras redondas, rosa y rojo tomate. «Tus plantas, en buenas manos.»',
  precisa: 'Ñilo, en versión precisa: línea fina y verdes sobrios. «La dosis exacta para cada hoja.»',
  atrevida: 'Ñilo, en versión atrevida: letras macizas, amarillo y violeta. «Haz selva tu sala.»',
};

/** La misma pieza en sus tres personalidades, una encima de otra. El CSS descubre la elegida. */
function Pieza({ nombre, clase, elegida, ver }: { nombre: string; clase: string; elegida?: boolean; ver: (p: Personalidad) => React.ReactNode }) {
  return (
    <div className={`${s.pieza} ${clase}`}>
      <span className={s.nombre}>{nombre}</span>
      <div className={s.marco}>{PERSONALIDADES.map((p) => <div key={p} data-p={p} className={s.capa}>{ver(p)}</div>)}</div>
      {elegida && <div className={s.seleccion}><i /><i /><i /><i /></div>}
    </div>
  );
}

const PAGINA: Record<Personalidad, React.ReactNode> = {
  calida: <><p className={s.lema}>Tus plantas, en buenas manos.</p><span className={s.accion}>Elige tu maceta</span><i className={s.sol} /><Planta p="calida" className={s.planta} /></>,
  precisa: (
    <>
      <div className={s.plano}><Planta p="precisa" className={s.planta} /></div>
      <p className={s.lema}>La dosis exacta para cada hoja.</p>
      <div className={s.medidas}><span>Agua <b>120 ml</b></span><span>Luz <b>Indirecta</b></span></div>
      <span className={s.accion}>Elige tu maceta</span>
    </>
  ),
  atrevida: <><Planta p="atrevida" className={s.planta} /><p className={s.lema}>Haz<br />selva<br />tu sala.</p><span className={s.accion}>Elige tu maceta</span></>,
};
const HISTORIA: Record<Personalidad, React.ReactNode> = {
  calida: <><p className={s.lema}>Hoy les toca agüita.</p><Regadera className={s.planta} /></>,
  precisa: <><div className={s.semana}>{[...'LMMJVSD'].map((d, i) => <span key={i}>{d}</span>)}</div><i className={s.nivel} /><p className={s.lema}>Jueves, 9:00.<br />Riego de 120 ml.</p></>,
  atrevida: <><Gota className={s.planta} /><p className={s.lema}>¡Glu,<br />glu,<br />glu!</p></>,
};
const PUBLICACION: Record<Personalidad, React.ReactNode> = { calida: '¡Miren quién sacó hojita!', precisa: <>Hoja nueva,<br />día 21.</>, atrevida: <>Siempre<br />cabe una<br />más.</> };

/** Marketing: una marca de ejemplo toma personalidad y sus cinco piezas cambian con ella. */
export function BloqueMarketing() {
  return (
    <section id="marketing" className={s.marketing}>
      <Defs />
      <div className={s.lienzo}>
        <div className={`${base.texto} ${s.relato}`}>
          <p className={base.autor}>Iván Juárez · <a href="https://www.astranexgen.com/">Astra NexGen</a> · Branding, personalidad, presencia, diseño e imagen</p>
          <h3>{FRASES_SERVICIOS.marketing}</h3>
        </div>
        <MarketingVivo className={s.escena}>
          <fieldset className={s.control}>
            <legend>Ñilo es un ejemplo: elige su personalidad</legend>
            <div className={s.opciones}>
              {PERSONALIDADES.map((p) => (
                <label key={p}><input type="radio" name="personalidad" value={p} defaultChecked={p === 'calida'} /><span>{NOMBRE[p]}</span></label>
              ))}
            </div>
          </fieldset>
          <p data-leido="" className={s.leido}>{PERSONALIDADES.map((p) => <span key={p} data-p={p}>{RELATO[p]}</span>)}</p>
          <div aria-hidden="true" className={s.piezas}>
            <Pieza nombre="Publicación" clase={s.publicacion} ver={(p) => <><Planta p={p} className={s.planta} /><p className={s.lema}>{PUBLICACION[p]}</p></>} />
            <Pieza nombre="Paleta" clase={s.paleta} ver={(p) => COLORES[p].map(([c, t]) => <span key={c} style={{ background: c, color: `var(--${t})` }}>{c}</span>)} />
            <Pieza nombre="Ñilo · Marca de ejemplo" clase={s.logotipo} elegida ver={(p) => <div className={s.dibujo}><Logotipo p={p} /><Nodos p={p} className={s.nodos} /></div>} />
            <Pieza nombre="Página web" clase={s.pagina} ver={(p) => <><Estado className={s.barra} /><div className={s.barra}><Logotipo p={p} /><Menu /></div>{PAGINA[p]}</>} />
            <Pieza nombre="Historia" clase={s.historia} ver={(p) => <><i className={s.avance} />{HISTORIA[p]}</>} />
            <div className={s.cursor}><svg viewBox="0 0 26 28"><path d="M2 2L23 11L13.500 14.500L10 24Z" /></svg><b>Iván</b></div>
          </div>
        </MarketingVivo>
        <div className={`${base.texto} ${s.oferta}`}>
          <p>Iván y su agencia encuentran la personalidad de tu startup y la llevan a tu logotipo, página, redes y videos. Cámbiasela a Ñilo, una tienda de plantas inventada.</p>
          <a className={`btn-fill ${base.boton}`} href={agenda('equipo')}>{PENTEST.boton}</a>
          <p>30 minutos: nos cuentas qué necesitas y te cotizamos.</p>
        </div>
      </div>
    </section>
  );
}
