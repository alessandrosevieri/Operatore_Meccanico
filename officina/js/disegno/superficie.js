import { Foglio, it } from './foglio.js';
import { DATI as D } from '../missioni/superficie-finita-dati.js';
export function superficie(i, o = {}) {
  const f = new Foglio(o), [a, b] = i.sup, P = i.presa, x1 = P, x2 = P + b.L, x3 = x2 + a.L, rp = b.d / 2 + 4, r2 = b.d / 2, r1 = a.d / 2; f.poli('gr', [[0, -rp], [x1, -rp], [x1, -r2], [x2, -r2], [x2, -r1], [x3, -r1], [x3, r1], [x2, r1], [x2, r2], [x1, r2], [x1, rp], [0, rp]]); f.linea('gr', x1, -r2, x1, r2); f.linea('gr', x2, -r1, x2, r1); f.linea('fi asse', -5, 0, x3 + 5, 0);
  const V = (k, x, y, t) => (f.testi[k] = t) && f.gruppo(k, `<path d="M${x - 3} ${y - 5} L${x} ${y} L${x + 6} ${y - 10} H${x + 24} M${x - 3} ${y - 5} H${x + 3}"/><g ${f.o.scelte ? `class="tocca ${f.o.prese?.includes(k) ? 'presa' : ''}" data-dato="${k}" tabindex="0" role="button" aria-label="${t}"` : ''}><text x="${x + 15}" y="${y - 11.6}">${t}</text></g>`, x + 11, y - 9, 30, 19);
  V('R0', x2 + a.L * .5, -r1, 'Ra ' + it(a.Ra)); if (!b.fatta) V('R1', x1 + b.L * .35, -r2, 'Ra ' + it(b.Ra));
  f.vert({ k: 'd0', t: 'Ø' + a.d, es: D.tolD[0], ei: D.tolD[1] }, -r1, r1, x3 + 13, x3); f.vert({ k: 'd1', t: 'Ø' + b.d, ...(b.fatta ? {} : { es: D.tolD[0], ei: D.tolD[1] }) }, -r2, r2, x3 + 28, x2 + 1); f.vert({ k: 'dp', t: 'Ø' + rp * 2 }, -rp, rp, -11, 0); f.oriz({ k: 'l0', t: String(a.L) }, x2, x3, rp + 11, r2, r1); f.oriz({ k: 'l1', t: String(b.L) }, x1, x2, rp + 11, rp, r2); f.oriz({ k: 'L', t: String(x3) }, 0, x3, rp + 23, rp, r1);
  const cy = rp + 29; V('Rg', x3 - 88, cy + 13, 'Ra ' + it(i.gen)); f.testo('( √ )', x3 - 52, cy + 6, '', 0, 6.4); f.cartiglio(i.nome, i.materiale, 'ISO 2768-m', x3 - 40, cy); return f.fine('Disegno dell’alberino con i simboli di rugosità');
}
