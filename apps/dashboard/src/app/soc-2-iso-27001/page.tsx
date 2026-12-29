import type { Metadata } from 'next';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Ciberseguridad } from '@/components/site/Ciberseguridad';
import { Entrada } from '@/components/site/Entrada';
import { faqLd, Preguntas, Seccion } from '@/components/site/Guia';
import { Menu } from '@/components/site/Menu';
import { Ritmo, type Paso } from '@/components/site/Ritmo';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE } from '@/lib/entidad';
import { PREGUNTAS_NORMAS } from '@/lib/guiasPentest';
import { agendaNormas, BOTON_NORMAS, EXPLICA_SEG, NORMAS_DESC as DESC, NORMAS_TITLE as TITLE, TITULAR_SEG } from '@/lib/portada';
import s from '@/components/site/Portada.module.css';

export const dynamic = 'force-static';
const URL = `${BASE}/soc-2-iso-27001`;
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  openGraph: { title: TITLE, description: DESC, locale: 'es_US', alternateLocale: ['es_MX'], type: 'website', url: URL, siteName: 'Omona' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
  alternates: { canonical: URL, languages: { 'es-US': URL, 'es-MX': URL, 'x-default': URL } },
};

const Dudas = () => <Seccion id="preguntas" titulo="Preguntas frecuentes"><Preguntas preguntas={PREGUNTAS_NORMAS} /></Seccion>;
const RITMO: Paso[] = [['blanco', Ciberseguridad], ['blanco', Dudas]];

/** Las normas que un cliente grande puede pedir y cómo se prepara una empresa. Estaba en la portada hasta el 27-dic-2026. */
export default function Page() {
  return (
    <div className={s.portada}>
      <JsonLd data={{ '@context': 'https://schema.org', ...faqLd('/soc-2-iso-27001', PREGUNTAS_NORMAS) }} />
      <Menu />
      <main>
        <Entrada>
          <div className={`${s.marco} ${s.titular} ${s.sola}`}>
            <h1><span>{TITULAR_SEG.replace(/(SOC|ISO) /g, '$1\u00a0')}</span></h1>
            <p>{EXPLICA_SEG}</p>
            <a className={`btn-fill ${s.boton}`} href={agendaNormas('entrada')}>{BOTON_NORMAS}</a>
          </div>
        </Entrada>
        <Ritmo pasos={RITMO} />
      </main>
      <HomeFooter />
    </div>
  );
}
