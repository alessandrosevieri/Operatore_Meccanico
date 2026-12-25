// Fisica della missione «Il blocco in tre viste»: incarichi, taglio della fresa, stato del pezzo. mm.
import { DATI as D } from '../missioni/tre-viste-dati.js';
import { dado } from './casuale.js';
import { celle, confronta, connesso, SIMM, specchia, DRITTO, dimMacchina, aMacchina, aPezzo, strada, MOSSE } from './solido.js';
import { linee, appartiene, NOMI } from '../disegno/proiezioni.js';
// Facce da cui si lavora: n = asse e segno della faccia, r = asse lungo cui corre la fresa, vista = dove si vede il profilo
const POSTI = [{ n: [1, 1], r: 2, vista: 'PV' }, { n: [1, 1], r: 0, vista: 'PL' }, { n: [2, 1], r: 1, vista: 'PO' }, { n: [2, 1], r: 0, vista: 'PL' }, { n: [0, -1], r: 2, vista: 'PV' }, { n: [0, -1], r: 1, vista: 'PO' }];
export const asseLargo = f => 3 - f.n[0] - f.r;
export function scatola(f, dim) {                                     // la lavorazione come scatola tolta
  const o = [], q = asseLargo(f), N = dim[f.n[0]]; o[f.r] = [0, dim[f.r]]; o[q] = f.lato > 0 ? [f.a, f.a + f.b] : [dim[q] - f.a - f.b, dim[q] - f.a]; o[f.n[0]] = f.n[1] > 0 ? [N - f.p, N] : [0, f.p]; return o;
}
export const pezzo = inc => ({ dim: inc.dim, tagli: inc.lav.map(f => scatola(f, inc.dim)) });
// Che cosa si può ancora fare di un pezzo, contando i quattro modi equivalenti di prendere il grezzo
export function stato(tagli, inc) {
  const T = pezzo(inc), P = { dim: inc.dim, tagli }; let best = null;
  for (const s of SIMM) { const c = confronta(P, { dim: inc.dim, tagli: T.tagli.map(b => specchia(b, inc.dim, s)) }), e = c.meno > 1e-6 ? 'scarto' : c.piu > 1e-6 ? 'riprendere' : 'buono', k = { e, s, ...c }; if (!best || k.meno < best.meno - 1e-6 || (Math.abs(k.meno - best.meno) < 1e-6 && k.piu < best.piu - 1e-6)) best = k; }
  return best;
}
export const vistaLinea = f => NOMI.find(v => ({ PV: 2, PO: 1, PL: 0 })[v] === asseLargo(f));      // vista in cui la profondità è una linea sola
export const fresaPer = f => f.tipo === 'cava' ? f.b : D.frese.find(x => x >= f.b), passate = f => Math.ceil(f.p / (fresaPer(f) * D.passataMax) - 1e-9);
export function incarico(numero, livello = 'guidato', due = false) {
  for (let t = 0; t < 4000; t++) {
    const r = dado(numero * 10007 + t * 50021 + (livello === 'libero' ? 41 : livello === 'guidato' ? 23 : 7) + (due ? 977 : 0)), dim = [r.intero(24, 35) * 2, r.intero(12, 20) * 2, r.intero(15, 23) * 2];
    if (Math.abs(dim[0] - dim[1]) < 6 || Math.abs(dim[0] - dim[2]) < 6 || Math.abs(dim[1] - dim[2]) < 6) continue;
    const quante = livello === 'libero' && !due ? 3 : 2, lav = [], usati = new Set(); for (let k = 0; k < quante; k++) {
      const p = r.scegli(POSTI), tipo = k === 0 ? 'cava' : r.scegli(['cava', 'gradino']), N = dim[3 - p.n[0] - p.r], b = tipo === 'cava' ? r.scegli(D.frese.slice(1, 5)) : r.scegli([6, 8, 10, 12, 14]), a = tipo === 'cava' ? r.intero(6, 20) : 0;
      lav.push({ n: p.n, r: p.r, vista: p.vista, tipo, a, b, p: r.intero(4, 12), lato: r.scegli([1, -1]), N, quota: tipo === 'cava' ? r.scegli(['serie', 'parallelo']) : 'serie', resto: livello !== 'osservazione' && r.n() < .5 }); usati.add(p.n + '/' + p.r);
    }
    if (usati.size < quante || new Set(lav.map(f => f.vista)).size > 2) continue;
    if (livello === 'osservazione') for (const f of lav) f.quota = 'serie';
    if (lav.some(f => f.a + f.b > f.N - 8 || (f.tipo === 'cava' && Math.abs(f.N - 2 * f.a - f.b) < 6) || f.p > dim[f.n[0]] - D.presa - 4 || (f.tipo === 'gradino' && f.b > f.N / 2 - 4))) continue;
    if (lav[0].quota === 'serie' && !lav.some(f => f.resto) && livello !== 'osservazione') lav[0].resto = true;
    const s = { dim, tagli: lav.map(f => scatola(f, dim)) }, C = celle(s); if (C.g.some(v => v.some((x, i) => i && x - v[i - 1] < 4)) || !connesso(s)) continue;
    // ogni lavorazione deve vedersi in ogni vista, e ogni linea interna deve avere un solo padrone nella vista
    if (!NOMI.every(v => { const L = linee(s, v); return s.tagli.every((b, i) => L.some(l => appartiene(l, b, dim, v) && !s.tagli.some((q, j) => j !== i && appartiene(l, q, dim, v)))); })) continue;
    const inc = { numero, livello, due, dim, lav, materiale: r.scegli(D.materiali), nome: r.scegli(D.nomi), scala: r.scegli(D.scale) };
    // il pezzo sbagliato dell'inizio: una lavorazione presa dal lato opposto
    const g = r.intero(0, quante - 1), sb = lav.map((f, i) => i === g ? { ...f, lato: -f.lato } : f).map(f => scatola(f, dim)); if (!connesso({ dim, tagli: sb }) || stato(sb, inc).e !== 'scarto') continue;
    if (lav.some((f, i) => { const m = lav.map((q, j) => j === i ? { ...q, lato: -q.lato } : q).map(q => scatola(q, dim)); return stato(m, inc).e !== 'scarto'; })) continue;   // ogni scambio di lato rovina il pezzo
    inc.guasto = g; inc.scatole = s.tagli; inc.sbagliato = sb; inc.assente = NOMI.filter(v => !lav.some(f => f.vista === v)).at(-1); inc.linea = lav.findLastIndex(f => !due); return inc;
  } throw new Error('incarico impossibile ' + numero);
}
// ---------- Pezzo descritto in una prova guidata: { dim, lav: [{ faccia, tipo, a, b, p, lato, quota, resto, via }], scala, nome, materiale }
export const FACCE = ['sopra, corre dal davanti al fondo', 'sopra, corre da sinistra a destra', 'davanti, corre in verticale', 'davanti, corre da sinistra a destra', 'a sinistra, corre dal davanti al fondo', 'a sinistra, corre in verticale'];
export function daScheda(q) {
  const dim = [...q.dim], lav = q.lav.map((f, k) => ({ f, k })).filter(x => !x.f.via).map(({ f, k }) => { const P = POSTI[f.faccia || 0]; return { n: P.n, r: P.r, vista: P.vista, tipo: f.tipo || 'cava', a: f.tipo === 'gradino' ? 0 : f.a, b: f.b, p: f.p, lato: f.lato || 1, N: dim[3 - P.n[0] - P.r], quota: f.quota || 'serie', resto: !!f.resto, k }; }), scatole = lav.map(f => scatola(f, dim));
  return { numero: 0, livello: 'osservazione', due: false, dim, lav, scatole, sbagliato: scatole, guasto: 0, assente: null, materiale: q.materiale || 'S235JR', nome: q.nome || 'Pezzo di prova', scala: q.scala || '1:1' };
}
export function valida(q) {                                          // testo se la modifica non si può fare
  const i = daScheda(q); if (i.dim.some(d => d < 14 || d > 80)) return 'Il blocco non può essere così.'; for (const f of i.lav) { if (f.b < 2 || f.p < 1 || (f.tipo === 'cava' && f.a < 1)) return 'Più di così non si può.'; if (f.a + f.b > f.N - 1) return 'La lavorazione uscirebbe dal pezzo.'; if (f.p > i.dim[f.n[0]] - 2) return 'Così il pezzo si taglierebbe in due.'; }
  return connesso({ dim: i.dim, tagli: i.scatole }) ? '' : 'Così il pezzo si dividerebbe in due.';
}
export function versoPer(inc, k, mezzo) { const f = inc.lav[k], b = inc.scatole[k], buona = r => { const m = aMacchina(b, inc.dim, r); return r[1][0] === f.n[0] && r[2][0] === f.r && Math.abs(m[1][1] - inc.dim[r[1][0]]) < 1e-6 && Math.abs(m[0][0] - f.a) < 1e-6; }; let R = DRITTO; for (const m of strada(DRITTO, buona)) R = MOSSE[m](R); return mezzo ? MOSSE.orario(MOSSE.orario(R)) : R; }
// ---------- Macchina: la lavorazione va in alto, la fresa corre dal davanti verso il fondo, lo spostamento parte da sinistra
export function taglio(dim, R, m, prog = 1) { const [W, H, Z] = dimMacchina(dim, R); return aPezzo([[m.S - m.fresa, m.S], [H - m.p, H + 1], [Z * (1 - prog) - (prog >= 1 ? 1 : 0), Z + 1]].map((q, k) => [Math.max(0, q[0]), Math.min([W, H, Z][k], q[1])]), dim, R); }
export function impegno(dim, R, m, tagli) {                            // materiale davanti alla fresa: altezza e volume
  const b = taglio(dim, R, m), C = celle({ dim, tagli }, [b]), a = R[1][0]; let vol = 0; const alt = {};
  for (let i = 0; i < C.n[0]; i++) for (let j = 0; j < C.n[1]; j++) for (let k = 0; k < C.n[2]; k++) if (C.ha(i, j, k)) { const q = [i, j, k], c = q.map((x, z) => (C.g[z][x] + C.g[z][x + 1]) / 2); if (b.every(([x, y], z) => c[z] > x && c[z] < y)) { vol += q.reduce((v, x, z) => v * (C.g[z][x + 1] - C.g[z][x]), 1); const w = q.filter((_, z) => z !== a).join(); alt[w] = (alt[w] || 0) + C.g[a][q[a] + 1] - C.g[a][q[a]]; } }
  return { ap: Math.max(0, ...Object.values(alt)), vol, max: m.fresa * D.passataMax };
}
export function aggiungi(tagli, b) { const o = tagli.filter(q => !q.every(([a, z], k) => a >= b[k][0] - 1e-6 && z <= b[k][1] + 1e-6)); if (!o.some(q => b.every(([a, z], k) => a >= q[k][0] - 1e-6 && z <= q[k][1] + 1e-6))) o.push(b); return o; }
// La prossima lavorazione da fare e come mettere il pezzo; null se il pezzo è già rovinato o finito
export function prossima(tagli, inc, R = DRITTO) {
  const st = stato(tagli, inc); if (st.e !== 'riprendere') return null; const opz = [];
  for (const s of SIMM) { const T = inc.lav.map(f => specchia(scatola(f, inc.dim), inc.dim, s)); if (confronta({ dim: inc.dim, tagli }, { dim: inc.dim, tagli: T }).meno > 1e-6) continue;
    T.forEach((b, i) => { const manca = confronta({ dim: inc.dim, tagli }, { dim: inc.dim, tagli: [...tagli, b] }).piu; if (manca < 1e-6) return; const f = inc.lav[i], q = asseLargo(f), buona = r => { const m = aMacchina(b, inc.dim, r), H = inc.dim[r[1][0]]; return r[1][0] === f.n[0] && r[2][0] === f.r && Math.abs(m[1][1] - H) < 1e-6 && Math.abs(m[0][0] - f.a) < 1e-6; };
      const via = strada(R, buona); if (via) opz.push({ i, f, b, via, q }); }); }
  opz.sort((a, b) => a.via.length - b.via.length || a.i - b.i); return opz[0] || null;
}
// Lavorazioni presenti sul pezzo: tagli uguali per faccia, corsa e larghezza sono la stessa cosa
export function rileva(fatti, dim, seme = 1) {
  const g = []; for (const t of fatti) { const u = g.find(q => q.n[0] === t.n[0] && q.n[1] === t.n[1] && q.r === t.r && Math.abs(q.da - t.da) < 1e-6 && Math.abs(q.a - t.a) < 1e-6); if (u) { u.p = Math.max(u.p, t.p); u.parz = u.parz && t.parz; } else g.push({ ...t }); }
  return g.map((t, i) => { const r = dado(seme * 77 + i * 13 + 5), e = () => (r.intero(0, 6) - 3) / 100, N = dim[3 - t.n[0] - t.r]; return { ...t, N, letta: { sin: t.da > 0 ? t.da + e() : 0, largo: t.a - t.da + e(), des: N - t.a > 1e-6 ? N - t.a + e() : 0, prof: t.p + e() } }; });
}
export function descrivi(R, dim, m) { const [W] = dimMacchina(dim, R), q = R[0][0], s = R[0][1], da = Math.max(0, m.S - m.fresa), a = Math.min(W, m.S); return { n: [...R[1]], r: R[2][0], da: s > 0 ? da : dim[q] - a, a: s > 0 ? a : dim[q] - da, p: m.p }; }
export const nomeLav = (inc, i) => { const f = inc.lav[i], u = inc.lav.filter(q => q.tipo === f.tipo); return u.length > 1 ? f.tipo + ' ' + (u.indexOf(f) + 1) : f.tipo; };
export const riassunto = i => `${i.nome}, ${i.dim[0]} × ${i.dim[2]} × ${i.dim[1]} mm, ${i.materiale}, scala ${i.scala}. ${i.lav.map(f => `${f.tipo === 'cava' ? 'Cava' : 'Gradino'} da ${f.b} mm, profondità ${f.p}`).join('; ')}.`;
