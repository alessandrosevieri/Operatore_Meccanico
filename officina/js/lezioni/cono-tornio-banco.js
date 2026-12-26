// Banco di prova del cono: due diametri e una lunghezza decidono l'inclinazione.
import { angolo } from '../fisica/cono-tornio.js';
export const BASE = { D: 36, d: 28, L: 40, con: false }, it = (x, c = 2) => x.toLocaleString('it-IT', { maximumFractionDigits: c, useGrouping: false });
export const PRONTA = { chiave: false, guanti: false, occhiali: true, riparo: true };
export const PAR = { D: { t: 'Diametro grande', d: [2, 10] }, d: { t: 'Diametro piccolo', d: [2, 8] }, L: { t: 'Lunghezza del cono', d: [5, 20] }, con: { si: 'Quota con due diametri', no: 'Quota con la conicità' } };
export const daScheda = q => { const v = { ...BASE, ...q }, a = (v.D - v.d) / 2; return { numero: 0, livello: 'osservazione', due: !!v.con, nome: 'Cono di prova', materiale: 'C45', k: +(v.L / (v.D - v.d)).toFixed(2), v: { D: v.D, d: v.d, L: v.L, La: v.L + 30 }, a, alfa: angolo(a, v.L) }; };
export const valida = q => { const v = { ...BASE, ...q }; return v.d > v.D - 2 ? 'Il diametro piccolo deve restare più piccolo di quello grande.' : v.d < 14 || v.D > 60 ? 'Il pezzo di prova va da 14 a 60 mm.' : v.L < 20 || v.L > 100 ? 'Il cono di prova va da 20 a 100 mm.' : ''; };
export const STATI = { spinto: S => S.prova >= 1, libero: S => !S.m.bl, girato: S => Math.abs(S.m.ang - 5.7) < .01 && S.m.bl, parte: S => S.m.gira || S.tagli.length > 0, passata: S => S.tagli.length >= 1, negata: S => S.negata > 0, misurato: S => !!S.mis[0] && !!S.mis[1] || !!S.giud, giudicato: S => !!S.giud };
export const letture = i => [['a', 'Da togliere sul raggio', it(i.a) + ' mm'], ['dif', 'Differenza dei diametri', it(i.v.D - i.v.d) + ' mm'], ['alfa', 'Inclinazione del carrino', it(i.alfa, 1) + '°'], ['int', 'Angolo intero del cono', it(2 * i.alfa, 1) + '°'], ['k', 'Conicità', '1:' + it(i.k)]];
