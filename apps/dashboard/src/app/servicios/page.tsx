import type { Metadata } from 'next';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Apoyos } from '@/components/site/Apoyos';
import { BloqueMarketing } from '@/components/site/BloqueMarketing';
import { Entrada } from '@/components/site/Entrada';
import { Menu } from '@/components/site/Menu';
import { Ritmo, type Paso } from '@/components/site/Ritmo';
import { GenioDatos, GenioVentas } from '@/components/site/TresGenios';
import { BASE } from '@/lib/entidad';
import { SERVICIOS_DESC as DESC, SERVICIOS_TITLE as TITLE, EXPLICA_EQUIPO, PRODUCTO, TITULAR_EQUIPO } from '@/lib/portada';
import { SECCIONES_SERVICIOS } from '@/lib/secciones';
import s from '@/components/site/Portada.module.css';

export const dynamic = 'force-static';
const URL = `${BASE}/servicios`;
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  openGraph: { title: TITLE, description: DESC, locale: 'es_US', alternateLocale: ['es_MX'], type: 'website', url: URL, siteName: 'Omona' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
  alternates: { canonical: URL, languages: { 'es-US': URL, 'es-MX': URL, 'x-default': URL } },
};

/** Los aliados: con su propia línea arriba y sin foto. */
function Manos() {
  return (
    <section className={s.manos}>
      <div className={s.marco}>
        <div className={s.texto}>
          <p><strong className={s.grito}>¿Necesitas más manos?</strong> Tenemos aliados: setters, closers, ingenieros de datos, diseñadores gráficos, fotógrafos y videógrafos. El setter te agenda citas. El closer cierra la venta.</p>
          <p>Altos estándares de calidad. Y tokens para rato gracias a AWS for Startups y NVIDIA Inception. <span className={s.emoji}>🚀🔥</span></p>
        </div>
      </div>
    </section>
  );
}

const RITMO: Paso[] = [
  ['blanco', GenioVentas],
  ['blanco', GenioDatos],
  ['negro', BloqueMarketing],
  ['negro', Manos],
];

/** Ventas, datos y marketing: las secciones que estaban en la portada hasta el 27-dic-2026, con sus mismos dibujos y anclas. */
export default function Page() {
  return (
    <div className={s.portada}>
      <Menu secciones={SECCIONES_SERVICIOS} />
      <main>
        <Entrada apoyos={<Apoyos />}>
          <div className={`${s.marco} ${s.titular} ${s.sola}`}>
            <h1><span>{TITULAR_EQUIPO}</span></h1>
            <p>{PRODUCTO} {EXPLICA_EQUIPO}</p>
          </div>
          <nav aria-label="Equipo" className={`${s.marco} ${s.equipo}`}>
            <a href="#ventas">Victor — Ventas ↓</a>
            <a href="#datos">Pepe — Arquitectura e Ingeniería de{'\u00a0'}Datos{'\u00a0'}↓</a>
            <a href="#marketing">Iván — Marketing ↓</a>
          </nav>
        </Entrada>
        <Ritmo pasos={RITMO} />
      </main>
      <HomeFooter trasBanda />
    </div>
  );
}
