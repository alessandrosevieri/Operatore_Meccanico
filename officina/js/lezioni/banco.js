// Lezioni guidate delle missioni: banco di prova con i valori da cambiare, oppure la macchina già pronta a metà lavoro.
// I testi stanno in «<missione>-lezioni.js», il pezzo e i comandi del banco in «<missione>-banco.js».
import { Su, avvisa } from '../base.js';
const it = x => String(+(+x).toFixed(3)).replace('.', ',').replace('-', '−');
const comando = (k, p, v) => p.lista ? `<div class="tit">${p.t}</div><div class="scelta fitte" role="group" aria-label="${p.t}">${p.lista.map(x => { const [a, t] = Array.isArray(x) ? x : [x, it(x)]; return `<button data-par="${k}" data-v="${a}" aria-pressed="${String(v) === String(a)}"><b>${t}</b></button>`; }).join('')}</div>`
  : p.si ? `<button class="secondario" data-par="${k}" data-v="${v ? '' : 1}">${v ? p.si : p.no}</button>`
    : (d => { const [a, b, c, e] = [-d[1], -d[0], d[0], d[1]].map((x, i) => `<button data-par="${k}" data-d="${x}" ${i % 3 === 0 && it(Math.abs(x)).length > 1 ? 'class="lun"' : ''} aria-label="${x < 0 ? 'meno' : 'più'} ${it(Math.abs(x))}, ${p.t}">${i === 1 ? '−' : i === 2 ? '+' : (x > 0 ? '+' : '') + it(x)}</button>`); return `<div class="riga"><span><b>${p.t}</b>${p.sotto ? `<small>${p.sotto}</small>` : ''}</span><div class="passo">${a + b}<output>${it(v)}</output>${c + e}</div></div>`; })(p.d || [1, 5]);
export async function installa(M, tavola) {
  const [L, B] = await Promise.all([import(`./${M.id}-lezioni.js`), import(`./${M.id}-banco.js`)]), n = new URLSearchParams(location.search).get('lezione'), esp = L.LEZIONI.find(l => String(l.n) === n), O = { ...M }; for (const l of L.LEZIONI) l.pezzo = { ...B.BASE, ...l.pezzo };
  M.lezioni = L.LEZIONI; M.spiega = { SPIEGA: Object.fromEntries(L.LEZIONI.map(l => [l.n, l.sp])), TEMI: L.TEMI, VEDI: L.VEDI }; M.F = { ...O.F, daScheda: B.daScheda }; if (!esp) return;
  // sul banco la scena è quella di una scheda che c'è già
  const come = (C, f) => { const S = C.S; if (S?.scheda !== 'banco') return f(); S.scheda = B.come || 'calcola'; try { return f(); } finally { S.scheda = 'banco'; } };
  M.nuovo = (inc, S) => { const o = O.nuovo(inc, S), a = structuredClone(esp.avvio || {}); if (o.let && 'k' in o.let) o.let.k = 99; return { ...o, ...a, scheda: esp.da || 'banco', ...(o.m ? { m: { ...o.m, ...(esp.pronta ? B.PRONTA : {}), ...a.m } } : {}), ...(o.let ? { let: { ...o.let, ...a.let } } : {}) }; };
  M.scena = C => { if (C.S.scheda === 'banco') B.prima?.(C.S, C.inc); return come(C, () => O.scena(C)); }; M.vista = C => come(C, () => O.vista(C));
  M.viste = C => { const v = O.viste(C); return Object.fromEntries(Object.keys(v).map(k => [k, () => come(C, () => v[k]())])); };
  M.dopo = C => { O.dopo?.(C); for (const e of document.querySelectorAll('#corpo [data-scheda]')) if (!esp.schede?.includes(e.dataset.scheda)) e.remove(); };
  const cambia = (C, q) => { const no = B.valida(q, C.S); if (no) { Su.no(); avvisa(no); return false; } C.S.pezzo = q; C.rifai(); return true; };
  M.sa = m => !!m.par; M.raggiunta = (C, m) => m.par ? Object.entries(m.par).every(([k, v]) => String(C.S.pezzo[k]) === String(v)) : !!B.STATI[m.se](C.S, C.inc, C);
  M.imposta = (C, m) => { if (m.par && cambia(C, { ...C.S.pezzo, ...m.par })) avvisa('Valori impostati. Ora guarda che cosa è cambiato.', 2600); };
  M.figura = () => (B.figura || (i => tavola(i, {}).svg))(B.daScheda(esp.pezzo), esp.pezzo);
  M.corpi = { ...O.corpi, banco(C) { const q = C.S.pezzo, i = C.inc, t = B.letture(i, q).filter(([k]) => (esp.letture || []).includes(k)); const dis = `<div class="carta">${(B.disegno?.(i, q, esp) || tavola(i, {}).svg)}</div>`; return `<div class="comandi">${(esp.comandi || []).map(k => comando(k, B.PAR[k], q[k])).join('')}</div>${t.length ? `<div class="lett">${t.map(([, a, b]) => `<div>${a} <b>${b}</b></div>`).join('')}</div>` : ''}${dis}${B.disegno ? '' : '<button class="secondario" data-ingrandisci="1">Ingrandisci il disegno</button>'}`; } };
  M.clic = (C, d) => { if (d.par) { const p = B.PAR[d.par], v = C.S.pezzo[d.par], q = { ...C.S.pezzo, [d.par]: p.lista ? (Number.isNaN(+d.v) ? d.v : +d.v) : p.si ? !!d.v : +(v + +d.d).toFixed(3) }; if (cambia(C, q)) Su.scatto(); } else O.clic(C, d); };
}
