import { Foglio } from './foglio.js';
export function piastra(i, o = {}) {
  const f = new Foglio(o), { B, H, a, i: I, b, c, Ø, s, x1, x2, y1, y2 } = i.v, Y = y => H - y, r = Ø / 2, m = r + 3.5, C = i.fori[2]; f.poli('gr', [[0, 0], [B, 0], [B, H], [0, H]]);
  for (const [x, y] of i.fori) { f.cerchio('gr', x, Y(y), r); f.linea('fi asse', x - m, Y(y), x + m, Y(y)); f.linea('fi asse', x, Y(y) - m, x, Y(y) + m); } if (i.due) { f.linea('fi asse', B / 2, -4, B / 2, H + 4); for (const y of [-6, H + 6]) for (const d of [-.8, .8]) f.linea('fi', B / 2 - 2, y + d, B / 2 + 2, y + d); }
  const px = B + 34; f.poli('gr', [[px, 0], [px + s, 0], [px + s, H], [px, H]]); f.linea('tr', px, Y(y1) - r, px + s, Y(y1) - r); f.linea('tr', px, Y(y1) + r, px + s, Y(y1) + r); f.linea('tr', px, Y(y2) - r, px + s, Y(y2) - r); f.linea('tr', px, Y(y2) + r, px + s, Y(y2) + r);
  if (!i.due) f.oriz({ k: 'a', t: String(a) }, 0, x1, H + 11, H, Y(y1) + m); f.oriz({ k: 'i', t: String(I) }, x1, x2, H + 11, Y(y1) + m); f.oriz({ k: 'B', t: String(B) }, 0, B, H + 23, H); f.vert({ k: 'b', t: String(b) }, Y(y1), H, -10, x1 - m, 0); f.vert({ k: 'H', t: String(H) }, 0, H, -22, 0); f.vert({ k: 'c', t: String(c) }, 0, Y(y2), B + 12, B, C[0] + m); f.oriz({ k: 's', t: String(s) }, px, px + s, H + 11, H);
  f.richiamo({ k: 'Ø', t: '3×Ø' + Ø }, C[0] + (C[0] > B / 2 ? -1 : 1) * r * .71, Y(y2) - r * .71, B / 2, -9); f.cartiglio(i.nome, i.materiale, 'ISO 2768-m', B - 42, H + 28); return f.fine('Disegno della piastra con tre fori');
}
