// Banco di prova del rilievo: scala del foglio e misure del pezzo.
import { daScheda as pezzo, valida as controlla } from '../fisica/tre-viste.js';
import { NOMI, rette, errori, errQuote } from '../fisica/rilievo-pezzo.js';
export const BASE = { W: 60, H: 30, P: 40, a: 16, b: 12, p: 10, scala: '1:1' }, KS = { '1:2': .5, '1:1': 1, '2:1': 2 }, q3 = v => ({ dim: [v.W, v.H, v.P], lav: [{ faccia: 0, tipo: 'cava', a: v.a, b: v.b, p: v.p, lato: 1 }] });
export const PRONTA = {};
export const PAR = { scala: { t: 'Scala del disegno', lista: ['1:2', '1:1', '2:1'].map(x => [x, x]) }, W: { t: 'Larghezza del pezzo', d: [2, 10] }, a: { t: 'Cava: distanza dal bordo' }, b: { t: 'Cava: larghezza' }, p: { t: 'Cava: profondità' } };
export const daScheda = q => { const v = { ...BASE, ...q }, s = pezzo(q3(v)); return { numero: 0, livello: 'osservazione', due: false, nome: 'Blocchetto di prova', materiale: 'S235JR', dim: s.dim, lav: s.lav, scatole: s.scatole, scala: v.scala, ks: KS[v.scala] }; };
export const valida = q => controlla(q3({ ...BASE, ...q }));
// le tre viste, grandi quanto la scala: qui un millimetro del foglio è sempre lungo uguale
export function disegno(i) {
  const [W, H, P] = i.dim, G = 14, k = i.ks, X = { PV: 0, PO: 0, PL: W * k + G }, Y = { PV: H * k, PO: H * k + G + P * k, PL: H * k }, o = [], li = (c, a, b, d, e) => `<line class="${c}" x1="${a}" y1="${b}" x2="${d}" y2="${e}"/>`; for (const v of NOMI) { const U = v === 'PL' ? P : W, Z = v === 'PO' ? P : H; o.push(`<rect class="gr" x="${X[v]}" y="${Y[v] - Z * k}" width="${U * k}" height="${Z * k}"/>`); for (const l of rette(i, v)) o.push(l.o === 'v' ? li(l.tipo === 't' ? 'tr' : 'gr', X[v] + l.pos * k, Y[v] - l.da * k, X[v] + l.pos * k, Y[v] - l.a * k) : li(l.tipo === 't' ? 'tr' : 'gr', X[v] + l.da * k, Y[v] - l.pos * k, X[v] + l.a * k, Y[v] - l.pos * k)); }
  const y = Y.PO + 9, w = W * k; o.push(`<g class="q"><path d="M0 ${y - 7} V${y + 2} M${w} ${y - 7} V${y + 2} M0 ${y} H${w}"/><text x="${w / 2}" y="${y - 1.8}">${W}</text></g>`, `<text class="isc" x="0" y="${y + 9}" style="text-anchor:start">Scala ${i.scala}</text>`); return `<svg class="tav" viewBox="-6 -6 232 176" role="img" aria-label="Tre viste in scala ${i.scala}, larghezza quotata ${W}">${o.join('')}</svg>`;
}
export const figura = i => disegno(i);
const via = (i, v, S) => errori(i, S)[NOMI.indexOf(v)] === 0;
export const STATI = { meta: S => S.giro > 2.4 || S.prova >= 1, tutto: S => S.prova >= 1, ingombri: S => ['W', 'H', 'D'].every(k => S.ril[k]), cavaDue: S => !!S.ril.a0 && !!S.ril.b0, profilo: S => S.let.k >= 2, PV: (S, i) => via(i, 'PV', S), PO: (S, i) => via(i, 'PV', S) && via(i, 'PO', S), tolta: S => !S.tr.some(l => l.v === 'PL'), PL: (S, i) => via(i, 'PL', S), posto: S => S.qu.includes('a0') && S.qu.includes('b0'), quote: (S, i) => !errQuote(i, S.qu).length, misurato: S => Object.keys(S.mis).length >= 4 || !!S.giud, giudicato: S => !!S.giud };
export const letture = i => [['foglio', 'Linea della larghezza, sul foglio', String(i.dim[0] * i.ks).replace('.', ',') + ' mm'], ['vera', 'Larghezza del pezzo', i.dim[0] + ' mm']];
