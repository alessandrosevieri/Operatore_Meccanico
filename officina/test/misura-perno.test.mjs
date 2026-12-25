// Controlli numerici del perno: node officina/test/misura-perno.test.mjs
import * as F from '../js/fisica/misura-perno.js';
import { controlla } from '../js/conti.js';
import { DATI as D } from '../js/missioni/misura-perno-dati.js';
let ok = 0, ko = 0; const v = (n, c, d = '') => { if (c) ok++; else if (ko++ < 25) console.log('NO', n, d); }, conta = {}, viste = {}; const N = 1500;
for (const liv of ['osservazione', 'guidato', 'libero']) for (const due of [false, true]) for (let n = 1; n <= N; n++) {
  const i = F.incarico(n, liv, due), q = i.v, t = `${liv} ${n}`; v('ripetibile ' + t, JSON.stringify(i) === JSON.stringify(F.incarico(n, liv, due)));
  v('geometria ' + t, q.D - Math.max(q.d1, q.d2) >= 10 && q.d2 - q.f >= 8 && q.f >= 10 && q.h <= q.l2 + q.b - 5 && q.d1 < 25 && q.d2 < 25 && q.L === i.l1 + q.b + q.l2 && q.D <= 45, JSON.stringify(q)); v('zero ' + t, due ? i.zero !== 0 : i.zero === 0);
  v('riga generale ' + t, i.gen >= 0 && q[i.cer[2]] > D.generali[i.gen][0] && q[i.cer[2]] <= D.generali[i.gen][1]); viste[i.cer.join()] = 1;
  for (const p of F.passi(i)) { const w = String(p.val).replace('.', ','); v('conto giusto ' + t, controlla(p, w, 'mm').tipo === 'ok'); v('conto quasi giusto rifiutato ' + t, controlla(p, String(F.c2(p.val + .01)), 'mm').tipo !== 'ok'); for (const [a] of p.alt) v('errore riconosciuto ' + t, controlla(p, String(a), 'mm').tipo !== 'ok'); }
  for (let j = 1; j <= 3; j++) {
    const p = F.pezzo(i, j), e = F.esito(i, p); conta[e] = (conta[e] || 0) + 1; let fuori = 0;
    for (const k of i.cer) { const s = F.giusto(i, k), r = s === 'mic' ? .01 : i.ris, w = p[k], o = F.dove(i, k, w), qu = F.quota(i, k); if (o !== 'ok') fuori++; v('misura leggibile ' + t, Math.abs(F.arrotonda(w, r) - w) < 1e-9, k + w); v('strumento compatibile ' + t, F.compatibile(k, s));
      const pul = { ...p, sporco: [] }; v('dritto = vero ' + t, Math.abs(F.contatto(pul, k, s, 0) - w) < 1e-9); if (s === 'grandi' || s === 'piccoli') for (const g of [1, 2, 4, -3]) { const c = F.contatto(pul, k, s, g); v('storto sbaglia ' + t, s === 'grandi' ? F.arrotonda(c, r) > w : F.arrotonda(c, r) < w, `${k} ${g} ${c} ${w}`); }
      if (r === .02) for (const d of [-.02, .02]) v('una tacca non cambia il giudizio ' + t, F.dove(i, k, F.c2(w + d)) === o, `${k} ${w}`); v('lettura giusta ' + t, F.lettura(w, w, s, r) === 'ok' && F.lettura(F.c2(w + (s === 'mic' ? .5 : 1)), w, s, r) === (s === 'mic' ? 'mezzo' : 'intero')); v('scarto dal nominale piccolo ' + t, Math.abs(w - qu.nom) < .75, `${k} ${w} ${qu.nom}`); }
    v('esito coerente ' + t, (e === 'buono') === (fuori === 0) && fuori <= 1); v('foro grande è scarto ' + t, F.esito(i, { ...i.v, [i.cer[2]]: i.v[i.cer[2]] + 1 }) === 'scarto' && F.esito(i, { ...i.v, [i.cer[2]]: i.v[i.cer[2]] - 1 }) !== 'buono');
  }
}
const u = { ...F.incarico(3).v, sporco: [] }; v('formula del calibro storto', Math.abs(F.contatto({ ...u, D: 36 }, 'D', 'grandi', 3) - (36 / Math.cos(3 * Math.PI / 180) + 4 * Math.tan(3 * Math.PI / 180))) < 1e-9); v('tutte le combinazioni', Object.keys(viste).length === 8);
console.log('esiti', conta); console.log(ok, 'superati,', ko, 'falliti'); process.exit(ko ? 1 : 0);
