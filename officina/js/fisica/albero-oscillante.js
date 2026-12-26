// Albero piegato: oscillazione con il comparatore, eccentricità, raddrizzatura alla pressa. Nessuna grafica. Misure in mm, angoli in gradi.
import { dado } from './casuale.js';
import { DATI as D } from '../missioni/albero-oscillante-dati.js';
export const c2 = x => Math.round(x * 100) / 100; const it = (x, d = 2) => x.toLocaleString('it-IT', { maximumFractionDigits: d, useGrouping: false }).replace('-', '−'), G = Math.PI / 180, f2 = x => x.toFixed(2).replace('.', ',').replace('-', '−');
export const SEZ = [.25, .5, .75];                                                               // posizione delle tre sezioni fra gli appoggi A e B
// quanto della piega massima si vede nella sezione u, con la piega in p
export const forma = (u, p) => Math.sin(Math.PI / 2 * (u <= p ? u / p : (1 - u) / (1 - p)));
export function incarico(n, livello = 'guidato', due = false) {
  const g = dado(n * 9341 + 61), e = g.intero(5, 16) * .05, peg = g.intero(0, 2), fase = g.intero(1, 23) * 15, r = g.intero(4, 12) * .25, Dd = g.scegli([25, 30, 35, 40]), base = due ? -g.intero(1, 3) * .1 : g.intero(1, 6) * .1;
  return { numero: n, livello, due, nome: g.scegli(D.nomi), materiale: g.scegli(D.materiali), e: c2(e), peg, fase, r, base: c2(due ? Math.max(base, -2 * e + .1) : base), v: { D: Dd, L: g.scegli([300, 320, 360, 400]), t: g.scegli(D.tolleranze) } };
}
export const intero = i => ({ x: i.e * Math.cos(i.fase * G), y: i.e * Math.sin(i.fase * G) });      // piega come freccia: verso l'alto quando l'albero è girato di «fase»
const largo = q => Math.hypot(q.x, q.y); export const quota = (i, k) => forma(SEZ[k], SEZ[i.peg]);
export const osc = (i, q, k) => c2(2 * largo(q) * quota(i, k));
// lettura del comparatore nella sezione k con l'albero girato di ang
export function lettura(i, q, k, ang) { return c2(i.base + i.e * quota(i, k) + (q.x * Math.cos(ang * G) + q.y * Math.sin(ang * G)) * quota(i, k)); }
export const estremi = (i, k) => { const f = osc(i, intero(i), k), m = i.base + i.e * quota(i, k); return { max: c2(m + f / 2), min: c2(c2(m + f / 2) - f) }; };
export const corsa = i => c2(i.r + i.e);
// spinta: { k sezione, ang, s corsa }. Fino a r l'albero torna indietro da solo, il resto rimane
export function spingi(i, q, p) { const res = Math.max(0, p.s - i.r) * (p.k === i.peg ? 1 : .5), n = { x: q.x - res * Math.cos(p.ang * G), y: q.y - res * Math.sin(p.ang * G) }; return { q: n, resta: c2(res), crepa: p.s - i.r > largo(q) + D.troppo + 1e-9 }; }
export function misure(i, S) { return [...SEZ.map((_, k) => ({ t: `Oscillazione, sezione ${k + 1}`, con: 'Fai un giro', nom: 0, es: i.v.t, ei: 0, v: osc(i, S.q, k), dis: `max ${it(i.v.t)}`, mostra: f2(osc(i, S.q, k)) + ' mm' })), { t: 'Superficie nel punto piegato', con: 'Guarda', nom: 0, es: 0, ei: 0, v: S.crepa ? 1 : 0, dis: 'sana', mostra: S.crepa ? 'crepa' : 'sana' }]; }
export const esito = (i, S) => S.crepa ? 'scarto' : SEZ.every((_, k) => osc(i, S.q, k) <= i.v.t + 1e-9) ? 'buono' : 'riprendere';
export function passi(i) {
  const m = estremi(i, i.peg), f = c2(2 * i.e), o = [{ id: 'f', sim: 'f', luce: ['osc'], nome: 'Oscillazione', serve: 'Quanto si muove l’ago in un giro, nella sezione peggiore?', un: ['mm'], val: f, tol: 1e-3, formule: [{ t: 'f = M − m', ok: 1 }, { t: 'f = M + m', no: 'Conta la distanza fra le due letture: si fa la differenza.' }, { t: 'f = M', no: 'La lettura più alta dipende da dove hai messo lo zero. Serve anche la più bassa.' }], slot: [['M', 'M', 'M è la lettura più alta del comparatore.'], ['m', 'm', 'm è la lettura più bassa. Tieni il suo segno.']], alt: [[c2(m.max + m.min), m.min < 0 ? 'Meno per meno fa più: la distanza passa dallo zero.' : 'Le letture si sottraggono.'], [m.max, 'Hai usato solo la lettura più alta.']] },
    { id: 'e', sim: 'e', luce: [], nome: 'Eccentricità', serve: 'L’ago sale e scende. Di quanto è spostato l’asse da una parte sola?', un: ['mm'], val: i.e, tol: 1e-3, formule: [{ t: 'e = f / 2', ok: 1 }, { t: 'e = 2 · f', no: 'In un giro lo spostamento si vede due volte: si divide.' }, { t: 'e = f', no: 'L’oscillazione comprende il giro intero, sopra e sotto: l’asse è spostato della metà.' }], slot: [['f', 'f', 'f è l’oscillazione che hai trovato.']], alt: [[f, 'Manca la divisione per 2.'], [2 * f, 'Si divide per 2, non si moltiplica.']] },
    { id: 's', sim: 's', luce: [], nome: 'Corsa della pressa', serve: 'L’albero prima cede e torna indietro da solo. Quanto deve scendere il punzone?', un: ['mm'], val: corsa(i), tol: 1e-3, formule: [{ t: 's = r + e', ok: 1 }, { t: 's = e', no: 'Con questa corsa l’albero torna com’era: è tutta elastica.' }, { t: 's = r − e', no: 'Oltre il ritorno elastico devi aggiungere la piega da togliere.' }], slot: [['r', 'r', 'r è il ritorno elastico di questo albero, provato in officina.'], ['e', 'e', 'e è l’eccentricità da togliere.']], alt: [[c2(i.r + f), 'Hai sommato l’oscillazione: serve l’eccentricità, che è la metà.'], [c2(i.r - i.e), 'Le due misure si sommano.']] }];
  return o.map(p => ({ ...p, alt: p.alt.filter(([x]) => Math.abs(x - p.val) > .004) }));
}
export const gettoni = i => { const m = estremi(i, i.peg), n = i.peg + 1; return { M: { nome: `lettura più alta, sezione ${n}`, txt: f2(m.max) + ' mm' }, m: { nome: `lettura più bassa, sezione ${n}`, txt: f2(m.min) + ' mm' }, r: { nome: 'ritorno elastico', txt: f2(i.r) + ' mm' } }; };
export const riassunto = i => { const m = estremi(i, i.peg); return `${i.nome}, ${i.materiale}, Ø${i.v.D}, tolleranza ${it(i.v.t)} mm rispetto ad A-B. Sezione peggiore: ${i.peg + 1} (letture ${f2(m.max)} e ${f2(m.min)}). Oscillazione ${f2(2 * i.e)}, eccentricità ${f2(i.e)}, ritorno elastico ${f2(i.r)}: corsa ${f2(corsa(i))} mm con il punto alto in su (${i.fase}°).`; };
export function controlli(i) {
  const q = intero(i), p = { k: i.peg, ang: i.fase, s: corsa(i) }, b = spingi(i, q, p), fa = z => esito(i, (r => ({ q: r.q, crepa: r.crepa }))(spingi(i, q, { ...p, ...z }))); return [['raddrizzato', fa({}) === 'buono', JSON.stringify(b)], ['piegato all’inizio', esito(i, { q }) === 'riprendere'], ['solo e non basta', fa({ s: i.e }) === 'riprendere'], ['girato male', fa({ ang: i.fase + 45 }) === 'riprendere'], ['sezione sbagliata', fa({ k: (i.peg + 1) % 3 }) === 'riprendere'], ['al rovescio peggiora', largo(spingi(i, q, { ...p, ang: i.fase + 180 }).q) > i.e], ['troppo crepa', fa({ s: corsa(i) + D.troppo + .05 }) === 'scarto'],
    ['la peggiore è unica', SEZ.every((_, k) => k === i.peg || osc(i, q, k) < osc(i, q, i.peg) - .03)], ['massimo nel punto alto', lettura(i, q, i.peg, i.fase) === estremi(i, i.peg).max, lettura(i, q, i.peg, i.fase)], ['segno', i.due === (estremi(i, i.peg).min < 0), estremi(i, i.peg).min], ['corsa nel campo', corsa(i) < 6]];
}
