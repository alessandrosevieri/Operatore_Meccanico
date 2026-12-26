import { Foglio, it } from './foglio.js';
export function cono(i, o = {}) {
  const f = new Foglio(o), { D, d, L, La } = i.v, R = D / 2, r = d / 2, x = La - L, P = 22; f.poli('gr', [[-P, -R], [x, -R], [La, -r], [La, r], [x, R], [-P, R]]); f.linea('gr', x, -R, x, R); f.linea('fi asse', -P - 5, 0, La + 5, 0);
  f.vert({ k: 'D', t: 'Ø' + it(D) }, -R, R, -P - 10, -P); if (!i.due) f.vert({ k: 'd', t: 'Ø' + it(d) }, -r, r, La + 12, La); f.oriz({ k: 'L', t: it(L) }, x, La, R + 11, R, r); f.oriz({ k: 'La', t: it(La + P) }, -P, La, R + 23, R, r);
  if (i.due) { const y = -(R + r) / 2, cx = x + L * .55; f.testi.C = '1:' + i.k; f.gruppo('C', `<path d="M${cx} ${y} L${cx + 5} ${-R - 9} H${cx + 26}"/><path d="M${cx + 7} ${-R - 10.5} l7 -2 v4 z"/>${f.num({ k: 'C', t: '1:' + i.k }, cx + 21, -R - 10.6, 0)}`, cx + 16, -R - 12, 30, 12); }
  f.cartiglio(i.nome, i.materiale, 'ISO 2768-m', La - 64, R + 29); return f.fine('Disegno del pezzo con il cono');
}
