import { Foglio, it } from './foglio.js';
// Profilo piegato. th: quanto è piegata (90 = finita). Restituisce i punti della linea a distanza e dalla faccia interna, dal bordo del lato A al bordo del lato B
export function linea(i, e, th = 90, Q) {
  const { s, r } = i.v, t = Q || (() => { const { A, B } = i.v; return { a: A - s - r, b: i.due ? B - 2 * (s + r) : B - s - r }; })(), P = [], G = Math.PI / 180, l = Math.PI / 2 * (r + .4 * s), al = th * G, rr = al > .01 ? l / al - .4 * s : 1e6; let x = 0, y = 0, d = 0; const nor = () => [-Math.sin(d), Math.cos(d)], metti = () => { const n = nor(); P.push([x + n[0] * (.4 * s - e), y + n[1] * (.4 * s - e)]); }, dritto = q => { metti(); x += Math.cos(d) * q; y += Math.sin(d) * q; metti(); }, curva = () => { const N = 12; for (let k = 0; k < N; k++) { d += al / N / 2; x += Math.cos(d) * l / N; y += Math.sin(d) * l / N; d += al / N / 2; metti(); } }; void rr;
  dritto(t.a); curva(); dritto(t.b); if (i.due) { curva(); dritto(t.a); } return P;
}
export function lamiera(i, o = {}) {
  const f = new Foglio(o), { A, B, s, r, l } = i.v, k = 1, q = [], R = r + s, arc = (cx, cy, rr, a, b) => Array.from({ length: 9 }, (_, n) => { const t = (a + (b - a) * n / 8) * Math.PI / 180; return [cx + rr * Math.cos(t), cy + rr * Math.sin(t)]; });
  // vista di fianco: il lato B sta in basso, il lato A sale
  if (i.due) { q.push([0, -A], ...arc(R, -R, R, 180, 90), ...arc(B - R, -R, R, 90, 0), [B, -A], [B - s, -A], ...arc(B - R, -R, r, 0, 90), ...arc(R, -R, r, 90, 180), [s, -A]); } else q.push([0, -A], ...arc(R, -R, R, 180, 90), [B, 0], [B, -s], ...arc(R, -R, r, 90, 180), [s, -A]);
  f.poli('gr', q); f.vert({ k: 'A', t: it(A) }, -A, 0, -11, 0, R); f.oriz({ k: 'B', t: it(B) }, 0, B, 11, 0); const xs = i.due ? B + 12 : B - 9; if (i.due) f.oriz({ k: 's', t: it(s) }, 0, s, -A - 7, -A); else f.vert({ k: 's', t: it(s) }, -s, 0, xs + 18, B); f.richiamo({ k: 'r', t: 'R' + it(r) }, R - r * .7, -R + r * .7, R + 24, -A * .62);
  const x2 = B + 42; f.poli('gr', [[x2, -A], [x2 + l * .6, -A], [x2 + l * .6, 0], [x2, 0]]); f.linea('tr', x2, -s, x2 + l * .6, -s); f.testo('vista di fianco e di fronte', x2 + l * .3, -A - 4, 'isc', 0, 4.6); f.cartiglio(i.nome, i.materiale, 'ISO 2768-m', 14, 20); void k; return f.fine('Disegno del pezzo di lamiera piegata');
}
