// Regole del punteggio per le missioni in cui si costruisce un pezzo. Si penalizza chi prova a caso, non chi sbaglia una volta.
import { num } from './comune.js';
export const REGOLE = {
  lettura: 25, calcoli: 25, lavoro: 20, pezzo: 30,      // punti massimi: fanno 100
  linea: 2,        // linea sbagliata sul disegno, dalla seconda volta (in verifica anche la prima)
  conto: 2, formula: 1, aiuto: 3,                       // come sopra
  sicurezza: 3,    // avviamento tentato senza una protezione, come sopra
  caso: 6,         // prima passata senza avere finito lettura e calcoli (in verifica non si può)
  rottura: 8, piazzamento: 3, grezzo: 10, giudizio: 5   // sempre
};
const R = REGOLE, CON = ['linea', 'conto', 'formula', 'aiuto', 'sicurezza'];
export const nuove = () => ({ linea: 0, conto: 0, formula: 0, aiuto: 0, sicurezza: 0, caso: 0, giudizio: 0, visti: {} });
export function sbaglio(S, tipo, chiave = '') { if (S.esp) return 0; const p = S.pen, k = tipo + chiave; if (CON.includes(tipo) && !S.ver && !p.visti[k]) { p.visti[k] = 1; return 0; } p[tipo]++; return R[tipo]; }
export const persi = S => ['linea', 'conto', 'formula', 'aiuto', 'sicurezza', 'caso', 'giudizio'].reduce((a, k) => a + S.pen[k] * R[k], 0) + S.rotture * R.rottura + (S.grezzi - 1) * R.grezzo;
export function indice(S, { ok, lettura, calcoli, extra, senzaConti }) {   // lettura e calcoli: parte fatta, da 0 a 1
  const p = S.pen, giu = (m, t) => Math.max(0, Math.round(m - t)), v = {
    lettura: giu(R.lettura * lettura, p.linea * R.linea), calcoli: senzaConti ? 0 : giu(R.calcoli * calcoli, p.conto * R.conto + p.formula * R.formula),
    lavoro: ok ? giu(R.lavoro, S.rotture * R.rottura + extra * R.piazzamento + p.sicurezza * R.sicurezza + p.caso * R.caso) : 0, pezzo: ok ? giu(R.pezzo, (S.grezzi - 1) * R.grezzo + p.giudizio * R.giudizio) : 0 };
  const s = Object.values(v).reduce((a, b) => a + b, 0), k = senzaConti ? 100 / (100 - R.calcoli) : 1, t = Math.max(0, Math.round(s * k) - p.aiuto * R.aiuto); return { voci: v, totale: ok ? t : 0, parziale: Math.max(0, v.lettura + v.calcoli - p.aiuto * R.aiuto), senzaConti };
}
export const elenco = i => `Lettura ${i.voci.lettura}/25 · ${i.senzaConti ? '' : `calcoli ${i.voci.calcoli}/25 · `}lavoro ${i.voci.lavoro}/20 · pezzo ${i.voci.pezzo}/30${i.senzaConti ? ', riportati a 100' : ''}`;
// N: voci scritte dalla missione, se il lavoro non è una fresatura
export function regole(ver, N) { const r = (a, b, c = '') => `<tr><td>${a}</td><td class="n ${c}">${b}</td></tr>`, d = ver ? '' : ', dalla seconda'; return `<h2>Come si fanno i punti</h2><p>Il massimo è 100. Il tempo non conta.</p><table>${(N?.punti || ['Disegno letto', 'Calcoli', 'Lavoro in macchina', 'Pezzo buono e giudizio giusto']).map((t, k) => r(t, [25, 25, 20, 30][k])).join('')}</table><h3>Che cosa toglie punti</h3><table>${(N?.toglie ? N.toglie(R, d, ver) : [['Linea sbagliata sul disegno' + d, R.linea], ['Risultato sbagliato' + d, R.conto], ['Formula sbagliata' + d, R.formula], ['Aiuto' + (ver ? '' : ', dal secondo'), R.aiuto], ['Avvio senza una protezione' + d, R.sicurezza], ['Fresa rotta', R.rottura], ['Piazzamento in più', R.piazzamento], ['Grezzo buttato', R.grezzo], ['Giudizio sbagliato sul pezzo', R.giudizio], ...(ver ? [] : [['Fresare senza avere letto e calcolato', R.caso]])]).map(([a, b]) => r(a, '−' + b, 'r')).join('')}</table>`; }
export function esitoVerifica(S, ok, ind, N) { const p = S.pen, r = (a, b) => `<tr><td>${a}</td><td class="n">${b}</td></tr>`; return `<div class="resp ${ok ? 'bene' : ''}"><b>Verifica finita.</b> Mostra questa schermata al docente.</div><div class="indice"><b>${ok ? ind.totale : ind.parziale}</b><span class="tenue">punti su 100</span></div><p class="tenue">${ok ? elenco(ind) : N?.ko || 'Il pezzo non è buono: contano solo lettura e calcoli.'}</p><table>${r('Incarico', S.n)}${N?.righe ? N.righe(S).map(q => r(...q)).join('') : r('Grezzi usati', S.grezzi + ' su ' + S.max) + r('Frese rotte', S.rotture) + r('Linee sbagliate', p.linea)}${r('Risultati e formule sbagliati', p.conto + p.formula)}${N ? '' : r('Avvii senza protezioni', p.sicurezza)}${r('Giudizi sbagliati', p.giudizio)}${r('Aiuti', p.aiuto)}${r('Tempo', num(Math.max(1, S.tempo / 60)) + ' min')}</table>`; }
