/**
 * Vidrio esmerilado sin `backdrop-filter`: una copia chica del fondo, desenfocada una sola vez, de la que cada placa toma el pedazo que le
 * queda detrás. Se desenfoca en luz lineal, que es lo que hace que un filo delgado se vuelva una mancha y no desaparezca.
 */

/** Una copia chica: cada pixel vale por estos de la página. */
const CHICO = 8;
/** Cuánto junta la placa la luz de atrás. */
const LUZ = 2.3;
/** Lo más claro que puede quedar una mancha (luminancia): con el velo y letra blanca encima, más de 5:1 aun en la letra tenue. */
const TOPE = 0.075;
/** Por debajo de esta luminancia la mancha se apaga y por encima se aviva: sin ese contraste la placa queda de un azul parejo. */
const MEDIA = 0.03;
/** El vidrio es neutro, pero los filos plateados juntos se verían gris leche: la mancha tira al azul de la luz. */
const TINTE = [0.42, 0.5, 1.25];

/** El grano del esmeril; de paso quita los escalones de un degradado tan oscuro. */
let grano: HTMLCanvasElement | null = null;
function granoDe() {
  if (grano) return grano;
  const l = document.createElement('canvas'), g = l.getContext('2d');
  l.width = l.height = 128;
  if (!g) return null;
  const img = g.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() < 0.5 ? 0 : 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = Math.random() * 7; }
  g.putImageData(img, 0, 0);
  return (grano = l);
}

export function esmerila(w: number, h: number) {
  const [an, al] = [Math.ceil(w / CHICO), Math.ceil(h / CHICO)];
  const l = document.createElement('canvas');
  [l.width, l.height] = [an, al];
  const g = l.getContext('2d', { alpha: false, willReadFrequently: true });
  if (!g) return null;
  g.imageSmoothingQuality = 'high';
  return {
    /** Un tramo del fondo, a su lugar. */
    suma: (tramo: HTMLCanvasElement, desde: number, alto: number) => g.drawImage(tramo, 0, desde / CHICO, w / CHICO, alto / CHICO),
    /** Desenfoca: tres pasadas de promedio por lado, casi una campana. */
    cuaja: () => {
      const img = g.getImageData(0, 0, an, al), d = img.data, r = w < 700 ? 3 : 4, ancho = 2 * r + 1;
      let a = new Float32Array(an * al * 3), b = new Float32Array(an * al * 3);
      for (let i = 0, k = 0; i < d.length; i += 4, k += 3) for (let c = 0; c < 3; c++) a[k + c] = (d[i + c] / 255) ** 2.2 * TINTE[c];
      const pasa = (de: Float32Array, en: Float32Array, n: number, m: number, paso: number, salto: number) => {
        for (let j = 0; j < m; j++) for (let c = 0; c < 3; c++) {
          const o = j * salto + c, lee = (i: number) => de[o + Math.min(n - 1, Math.max(0, i)) * paso];
          let suma = 0;
          for (let i = -r; i <= r; i++) suma += lee(i);
          for (let i = 0; i < n; i++) { en[o + i * paso] = suma / ancho; suma += lee(i + r + 1) - lee(i - r); }
        }
      };
      for (let v = 0; v < 3; v++) { pasa(a, b, an, al, 3, an * 3); pasa(b, a, al, an, an * 3, 3); }
      for (let i = 0, k = 0; i < d.length; i += 4, k += 3) {
        const y = 0.2126 * a[k] + 0.7152 * a[k + 1] + 0.0722 * a[k + 2], luz = LUZ * Math.min(1.6, (y / MEDIA) ** 0.7), f = luz / (1 + (luz * y) / TOPE);
        for (let c = 0; c < 3; c++) d[i + c] = Math.min(1, a[k + c] * f) ** (1 / 2.2) * 255;
      }
      g.putImageData(img, 0, 0);
    },
    /** La placa que está en (x, y) y mide w × h. */
    placa: (copia: HTMLCanvasElement, x: number, y: number, w: number, h: number) => {
      const p = copia.getContext('2d', { alpha: false });
      if (!p || !w || !h) return false;
      [copia.width, copia.height] = [Math.round(w), Math.round(h)];
      p.imageSmoothingQuality = 'high';
      p.drawImage(l, x / CHICO, y / CHICO, w / CHICO, h / CHICO, 0, 0, copia.width, copia.height);
      const m = granoDe(), trama = m && p.createPattern(m, 'repeat');
      if (trama) { p.fillStyle = trama; p.fillRect(0, 0, copia.width, copia.height); }
      return true;
    },
  };
}
