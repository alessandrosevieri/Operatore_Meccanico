// Prove numeriche: node test/tre-viste.test.mjs
import * as F from '../js/fisica/tre-viste.js';
import { celle, confronta, MOSSE, DRITTO, chiave, aMacchina, aPezzo, dimMacchina, strada, SIMM, specchia } from '../js/fisica/solido.js';
import { linee, NOMI, ASSI, misure, appartiene, unisci } from '../js/disegno/proiezioni.js';
let ok = 0, ko = 0; const prova = (n, c, d = '') => { if (c) ok++; else { ko++; console.log('NO', n, d); } }, vic = (a, b) => Math.abs(a - b) < 1e-6;
// rotazioni: 24 orientamenti, quattro mosse uguali tornano al punto di partenza, mai specchiato
const v = new Set([chiave(DRITTO)]); let f = [DRITTO]; while (f.length) { const p = []; for (const r of f) for (const m in MOSSE) { const q = MOSSE[m](r); if (!v.has(chiave(q))) { v.add(chiave(q)); p.push(q); } } f = p; } prova('24 orientamenti', v.size === 24, v.size);
for (const m in MOSSE) { let r = DRITTO; for (let i = 0; i < 4; i++) r = MOSSE[m](r); prova('quattro ' + m, chiave(r) === chiave(DRITTO)); }
prova('destra e sinistra si annullano', chiave(MOSSE.sinistra(MOSSE.destra(DRITTO))) === chiave(DRITTO)); prova('avanti e indietro', chiave(MOSSE.indietro(MOSSE.avanti(DRITTO))) === chiave(DRITTO));
prova('indietro porta il davanti in alto', MOSSE.indietro(DRITTO)[1][0] === 2 && MOSSE.indietro(DRITTO)[1][1] === 1); prova('destra porta la faccia sinistra in alto', MOSSE.destra(DRITTO)[1][0] === 0 && MOSSE.destra(DRITTO)[1][1] === -1);
{ const dim = [60, 30, 40], b = [[1, 5], [2, 9], [3, 11]]; for (const m in MOSSE) { const R = MOSSE[m](MOSSE.orario(DRITTO)); prova('andata e ritorno ' + m, JSON.stringify(aPezzo(aMacchina(b, dim, R), dim, R)) === JSON.stringify(b)); } }
// proiezioni di casi noti: cava dall'alto che corre in profondità
{ const s = { dim: [60, 30, 40], tagli: [[[10, 22], [22, 30], [0, 40]]] }, L = Object.fromEntries(NOMI.map(n => [n, unisci(linee(s, n))]));
  prova('P.V.: due fianchi e un fondo', L.PV.filter(l => !l.bordo).length === 3 && L.PV.every(l => l.tipo === 'c')); prova('P.V.: bordo superiore interrotto', !L.PV.some(l => l.o === 'h' && l.pos === 30 && l.da < 15 && l.a > 15));
  prova('P.O.: due linee continue', L.PO.filter(l => !l.bordo).map(l => [l.o, l.pos, l.tipo].join()).join(' ') === 'v,10,c v,22,c'); prova('P.L.: fondo a tratti', L.PL.filter(l => !l.bordo).map(l => [l.o, l.pos, l.tipo].join()).join() === 'h,22,t');
  const g = { dim: [60, 30, 40], tagli: [[[0, 12], [20, 30], [0, 40]]] }, d = { dim: [60, 30, 40], tagli: [[[48, 60], [20, 30], [0, 40]]] }; prova('gradino a sinistra: continua da sinistra', unisci(linee(g, 'PL')).some(l => l.pos === 20 && l.tipo === 'c')); prova('gradino a destra: a tratti da sinistra', unisci(linee(d, 'PL')).some(l => l.pos === 20 && l.tipo === 't'));
  const z = { dim: [60, 30, 40], tagli: [[[0, 60], [22, 30], [28, 40]]] }; prova('il davanti sta a destra in P.L.', unisci(linee(z, 'PL')).some(l => l.o === 'v' && l.pos === 28)); prova('il davanti sta in basso in P.O.', unisci(linee(z, 'PO')).some(l => l.o === 'h' && l.pos === 12)); }
