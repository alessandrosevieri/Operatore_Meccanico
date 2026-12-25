// Solidi a facce piane: un blocco a cui si tolgono scatole. Assi del pezzo: x verso destra, y in alto, z verso chi guarda.
// Una scatola è [[x0,x1],[y0,y1],[z0,z1]] in mm.
const EPS = 1e-6, unici = v => [...v].sort((a, b) => a - b).filter((x, i, q) => !i || x - q[i - 1] > EPS);
export function celle(s, extra = []) {                                // griglia non uniforme, esatta
  const g = [0, 1, 2].map(k => unici([0, s.dim[k], ...[...s.tagli, ...extra].flatMap(b => b[k].map(x => Math.max(0, Math.min(s.dim[k], x))))])), n = g.map(v => v.length - 1), pieno = new Uint8Array(n[0] * n[1] * n[2]);
  const id = (i, j, k) => i < 0 || j < 0 || k < 0 || i >= n[0] || j >= n[1] || k >= n[2] ? -1 : (i * n[1] + j) * n[2] + k;
  for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) for (let k = 0; k < n[2]; k++) {
    const c = [(g[0][i] + g[0][i + 1]) / 2, (g[1][j] + g[1][j + 1]) / 2, (g[2][k] + g[2][k + 1]) / 2];
    pieno[id(i, j, k)] = s.tagli.some(b => b.every(([a, z], q) => c[q] > a && c[q] < z)) ? 0 : 1;
  }
  return { g, n, id, pieno, ha: (i, j, k) => { const q = id(i, j, k); return q >= 0 && pieno[q] === 1; } };
}
// Volume in più e in meno rispetto a un altro solido con le stesse dimensioni
export function confronta(a, b) {
  const A = celle(a, b.tagli), B = celle(b, a.tagli); let piu = 0, meno = 0;
  for (let i = 0; i < A.n[0]; i++) for (let j = 0; j < A.n[1]; j++) for (let k = 0; k < A.n[2]; k++) {
    const v = (A.g[0][i + 1] - A.g[0][i]) * (A.g[1][j + 1] - A.g[1][j]) * (A.g[2][k + 1] - A.g[2][k]), x = A.ha(i, j, k), y = B.ha(i, j, k); if (x && !y) piu += v; if (y && !x) meno += v;
  } return { piu, meno };
}
export function connesso(s) {
  const C = celle(s), tot = C.pieno.reduce((a, b) => a + b, 0), visti = new Set(), coda = []; const p = C.pieno.indexOf(1); if (p < 0) return false;
  coda.push([Math.floor(p / (C.n[1] * C.n[2])), Math.floor(p / C.n[2]) % C.n[1], p % C.n[2]]); visti.add(p);
  while (coda.length) { const [i, j, k] = coda.pop(); for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const q = C.id(i + a, j + b, k + c); if (q >= 0 && C.pieno[q] && !visti.has(q)) { visti.add(q); coda.push([i + a, j + b, k + c]); } } }
  return visti.size === tot;
}
// Un blocco grezzo resta uguale se lo giri di mezzo giro attorno a un asse: quattro modi equivalenti
export const SIMM = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
export const specchia = (b, dim, s) => b.map(([a, z], k) => s[k] > 0 ? [a, z] : [dim[k] - z, dim[k] - a]);

// ---------- Orientamenti sul banco: 24 rotazioni. R[m] = [asse del pezzo, segno] per ogni asse m della macchina
export const DRITTO = [[0, 1], [1, 1], [2, 1]];
const ruota = (R, a, b) => { const q = R.map(x => [...x]); q[a] = [...R[b]]; q[b] = [R[a][0], -R[a][1]]; return q; };   // l'asse b finisce in a, l'asse a in −b
export const MOSSE = {
  destra: R => ruota(R, 0, 1),      // la faccia di sopra va a destra
  sinistra: R => ruota(R, 1, 0),    // la faccia di sopra va a sinistra
  avanti: R => ruota(R, 2, 1),      // la faccia di sopra viene verso di te
  indietro: R => ruota(R, 1, 2),    // la faccia davanti va sopra
  orario: R => ruota(R, 0, 2),      // sul piano: il davanti va a destra
  antiorario: R => ruota(R, 2, 0)   // sul piano: la destra viene davanti
};
export const chiave = R => R.map(([a, s]) => (s > 0 ? '+' : '-') + 'xyz'[a]).join('');
export const dimMacchina = (dim, R) => R.map(([a]) => dim[a]);
export function aMacchina(b, dim, R) { return R.map(([a, s]) => s > 0 ? [...b[a]] : [dim[a] - b[a][1], dim[a] - b[a][0]]); }
export function aPezzo(b, dim, R) { const o = []; R.forEach(([a, s], m) => { o[a] = s > 0 ? [...b[m]] : [dim[a] - b[m][1], dim[a] - b[m][0]]; }); return o; }
export function strada(R, buona) {                                   // sequenza più corta di ribaltamenti
  if (buona(R)) return []; const visti = new Set([chiave(R)]); let fila = [[R, []]];
  while (fila.length) { const poi = []; for (const [r, p] of fila) for (const m in MOSSE) { const q = MOSSE[m](r), c = chiave(q); if (visti.has(c)) continue; visti.add(c); if (buona(q)) return [...p, m]; poi.push([q, [...p, m]]); } fila = poi; } return null;
}
