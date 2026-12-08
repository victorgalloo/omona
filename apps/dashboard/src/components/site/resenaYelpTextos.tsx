import Link from 'next/link';
import { DATO, FUENTES, PRECIOS_MERCADO } from '@/lib/resenaYelp';

/**
 * Producto p-014 «Kit para quitar una reseña de Yelp que rompe sus reglas» · textos ES/EN de la página, en el orden del
 * pitch (tensión → dato → por qué ahora → muestra → precio → revisión → calculadora → muestra completa → contexto →
 * qué trae → entrega → qué no hace → pedir → preguntas → hermanas). Nombre, promesa y precio los fija el gerente en
 * ~/.hermes/omona/pmf/productos.json: no se cambian aquí. Las cifras salen de data/resena-yelp/reglas.json (dato del
 * informe 2025 de Yelp y precios de mercado), cada una con su liga. Las frases que lleva una cifra van en un solo
 * texto (plantilla) para que el HTML quede «17 %» sin cortes.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/quitar-resena-yelp';
export const EN_PATH = '/en/how-to-remove-yelp-review';
export const PRECIO = 49;

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';

const pm = (fuente: string) => PRECIOS_MERCADO.find((p) => p.fuente === fuente)!;
const RENEW = pm('renewlocal');
const HOUND = pm('reputationhound');
const MEDICS = pm('reputationmedics');

const A = ({ clave, children }: { clave: string; children: string }) => (
  <a href={FUENTES[clave]} className={ligaCls} rel="noopener">
    {children}
  </a>
);

export type Faq = { q: string; a: string; fuente?: string };

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit para quitar una reseña de Yelp que rompe sus reglas',
    title: 'Cómo quitar una reseña de Yelp que rompe sus reglas',
    desc: '¿Una reseña falsa o de tu competencia en Yelp? Revisión gratis con las reglas de Yelp y el texto del reporte en español e inglés. Kit de USD 49 una vez.',
    h1: '¿Una reseña falsa en Yelp? Cómo quitar una reseña de Yelp que rompe sus reglas',
    dato: (
      <>
        {`De ${DATO.total_es} de reseñas que llegaron a Yelp en ${DATO.anio}, el ${DATO.no_recomendadas_pct} % quedó escondido como «no recomendada» por su programa (`}
        <A clave={DATO.fuente}>informe de Yelp</A>
        {'). Entre otras cosas, por parecer pedida o escrita por alguien ligado al negocio o a su competencia.'}
      </>
    ),
    ahora: (
      <>
        Yelp solo quita lo que rompe sus reglas: una reseña mala pero honesta se queda. Y Yelp no quiere que pidas reseñas: por eso
        esconde las de clientes a los que se las pediste (<A clave="no_pedir">Yelp</A>).
      </>
    ),
    muestraHeroCap: 'Muestra real · Taquería El Comal, Houston · reseña de alguien que nunca fue cliente (negocio ficticio)',
    resenaLbl: 'La reseña',
    estrellas: (n: number) => `${n} de 5 estrellas`,
    categoriaLbl: 'Categoría',
    reportarLbl: '¿Se puede reportar?',
    reportableCorto: { si: 'Sí', con_evidencia: 'Sí, con prueba', no: 'No' } as Record<string, string>,
    reporteCortoLbl: 'Texto del reporte (en inglés)',
    verMuestra: 'Ver la muestra completa ↓',
    precioLbl: 'una vez',
    para: 'Para dueños latinos con negocio en Yelp en EE. UU.: restaurantes, taquerías, salones, talleres, plomería, limpieza y techos. Te llega por correo en 2 días hábiles.',
    diag: 'Revisar mi reseña gratis',
    pedirLiga: 'Pedir mi kit →',
    diagNota: 'La revisión gratis te dice qué regla rompe tu reseña y si se puede reportar.',
    diagH: '¿Esa reseña rompe una regla de Yelp? Revísalo gratis',
    diagSub: '8 preguntas. Lo comparamos con las reglas de Yelp y te damos la categoría, si se puede reportar y el texto del reporte.',
    calcH: '¿Te conviene pagar Yelp Ads? Haz la cuenta',
    calcSub: 'Yelp Ads te cobra por clic. Con cuatro números ves cuánto te cuesta cada cliente.',
    muestraH: 'La muestra completa',
    muestraSub: 'Esto recibirían dos negocios ficticios. Sale tal cual del programa que arma cada kit.',
    reglaLbl: 'Lo que dice Yelp',
    paginaYelp: 'Página de Yelp ↗',
    pruebaLbl: 'Prueba que conviene juntar',
    reporteLbl: 'Texto del reporte (en inglés, para pegarlo en Yelp)',
    traduccionLbl: 'Traducción',
    respuestaLbl: 'Respuesta pública',
    contexto: (
      <>
        {`Quien lo hace por ti cobra USD ${RENEW.usd} por reseña (`}
        <A clave={RENEW.fuente}>{RENEW.quien}</A>
        {`), desde USD ${HOUND.usd} (`}
        <A clave={HOUND.fuente}>{HOUND.quien}</A>
        {`) o USD ${MEDICS.usd} (`}
        <A clave={MEDICS.fuente}>{MEDICS.quien}</A>
        {`), y aun así Yelp decide. Reportar en Yelp es gratis: lo que pagas en el kit es el expediente armado en tu idioma, USD ${PRECIO} una vez.`}
      </>
    ),
    incluyeH: 'Qué trae el kit',
    incluyeSub: 'Para tu página de Yelp, cuando una reseña rompe sus reglas, cuando Yelp esconde tus reseñas buenas o cuando Yelp Ads te cobra.',
    incluye: [
      'Un expediente por reseña (hasta 5): la regla que rompe, la prueba que conviene juntar y el texto del reporte en español e inglés',
      'Una respuesta pública en español e inglés para la reseña que no se quita',
      'Por qué Yelp esconde tus reseñas buenas y qué sí puedes hacer',
      'Qué hacer si Yelp dice que no: otra vía con soporte y cuándo vale la pena hablar con un abogado (no es consejo legal)',
      'Yelp Ads: la cuenta con tus números, cómo cancelar y cómo aclarar un cargo que no autorizaste',
      'Lista para tener tu página de Yelp completa sin pagar',
      'Todo en un .zip por correo',
    ],
    comoH: 'Cómo se entrega',
    como: [
      ['1', 'Haces la revisión y pides el kit', 'Tus respuestas viajan con la solicitud; no tienes que volver a contar el caso.'],
      ['2', 'Te escribimos desde victor@omona.tech', 'Con la forma de pago. Te pedimos la liga de cada reseña.'],
      ['3', 'En 2 días hábiles recibes tu expediente por correo', 'Con la regla, la prueba, el texto del reporte en español e inglés y la respuesta pública.'],
    ],
    noH: 'Qué NO hace',
    no: [
      'Yelp decide si quita una reseña: nadie lo asegura, tampoco este kit.',
      'No entra a tu cuenta ni reporta por ti: lo mandas tú.',
      'No compra, pide ni escribe reseñas, ni le ofrece nada a nadie por quitarlas.',
      'No es agencia ni despacho legal.',
      'No hay reembolso ni pago contra resultado.',
      'No sirve para escuelas ni colegios.',
    ],
    faqH: 'Preguntas frecuentes',
    faqLiga: 'Página de Yelp ↗',
    faq: [
      {
        q: '¿Yelp quita una reseña mala pero honesta?',
        a: 'No. Yelp solo quita lo que rompe sus reglas y no toma partido cuando tú y el cliente cuentan distinto. Contéstala en público, con calma.',
        fuente: 'difamacion',
      },
      {
        q: '¿Por qué Yelp esconde mis reseñas buenas?',
        a: 'Su programa esconde las que parecen pedidas y las de cuentas que casi no usan Yelp, aunque sean de clientes reales. Nadie en Yelp lo cambia a mano.',
        fuente: 'no_recomendadas',
      },
      {
        q: '¿Puedo pedirles reseñas a mis clientes?',
        a: 'Yelp dice que no: ni en persona, ni por mensaje, ni en encuestas, ni con descuentos o regalos. Las que parecen pedidas, las esconde.',
        fuente: 'no_pedir',
      },
      {
        q: '¿Ustedes reportan por mí?',
        a: 'No. Tú mandas el reporte desde tu cuenta de Yelp. Nosotros armamos el texto y te decimos qué prueba juntar.',
      },
      {
        q: '¿Cuánto cuesta y cómo pago?',
        a: 'USD 49 una vez. Pides el kit en esta página y te escribimos con la forma de pago. Después del pago te llega por correo en 2 días hábiles.',
      },
    ] as Faq[],
    pie: (
      <>
        <span className="font-medium text-obsidian">¿Tu negocio no sale bien en Yelp, Bing o Apple Maps?</span> Mira el{' '}
        <Link href="/kit-fichas-bing-apple-yelp" className={ligaCls}>
          Kit de fichas en Bing Places, Apple Maps y Yelp
        </Link>
        . <span className="font-medium text-obsidian">¿Y tus reseñas de Google?</span> El{' '}
        <Link href="/agente-ficha-google" className={ligaCls}>
          Agente de ficha de Google
        </Link>{' '}
        contesta cada reseña en su idioma. ¿Te suspendieron el perfil de Google? Revisa el{' '}
        <Link href="/perfil-google-suspendido" className={ligaCls}>
          expediente de apelación del Perfil de Google suspendido
        </Link>
        . ¿Una reseña falsa en Google?{' '}
        <Link href="/quitar-resena-falsa-google" className={ligaCls}>
          Kit para quitar una reseña falsa de Google
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Yelp Review Removal Kit',
    title: 'How to Remove a Yelp Review That Breaks the Rules',
    desc: "Fake or competitor review on Yelp? Free check against Yelp's rules, plus the report text in English and Spanish. Kit for USD 49 one time.",
    h1: 'How to remove a Yelp review that breaks the rules (and why Yelp hides your good ones)',
    dato: (
      <>
        {`Of ${DATO.total_en} reviews posted on Yelp in ${DATO.anio}, ${DATO.no_recomendadas_pct} % were hidden as "not recommended" by its software (`}
        <A clave={DATO.fuente}>Yelp&apos;s report</A>
        {'). Among other reasons, for looking requested or written by someone tied to the business or its competitors.'}
      </>
    ),
    ahora: (
      <>
        Yelp only removes what breaks its rules: a bad but honest review stays. And Yelp doesn&apos;t want you asking for reviews: that
        is why it hides the ones from customers you asked (<A clave="no_pedir">Yelp</A>).
      </>
    ),
    muestraHeroCap: 'Real sample · Taquería El Comal, Houston · review from someone who was never a customer (fictional business)',
    resenaLbl: 'The review',
    estrellas: (n: number) => `${n} of 5 stars`,
    categoriaLbl: 'Category',
    reportarLbl: 'Can it be reported?',
    reportableCorto: { si: 'Yes', con_evidencia: 'Yes, with proof', no: 'No' } as Record<string, string>,
    reporteCortoLbl: 'Report text',
    verMuestra: 'See the full sample ↓',
    precioLbl: 'one time',
    para: 'For Latino owners of US businesses on Yelp: restaurants, taquerias, salons, auto shops, plumbing, cleaning and roofing. Delivered by email in 2 business days.',
    diag: 'Check my review free',
    pedirLiga: 'Get my kit →',
    diagNota: 'The free check tells you which rule your review breaks and whether it can be reported.',
    diagH: 'Does that review break a Yelp rule? Check it free',
    diagSub: '8 questions. We compare your answers with Yelp’s rules and give you the category, whether it can be reported and the report text.',
    calcH: 'Is Yelp Ads worth it for you? Do the math',
    calcSub: 'Yelp Ads charges you per click. With four numbers you see what each customer costs you.',
    muestraH: 'The full sample',
    muestraSub: 'This is what two fictional businesses would get. It comes as is from the program that builds every kit.',
    reglaLbl: 'What Yelp says',
    paginaYelp: 'Yelp’s page ↗',
    pruebaLbl: 'Proof worth gathering',
    reporteLbl: 'Report text (in English, to paste on Yelp)',
    traduccionLbl: 'Translation',
    respuestaLbl: 'Public reply',
    contexto: (
      <>
        {`Having it done for you costs USD ${RENEW.usd} per review (`}
        <A clave={RENEW.fuente}>{RENEW.quien}</A>
        {`), from USD ${HOUND.usd} (`}
        <A clave={HOUND.fuente}>{HOUND.quien}</A>
        {`) or USD ${MEDICS.usd} (`}
        <A clave={MEDICS.fuente}>{MEDICS.quien}</A>
        {`), and Yelp still decides. Reporting on Yelp is free: what you pay for in the kit is the file put together in your language, USD ${PRECIO} one time.`}
      </>
    ),
    incluyeH: 'What the kit includes',
    incluyeSub: 'For your Yelp page, when a review breaks Yelp’s rules, when Yelp hides your good reviews or when Yelp Ads charges you.',
    incluye: [
      'One file per review (up to 5): the rule it breaks, the proof worth gathering and the report text in English and Spanish',
      'A public reply in English and Spanish for the review that stays',
      'Why Yelp hides your good reviews and what you can do',
      'What to do if Yelp says no: another route through Support and when it is worth talking to a lawyer (not legal advice)',
      'Yelp Ads: the math with your numbers, how to cancel and how to question a charge you did not authorize',
      'A checklist to get your Yelp page complete without paying',
      'Everything in one .zip by email',
    ],
    comoH: 'How it is delivered',
    como: [
      ['1', 'Run the check and request the kit', 'Your answers travel with the request; you don’t have to tell the story again.'],
      ['2', 'We email you from victor@omona.tech', 'With the payment method. We ask you for the link to each review.'],
      ['3', 'In 2 business days you get your file by email', 'With the rule, the proof, the report text in English and Spanish and the public reply.'],
    ],
    noH: 'What it does not do',
    no: [
      'Yelp decides whether a review comes down: nobody can assure it, and neither can this kit.',
      'It does not log in to your account or report for you: you send it.',
      'It does not buy, ask for or write reviews, or offer anyone anything to take them down.',
      'It is not an agency or a law firm.',
      'There is no refund and no pay-on-result.',
      'It is not for schools.',
    ],
    faqH: 'Frequently asked questions',
    faqLiga: 'Yelp’s page ↗',
    faq: [
      {
        q: 'Does Yelp remove a bad but honest review?',
        a: 'No. Yelp only removes what breaks its rules and does not take sides when you and the customer tell it differently. Reply publicly and calmly.',
        fuente: 'difamacion',
      },
      {
        q: 'Why does Yelp hide my good reviews?',
        a: 'Its software hides the ones that look requested and the ones from accounts that barely use Yelp, even from real customers. No one at Yelp changes it by hand.',
        fuente: 'no_recomendadas',
      },
      {
        q: 'Can I ask my customers for reviews?',
        a: 'Yelp says no: not in person, not by text, not in surveys and not with discounts or gifts. It hides the ones that look requested.',
        fuente: 'no_pedir',
      },
      {
        q: 'Do you report the review for me?',
        a: 'No. You send the report from your Yelp account. We put together the text and tell you which proof to gather.',
      },
      {
        q: 'How much is it and how do I pay?',
        a: 'USD 49 one time. Request the kit on this page and we email you the payment method. After payment it arrives by email in 2 business days.',
      },
    ] as Faq[],
    pie: (
      <>
        <span className="font-medium text-obsidian">Not showing up right on Yelp, Bing or Apple Maps?</span> See the{' '}
        <Link href="/en/bing-places-listing-kit" className={ligaCls}>
          Bing Places, Apple Maps &amp; Yelp Listing Kit
        </Link>
        . <span className="font-medium text-obsidian">What about your Google reviews?</span> The{' '}
        <Link href="/en/google-my-business-management" className={ligaCls}>
          Google My Business Management Agent
        </Link>{' '}
        replies to every review in its language. Was your Google profile suspended? See the{' '}
        <Link href="/en/suspended-google-business-profile" className={ligaCls}>
          Suspended Google Business Profile Appeal Kit
        </Link>
        . Fake review on Google?{' '}
        <Link href="/en/how-to-remove-google-reviews" className={ligaCls}>
          Fake Google Review Removal Kit
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};
