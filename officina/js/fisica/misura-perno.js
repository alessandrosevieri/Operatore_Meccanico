// Il perno, le sue quote, i pezzi del lotto e il contatto degli strumenti. Nessuna grafica.
import { dado } from './casuale.js';
import { DATI as D, PARTI } from '../missioni/misura-perno-dati.js';
export const c2 = x => Math.round(x * 100) / 100;                    // centesimi puliti
const RAD = Math.PI / 180, INT = ['f', 'h'], DIAM = ['d1', 'D', 'd2', 'f'], it = (x, d = 2) => (+x).toLocaleString('it-IT', { maximumFractionDigits: d });
export const interna = k => INT.includes(k), diametro = k => DIAM.includes(k);
export const segno = x => x === 0 ? '0' : (x > 0 ? '+' : '−') + it(Math.abs(x));
export const generale = n => D.generali.findIndex(([a, b]) => n > a && n <= b);
export const scritta = q => (diametro(q.k) ? 'Ø' : '') + it(q.nom);
export function incarico(n, livello = 'guidato', due = false) {
  const g = dado(n * 7919 + 101), ris = D.risoluzione[livello], d2 = g.scegli([20, 22, 24]); let d1; do d1 = g.scegli([16, 18, 20, 22, 24]); while (d1 === d2);
  const Dc = Math.max(d1, d2) + g.scegli([10, 12, 14, 16, 18]), b = g.scegli([8, 10, 12, 14, 16]), l2 = g.scegli([30, 32, 34, 36, 38]), l1 = g.scegli([50, 52, 54, 56]), f = g.scegli([10, 12, d2 - 10]), h = g.scegli([14, 16, 18, 22, 25, 32, 35, 36].filter(x => x <= l2 + b - 5));
  const v = { d1, D: Dc, d2, f, b, h, l2, L: l1 + b + l2 }, A = g.scegli(['d1', 'd2']), B = g.scegli(['D', 'b']), C = g.scegli(['f', 'h']);
  const sA = g.scegli([[0, -.03], [-.02, -.05], [.03, 0], [-.01, -.04], [.02, -.02], [.04, .01], [0, -.05]]), sB = g.scegli([[0, -.2], [.1, -.1], [0, -.3], [.2, 0], [-.1, -.3], [.3, .1]]), gen = generale(v[C]);
  const quote = Object.entries(v).map(([k, nom]) => k === A ? { k, nom, es: sA[0], ei: sA[1], tol: 1 } : k === B ? { k, nom, es: sB[0], ei: sB[1], tol: 1 } : (t => ({ k, nom, es: t, ei: -t }))(D.generali[generale(nom)][2]));
  const zero = !due ? 0 : livello === 'libero' ? g.scegli([-.03, -.02, .02, .03, .04]) : g.scegli([.02, .03, .04]);
  return { numero: n, livello, due, ris, nome: g.scegli(D.nomi), materiale: g.scegli(D.materiali), scala: '1:1', v, l1, quote, cer: [A, B, C], gen, zero };
}
export const quota = (i, k) => i.quote.find(q => q.k === k);
const passoDi = (i, k) => k === i.cer[0] ? D.micrometro : i.ris;
// Il pezzo j del lotto: stesso disegno, misure vere diverse
export function pezzo(i, j = 1) {
  const g = dado(i.numero * 104729 + j * 1299 + (i.due ? 57 : 0) + { osservazione: 1, guidato: 2, libero: 3 }[i.livello]), es = g.scegli(['buono', 'buono', 'riprendere', 'riprendere', 'scarto', 'scarto', 'buono']), p = { ...i.v }, colpa = es === 'buono' ? -1 : g.intero(0, 2);
  i.cer.forEach((k, n) => {
    const q = quota(i, k), r = passoDi(i, k), u = Math.round(r * 100), lo = Math.round(q.ei * 100), hi = Math.round(q.es * 100), m = r === .02 ? 2 : 0, V = [];
    if (n !== colpa) { for (let x = Math.ceil((lo + m) / u) * u; x <= hi - m; x += u) V.push(x); } else { const su = (es === 'riprendere') !== interna(k), da = Math.max(u, r === .02 ? 4 : u), F = su ? Math.ceil((hi + da) / u) : Math.floor((lo - da) / u); for (let z = 0; z < 3; z++) V.push((F + (su ? z : -z)) * u); }
    p[k] = c2(q.nom + g.scegli(V) / 100);
  });
  p.sporco = i.cer.filter((_, n) => i.livello === 'libero' ? g.n() < .5 : n === (i.numero + j) % 3); p.storto = Object.fromEntries(i.cer.map(k => [k, g.scegli([-4, -3, -2, 2, 3, 4])])); return p;
}
export const dove = (i, k, x) => { const q = quota(i, k); return x > c2(q.nom + q.es) + 1e-6 ? 'piu' : x < c2(q.nom + q.ei) - 1e-6 ? 'meno' : 'ok'; };
export function esito(i, p) {                                        // il peggiore dei tre
  let e = 'buono'; for (const k of i.cer) { const s = dove(i, k, p[k]); if (s === 'ok') continue; if ((s === 'piu') === interna(k)) return 'scarto'; e = 'riprendere'; } return e;
}
// Apertura dello strumento quando tocca il pezzo. th: gradi di cui è storto
export function contatto(p, k, str, th = 0) {
  const a = Math.abs(th) * RAD, W = p[k], sp = p.sporco?.includes(k) ? (str === 'mic' ? D.sporcoMicrometro : D.sporcoCalibro) : 0; if (str === 'mic') return c2(W + sp); if (str === 'asta') return c2(W - sp);
  return str === 'piccoli' ? (W - sp - D.innesto * Math.sin(a)) / Math.cos(a) : (W + sp) / Math.cos(a) + D.spessoreBecchi * Math.tan(a);
}
export const arrotonda = (x, r) => c2(Math.round(x / r + 1e-7) * r);
export const compatibile = (k, str) => k === 'f' ? str === 'piccoli' : k === 'h' ? str === 'asta' : k === 'd1' || k === 'd2' ? str === 'mic' || str === 'grandi' : str === 'grandi';
export const giusto = (i, k) => k === i.cer[0] ? 'mic' : k === 'f' ? 'piccoli' : k === 'h' ? 'asta' : 'grandi';
// Errore di lettura più probabile. v: quello che lo strumento segna, x: quello che è stato scritto
export function lettura(x, v, str, r) {
  const u = Math.abs(x - v); if (Number.isNaN(x)) return 'vuoto'; if (u < 1e-6 || (str !== 'mic' && r === .02 && u < .02 + 1e-6)) return 'ok'; const vic = a => Math.abs(x - a) < 1e-6;
  if (str === 'mic') return vic(v - .5) || vic(v + .5) ? 'mezzo' : Math.floor(x * 2) === Math.floor(v * 2 + 1e-7) ? 'tamburo' : 'no';
  if (vic(v + 1) || vic(v - 1)) return 'intero'; if (vic(Math.floor(v + 1e-7))) return 'manca'; return Math.floor(x + 1e-7) === Math.floor(v + 1e-7) ? 'dito' : 'no';
}
// Conti: i limiti delle due quote con la tolleranza scritta
export function passi(i) {
  const o = []; i.cer.slice(0, 2).forEach((k, n) => { const q = quota(i, k), L = 'AB'[n], s = scritta(q);
    for (const [m, c, val, altro] of [['max', 'es', q.es, q.ei], ['min', 'ei', q.ei, q.es]]) { const v = c2(q.nom + val), nom = m === 'max' ? 'massima' : 'minima', dv = m === 'max' ? 'superiore' : 'inferiore';
      o.push({ id: L + m, i: n, k, sim: `${m} ${s}`, nome: `Misura ${nom} di ${s}`, serve: m === 'max' ? 'Oltre questo valore il pezzo non va.' : 'Sotto questo valore il pezzo non va.', un: ['mm'], val: v, tol: 1e-6,
        formule: [{ t: `${m} = N + ${c}`, ok: 1 }, { t: `${m} = N + ${c === 'es' ? 'ei' : 'es'}`, no: `Quello è l’altro scostamento: ${c} dà la misura ${nom}.` }, { t: `${m} = N − ${c}`, no: 'Lo scostamento ha già il suo segno: si somma sempre.' }],
        leg: [m === 'max' ? ['ei', `ei è lo scostamento inferiore di ${s}: il numero piccolo in basso.`] : ['es', `es è lo scostamento superiore di ${s}: il numero piccolo in alto.`]],
        slot: [['N', L + 'N', 'N è la misura nominale: il numero grande della quota.'], [c, L + c, `${c} è lo scostamento ${dv} di ${s}: il numero piccolo ${m === 'max' ? 'in alto' : 'in basso'}.`]],
        alt: [[c2(q.nom - val), 'Lo scostamento ha un segno: rispettalo.'], [c2(q.nom + altro), 'Hai usato l’altro scostamento.'], [c2(q.nom + val * 10), 'Attento alla virgola dello scostamento.'], [c2(q.nom + val / 10), 'Attento alla virgola dello scostamento.'], ...(val ? [[q.nom, 'Questa è la misura nominale: manca lo scostamento.']] : [])].filter(([a]) => a !== v) }); } }); return o;
}
export const gettoni = i => Object.fromEntries(i.cer.slice(0, 2).flatMap((k, n) => { const q = quota(i, k), L = 'AB'[n], s = scritta(q); return [[L + 'N', { nome: `nominale ${s}`, txt: it(q.nom) + ' mm' }], [L + 'es', { nome: `${s}, sopra`, txt: segno(q.es) }], [L + 'ei', { nome: `${s}, sotto`, txt: segno(q.ei) }]]; }));
const E = { buono: 'buono', riprendere: 'da riprendere', scarto: 'da scartare' };
export const attese = (i, j = 1) => { const p = pezzo(i, j); return i.cer.map((k, n) => ['m' + 'ABC'[n], 'Misura ' + PARTI[k][1], p[k], ['mm']]); };
export const riassunto = i => `${i.nome}, ${i.materiale}. Da misurare: ${i.cer.map(k => { const q = quota(i, k); return `${PARTI[k][1]} ${scritta(q)} (${q.tol ? segno(q.es) + ' / ' + segno(q.ei) : '±' + it(q.es)})`; }).join('; ')}.${i.zero ? ` Zero del micrometro ${segno(i.zero)}.` : ''} Pezzi del lotto: ${[1, 2, 3].map(j => E[esito(i, pezzo(i, j))]).join(', ')}.`;
