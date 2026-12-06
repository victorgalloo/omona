import type { ReactNode } from 'react';

/**
 * Producto p-016 «Contabilidad mensual en español para tu negocio» / «Monthly Bookkeeping in Spanish» · textos ES/EN
 * de la página, en el orden del pitch (tensión → UNA cifra → por qué ahora → revisión y muestra antes del precio →
 * contexto → precio y un botón). Cifra: Census, Annual Business Survey / Nonemployer Statistics (datos de 2023).
 * Contexto revisado el 5-dic-2026: Bench, 1-800Accountant y un despacho chico en español. Para nosotros: «contador» en
 * español y «bookkeeper» en inglés, nunca «accountant» ni «CPA». Encargo: .encargo/p-016.md.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/bookkeeping-en-espanol';
export const EN_PATH = '/en/monthly-bookkeeping-services';
export const CENSUS = 'https://www.census.gov/newsroom/press-releases/2025/business-owner-characteristics.html';
export const BENCH = 'https://www.bench.co/pricing';
export const MIL800 = 'https://1800accountant.com/pricing';
export const ALDIA = 'https://bookkeepingaldia.com/contador-en-espanol-para-negocios/';
export const PRECIO = 250;
export const CUPO = 5;

export const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const L = (href: string, t: ReactNode) => (
  <a href={href} className={ligaCls} rel="noopener">
    {t}
  </a>
);

/** Giro de la muestra (viene en español en muestra.json) → inglés. */
export const GIRO_EN: Record<string, string> = { jardinería: 'landscaping' };

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Contabilidad mensual en español para tu negocio',
    title: 'Bookkeeping en español para tu negocio en EE. UU.',
    desc: 'Cada mes, en español: cuánto entró, cuánto salió y cuánto te quedó, con tu banco cuadrado. Para dueños latinos en EE. UU. USD 250 al mes.',
    h1: '¿No sabes cuánto ganaste el mes pasado? Bookkeeping en español para tu negocio en EE. UU.',
    cifra: (
      <>
        El 17.5 % de los negocios sin empleados en EE. UU. son de dueños hispanos: 5.3 millones ({L(CENSUS, 'Census')}, datos de
        2023).
      </>
    ),
    para: 'Para dueños latinos de construcción, limpieza, jardinería, restaurantes, transporte y servicios. Antes del día 15 de cada mes te llega, en español, cuánto entró, cuánto salió y cuánto te quedó, con tu banco y tu tarjeta cuadrados.',
    vista: (mes: string, entro: string, salio: string, quedo: string) =>
      `Negocio de ejemplo · ${mes}: entraron ${entro} · salieron ${salio} · te quedaron ${quedo}`,
    precioLbl: 'al mes',
    pedir: 'Pedir mi lugar',
    cupo: `Cupo: ${CUPO} negocios nuevos al mes`,
    revH: '¿Qué tan al día están tus libros? Revisión gratis de 6 preguntas',
    revSub: 'Contesta las 6 y ves al instante cómo están tus libros y qué juntar. Nada sale de tu navegador.',
    recibesH: 'Qué recibes cada mes y quién lo hace',
    recibesIntro: 'Llevar tus libros (bookkeeping) es anotar y ordenar cada movimiento de dinero del negocio.',
    recibes: [
      'Cada movimiento de tu banco y tu tarjeta, anotado y ordenado. Hasta 3 cuentas y 150 movimientos al mes.',
      'Tu banco cuadrado cada mes: que tus registros digan lo mismo que tu estado de cuenta. A eso se le llama conciliación.',
      'La hoja de cuánto entró, cuánto salió y cuánto te quedó (estado de resultados). Y la de lo que tienes y lo que debes (balance). Con una página que lo explica en español.',
      'La lista de movimientos con duda, para que la contestes por WhatsApp o correo.',
      'Una llamada de 20 minutos al mes, en español.',
      'En enero, el paquete de cierre de año para tu preparador de impuestos, la persona que hace tu declaración. Trae los resultados del año, el balance, el registro completo de movimientos y lo que les pagaste a contratistas.',
    ],
    quienH: 'Quién lo hace',
    quien:
      'Lo lleva un contador de nuestro equipo. Lo apoyan empleados digitales: programas que trabajan solos, cada uno con una sola meta. Ordenan los movimientos y marcan lo dudoso; el contador revisa cada cierre.',
    cercaH: '¿Buscas un contador cerca de ti que hable español?',
    cerca:
      'Si buscaste «contador cerca de mí», esto es lo mismo pero en línea: no importa en qué estado estés, todo es por WhatsApp, correo y llamada.',
    muestraH: 'Muestra real: el reporte de un mes',
    muestraRotulo: (negocio: string, giro: string, ciudad: string, mes: string, movs: number, bancos: number, tarjetas: number) =>
      `Negocio de ejemplo: ${negocio}, ${giro} en ${ciudad}. ${mes.charAt(0).toUpperCase() + mes.slice(1)}. ${movs} movimientos en ${bancos} ${bancos === 1 ? 'cuenta' : 'cuentas'} de banco y ${tarjetas} ${tarjetas === 1 ? 'tarjeta' : 'tarjetas'}.`,
    explicH: 'Lo que dice tu mes, en español',
    resultadosH: 'Cuánto entró, cuánto salió y cuánto te quedó (estado de resultados)',
    concepto: 'Concepto',
    monto: 'Monto',
    ingresos: 'Ingresos',
    totalIngresos: 'Total de ingresos',
    gastos: 'Gastos',
    totalGastos: 'Total de gastos',
    ganancia: 'Ganancia del mes',
    conciliacionH: 'Tu banco y tu tarjeta, cuadrados (conciliación)',
    saldoInicial: 'Saldo inicial',
    entradas: 'Entradas',
    salidas: 'Salidas',
    saldoCalculado: 'Saldo que da',
    saldoEstado: 'Saldo del estado de cuenta',
    cuadraLbl: '¿Cuadra?',
    cuadra: 'Cuadra',
    noCuadra: 'No cuadra',
    balanceH: 'Lo que tienes y lo que debes (balance)',
    banco: 'Dinero en el banco',
    deuda: 'Lo que debes en la tarjeta',
    neto: 'Lo que tienes menos lo que debes',
    dudasH: 'Movimientos con duda',
    pie: 'Salida real de nuestro programa de reportes con movimientos de un negocio de ejemplo.',
    ahoraH: 'Por qué ahora',
    ahora:
      'El año cierra el 31 de diciembre. Lo que no se anotó se reconstruye en enero, cuando tu preparador de impuestos ya te pide los números. Cada mes que pasa cuesta más rearmarlo.',
    ahoraLiga: 'Qué pasa después de pedirlo',
    contextoH: 'Lo que ya se cobra por esto',
    contextoSub: 'Precios publicados, revisados el 5 de diciembre de 2026.',
    contexto: [
      <>
        Bench: «Bookkeeping Light», USD 199 al mes, para negocios que facturan hasta USD 250 mil al año. USD 399 al mes; USD 649 al
        mes con impuestos. En inglés ({L(BENCH, 'precios de Bench')}).
      </>,
      <>
        1-800Accountant: «Business Complete», USD 469 al mes con pago anual, con contabilidad desde 75 movimientos al mes. En inglés (
        {L(MIL800, 'precios de 1-800Accountant')}).
      </>,
      <>En español, un despacho chico: desde USD 160 al mes, hasta 50 movimientos ({L(ALDIA, 'Bookkeeping al Día')}).</>,
      <>
        <strong className="font-semibold text-obsidian">Nosotros: USD 250 al mes</strong>, hasta 3 cuentas y 150 movimientos, en
        español, con la llamada mensual y el paquete de enero.
      </>,
    ] as ReactNode[],
    noH: 'Lo que no hacemos',
    no: [
      'Solo llevamos tus libros.',
      'No preparamos ni presentamos declaraciones de impuestos: eso lo hace tu preparador con el paquete que le entregamos.',
      'No hacemos nómina ni impuesto sobre ventas.',
      'No te representamos ante el IRS (la oficina de impuestos del gobierno de EE. UU.).',
      'No somos firma de CPA y no emitimos auditorías ni estados financieros revisados o certificados.',
      'Tu información la trabaja nuestro equipo de contabilidad en México, con acceso de solo lectura (estados de cuenta en PDF o un usuario de contador en tu programa).',
      'Nunca pedimos tu número de seguro social, tu ITIN ni las claves de tu banco.',
      'No movemos tu dinero.',
    ],
    comoH: 'Cómo empieza',
    como: [
      ['1', 'Pides tu lugar', 'Con el formulario de abajo.'],
      ['2', 'Te escribimos', 'De victor@omona.tech, para ver tu caso y la forma de pago.'],
      ['3', 'Nos das acceso de solo lectura', 'Tus estados de cuenta en PDF, o un usuario de contador en tu programa.'],
      ['4', 'Llega tu primer reporte', 'Antes del día 15 del mes siguiente.'],
    ] as [string, string, string][],
    limitesH: 'Límites',
    limites: [
      'Hasta 3 cuentas y 150 movimientos al mes. Con más, se cotiza antes de empezar.',
      'Ponerse al día con meses atrasados se cotiza aparte.',
      `Cupo de ${CUPO} negocios nuevos al mes.`,
      'No atendemos escuelas ni colegios.',
    ],
    pedirH: 'Pedir mi lugar · USD 250 al mes',
    pedirSub: `Sin pago en esta página: te escribimos de victor@omona.tech para ver tu caso y la forma de pago. Cupo: ${CUPO} negocios nuevos al mes.`,
    faqH: 'Preguntas frecuentes',
    faq: [
      [
        '¿Qué es bookkeeping?',
        'Es llevar tus libros: anotar y ordenar cada movimiento de dinero del negocio. Con eso sabes cuánto entró, cuánto salió y cuánto te quedó cada mes.',
      ],
      [
        '¿Necesito tener LLC?',
        'No. También llevamos los libros de negocios por tu cuenta, sin compañía registrada. Una LLC es una compañía registrada en tu estado.',
      ],
      [
        '¿Ustedes hacen mis impuestos?',
        'No. Solo llevamos tus libros. Tu preparador de impuestos hace tu declaración con el paquete que le entregamos en enero.',
      ],
      ['¿Qué pasa si tengo meses atrasados?', 'Ponerse al día con meses atrasados se cotiza aparte, antes de empezar.'],
      [
        '¿Cómo les doy acceso?',
        'Con acceso de solo lectura. Nos mandas tus estados de cuenta en PDF, o nos das un usuario de contador en tu programa. Nunca pedimos las claves de tu banco.',
      ],
    ] as [string, string][],
    cobranza: { href: '/agente-recordatorio-de-pago', label: 'Cobra tus facturas atrasadas por WhatsApp' },
    contratistas: { href: '/comercial-ia/contratistas', label: 'Contestadora bilingüe para contratistas' },
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Monthly Bookkeeping in Spanish',
    title: 'Monthly bookkeeping services in Spanish | Omona',
    desc: 'Every month, in Spanish: what came in, what went out and what you kept, with your bank matched. For Latino business owners in the US. USD 250 a month.',
    h1: 'Don’t know what you made last month? Monthly bookkeeping services in Spanish',
    cifra: (
      <>
        17.5% of US businesses without employees are Hispanic-owned: 5.3 million ({L(CENSUS, 'Census')}, 2023 data).
      </>
    ),
    para: 'For Latino owners in construction, cleaning, landscaping, restaurants, trucking and services. Before the 15th of each month you get, in Spanish, what came in, what went out and what you kept, with your bank and card matched.',
    vista: (mes: string, entro: string, salio: string, quedo: string) =>
      `Example business · ${mes}: came in ${entro} · went out ${salio} · you kept ${quedo}`,
    precioLbl: 'a month',
    pedir: 'Request my spot',
    cupo: `Room for ${CUPO} new businesses a month`,
    revH: 'How up to date are your books? Free 6-question check',
    revSub: 'Answer all 6 and see right away where your books stand and what to gather. Nothing leaves your browser.',
    recibesH: 'What you get every month and who does it',
    recibesIntro: 'Bookkeeping means recording and sorting every money movement of the business. We call it keeping your books.',
    recibes: [
      'Every transaction on your bank account and card, recorded and sorted. Up to 3 accounts and 150 transactions a month.',
      'Your bank matched every month: your records say the same as your bank statement. That is called reconciliation.',
      'The sheet of what came in, what went out and what you kept (profit and loss statement). And the one of what you own and what you owe (balance sheet). With a page that explains it in Spanish.',
      'The list of transactions with a question, so you can answer by WhatsApp or email.',
      'A 20-minute call every month, in Spanish.',
      'In January, the year-end package for your tax preparer, the person who does your tax return. It has the year’s results, the balance sheet, the full record of transactions and what you paid contractors.',
    ],
    quienH: 'Who does it',
    quien:
      'A bookkeeper on our team keeps your books. Digital employees support them: programs that work on their own, each with one single goal. They sort transactions and flag doubtful ones; the bookkeeper reviews every close.',
    cercaH: 'Looking for a Spanish-speaking bookkeeper near you?',
    cerca:
      'If you searched «Spanish-speaking bookkeeper near me», this is the same thing, but online: whatever state you are in, everything happens by WhatsApp, email and phone call.',
    muestraH: 'Real sample: one month’s report',
    muestraRotulo: (negocio: string, giro: string, ciudad: string, mes: string, movs: number, bancos: number, tarjetas: number) =>
      `Example business: ${negocio}, ${giro} in ${ciudad}. ${mes}. ${movs} transactions in ${bancos} bank ${bancos === 1 ? 'account' : 'accounts'} and ${tarjetas} ${tarjetas === 1 ? 'card' : 'cards'}.`,
    explicH: 'What your month says, in plain words',
    resultadosH: 'What came in, what went out and what you kept (profit and loss)',
    concepto: 'Item',
    monto: 'Amount',
    ingresos: 'Income',
    totalIngresos: 'Total income',
    gastos: 'Expenses',
    totalGastos: 'Total expenses',
    ganancia: 'Net income for the month',
    conciliacionH: 'Your bank and card, matched (reconciliation)',
    saldoInicial: 'Starting balance',
    entradas: 'Money in',
    salidas: 'Money out',
    saldoCalculado: 'Balance it comes to',
    saldoEstado: 'Statement balance',
    cuadraLbl: 'Matches?',
    cuadra: 'Matches',
    noCuadra: 'Does not match',
    balanceH: 'What you own and what you owe (balance sheet)',
    banco: 'Money in the bank',
    deuda: 'What you owe on the card',
    neto: 'What you own minus what you owe',
    dudasH: 'Transactions with a question',
    pie: 'Real output of our reporting program, with transactions from an example business.',
    ahoraH: 'Why now',
    ahora:
      'The year closes on December 31. Whatever wasn’t recorded gets rebuilt in January, when your tax preparer is already asking for the numbers. Every month that goes by makes it harder to rebuild.',
    ahoraLiga: 'What happens after you request it',
    contextoH: 'What others already charge for this',
    contextoSub: 'Published prices, checked on December 5, 2026.',
    contexto: [
      <>
        Bench: «Bookkeeping Light», USD 199 a month, for businesses with up to USD 250k a year in revenue. USD 399 a month; USD 649 a
        month with taxes. In English ({L(BENCH, 'Bench pricing')}).
      </>,
      <>
        1-800Accountant: «Business Complete», USD 469 a month billed yearly, with bookkeeping from 75 transactions a month. In English (
        {L(MIL800, '1-800Accountant pricing')}).
      </>,
      <>In Spanish, a small firm: from USD 160 a month, up to 50 transactions ({L(ALDIA, 'Bookkeeping al Día')}).</>,
      <>
        <strong className="font-semibold text-obsidian">Us: USD 250 a month</strong>, up to 3 accounts and 150 transactions, in
        Spanish, with the monthly call and the January package.
      </>,
    ] as ReactNode[],
    noH: 'What we don’t do',
    no: [
      'We only keep your books.',
      'We don’t prepare or file tax returns: your tax preparer does that with the package we hand over.',
      'No payroll or sales tax.',
      'We don’t represent you before the IRS (the US tax agency).',
      'We are not a CPA firm and we don’t issue audits or reviewed or certified financial statements.',
      'Your information is handled by our bookkeeping team in Mexico, with read-only access (PDF statements or a bookkeeper user in your software).',
      'We never ask for your Social Security number, your ITIN or your bank passwords.',
      'We don’t move your money.',
    ],
    comoH: 'How it starts',
    como: [
      ['1', 'You request your spot', 'With the form below.'],
      ['2', 'We email you', 'From victor@omona.tech, to look at your case and the payment method.'],
      ['3', 'You give us read-only access', 'Your PDF statements, or a bookkeeper user in your software.'],
      ['4', 'Your first report arrives', 'Before the 15th of the following month.'],
    ] as [string, string, string][],
    limitesH: 'Limits',
    limites: [
      'Up to 3 accounts and 150 transactions a month. With more, we quote it before we start.',
      'Catching up on past months is quoted separately.',
      `Room for ${CUPO} new businesses a month.`,
      'We don’t serve schools.',
    ],
    pedirH: 'Request my spot · USD 250 a month',
    pedirSub: `No payment on this page: we email you from victor@omona.tech to look at your case and the payment method. Room for ${CUPO} new businesses a month.`,
    faqH: 'Frequently asked questions',
    faq: [
      [
        'What is bookkeeping?',
        'It is keeping your books: recording and sorting every money movement of the business. That way you know what came in, what went out and what you kept each month.',
      ],
      [
        'Do I need an LLC?',
        'No. We also keep the books of sole proprietors, with no registered company. An LLC is a company registered in your state.',
      ],
      [
        'Do you do my taxes?',
        'No. We only keep your books. Your tax preparer does your tax return with the package we hand over in January.',
      ],
      ['What if I am months behind?', 'Catching up on past months is quoted separately, before we start.'],
      [
        'How do I give you access?',
        'With read-only access. You send us your PDF statements, or give us a bookkeeper user in your software. We never ask for your bank passwords.',
      ],
    ] as [string, string][],
    cobranza: { href: '/en/invoice-reminder-agent', label: 'Collect overdue invoices by WhatsApp' },
    contratistas: { href: '/en/commercial-ai/contractors', label: 'Bilingual answering for contractors' },
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};
