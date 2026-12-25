// Dal solido alle viste, con il metodo europeo. Nessuna grafica: solo linee con posizione e tipo.
// Sul foglio u va a destra e v in alto.
import { celle } from '../fisica/solido.js';
export const NOMI = ['PV', 'PO', 'PL'];
// asse u, asse v, asse dello sguardo; segno: +1 se la coordinata cresce come sul foglio; da: da che parte guarda l'occhio
export const ASSI = { PV: { u: 0, v: 1, w: 2, sv: 1, occhio: 1 }, PO: { u: 0, v: 2, w: 1, sv: -1, occhio: 1 }, PL: { u: 2, v: 1, w: 0, sv: 1, occhio: -1 } };
export const misure = (dim, vista) => [dim[ASSI[vista].u], dim[ASSI[vista].v]];
export function rettangolo(b, dim, vista) { const A = ASSI[vista], v = b[A.v]; return { u: [...b[A.u]], v: A.sv > 0 ? [...v] : [dim[A.v] - v[1], dim[A.v] - v[0]] }; }
// Linee elementari: { o: 'v' | 'h', pos, da, a, tipo: 'c' continua | 't' a tratti, bordo }
export function linee(s, vista) {
  const C = celle(s), A = ASSI[vista], nu = C.n[A.u], nv = C.n[A.v], nw = C.n[A.w], gu = C.g[A.u], gv = C.g[A.v], out = [], H = s.dim[A.v];
  const ha = (i, j, k) => { const q = []; q[A.u] = i; q[A.v] = j; q[A.w] = k; return C.ha(...q); }, col = (i, j) => { const v = []; for (let k = 0; k < nw; k++) v.push(ha(i, j, A.occhio > 0 ? nw - 1 - k : k)); return v; }, primo = c => { const k = c.indexOf(true); return k < 0 ? 99 : k; };
  const tipo = (a, b) => { if (primo(a) !== primo(b)) return 'c'; for (let k = 0; k <= nw; k++) { const f = [a[k - 1], a[k], b[k - 1], b[k]].map(Boolean), n = f.filter(Boolean).length; if (n === 1 || n === 3 || (n === 2 && f[0] === f[3])) return 't'; } return null; };
  const V = x => A.sv > 0 ? x : H - x;
  for (let i = 0; i <= nu; i++) for (let j = 0; j < nv; j++) { const t = tipo(col(i - 1, j), col(i, j)); if (t) { const p = [V(gv[j]), V(gv[j + 1])].sort((a, b) => a - b); out.push({ o: 'v', pos: gu[i], da: p[0], a: p[1], tipo: t, bordo: i === 0 || i === nu }); } }
  for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) { const t = tipo(col(i, j - 1), col(i, j)); if (t) out.push({ o: 'h', pos: V(gv[j]), da: gu[i], a: gu[i + 1], tipo: t, bordo: j === 0 || j === nv }); }
  return out;
}
const eq = (a, b) => Math.abs(a - b) < 1e-6;
export function appartiene(l, b, dim, vista) { if (l.bordo) return false; const r = rettangolo(b, dim, vista), [p, q] = l.o === 'v' ? [r.u, r.v] : [r.v, r.u]; return (eq(l.pos, p[0]) || eq(l.pos, p[1])) && l.da >= q[0] - 1e-6 && l.a <= q[1] + 1e-6; }
export function unisci(L) {                                           // tratti consecutivi uguali → una linea sola
  const s = [...L].sort((a, b) => a.o < b.o ? -1 : a.o > b.o ? 1 : a.pos - b.pos || a.da - b.da), o = []; for (const l of s) { const u = o.at(-1); if (u && u.o === l.o && eq(u.pos, l.pos) && eq(u.a, l.da) && u.tipo === l.tipo && u.x === l.x) u.a = l.a; else o.push({ ...l }); } return o;
}
