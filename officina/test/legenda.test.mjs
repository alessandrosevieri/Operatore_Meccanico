// La legenda spiega tutte le lettere di tutte le formule, anche di quelle sbagliate: node officina/test/legenda.test.mjs
import { legenda, lettere, sigla, cerca } from '../js/conti.js';
globalThis.location ||= { search: '' }; const { LEZIONI } = await import('../js/accesso.js');
import { passi as blocco } from '../js/blocco-tre-viste.js';
let ok = 0, ko = 0; const v = (n, c, d = '') => { if (c) ok++; else if (ko++ < 30) console.log('NO', n, d); };
for (const { id } of LEZIONI) { const F = await import(`../js/fisica/${id}.js`), passi = F.passi || blocco; for (const due of [false, true]) for (let n = 1; n <= 400; n++) { const L = passi(F.incarico(n, 'guidato', due)); v(`${id} ${n} nomi diversi`, new Set(L.map(p => sigla(L, p))).size === L.length, L.map(p => sigla(L, p)).join());
  for (const p of L) { const q = legenda(p), k = q.map(x => x[0]), t = `${id} ${n} ${p.id}`; v(t + ' quota cercata', p.slot.every(s => cerca(p, s[0]).split(/\s+/).length <= 18 && cerca(p, s[0]).startsWith(s[0] + ', cioè '))); v(t + ' lettere', lettere(p).every(x => k.includes(x)), lettere(p) + ' | ' + k); v(t + ' niente doppioni', new Set(k).size === k.length, k); v(t + ' testo breve', q.every(x => x[1] && x[1].split(/\s+/).length <= 16 && !/undefined/.test(x[1])), JSON.stringify(q)); v(t + ' cerca la prima', q[0][2] === 1 && q[0][0] === p.formule[1].t.split(' = ')[0]); } } }
console.log(ok, 'superati,', ko, 'falliti'); process.exit(ko ? 1 : 0);
