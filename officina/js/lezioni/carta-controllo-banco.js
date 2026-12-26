// Banco di prova della carta: usura, ora del campione e correzione. La carta mostra otto ore.
import { campione, media, campo, correzione, f2, f3, segno } from '../fisica/carta-controllo.js'; import { grafico } from '../disegno/carta.js';
export const BASE = { der: .012, h: 3, corr: 0 }, it = (x, c = 3) => x.toLocaleString('it-IT', { maximumFractionDigits: c, useGrouping: false });
export const PRONTA = {};
export const PAR = { der: { t: 'Usura: crescita ogni ora, mm', lista: [.005, .01, .012, .02] }, h: { t: 'Ora del campione', lista: [1, 2, 3, 4, 5, 6, 7, 8] }, corr: { t: 'Correttore, mm', d: [.01, .02] } };
export const daScheda = q => { const v = { ...BASE, ...q }; return { numero: 0, livello: 'osservazione', due: false, nome: 'Perno di prova', materiale: 'C45', der: v.der, ini: 0, v: { D: 20, L: 50, t: .05 } }; };
export const valida = q => { const v = { ...BASE, ...q }; return Math.abs(v.corr) > .1 ? 'Il correttore di prova arriva a un decimo.' : ''; };
export const ore = (i, n, corr = 0) => Array.from({ length: n }, (_, k) => { const x = campione(i, k + 1, corr), m = media(x); return { x, corr, media: m, segnato: m, fuori: 0, visto: 1, deciso: 1 }; });
export const disegno = (i, q) => grafico(i, { ore: ore(i, 8, { ...BASE, ...q }.corr) });
export const STATI = { meta: S => S.prova >= .5, tutta: S => S.prova >= 1, prodotta: S => S.ore.length >= 1, vista: S => !!S.ore[0]?.visto, messa: S => Math.abs(S.pt - S.ore.at(-1).media) < .0011, segnata: S => S.ore.at(-1).segnato !== undefined, scelta: S => S.k === -.04 || !!S.ore.at(-1).dopo, corretta: S => !!S.ore.at(-1).dopo, misurato: S => [0, 1, 2].every(k => S.mis[k]) || !!S.giud, giudicato: S => !!S.giud };
export const letture = (i, q) => { const v = { ...BASE, ...q }, x = campione(i, v.h, v.corr), m = media(x); return [['camp', 'Campione', x.map(f2).join(' · ')], ['m', 'Media', f3(m) + ' mm'], ['R', 'Campo', f2(campo(x)) + ' mm'], ['k', 'Correzione che serve', segno(correzione(i, m)) + ' mm'], ['ore', 'Ore per arrivare a +0,05', it(.05 / i.der, 1)]]; };
