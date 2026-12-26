// Banco di prova della superficie: avanzamento, punta e giri cambiano il profilo e la rugosità.
import { DATI as D } from '../missioni/superficie-finita-dati.js';
import { rugosita } from '../fisica/superficie-finita.js';
export const BASE = { d: 28, Ra: 1.6, r: .8, f: .16, n: 1400 }, it = (x, c = 2) => x.toLocaleString('it-IT', { maximumFractionDigits: c, useGrouping: false });
export const PRONTA = { chiave: false, guanti: false, occhiali: true, riparo: true };
export const come = 'controlla', PAR = { f: { t: 'Avanzamento, mm a ogni giro', lista: D.avanzamenti }, r: { t: 'Raggio della punta, mm', lista: D.raggi }, n: { t: 'Giri al minuto', lista: D.giri }, d: { t: 'Diametro del pezzo', d: [2, 10] } };
export const daScheda = q => { const v = { ...BASE, ...q }; return { numero: 0, livello: 'osservazione', due: false, nome: 'Alberino di prova', materiale: 'C45', Vc: 120, r: v.r, sup: [{ d: v.d, L: 40, Ra: v.Ra }, { d: v.d + 12, L: 28, Ra: 6.3, fatta: 1 }], presa: 22, gen: 6.3 }; };
export const valida = q => { const v = { ...BASE, ...q }; return v.d < 16 || v.d > 60 ? 'Il pezzo di prova va da 16 a 60 mm.' : ''; };
export const prima = (S, i) => { const v = { ...BASE, ...S.pezzo }; S.fin = [{ d: v.d, Ra: rugosita(i, 0, v.n, v.f), f: v.f, n: v.n }, S.fin[1]]; };
// profilo a scala fissa: due profili si possono confrontare
export function disegno(i, q) { const v = { ...BASE, ...q }, Ra = rugosita(i, 0, v.n, v.f), W = 300, p = v.f * 190, h = Math.min(78, Ra * 13), P = [], ruv = v.n < 600; for (let x = 0; x <= W; x += 1.5) { const u = (x % p) / p - .5; P.push(`${P.length ? 'L' : 'M'}${x} ${(88 - 4 * u * u * h + (ruv ? Math.sin(x * 2.3) * 3.4 : 0)).toFixed(1)}`); } return `<svg class="diag" style="margin:0" viewBox="0 0 ${W} 100" role="img" aria-label="Profilo ingrandito della superficie"><path d="${P.join(' ')} L${W} 100 L0 100 Z" fill="#5d686d" stroke="#f0f1ef" stroke-width="1.8"/><text x="6" y="11">profilo, molto ingrandito in altezza</text></svg>`; }
export const STATI = { ruvida: S => S.prova >= 1, liscia: S => S.prova >= 2, una: S => S.fin[0].d === 29, finita: S => S.fin[0].d === 28, attorno: S => !!S.pen.visti.usoverso, asse: S => !!S.rug[0], misurato: S => !!S.mis[0] && !!S.mis[1] || !!S.giud, giudicato: S => !!S.giud };
export const letture = (i, q) => { const v = { ...BASE, ...q }; return [['Ra', 'Rugosità Ra misurata', it(rugosita(i, 0, v.n, v.f)) + ' µm'], ['Vc', 'Velocità del bordo del pezzo', it(Math.PI * v.d * v.n / 1000, 0) + ' m/min']]; };
