// Conti della missione «Il blocco in tre viste»: spostamento, larghezza, profondità, passate.
import { fresaPer, nomeLav } from './fisica/tre-viste.js';
import { DATI as D } from './missioni/tre-viste-dati.js';
export function passi(inc) {
  const o = [], sc = { '1:1': 1, '2:1': 2, '1:2': .5 }[inc.scala];
  inc.lav.forEach((f, i) => {
    const Ø = fresaPer(f), N = inc.dim[f.n[0]], h = N - f.p, art = f.tipo === 'cava' ? 'della ' : 'del ', chi = nomeLav(inc, i), kN = 'WHD'[f.n[0]], scala = v => sc === 1 ? [] : [[v * sc, 'Hai usato la scala: le quote sono già le misure vere.'], [v / sc, 'Hai usato la scala: le quote sono già le misure vere.']];
    if (f.tipo === 'cava' && f.quota === 'serie') o.push({ id: 'S' + i, i, sim: 'S', nome: `Spostamento per la ${chi}`, serve: 'Di quanto si sposta la fresa dopo avere sfiorato il fianco?', un: ['mm', 'cm'], val: f.a + f.b,
      formule: [{ t: 'S = a + b', ok: 1 }, { t: 'S = a', no: 'Così si ferma al primo bordo della cava: il filo deve arrivare al secondo.' }, { t: 'S = a − b', no: 'Le due quote sono una dopo l’altra: si sommano.' }],
      slot: [['a', i + 'a', 'a è la distanza fra il bordo del pezzo e la cava.'], ['b', i + 'b', 'b è la larghezza della cava.']], alt: [[f.a, 'Manca la larghezza della cava.'], [f.a + f.b / 2, 'Hai calcolato il centro della cava: qui serve il bordo lontano.'], [f.b, 'Manca la distanza dal bordo.'], ...scala(f.a + f.b)] });
    if (f.tipo === 'cava' && f.quota === 'parallelo') o.push({ id: 'B' + i, i, sim: 'b', nome: `Larghezza della ${chi}`, serve: 'Quale fresa serve? Le due quote partono dallo stesso bordo.', un: ['mm', 'cm'], val: f.b,
      formule: [{ t: 'b = e − a', ok: 1 }, { t: 'b = e + a', no: 'Le due quote partono dallo stesso bordo: una contiene l’altra.' }, { t: 'b = e', no: 'e arriva dal bordo del pezzo, non dall’inizio della cava.' }],
      slot: [['e', i + 'e', 'e è la quota più lunga: arriva al bordo lontano della cava.'], ['a', i + 'a', 'a è la quota più corta: arriva al bordo vicino della cava.']], alt: [[f.a + f.b, 'Questa è la quota fino al bordo lontano, non la larghezza.'], [2 * f.a + f.b, 'Le due quote partono dallo stesso bordo: si sottraggono.'], ...scala(f.b)] });
    if (f.resto) o.push({ id: 'P' + i, i, sim: 'p', nome: `Profondità ${art}${chi}`, serve: 'È quotato il materiale che resta. Quanto scende la fresa?', un: ['mm', 'cm'], val: f.p,
      formule: [{ t: 'p = N − h', ok: 1 }, { t: 'p = h', no: 'h è il materiale che resta sotto, non quello da togliere.' }, { t: 'p = N + h', no: 'La fresa scende meno di tutto il pezzo.' }],
      slot: [['N', kN, 'N è la misura intera del pezzo in quella direzione.'], ['h', i + 'h', 'h è il materiale che resta sotto la lavorazione.']], alt: [[h, 'Questa è la parte che resta.'], ...scala(f.p)] });
    o.push({ id: 'n' + i, i, sim: 'n', nome: `Passate ${art}${chi}`, serve: `Ogni passata può scendere al massimo di metà diametro. Fresa Ø ${f.quota === 'parallelo' ? 'uguale alla larghezza' : Ø}.`, un: ['passate'], val: Math.ceil(f.p / (Ø * D.passataMax) - 1e-9),
      formule: [{ t: 'n = p / (Ø / 2), per eccesso', ok: 1 }, { t: 'n = p / Ø, per eccesso', no: 'Così ogni passata sarebbe profonda come tutto il diametro.' }, { t: 'n = Ø / p', no: 'Si divide la profondità totale per quella di una passata.' }],
      slot: [['p', f.resto ? 'P' + i : i + 'p', 'p è la profondità totale della lavorazione.'], ['Ø', f.quota === 'parallelo' && f.tipo === 'cava' ? 'B' + i : 'Ø' + i, 'Ø è il diametro della fresa.']],
      alt: [[f.p / (Ø * D.passataMax), 'Il numero di passate è intero: arrotonda per eccesso.'], [Math.floor(f.p / (Ø * D.passataMax)), 'Con una passata in meno ognuna sarebbe troppo profonda.']] });
  });
  return o;
}
export const gettoniFissi = inc => Object.fromEntries(inc.lav.map((f, i) => ['Ø' + i, f.quota === 'parallelo' && f.tipo === 'cava' ? null : { nome: 'Ø fresa', val: fresaPer(f), txt: fresaPer(f) + ' mm' }]).filter(x => x[1]));