let buchi = 0, volte = {}, conti = 0;
for (const liv of ['osservazione', 'guidato', 'libero']) for (let n = 1; n <= 700; n++) for (const due of n <= 150 ? [false, true] : [false]) {
  let i; try { i = F.incarico(n, liv, due); } catch { buchi++; continue; } const T = F.pezzo(i); conti++;
  if (JSON.stringify(F.incarico(n, liv, due)) !== JSON.stringify(i)) prova('ripetibile', 0, n); if (F.stato(T.tagli, i).e !== 'buono') prova('il disegno è buono', 0, n); if (F.stato([], i).e !== 'riprendere') prova('il grezzo si riprende', 0, n); if (F.stato(i.sbagliato, i).e !== 'scarto') prova('lo sbagliato è scarto', 0, n);
  if (F.stato(T.tagli.map(b => specchia(b, i.dim, SIMM[1 + n % 3])), i).e !== 'buono') prova('il pezzo girato è lo stesso', 0, n); if (due && i.lav.some(f => f.vista === i.assente)) prova('la vista tolta non serve ai profili', 0, n);
  if (due && !i.assente) prova('c’è una vista da togliere', 0, n);
  // si riesce a costruirlo seguendo le regole: ribalta, S = a + b, passate da mezza fresa
  let R = DRITTO, tagli = [], giri = 0, pz = 0; for (;;) { const q = F.prossima(tagli, i, R); if (!q || giri++ > 12) break; for (const m of q.via) R = MOSSE[m](R); pz++; const fr = F.fresaPer(q.f), np = F.passate(q.f); for (let k = 1; k <= np; k++) { const m = { fresa: fr, S: q.f.a + q.f.b, p: Math.min(q.f.p, k * fr / 2) }, im = F.impegno(i.dim, R, m, tagli); if (im.ap > im.max + 1e-6) prova('passata lecita', 0, n + ' ' + im.ap); tagli = F.aggiungi(tagli, F.taglio(i.dim, R, m)); if (F.stato(tagli, i).e === 'scarto') { prova('passata giusta non rovina', 0, n); break; } } }
  volte[pz] = (volte[pz] || 0) + 1; if (F.stato(tagli, i).e !== 'buono') prova('si costruisce', 0, liv + ' ' + n);
  // errori tipici: S senza la larghezza, profondità in più, in meno, fresa sbagliata
  const q = F.prossima([], i, DRITTO), R1 = q.via.reduce((r, m) => MOSSE[m](r), DRITTO), f0 = q.f, fr = F.fresaPer(f0), dopo = m => F.stato(F.aggiungi([], F.taglio(i.dim, R1, m)), i).e, H = dimMacchina(i.dim, R1)[1];
  if (dopo({ fresa: fr, S: f0.a + f0.b, p: f0.p + 1 }) === 'buono') prova('troppo profonda non è buona', 0, n); if (dopo({ fresa: fr, S: f0.a + f0.b, p: f0.p - 1 }) !== 'riprendere') prova('poco profonda si riprende', 0, n); if (f0.tipo === 'cava' && dopo({ fresa: fr, S: f0.a, p: f0.p }) === 'buono') prova('S sbagliato', 0, n);
  if (f0.p > H - 11) prova('la cava resta sopra le ganasce', 0, n);
  for (const nm of NOMI) { const [mu, mv] = misure(i.dim, nm); for (const l of linee(T, nm)) if (l.pos < 0 || l.pos > (l.o === 'v' ? mu : mv) || l.a > (l.o === 'v' ? mv : mu) + 1e-6) prova('linee dentro la vista', 0, n); }
}
prova('incarichi tutti possibili', buchi === 0, buchi); prova('almeno 2000 incarichi', conti >= 2000, conti);
{ const i = F.incarico(1, 'guidato'), t = F.descrivi(DRITTO, i.dim, { S: 20, fresa: 12, p: 5 }), m = F.rileva([t, { ...t, p: 8 }], i.dim)[0]; prova('misure entro 0,03 mm', Math.abs(m.letta.largo - 12) <= .031 && Math.abs(m.letta.prof - 8) <= .031 && m.p === 8); }
console.log('piazzamenti', volte); console.log(`${ok} prove superate, ${ko} fallite su ${conti} incarichi`); process.exit(ko ? 1 : 0);
