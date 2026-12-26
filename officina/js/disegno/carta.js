import { Foglio, it } from './foglio.js';
import { DATI } from '../missioni/carta-controllo-dati.js';
export function carta(i, o = {}) {
  const f = new Foglio(o), { D, L, t } = i.v, R = D / 2 * 1.2, W = L * 1.3; f.poli('gr', [[1.5, -R], [W - 1.5, -R], [W, -R + 1.5], [W, R - 1.5], [W - 1.5, R], [1.5, R], [0, R - 1.5], [0, -R + 1.5]]); f.linea('gr', 1.5, -R, 1.5, R); f.linea('gr', W - 1.5, -R, W - 1.5, R); f.linea('fi asse', -6, 0, W + 6, 0); f.vert({ k: 'D', t: 'Ø' + it(D) }, -R, R, W + 14, W); const x = W + 26; f.testi.t = it(t) + ' mm';
  f.gruppo('t', f.dato('t', it(t) + ' mm', `<text x="${x}" y="2" style="text-anchor:middle">±${it(t)}</text>`), x, 0, 22, 12); f.oriz({ k: 'L', t: it(L) }, 0, W, R + 11, R); f.cartiglio(i.nome, i.materiale, 'ISO 2768-m', W / 2 - 40, R + 18); return f.fine('Disegno del pezzo della serie');
}
// carta di controllo: un punto per ogni ora. ora: punto da segnare adesso
export function grafico(i, S, op = {}) {
  const { D } = i.v, T = i.v.t, y = d => 60 - Math.max(-.075, Math.min(.075, d)) * 720, x = h => 34 + h * 31, l = (d, c, dash, t) => `<path d="M34 ${y(d)} H290" stroke="${c}" stroke-width="1" ${dash ? 'stroke-dasharray="5 3"' : ''}/><text x="2" y="${y(d) + 3.5}" style="font-size:10px">${t}</text>`, P = S.ore.filter(o => o.segnato !== undefined), pt = P.map((o, k) => `<circle cx="${x(k + .8)}" cy="${y(o.segnato - D)}" r="4" fill="${Math.abs(o.segnato - D) >= DATI.lim - 1e-9 ? '#e0776d' : '#74dcc6'}"/>${o.dopo ? `<path d="M${x(k + 1.3)} 6 V114" stroke="#b9c6ee" stroke-width="1" stroke-dasharray="2 3"/><text x="${x(k + 1.3)}" y="126" text-anchor="middle" style="font-size:9.5px">${op.segno ? op.segno(o.dopo) : ''}</text>` : ''}`).join(''), li = P.length > 1 ? `<path d="M${P.map((o, k) => `${x(k + .8)} ${y(o.segnato - D)}`).join(' L')}" fill="none" stroke="#8fa0a6" stroke-width="1.4"/>` : '';
  const sing = op.singoli ? S.ore.map((o, k) => o.x.map((z, q) => `<circle cx="${x(k + .5) + q * 5}" cy="${y(z - D)}" r="1.9" fill="#cfd6d8"/>`).join('')).join('') : '';
  return `<svg class="diag" style="margin:0 0 8px" viewBox="0 0 296 130" role="img" aria-label="Carta di controllo con ${P.length} punti">${l(T, '#e0776d', 0, '+0,05')}${l(DATI.lim, '#e8c65a', 1, '+0,03')}${l(0, '#8fa0a6', 0, it(D))}${l(-DATI.lim, '#e8c65a', 1, '−0,03')}${l(-T, '#e0776d', 0, '−0,05')}${li}${sing}${pt}</svg>`;
}
