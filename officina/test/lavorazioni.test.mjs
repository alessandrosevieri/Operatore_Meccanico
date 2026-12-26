// Controlli numerici delle missioni di lavorazione: node officina/test/lavorazioni.test.mjs
import { readdirSync } from 'node:fs';
import { controlla } from '../js/conti.js';
let ok = 0, ko = 0; const v = (n, c, d = '') => { if (c) ok++; else if (ko++ < 30) console.log('NO', n, d); };
const ID = process.argv[2] ? [process.argv[2]] : ['boccola-sezione', 'piastra-forata', 'foro-filettato', 'accoppiamento', 'superficie-finita', 'materiale-giusto', 'barra-taglio', 'rilievo-pezzo', 'cono-tornio', 'esagono-divisore', 'lamiera-piegata', 'cordone-angolo', 'albero-oscillante', 'ciclo-lavoro', 'vite-tornio', 'flangia-forata', 'cnc-tornio', 'zero-pezzo', 'rettifica-piana', 'gruppo-montato', 'carta-controllo'].filter(id => readdirSync(new URL('../js/fisica/', import.meta.url)).includes(id + '.js'));
for (const id of ID) {
  const F = await import(`../js/fisica/${id}.js`), M = await import(`../js/missioni/${id}-dati.js`); let par = 0;
  for (const k of ['breve', 'saprai', 'argomenti', 'prima']) v(id + ' scopo ' + k, M.SCOPO[k]); for (const k of ['inizio', 'leggi', 'calcola', 'lavora', 'controlla']) v(id + ' aiuti ' + k, M.TESTI.aiuti[k]?.length === 3); const lung = t => typeof t === 'string' && t.split(/\s+/).length > 25; for (const L of Object.values(M.TESTI.aiuti)) for (const t of L) if (lung(t)) par++; v(id + ' testi corti', !par);
  for (const liv of ['osservazione', 'guidato', 'libero']) for (const due of [false, true]) for (let n = 1; n <= 700; n++) {
    const i = F.incarico(n, liv, due), t = `${id} ${liv} ${n}${due ? ' due' : ''}`; v('ripetibile ' + t, JSON.stringify(i) === JSON.stringify(F.incarico(n, liv, due))); v('riassunto ' + t, F.riassunto(i).length > 20 && !/undefined|NaN/.test(F.riassunto(i)), F.riassunto(i)); const P = F.passi(i), G = F.gettoni?.(i) || {}; v('id diversi ' + t, new Set(P.map(p => p.id)).size === P.length);
    for (const p of P) { const w = String(+p.val.toFixed(6)).replace('.', ','); v('conto giusto ' + t + p.id, controlla(p, w, p.un[0]).tipo === 'ok', w); v('una formula giusta ' + t + p.id, p.formule.filter(f => f.ok).length === 1 && p.formule.filter(f => !f.ok).every(f => f.no)); for (const [a] of p.alt) v('errore riconosciuto ' + t + p.id, controlla(p, String(+a.toFixed(6)), p.un[0]).tipo !== 'ok' || Math.abs(a - p.val) < 1e-9, a + ' ' + p.val); v('dati con nome ' + t + p.id, p.slot.every(s => s[1] && s[2])); }
    if (F.controlli) for (const [nome, c, d] of F.controlli(i)) v(nome + ' ' + t, c, d); void G;
  }
}
console.log(ok, 'superati,', ko, 'falliti'); process.exit(ko ? 1 : 0);
