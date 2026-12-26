// Banco di prova dello zero: posizione del pezzo, spessore e punto da cui parte il disegno.
import { lettura, origine } from '../fisica/zero-pezzo.js';
export const BASE = { X: -300.5, H: 25, due: false }, f2 = x => x.toFixed(2).replace('.', ',').replace('-', '−');
export const PRONTA = { chiave: false, guanti: false, occhiali: true, riparo: true };
export const PAR = { X: { t: 'Posizione nella morsa, quota macchina', d: [10, 50] }, H: { t: 'Spessore del pezzo', d: [5, 10] }, due: { si: 'Quota dal bordo', no: 'Quota dal centro' } };
export const daScheda = q => { const v = { ...BASE, ...q }, L = 100, B = 60; return { numero: 0, livello: 'osservazione', due: !!v.due, nome: 'Piastra di prova', materiale: 'C45', v: { L, B, H: v.H, a: v.due ? 30 - L / 2 : 30, b: v.due ? 20 - B / 2 : 20, p: 12, Df: 10 }, mac: { x: v.X, y: -210.2, z: -180.4 + (v.H - 25) } }; };
export const valida = q => { const v = { ...BASE, ...q }; return v.H < 20 || v.H > 45 ? 'Lo spessore di prova va da 20 a 45 mm.' : v.X < -480 || v.X > -60 ? 'La tavola non arriva fin lì.' : ''; };
const vic = (a, b) => Math.abs(a - b) < .01;
export const STATI = { forato: S => S.prova >= 1, toccox: S => !!S.toc.x, tutti: S => !!S.toc.x && !!S.toc.y && !!S.toc.z, gx: (S, i) => vic(S.g.x, origine(i).x), gz: (S, i) => vic(S.g.z, origine(i).z), negata: S => S.negata > 0, parte: S => S.m.gira || !!S.foro, finito: S => !!S.foro, misurato: S => [0, 1, 2].every(k => S.mis[k]) || !!S.giud, giudicato: S => !!S.giud };
export const letture = i => { const t = lettura(i), o = origine(i); return [['tx', 'Lettura sul lato sinistro', 'X ' + f2(t.x)], ['x0', 'Zero di X', f2(o.x)], ['tz', 'Lettura sul blocchetto da 50', 'Z ' + f2(t.z)], ['z0', 'Zero di Z', f2(o.z)]]; };
