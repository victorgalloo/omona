import Link from 'next/link';
import { DATO, FUENTES, PRECIOS_MERCADO } from '@/lib/resenaGoogle';

/**
 * Producto p-017 «Kit para quitar una reseña falsa de Google» · textos ES/EN de la página, en el orden del pitch
 * (tensión → dato → por qué ahora → muestra → precio → revisión → muestra completa → contexto → qué trae → entrega →
 * qué no hace → pedir → preguntas → hermanas). Nombre, promesa y precio los fija el gerente en
 * ~/.hermes/omona/pmf/productos.json: no se cambian aquí. Las cifras salen de data/resena-google/reglas.json (dato del
 * blog de Google de 2026, informe de transparencia y precios de mercado), cada una con su liga. Las frases que lleva
 * una cifra van en un solo texto (plantilla) para que el HTML quede «15.4 %» sin cortes. Molde: resenaYelpTextos.tsx.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/quitar-resena-falsa-google';
export const EN_PATH = '/en/how-to-remove-google-reviews';
export const PRECIO = 49;

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';

const pm = (fuente: string) => PRECIOS_MERCADO.find((p) => p.fuente === fuente)!;
const TACTIC = pm('reviewtactic');
const RAPID = pm('rapidremove');
const RENEW = pm('renewlocal');

/** Informe de transparencia de Google Maps (si reglas.json no lo trae, la página pública). */
const TRANSPARENCIA = FUENTES.transparencia ? 'transparencia' : '';
const URL_TRANSPARENCIA = FUENTES.transparencia || 'https://transparencyreport.google.com/maps-content/enforcement';

const A = ({ clave, children }: { clave: string; children: string }) => (
  <a href={FUENTES[clave]} className={ligaCls} rel="noopener">
    {children}
  </a>
);

const Transparencia = ({ children }: { children: string }) =>
  TRANSPARENCIA ? (
    <A clave={TRANSPARENCIA}>{children}</A>
  ) : (
    <a href={URL_TRANSPARENCIA} className={ligaCls} rel="noopener">
      {children}
    </a>
  );

