/**
 * La foto de cabeza de cada familia de páginas interiores. La pone `LandingNav`, así que toda página con la barra la
 * lleva sin declararla. Es decorativa: va detrás del texto, a la derecha, y se pierde en el negro. Procedencia y
 * licencia de cada foto: `IMAGENES-CREDITOS.md`.
 */
const FAMILIAS: [imagen: string, rutas: RegExp][] = [
  // México de noche desde órbita: datos y mercados del país.
  ['mexico', /^\/(datos|en\/data|plantas-|en\/volkswagen|showroom|en\/showroom)/],
  // Una cámara que vigila: seguridad, dominio, correo y pagos.
  ['vigia', /seguridad|security|dmarc|spf|anti-desvio|wire-fraud/],
  // Tráfico que pasa: anuncios, buscadores y que te encuentren.
  ['trafico', /anuncios|google-ads|marketing|seo|visibil|posicionamiento|fichas|bing|roofing/],
  // Chispas de taller: lo que se construye y se enseña.
  ['chispas', /^\/(cursos|open-source|en\/open-source|about|now|conocimiento|en\/knowledge|implementar|en\/ai-implementation)/],
  // El vidrio de la entrada: notas y páginas legales.
  ['vidrio-ancho', /^\/(blog|privacidad|terminos)/],
];
/** Oficinas encendidas de noche: agentes, kits y herramientas que atienden mientras tú no estás. */
const RESTO = 'ventanas';

export function Cabeza({ ruta }: { ruta: string }) {
  if (/^\/datos\/(mapa|en-vivo)/.test(ruta)) return null; // ahí la imagen es el propio mapa
  const imagen = FAMILIAS.find(([, r]) => r.test(ruta))?.[0] ?? RESTO;
  return <div aria-hidden="true" className="cabeza" data-imagen={imagen} />;
}
