import { Foglio, it } from './foglio.js';
import { sigla } from '../fisica/vite-tornio.js';
export function vite(i, o = {}) {
  const f = new Foglio(o), { d, p, L, T } = i.v, r = d / 2, R = r + 5, n = r - .613 * p, G = 5, x1 = T + G, x2 = x1 + L; f.poli('gr', [[0, -R], [T, -R], [T, R], [0, R]]); f.poli('gr', [[T, -n + .5], [x1, -n + .5], [x1, -r], [x2 - 1.5, -r], [x2, -n], [x2, n], [x2 - 1.5, r], [x1, r], [x1, n - .5], [T, n - .5]], false); for (const y of [-n, n]) f.linea('fi', x1, y, x2, y); f.linea('gr', x1, -r, x1, r); f.linea('gr', x2 - 1.5, -r, x2 - 1.5, r); f.linea('fi asse', -5, 0, x2 + 5, 0);
  const s = sigla(i); f.vert({ k: 'M', t: s, fuori: 1 }, -r, r, x2 + 9, x2); f.oriz({ k: 'L', t: it(L) }, x1, x2, R + 10, r); f.oriz({ k: 'G', t: it(G) }, T, x1, -R - 8, -R, -r); f.oriz({ k: 'La', t: it(x2) }, 0, x2, R + 22, R, r); f.vert({ k: 'D', t: 'Ø' + it(2 * R) }, -R, R, -10, 0); f.cartiglio(i.nome, i.materiale, 'ISO 2768-m', x2 / 2 - 46, R + 28); return f.fine('Disegno della vite con la gola di scarico');
}
