// Disegno del perno in SVG. Unità: millimetri del foglio, scala 1:1. L'asse è la linea y = 0.
import { quota, scritta, segno, diametro } from '../fisica/misura-perno.js';
const n2 = x => +x.toFixed(2), it = x => String(x).replace('.', ',');
export const VISTA = i => { const h = i.v.D / 2 + 17; return [-37, -h, i.v.L + 77, h + i.v.D / 2 + 57]; };
// o: accese, fatte (quote verdi), attive (tutte da toccare), scelte (numeri da toccare), prese, fuoco
export function perno(i, o = {}) {
  const v = i.v, x1 = i.l1, x2 = x1 + v.b, L = v.L, [X, Y, W, H] = VISTA(i), P = [], centri = {}, li = (c, ...p) => `<line class="${c}" x1="${n2(p[0])}" y1="${n2(p[1])}" x2="${n2(p[2])}" y2="${n2(p[3])}"/>`, fr = (x, y, a) => `<path class="fr" transform="translate(${n2(x)} ${n2(y)}) rotate(${a})" d="M0 0 L-3.4 .75 L-3.4 -.75 Z"/>`;
  // contorno, foro nascosto, asse
  P.push(`<path class="gr" d="M0 ${-v.d1 / 2} H${x1} V${-v.D / 2} H${x2} V${-v.d2 / 2} H${L} V${v.d2 / 2} H${x2} V${v.D / 2} H${x1} V${v.d1 / 2} H0 Z"/>`, li('gr', x1, -v.d1 / 2, x1, v.d1 / 2), li('gr', x2, -v.d2 / 2, x2, v.d2 / 2), li('tr', L - v.h, -v.f / 2, L, -v.f / 2), li('tr', L - v.h, v.f / 2, L, v.f / 2), li('tr', L - v.h, -v.f / 2, L - v.h, v.f / 2), `<line class="fi asse" x1="-5" y1="0" x2="${L + 5}" y2="0"/>`);
  const num = (q, x, y, a) => {                                      // numero della quota con i suoi scostamenti
    const s = scritta(q), w = s.length * 3.7, id = i.cer.indexOf(q.k), T = 'AB'[id], sc = o.scelte && q.tol, cl = k => sc ? `class="tocca ${o.prese?.includes(k) ? 'presa' : ''}" data-dato="${k}" tabindex="0" role="button"` : '', tx = (k, t, dx, dy, f) => `<g ${sc ? cl(T + k) + ` aria-label="${t}"` : ''}><text x="${n2(dx)}" y="${dy}" style="text-anchor:start${f ? `;font-size:${f}px` : ''}">${t}</text></g>`;
    let g; if (!q.tol) g = `<text x="0" y="0">${s}</text>`; else { const pm = q.es === -q.ei, tot = w + 12.5, a0 = -tot / 2; g = tx('N', s, a0, 0) + (pm && !sc ? tx('es', '±' + it(q.es), a0 + w + 1, 0, 5) : tx('es', segno(q.es), a0 + w + 1, -3.1, 4.6) + tx('ei', segno(q.ei), a0 + w + 1, 1.6, 4.6)); }
    return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${a})">${g}</g>`;
  };
  const q = (k, corpo, cx, cy, w, h) => { centri[k] = [cx, cy]; const cl = ['q', o.accese?.includes(k) ? 'accesa' : '', o.fatte?.includes(k) ? 'fatta' : '', o.fuoco === k ? 'scelta' : ''].join(' '); P.push(`<g class="${cl}" ${o.attive ? `data-q="${k}"` : ''}>${o.attive ? `<rect class="zona" x="${n2(cx - w / 2)}" y="${n2(cy - h / 2)}" width="${w}" height="${h}" rx="2"/>` : ''}${corpo}</g>`); };
  // diametri: linea di misura verticale fuori dal pezzo
  const vert = (k, x, da) => { const Q = quota(i, k), r = v[k] / 2, s = x < 0 ? -1 : 1; q(k, `<path d="M${da} ${-r} H${x + 2 * s} M${da} ${r} H${x + 2 * s} M${x} ${-r} V${r}"/>` + fr(x, -r, -90) + fr(x, r, 90) + num(Q, x - 2.2, 0, -90), x - 4.5, 0, 12, Math.max(27, 2 * r)); };
  vert('d1', -8, -1); vert('D', -25, x1 - 1); vert('f', L + 12, L + 1); vert('d2', L + 28, L + 1);
  const oriz = (k, a, b, y, da) => { const Q = quota(i, k), s = y > 0 ? 1 : -1, stretta = b - a < 34 && Q.tol || b - a < 12, m = (a + b) / 2; q(k, `<path d="M${a} ${da[0]} V${y + 2 * s} M${b} ${da[1]} V${y + 2 * s} M${stretta ? a - 6 : a} ${y} H${stretta ? b + (Q.tol ? 6 : 6) : b}"/>` + (stretta ? fr(a, y, 0) + fr(b, y, 180) : fr(a, y, 180) + fr(b, y, 0)) + num(Q, m, y - 1.8, 0), m, y - 3, Math.max(Q.tol ? 34 : 18, 0), 12); };
  const y1 = v.D / 2 + 13, y2 = y1 + 12, y3 = y2 + 12; oriz('b', x1, x2, y1, [v.D / 2 + 1, v.D / 2 + 1]); oriz('l2', x2, L, y2, [v.D / 2 + 1, v.d2 / 2 + 1]); oriz('L', 0, L, y3, [v.d1 / 2 + 1, v.d2 / 2 + 1]); oriz('h', L - v.h, L, -v.D / 2 - 7, [-v.d2 / 2 - 1, -v.d2 / 2 - 1].map((z, j) => j ? z : -v.f / 2));
  const cy = y3 + 5, cx = L - 62; P.push(`<rect class="fi" x="${cx}" y="${cy}" width="98" height="12.5"/>`, `<text class="isc" x="${cx + 2}" y="${cy + 5.2}">${i.nome}, ${i.materiale}</text><text class="isc" x="${cx + 2}" y="${cy + 10.6}">Scala ${i.scala}, mm${''}</text><text class="isc forte" x="${cx + 52}" y="${cy + 10.6}">ISO 2768-m</text>`);
  return { svg: `<svg class="tav perno" viewBox="${[X, Y, W, H].map(n2).join(' ')}" role="img" aria-label="Disegno del perno con le quote">${P.join('')}</svg>`, centri, W };
}
export const vicina = (t, x, y, lim) => { let b = null; for (const [k, [a, c]] of Object.entries(t.centri)) { const lungo = ['d1', 'D', 'd2', 'f'].includes(k) ? [6, 13] : [k === 'b' ? 17 : 12, 6], dx = Math.max(0, Math.abs(x - a) - lungo[0]), dy = Math.max(0, Math.abs(y - c) - lungo[1]), d = Math.hypot(dx, dy) + Math.hypot(x - a, y - c) * .02; if (d < lim && (!b || d < b.d)) b = { d, k }; } return b?.k; };
export const ORDINE = ['D', 'd1', 'f', 'd2', 'h', 'b', 'l2', 'L'];
void diametro;
