// Controllo dei calcoli: dice se l'errore è di impostazione, di unità o di conto. Non dà mai il risultato.
export const FATT = { g: 1, kg: 1000, mm: 1, cm: 10, m: 1000, 'µm': .001, passate: 1, '': 1, N: 1, 'giri/min': 1, 'm/min': 1, '°': 1 };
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
