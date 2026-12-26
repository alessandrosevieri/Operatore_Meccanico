// Banco di prova del montaggio: gola, distanziale, interferenza e diametro.
import { gioco, spess, salto, temp } from '../fisica/gruppo-montato.js';
export const BASE = { d: 40, go: 0, u: .014, due: false }, it = (x, c = 2) => x.toLocaleString('it-IT', { maximumFractionDigits: c, useGrouping: false });
export const PRONTA = { termici: false, occhiali: true };
const CU = { 40: [80, 18], 50: [90, 20], 60: [110, 22] };
export const PAR = { d: { t: 'Diametro dell’albero, mm', lista: [40, 50, 60] }, go: { t: 'Gola più lontana di, mm', d: [.1, .2] }, u: { t: 'Interferenza, mm', lista: [.008, .011, .014, .018] }, due: { si: 'Togli il distanziale', no: 'Aggiungi un distanziale da 8 mm' } };
export const daScheda = q => { const v = { ...BASE, ...q }, [De, b] = CU[v.d], a = v.d > 45 ? 2 : 1.75, c = v.due ? 8 : 0, L = Math.round((b + a + c + .5 + v.go) * 100) / 100, i = { numero: 0, livello: 'osservazione', due: !!v.due, nome: 'Albero di prova', materiale: 'C45', ras: 0, u: v.u, v: { d: v.d, De, b, a, c, L } }; i.ras = Math.round(spess(i) * 10) / 10; return i; };
export const valida = q => { const v = { ...BASE, ...q }; return v.go < -.3 || v.go > .3 ? 'I rasamenti di prova coprono 3 decimi in più o in meno.' : ''; };
export const STATI = { freddo: S => S.prova >= 1, caldo: S => S.prova >= 2, cuscinetto: S => S.let.k >= 1, letto: S => S.let.k >= 3, impostata: S => S.Ti === 95, calda: S => S.T === 95, parte: S => S.m.gira || S.su.length > 0, infilato: S => S.su.length >= 1, ordine: S => !!S.pen.visti.usoordine, rasato: S => S.su.length >= 2, misurato: S => [0, 1, 2].every(k => S.mis[k]) || !!S.giud, giudicato: S => !!S.giud };
export const letture = i => [['L', 'Spallamento e gola', it(i.v.L) + ' mm'], ['g', 'Spazio che resta', it(gioco(i)) + ' mm'], ['s', 'Rasamento, con 0,1 di gioco', it(spess(i)) + ' mm'], ['dT', 'Da scaldare in più', it(salto(i), 0) + ' °C'], ['T', 'Temperatura', it(temp(i), 0) + ' °C']];
