import { Foglio, it } from './foglio.js';
export function rettifica(i, o = {}) {
  const f = new Foglio(o), { s, L, B } = i.v, S = .8, W = L * S, h = Math.max(10, s), D = B * S; f.poli('gr', [[0, 0], [W, 0], [W, h], [0, h]]); f.poli('gr', [[0, h + 22], [W, h + 22], [W, h + 22 + D], [0, h + 22 + D]]);
  const ru = (k, x, y, giu) => { const q = giu ? -1 : 1; f.testi[k] = 'Ra 0,8'; f.gruppo(k, `<path d="M${x - 3} ${y - 5 * q} L${x} ${y} L${x + 7} ${y - 12 * q} M${x - 3} ${y - 5 * q} H${x + 2.6}" style="fill:none"/><text x="${x + 19}" y="${giu ? y + 13 : y - 7}" style="text-anchor:middle">Ra 0,8</text>`, x + 13, y - 7 * q, 34, 14); }; ru('ra', W * .3, 0, false); if (i.due) ru('rb', W * .55, h, true);
  f.vert({ k: 's', t: it(s) + ' ±0,005', fuori: 1 }, 0, h, W + 9, W); f.testi.s = it(s); f.oriz({ k: 'L', t: it(L) }, 0, W, h + 22 + D + 11, h + 22 + D); f.vert({ k: 'B', t: it(B) }, h + 22, h + 22 + D, W + 15, W); f.cartiglio(i.nome, i.materiale, 'ISO 2768-m', 0, h + D + 41, '1:1,25'); return f.fine('Disegno della piastra da rettificare');
}