export type Faq = { q: string; a: string; fuente?: string };

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit para quitar una reseña falsa de Google',
    title: 'Cómo quitar una reseña falsa de Google tú mismo',
    desc: '¿Una reseña falsa o de tu competencia en Google? Revisión gratis con las reglas de Google y el texto del reporte y la apelación. Kit de USD 49 una vez.',
    h1: '¿Una reseña falsa en tu Google? Cómo quitar una reseña falsa de Google tú mismo',
    dato: (
      <>
        {`En ${DATO.anio} Google quitó ${DATO.total_es} de reseñas que rompían sus reglas (`}
        <A clave={DATO.fuente}>Google</A>
        {'). Solo por falsas o engañosas, quitó el 15.4 % de todas las reseñas que le llegaron ('}
        <Transparencia>informe de Google</Transparencia>
        {').'}
      </>
    ),
    ahora: (
      <>
        Google solo quita lo que rompe su política: una reseña mala pero honesta se queda. Si te dice que no, puedes apelar una sola
        vez, hasta 10 reseñas juntas (<A clave="herramienta">Google</A>). Y Google avisa de estafas que piden dinero por quitar
        reseñas falsas de 1 estrella (<A clave="blog_2026">Google</A>).
      </>
    ),
    muestraHeroCap: 'Muestra real · Salón Bella Rosa, Dallas · varias reseñas de 1 estrella de cuentas nuevas (negocio ficticio)',
    resenaLbl: 'La reseña',
    estrellas: (n: number) => `${n} de 5 estrellas`,
    categoriaLbl: 'Categoría',
    reportarLbl: '¿Se puede reportar?',
    reportableCorto: { si: 'Sí', con_evidencia: 'Sí, con prueba', no: 'No' } as Record<string, string>,
    reporteCortoLbl: 'Texto del reporte (en inglés)',
    verMuestra: 'Ver la muestra completa ↓',
    precioLbl: 'una vez',
    para: 'Para dueños latinos con negocio en Google en EE. UU.: restaurantes, salones, talleres, contratistas, despachos y clínicas. Te llega por correo en 2 días hábiles.',
    diag: 'Revisar mi reseña gratis',
    pedirLiga: 'Pedir mi kit →',
    diagNota: 'La revisión gratis te dice qué regla rompe tu reseña y si se puede reportar.',
    diagH: '¿Esa reseña rompe una regla de Google? Revísalo gratis',
    diagSub: 'Hasta 8 preguntas. Lo comparamos con las reglas de Google y te damos la regla, si se puede reportar y el texto del reporte.',
    muestraH: 'La muestra completa',
    muestraSub: 'Esto recibirían dos negocios ficticios. Sale tal cual del programa que arma cada kit.',
    situacionLbl: 'Antes de todo',
    reglaLbl: 'Lo que dice Google',
    paginaGoogle: 'Página de Google ↗',
    pruebaLbl: 'Prueba que conviene juntar',
    duenosLbl: 'Lo que reportan dueños, no regla de Google',
    reporteLbl: 'Texto del reporte (en inglés, para pegarlo en Google)',
    traduccionLbl: 'Traducción',
    pasosLbl: 'Paso a paso',
    respuestaLbl: 'Respuesta pública',
    contexto: (
      <>
        {`Quien lo hace por ti cobra USD ${TACTIC.usd} por reseña quitada (`}
        <A clave={TACTIC.fuente}>{TACTIC.quien}</A>
        {`), USD ${RAPID.usd} (`}
        <A clave={RAPID.fuente}>{RAPID.quien}</A>
        {`) o USD ${RENEW.usd} por reseña (`}
        <A clave={RENEW.fuente}>{RENEW.quien}</A>
        {`), y aun así Google decide. Reportar y apelar en Google es gratis: lo que pagas en el kit es el expediente armado en tu idioma, USD ${PRECIO} una vez.`}
      </>
    ),
    incluyeH: 'Qué trae el kit',
    incluyeSub: 'Para tu Perfil de Google, cuando una reseña rompe sus reglas, cuando llegan varias falsas de golpe o cuando alguien te pide dinero por quitarlas.',
    incluye: [
      'Un expediente por reseña (hasta 10, el tope de una apelación de Google): la regla que rompe, la prueba que conviene juntar y el texto del reporte en español e inglés',
      'El texto de la apelación en español e inglés, con todas tus reseñas juntas',
      'El paso a paso en la herramienta oficial de Google para reseñas',
      'Una respuesta pública en español e inglés para la reseña que no se quita',
      'Qué hacer si alguien te pide dinero por quitar reseñas: el formulario de Google, sin pagar',
      'Qué hacer si Google dice que no: la otra vía y cuándo vale la pena hablar con un abogado (no es consejo legal)',
      'Todo en un .zip por correo',
    ],
    comoH: 'Cómo se entrega',
    como: [
      ['1', 'Haces la revisión y pides el kit', 'Tus respuestas viajan con la solicitud; no tienes que volver a contar el caso.'],
      ['2', 'Te escribimos desde victor@omona.tech', 'Con la forma de pago. Te pedimos la liga de cada reseña.'],
      ['3', 'En 2 días hábiles recibes tu expediente por correo', 'Con la regla, la prueba, el reporte y la apelación en español e inglés, y la respuesta pública.'],
    ],
    noH: 'Qué NO hace',
    no: [
      'Google decide si quita una reseña: nadie lo asegura, tampoco este kit.',
      'No entra a tu Perfil de Google ni reporta por ti: lo mandas tú.',
      'No compra, pide ni escribe reseñas, ni le ofrece nada al autor por quitarla.',
      'No es agencia ni despacho legal.',
      'No hay reembolso ni pago contra resultado.',
      'No sirve para escuelas ni colegios.',
    ],
    faqH: 'Preguntas frecuentes',
    faqLiga: 'Página de Google ↗',
    faq: [
      {
        q: '¿Google quita una reseña mala pero honesta?',
        a: 'No. Google solo quita lo que rompe sus reglas y no se mete en pleitos entre negocio y cliente. Contéstala en público, con calma.',
        fuente: 'reportar',
      },
      {
        q: '¿Cuántas veces puedo apelar?',
        a: 'Una vez por reseña, cuando Google dice que no rompe sus reglas. En esa apelación puedes juntar hasta 10 reseñas.',
        fuente: 'herramienta',
      },
      {
        q: '¿Qué hago si alguien me pide dinero por quitarlas?',
        a: 'No pagues ni negocies. Guarda cada mensaje y mándalo por el formulario de extorsión de Google. Aparte, reporta cada reseña.',
        fuente: 'extorsion',
      },
      {
        q: '¿Ustedes reportan por mí?',
        a: 'No. Tú mandas el reporte desde tu Perfil de Google. Nosotros armamos el texto y te decimos qué prueba juntar.',
        fuente: 'reportar',
      },
      {
        q: '¿Cuánto cuesta y cómo pago?',
        a: 'USD 49 una vez. Pides el kit en esta página y te escribimos con la forma de pago. Después del pago te llega por correo en 2 días hábiles.',
      },
    ] as Faq[],
    pie: (
      <>
        <span className="font-medium text-obsidian">¿Una reseña falsa en Yelp?</span> Mira el{' '}
        <Link href="/quitar-resena-yelp" className={ligaCls}>
          Kit para quitar una reseña de Yelp
        </Link>
        . <span className="font-medium text-obsidian">¿Quieres que alguien conteste tus reseñas de Google?</span> El{' '}
        <Link href="/agente-ficha-google" className={ligaCls}>
          Agente de ficha de Google
        </Link>{' '}
        contesta cada reseña en su idioma. ¿Te suspendieron el perfil de Google? Revisa{' '}
        <Link href="/perfil-google-suspendido" className={ligaCls}>
          qué hacer si Google suspendió tu perfil
        </Link>
        . ¿Te vas a mudar o cambias de nombre?{' '}
        <Link href="/cambiar-direccion-negocio-google" className={ligaCls}>
          Kit para cambiar la dirección en Google
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Fake Google Review Removal Kit',
    title: 'How to Remove Google Reviews That Are Fake',
    desc: "Fake or competitor review on Google? Free check against Google's rules, plus the report and appeal text in English and Spanish. Kit for USD 49 one time.",
    h1: 'How to remove Google reviews that are fake: report and appeal them yourself',
    dato: (
      <>
        {`In ${DATO.anio} Google removed ${DATO.total_en} reviews that broke its rules (`}
        <A clave={DATO.fuente}>Google</A>
        {'). For being fake or misleading alone, it removed 15.4 % of all reviews it received ('}
        <Transparencia>Google&apos;s report</Transparencia>
        {').'}
      </>
    ),
    ahora: (
      <>
        Google only removes what breaks its policy: a bad but honest review stays. If it says no, you can appeal once, with up to 10
        reviews together (<A clave="herramienta">Google</A>). And Google warns about scams that ask for money to remove fake 1-star
        reviews (<A clave="blog_2026">Google</A>).
      </>
    ),
    muestraHeroCap: 'Real sample · Salón Bella Rosa, Dallas · a wave of 1-star reviews from new accounts (fictional business)',
    resenaLbl: 'The review',
    estrellas: (n: number) => `${n} of 5 stars`,
    categoriaLbl: 'Category',
    reportarLbl: 'Can it be reported?',
    reportableCorto: { si: 'Yes', con_evidencia: 'Yes, with proof', no: 'No' } as Record<string, string>,
    reporteCortoLbl: 'Report text',
    verMuestra: 'See the full sample ↓',
    precioLbl: 'one time',
    para: 'For Latino owners of US businesses on Google: restaurants, salons, auto shops, contractors, offices and clinics. Delivered by email in 2 business days.',
    diag: 'Check my review free',
    pedirLiga: 'Get my kit →',
    diagNota: 'The free check tells you which rule your review breaks and whether it can be reported.',
    diagH: 'Does that review break a Google rule? Check it free',
    diagSub: 'Up to 8 questions. We compare your answers with Google’s rules and give you the rule, whether it can be reported and the report text.',
    muestraH: 'The full sample',
    muestraSub: 'This is what two fictional businesses would get. It comes as is from the program that builds every kit.',
    situacionLbl: 'First',
    reglaLbl: 'What Google says',
    paginaGoogle: 'Google’s page ↗',
    pruebaLbl: 'Proof worth gathering',
    duenosLbl: 'What owners report, not a Google rule',
    reporteLbl: 'Report text (in English, to paste on Google)',
    traduccionLbl: 'Translation',
    pasosLbl: 'Step by step',
    respuestaLbl: 'Public reply',
    contexto: (
      <>
        {`Having it done for you costs USD ${TACTIC.usd} per review removed (`}
        <A clave={TACTIC.fuente}>{TACTIC.quien}</A>
        {`), USD ${RAPID.usd} (`}
        <A clave={RAPID.fuente}>{RAPID.quien}</A>
        {`) or USD ${RENEW.usd} per review (`}
        <A clave={RENEW.fuente}>{RENEW.quien}</A>
        {`), and Google still decides. Reporting and appealing on Google is free: what you pay for in the kit is the file put together in your language, USD ${PRECIO} one time.`}
      </>
    ),
    incluyeH: 'What the kit includes',
    incluyeSub: 'For your Google Business Profile, when a review breaks Google’s rules, when several fake ones arrive at once or when someone asks you for money to remove them.',
    incluye: [
      'One file per review (up to 10, the limit of one Google appeal): the rule it breaks, the proof worth gathering and the report text in English and Spanish',
      'The appeal text in English and Spanish, with all your reviews together',
      'The step by step in Google’s official reviews tool',
      'A public reply in English and Spanish for the review that stays',
      'What to do if someone asks you for money to remove reviews: Google’s form, without paying',
      'What to do if Google says no: the other route and when it is worth talking to a lawyer (not legal advice)',
      'Everything in one .zip by email',
    ],
    comoH: 'How it is delivered',
    como: [
      ['1', 'Run the check and request the kit', 'Your answers travel with the request; you don’t have to tell the story again.'],
      ['2', 'We email you from victor@omona.tech', 'With the payment method. We ask you for the link to each review.'],
      ['3', 'In 2 business days you get your file by email', 'With the rule, the proof, the report and the appeal in English and Spanish, and the public reply.'],
    ],
    noH: 'What it does not do',
    no: [
      'Google decides whether a review comes down: nobody can assure it, and neither can this kit.',
      'It does not log in to your Google Business Profile or report for you: you send it.',
      'It does not buy, ask for or write reviews, or offer the reviewer anything to take it down.',
      'It is not an agency or a law firm.',
      'There is no refund and no pay-on-result.',
      'It is not for schools.',
    ],
    faqH: 'Frequently asked questions',
    faqLiga: 'Google’s page ↗',
    faq: [
      {
        q: 'Does Google remove a bad but honest review?',
        a: 'No. Google only removes what breaks its rules and does not get involved in conflicts between businesses and customers. Reply publicly and calmly.',
        fuente: 'reportar',
      },
      {
        q: 'How many times can I appeal?',
        a: 'Once per review, after Google says it does not break its rules. You can group up to 10 reviews in that appeal.',
        fuente: 'herramienta',
      },
      {
        q: 'What do I do if someone asks me for money to remove them?',
        a: 'Don’t pay or negotiate. Save every message and send it through Google’s extortion form. Separately, report each review.',
        fuente: 'extorsion',
      },
      {
        q: 'Do you report the review for me?',
        a: 'No. You send the report from your Google Business Profile. We put together the text and tell you which proof to gather.',
        fuente: 'reportar',
      },
      {
        q: 'How much is it and how do I pay?',
        a: 'USD 49 one time. Request the kit on this page and we email you the payment method. After payment it arrives by email in 2 business days.',
      },
    ] as Faq[],
    pie: (
      <>
        <span className="font-medium text-obsidian">Fake review on Yelp?</span> See the{' '}
        <Link href="/en/how-to-remove-yelp-review" className={ligaCls}>
          Yelp Review Removal Kit
        </Link>
        . <span className="font-medium text-obsidian">Want someone to reply to your Google reviews?</span> The{' '}
        <Link href="/en/google-my-business-management" className={ligaCls}>
          Google My Business Management Agent
        </Link>{' '}
        replies to every review in its language. Was your Google profile suspended? See the{' '}
        <Link href="/en/suspended-google-business-profile" className={ligaCls}>
          Suspended Google Business Profile Appeal Kit
        </Link>
        . Moving or changing your name?{' '}
        <Link href="/en/change-business-address-on-google" className={ligaCls}>
          Google Business Address Change Kit
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};
