// Banco di prova dei fori in cerchio: numero, angolo del primo e diametro della circonferenza.
import { angolo, foro, corda } from '../fisica/flangia-forata.js';
export const BASE = { N: 6, a0: 0, Dc: 80 }, it = (x, c = 2) => x.toLocaleString('it-IT', { maximumFractionDigits: c, useGrouping: false }).replace('-', '−');
export const PRONTA = { bloccato: true, chiave: false, guanti: false, occhiali: true, riparo: true };
export const PAR = { N: { t: 'Numero di fori', lista: [3, 4, 5, 6, 8] }, a0: { t: 'Angolo del primo foro', lista: [0, 30, 45] }, Dc: { t: 'Circonferenza dei fori', d: [5, 10] } };
export const daScheda = q => { const v = { ...BASE, ...q }; return { numero: 0, livello: 'osservazione', due: !!v.a0, nome: 'Flangia di prova', materiale: 'S235JR', v: { N: v.N, a0: v.a0, Dc: v.Dc, De: v.Dc + 30, Df: 9, Di: v.Dc - 36, s: 12 } }; };
export const valida = q => { const v = { ...BASE, ...q }; return v.Dc < 60 || v.Dc > 120 ? 'La circonferenza di prova va da 60 a 120 mm.' : ''; };
const qui = (S, x, y) => S.x === x && S.y === y;
export const STATI = { appoggiata: S => S.prova >= 1, zero: S => !!S.zero, primo: S => qui(S, 40, 0), parte: S => S.m.gira || S.fori.length > 0, foro: S => S.fori.length >= 1, specchio: S => S.x === -20, due: S => S.fori.length >= 2, misurato: S => [0, 1, 2].every(k => S.mis[k]) || !!S.giud, giudicato: S => !!S.giud };
export const letture = i => { const [x, y] = foro(i, 1); return [['al', 'Angolo fra due fori', it(360 / i.v.N) + '°'], ['be', 'Angolo del foro 2', it(angolo(i, 1)) + '°'], ['x', 'X del foro 2', it(x) + ' mm'], ['y', 'Y del foro 2', it(y) + ' mm'], ['c', 'Distanza fra due fori vicini', it(corda(i)) + ' mm'], ['R', 'Raggio', it(i.v.Dc / 2) + ' mm']]; };
