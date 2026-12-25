import { Foglio } from './foglio.js';
export function coppia(i, o = {}) {
  const f = new Foglio(o), { nom, De, b, La } = i.v, k = nom < 15 ? 1.6 : 1, r = nom / 2 * k, R = De / 2 * k, B = b * k, L = La * k, x0 = (L - B) / 2, muro = q => [[x0, q * R], [x0 + B, q * R], [x0 + B, q * r], [x0, q * r]];
  for (const q of [-1, 1]) { f.tratteggio('tc' + (q > 0), muro(q)); f.poli('gr', muro(q)); } f.poli('gr', [[0, -r], [L, -r], [L, r], [0, r]]); f.linea('gr', 2, -r, 2, r); f.linea('gr', L - 2, -r, L - 2, r); f.linea('fi asse', -6, 0, L + 6, 0);
  f.gruppo('A', `<path d="M${x0 + B + 12} ${-r - 7} V${r + 7}"/>${f.fr(x0 + B + 12, -r, 90)}${f.fr(x0 + B + 12, r, -90)}<path d="M${x0 + B + 12} ${-r - 7} V${-R - 7} H${x0 + B + 52}"/><text x="${x0 + B + 15}" y="${-R - 8.6}" style="text-anchor:start">Ø${nom} H7/${i.cl}</text>`, x0 + B + 33, -R - 10, 44, 12); f.vert({ k: 'De', t: 'Ø' + De }, -R, R, -12, x0 - 1); f.oriz({ k: 'b', t: String(b) }, x0, x0 + B, R + 11, R); f.oriz({ k: 'La', t: String(La) }, 0, L, R + 23, r); f.cartiglio(i.nome, i.materiale, 'ISO 286', L - 60, R + 28, k > 1 ? '1,6:1' : '1:1'); return f.fine('Disegno d’assieme di foro e albero');
}
