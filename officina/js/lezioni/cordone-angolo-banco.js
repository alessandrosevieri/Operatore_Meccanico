// Banco di prova del cordone: gola, spessore e filo cambiano lato, area e velocità della torcia.
import { DATI as D } from '../missioni/cordone-angolo-dati.js'; import { lato, area, velocita, portata, tempo } from '../fisica/cordone-angolo.js';
export const BASE = { s: 6, a: 4, vf: 8 }, it = (x, c = 2) => x.toLocaleString('it-IT', { maximumFractionDigits: c, useGrouping: false });
export const PRONTA = { masch: false, guanti2: false, fumi: false };
export const PAR = { a: { t: 'Altezza di gola, mm', lista: [2, 3, 4, 5, 6] }, s: { t: 'Spessore più sottile, mm', lista: D.tabella.map(t => t.s) }, vf: { t: 'Filo, metri al minuto', lista: D.tabella.map(t => t.vf) } };
export const daScheda = q => { const v = { ...BASE, ...q }, r = D.tabella.findIndex(t => t.s === v.s); return { numero: 0, livello: 'osservazione', due: false, riga: r, nome: 'Giunto di prova', materiale: 'S235JR', v: { s: v.s, s2: 8, a: v.a, z: lato({ v }), L: 150 }, vf: v.vf, I: D.tabella[r].I }; };
export const valida = () => '';
export const STATI = { una: S => S.prova >= 1, due: S => S.prova >= 2, simbolo: S => S.let.k >= 1, letto: S => S.let.k >= 3, meta: S => S.m.inc === 45, vel: S => S.m.v === 39, negata: S => S.negata > 0, parte: S => S.m.gira || !!S.cord, fatto: S => !!S.cord, misurato: S => [0, 1, 2].every(k => S.mis[k]) || !!S.giud, giudicato: S => !!S.giud };
export const letture = i => [['z', 'Lato del cordone', it(lato(i), 1) + ' mm'], ['A', 'Area del cordone', it(area(i)) + ' mm²'], ['Q', 'Metallo dal filo', it(portata(i.vf), 0) + ' mm³/min'], ['v', 'Velocità della torcia', it(velocita(i), 0) + ' cm/min'], ['t', 'Tempo per 150 mm', it(tempo(i), 0) + ' s'], ['min', 'Gola consigliata', it(.7 * i.v.s, 1) + ' mm']];
