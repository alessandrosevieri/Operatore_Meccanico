// Controllo dei calcoli: dice se l'errore è di impostazione, di unità o di conto. Non dà mai il risultato.
export const FATT = { g: 1, kg: 1000, mm: 1, cm: 10, m: 1000, 'µm': .001, passate: 1, '': 1, N: 1, 'giri/min': 1, 'm/min': 1, '°': 1, min: 1, h: 60, s: 1 / 60 };
export const leggi = s => { s = String(s).trim().replace(/\s/g, '').replace(',', '.').replace('−', '-'); return /^-?\d*\.?\d+$/.test(s) ? +s : NaN; };
const vicino = (a, b, t = .004) => Math.abs(a - b) <= t * Math.abs(b) + 1e-9;
// tipo: ok | vuoto | unita | impostazione | conto
export function controlla(p, testo, unita, libero) {
  const x = leggi(testo); if (Number.isNaN(x)) return { tipo: 'vuoto', msg: 'Scrivi un numero, con la virgola per i decimali.' };
  const v = p.val, u = x * (FATT[unita] ?? 1) / (p.base || 1); if (vicino(u, v, p.tol)) return { tipo: 'ok' };
  for (const [a, msg] of p.alt) if (vicino(u, a, p.tol) && !vicino(a, v, p.tol)) return { tipo: 'impostazione', msg };
  for (const k of [10, 100, 1000]) if (vicino(u, v * k) || vicino(u, v / k)) return { tipo: 'unita', msg: 'Le cifre sono giuste, l’unità no.' };
  if (vicino(u, -v)) return { tipo: 'conto', msg: 'Il valore c’è, il segno no.' };
  return { tipo: 'conto', msg: libero ? 'Non torna. Riguarda da dove partono le quote, poi rifai il conto.' : 'Formula e dati sono giusti: rifai il conto.' };
}

// Legenda delle lettere di un conto: comprende anche quelle delle formule sbagliate, altrimenti la giusta si indovina per esclusione. p.leg: lettere in più, [lettera, spiegazione]
const senzaNome = (k, t) => { const x = t.startsWith(k + ' è ') ? t.slice(k.length + 3) : t.replace(/^È /, ''); return x[0].toLowerCase() + x.slice(1).replace(/\.$/, ''); };
export const legenda = p => [[p.formule[0].t.split(' = ')[0], p.nome[0].toLowerCase() + p.nome.slice(1) + ': da trovare', 1], ...[...p.slot.map(s => [s[0], s[2]]), ...(p.leg || []), ...(p.formule.some(f => f.t.includes('π')) ? [['π', '3,14 circa']] : [])].sort((a, b) => a[0].localeCompare(b[0], 'it')).map(([k, t]) => [k, senzaNome(k, t)])];
// Le lettere usate in tutte le formule di un conto
export const lettere = p => [...new Set(p.formule.flatMap(f => f.t.split(' = ')[1].replace(/, per (eccesso|difetto)/g, '').split(/[\s()/·+−√²]+/).filter(x => x && !/^[\d.,]+$/.test(x))))];
// Due conti con la stessa lettera si distinguono con il nome della lavorazione: «n cava», «n gradino»
export const sigla = (L, p) => { if (L.filter(q => q.sim === p.sim).length < 2) return p.sim; const m = p.nome.match(/(cava|gradino)( \d+)?/i); return m ? `${p.sim} ${m[0].toLowerCase()}` : p.sim; };
export const cerca = (p, k) => { const s = p.slot.find(x => x[0] === k) || p.slot[0]; return `${s[0]}, cioè ${senzaNome(s[0], s[2])}`; };
