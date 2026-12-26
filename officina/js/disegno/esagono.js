import { Foglio, it } from './foglio.js';
export const poligono = (N, S, D, giro = 0) => { const R = Math.min(D / 2, S / 2 / Math.cos(Math.PI / N)); return Array.from({ length: N }, (_, k) => { const a = giro + (k + .5) * 2 * Math.PI / N; return [R * Math.sin(a), -R * Math.cos(a)]; }); };
export function esagono(i, o = {}) {
  const f = new Foglio(o), { D, S, l, La } = i.v, N = i.N, r = D / 2, x2 = La + 34 + r, P = poligono(N, S, D), y0 = [...new Set(P.map(p => +p[1].toFixed(3)))].sort((a, b) => a - b), Rv = Math.max(...P.map(p => Math.hypot(...p)));
  f.poli('gr', [[0, -r], [La - l, -r], [La - l, r], [0, r]]); f.poli('gr', [[La - l, y0[0]], [La, y0[0]], [La, y0.at(-1)], [La - l, y0.at(-1)]]); for (const y of y0.slice(1, -1)) f.linea('gr', La - l, y, La, y); f.linea('fi asse', -5, 0, La + 5, 0);
  f.cerchio('gr', x2, 0, r); f.poli('gr', P.map(([a, b]) => [x2 + a, b])); f.linea('fi asse', x2 - r - 4, 0, x2 + r + 4, 0); f.linea('fi asse', x2, -r - 4, x2, r + 4); void Rv;
  f.vert({ k: 'D', t: 'Ø' + it(D) }, -r, r, -10, 0); f.vert({ k: 'S', t: it(S) }, -S / 2, S / 2, x2 + r + 12, x2 + 2); f.oriz({ k: 'l', t: it(l) }, La - l, La, r + 11, r, S / 2); f.oriz({ k: 'La', t: it(La) }, 0, La, r + 23, r, S / 2); f.cartiglio(i.nome, i.materiale, 'ISO 2768-m', La - 20, r + 29); return f.fine('Disegno del pezzo con le facce piane');
}
