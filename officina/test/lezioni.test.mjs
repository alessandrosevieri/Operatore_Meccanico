// Controlli sulle lezioni guidate: node officina/test/lezioni.test.mjs
import { LEZIONI, ARGOMENTI } from '../js/lezioni/tre-viste-lezioni.js';
import * as F from '../js/fisica/tre-viste.js';
let ko = 0, ok = 0; const v = (L, c, m) => { if (c) ok++; else { ko++; console.log(`NO lezione ${L.n}, ${L.t}: ${m}`); } }, metti = (q, par) => { q = structuredClone(q); for (const [k, x] of Object.entries(par || {})) if ('WHD'.includes(k)) q.dim['WHD'.indexOf(k)] = x; else if (k === 'scala') q.scala = x; else q.lav[+k[0]][k.slice(1)] = x; return q; };
LEZIONI.forEach((L, i) => {
  v(L, L.n === i + 1, 'numero fuori ordine'); v(L, ARGOMENTI.includes(L.tema), 'argomento sconosciuto'); v(L, L.tappe.map(t => t[0]).join() === 'fai,guarda,cambia,guarda,concludi', 'tappe'); v(L, L.concl.length > 5, 'manca la conclusione'); for (const [, t] of L.tappe) v(L, t.split(/\s+/).length <= 25, 'più di 25 parole: ' + t);
  const intero = { ...L.pezzo, lav: L.pezzo.lav.map(f => ({ ...f, via: false })) }; v(L, !F.valida(intero), 'pezzo impossibile: ' + F.valida(intero)); for (const m of L.mete || []) if (m?.par) { v(L, !F.valida(metti(L.pezzo, m.par)), 'valori impossibili'); v(L, Object.keys(m.par).every(k => L.comandi?.includes(k)), 'manca un comando per ' + Object.keys(m.par)); }
});
console.log(`${LEZIONI.length} lezioni, ${ok} controlli superati, ${ko} falliti`); process.exit(ko ? 1 : 0);
