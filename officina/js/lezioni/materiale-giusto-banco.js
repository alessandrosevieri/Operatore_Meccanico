// Banco di prova dei materiali: stessa barra, materiali e misure diverse.
import { DATI as D } from '../missioni/materiale-giusto-dati.js';
import { volume, mat_ } from '../fisica/materiale-giusto.js';
export const BASE = { k: 1, d: 30, L: 80 }, it = (x, c = 0) => x.toLocaleString('it-IT', { maximumFractionDigits: c, useGrouping: false });
export const PRONTA = {};
export const PAR = { k: { t: 'Materiale', lista: D.materiali.map((m, k) => [k, m[0]]) }, d: { t: 'Diametro', d: [5, 10] }, L: { t: 'Lunghezza', d: [10, 40] } };
export const daScheda = q => { const v = { ...BASE, ...q }, B = v.barre || [v.k]; return { numero: 0, livello: 'osservazione', due: false, nome: 'Barra di prova', materiale: mat_(v.k).sigla, mt: v.k, v: { d: v.d, L: v.L, sm: 1 }, barre: B.map(k => ({ k, m: Math.round(volume(v.d, v.L) * mat_(k).ro), hb: Math.round((mat_(k).h0 + mat_(k).h1) / 2) })), giusta: B.indexOf(v.k) }; };
export const valida = q => { const v = { ...BASE, ...q }; return v.d < 10 || v.d > 50 ? 'La barra di prova va da 10 a 50 mm di diametro.' : v.L < 40 || v.L > 160 ? 'La barra di prova va da 40 a 160 mm.' : ''; };
const p = (S, a) => S.pr[a] || {};
export const STATI = { una: S => S.prova >= 1, due: S => S.prova >= 2, peso1: S => p(S, 0).bil !== undefined, peso2: S => p(S, 1).bil !== undefined, mag1: S => p(S, 0).mag !== undefined, mag2: S => p(S, 1).mag !== undefined, dur1: S => p(S, 0).dur !== undefined, dur3: S => p(S, 1).dur !== undefined && p(S, 2).dur !== undefined, misurato: S => Object.keys(S.mis).length >= 3 || !!S.giud, giudicato: S => !!S.giud };
export const letture = i => { const m = mat_(i.mt); return [['massa', 'Bilancia', it(volume(i.v.d, i.v.L) * m.ro) + ' g'], ['volume', 'Volume', it(volume(i.v.d, i.v.L), 1) + ' cm³'], ['mag', 'Magnete', m.mag ? 'si attacca' : 'non si attacca'], ['dur', 'Durometro', Math.round((m.h0 + m.h1) / 2) + ' HBW']]; };
