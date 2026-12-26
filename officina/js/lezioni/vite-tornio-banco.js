// Banco di prova del filetto: diametro, passo e principi cambiano profondità, avanzamento, giri e passate.
import { avanz, prof, giri, passate, sigla } from '../fisica/vite-tornio.js';
export const BASE = { d: 20, p: 2, due: false }, it = (x, c = 2) => x.toLocaleString('it-IT', { maximumFractionDigits: c, useGrouping: false });
export const PRONTA = { chiave: false, guanti: false, occhiali: true, riparo: true };
export const PAR = { d: { t: 'Diametro esterno, mm', lista: [16, 20, 24, 30] }, p: { t: 'Passo, mm', lista: [1, 1.5, 2, 2.5, 3] }, due: { si: 'Torna a un filetto solo', no: 'Affianca un secondo filetto' } };
export const daScheda = q => { const v = { ...BASE, ...q }; return { numero: 0, livello: 'osservazione', due: !!v.due, nome: 'Vite di prova', materiale: 'C45', v: { d: v.d, p: v.p, z: v.due ? 2 : 1, L: 32, T: 26 } }; };
export const valida = () => '';
export const STATI = { due: S => S.prova >= .4, cinque: S => S.prova >= 1, scelti: S => S.m.av === 2 && S.m.ut === 60, pronto: S => S.m.n === 200 && S.m.zero, parte: S => S.m.gira || S.tagli.length > 0, passata: S => S.tagli.length >= 1, rotta: S => S.rotture > 0, misurato: S => [0, 1, 2, 3].every(k => S.mis[k]) || !!S.giud, giudicato: S => !!S.giud };
export const letture = i => [['sig', 'Sigla', sigla(i)], ['Ph', 'Avanza in un giro', it(avanz(i)) + ' mm'], ['P', 'Distanza fra due creste', it(i.v.p) + ' mm'], ['h', 'Profondità sul raggio', it(prof(i)) + ' mm'], ['noc', 'Diametro sul fondo', it(i.v.d - 2 * prof(i)) + ' mm'], ['n', 'Giri al minuto', it(giri(i), 0)], ['i', 'Passate', String(passate(i))]];
