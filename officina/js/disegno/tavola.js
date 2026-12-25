// La tavola: tre viste, quote e riquadro delle iscrizioni, in SVG. Tutto nasce dal solido, quindi disegno e pezzo coincidono sempre.
import { linee, unisci, appartiene, misure, rettangolo, NOMI } from './proiezioni.js';
import { asseLargo, vistaLinea } from '../fisica/tre-viste.js';
const PASSO = 8.5, CAR = 6.6, n = x => String(Math.round(x * 100) / 100).replace('.', ',');
// ---------- Quote: per ogni vista, orizzontali (h) e verticali (v). da/a in coordinate della vista
export function quote(inc, tolta = null) {
  const Q = { PV: [], PO: [], PL: [] }, d = inc.dim, add = (v, o, da, a, k, val, i) => Q[v].push({ o, da: Math.min(da, a), a: Math.max(da, a), k, val, i });
  inc.lav.forEach((f, i) => {
    const s = []; s[f.r] = [0, d[f.r]]; s[asseLargo(f)] = [0, 0]; const V = f.vista, b = inc.scatole[i], r = rettangolo(b, d, V), [mu, mv] = misure(d, V), q = asseLargo(f), sulU = (V === 'PV' || V === 'PO') ? q === 0 : q === 2, L = sulU ? r.u : r.v, P = sulU ? r.v : r.u, max = sulU ? mu : mv, maxP = sulU ? mv : mu, ol = sulU ? 'h' : 'v', op = sulU ? 'v' : 'h';
    const dal = L[0] < 1e-6 ? 0 : L[1] > max - 1e-6 ? 1 : Math.abs(L[0] - f.a) < 1e-6 ? 0 : 1, bordo = dal ? max : 0, lon = dal ? L[0] : L[1], vic = dal ? L[1] : L[0];
    if (f.tipo === 'gradino') add(V, ol, bordo, lon, i + 'b', f.b, i); else if (f.quota === 'serie') { add(V, ol, bordo, vic, i + 'a', f.a, i); add(V, ol, vic, lon, i + 'b', f.b, i); } else { add(V, ol, bordo, vic, i + 'a', f.a, i); add(V, ol, bordo, lon, i + 'e', f.a + f.b, i); }
    const top = P[1] > maxP - 1e-6; if (f.resto) add(V, op, top ? 0 : P[1], top ? P[0] : maxP, i + 'h', maxP - f.p, i); else add(V, op, P[0], P[1], i + 'p', f.p, i);
  });
  // ingombri, una volta sola e in una vista presente
  const via = tolta === 'PV' ? ['PO', 'PL', 'PO'] : tolta === 'PL' ? ['PV', 'PV', 'PO'] : ['PV', 'PV', 'PL']; add(via[0], 'h', 0, d[0], 'W', d[0]); add(via[1], 'v', 0, d[1], 'H', d[1]); add(via[2], via[2] === 'PL' ? 'h' : 'v', 0, d[2], 'D', d[2]);
  for (const v of NOMI) for (const o of ['h', 'v']) { const righe = []; for (const q of Q[v].filter(q => q.o === o).sort((a, b) => a.a - a.da - (b.a - b.da))) { let k = righe.findIndex(r => r.every(([x, y]) => q.a <= x + 1e-6 || q.da >= y - 1e-6)); if (q.k.length === 1) k = -1; if (k < 0) { k = righe.length; righe.push([]); } righe[k].push([q.da, q.a]); q.riga = k; } }
  return Q;
}
export function tavola(inc, o = {}) {
  const d = inc.dim, tolta = o.tolta || null, S = o.solido || { dim: d, tagli: inc.scatole }, Q = o.senzaQuote ? { PV: [], PO: [], PL: [] } : quote(inc, tolta), nr = (v, k) => Math.max(0, ...Q[v].filter(q => q.o === k).map(q => q.riga + 1)), sp = r => r ? r * PASSO + 4 : 3;
  const sx = Math.max(sp(nr('PV', 'v')), sp(nr('PO', 'v'))), su = Math.max(sp(nr('PV', 'h')), sp(nr('PL', 'h'))) + 7, dx = sp(nr('PL', 'v')) + 4, giu = Math.max(sp(nr('PO', 'h')) + 4, 4), gx = 15, gy = 14;
  const X = { PV: sx, PO: sx, PL: sx + d[0] + gx }, Y = { PV: su + d[1], PL: su + d[1], PO: su + d[1] + gy + d[2] }, W = Math.max(X.PL + d[2] + dx, X.PL + 58), H = Y.PO + giu;       // Y = quota zero della vista
  const x = (v, u) => X[v] + u, y = (v, w) => Y[v] - w, viste = NOMI.filter(v => v !== tolta), geo = {}, T = []; let h = '';
  const seg = (v, l, c, extra = '') => l.o === 'v' ? `<line class="${c}" x1="${x(v, l.pos)}" y1="${y(v, l.da)}" x2="${x(v, l.pos)}" y2="${y(v, l.a)}"${extra}/>` : `<line class="${c}" x1="${x(v, l.da)}" y1="${y(v, l.pos)}" x2="${x(v, l.a)}" y2="${y(v, l.pos)}"${extra}/>`;
  for (const v of viste) {
    const [mu, mv] = misure(d, v); geo[v] = { x: X[v], y: Y[v], w: mu, h: mv }; if (o.attive?.includes(v)) h += `<rect class="attiva" x="${X[v] - 4}" y="${Y[v] - mv - 4}" width="${mu + 8}" height="${mv + 8}" rx="2"/>`;
    const nasc = o.nascondi?.vista === v ? o.nascondi.i : -1, L = linee(S, v).filter(l => nasc < 0 || !appartiene(l, inc.scatole[nasc], d, v) || inc.scatole.some((b, j) => j !== nasc && appartiene(l, b, d, v))), acc = (o.accese || []).filter(a => a.vista === v).map(a => a.i);
    const col = l => { if (o.rosso) return o.rosso(l, v) ? 'x' : ''; const k = acc.find(i => appartiene(l, inc.scatole[i], d, v)); return k === undefined ? '' : 'a'; };
    for (const l of unisci(L.map(l => ({ ...l, x: col(l) })))) h += seg(v, l, (l.tipo === 'c' ? 'gr' : 'tr') + (l.x === 'a' ? ' acc' : l.x === 'x' ? ' sba' : ''));
    if (o.attive?.includes(v)) L.forEach((l, k) => T.push({ v, l, k }));
    if (o.mancano) for (const l of unisci(linee({ dim: d, tagli: inc.scatole }, v).filter(l => o.mancano(l, v)))) h += seg(v, l, 'man');
    h += `<text class="nv" x="${X[v] + (v === 'PO' ? 0 : 0)}" y="${v === 'PO' ? Y[v] - mv - 3 : su - sp(Math.max(nr('PV', 'h'), nr('PL', 'h'))) - 1.5}">${{ PV: 'P.V.', PO: 'P.O.', PL: 'P.L.' }[v]}</text>`;
    // quote
    for (const q of Q[v]) {
      const c = 'q' + (o.scelte?.includes(q.k) ? ' tocca' : '') + (o.prese?.includes(q.k) ? ' presa' : ''), alto = v !== 'PO', r = q.riga * PASSO + (v === 'PO' && q.o === 'h' || v === 'PL' && q.o === 'v' ? 9.5 : 6), m = (q.da + q.a) / 2, w = q.a - q.da, txt = n(q.val), lt = txt.length * CAR * .56; let tx, ty, rot = '', g = '';
      if (q.o === 'h') { const Yq = alto ? Y[v] - mv - r : Y[v] + r, y0 = alto ? Y[v] - mv - 1 : Y[v] + 1, e = alto ? -1.6 : 1.6; g = `<path d="M${x(v, q.da)} ${y0}V${Yq + e}M${x(v, q.a)} ${y0}V${Yq + e}M${x(v, q.da)} ${Yq}H${x(v, q.a)}"/>${frecce(x(v, q.da), Yq, x(v, q.a), Yq, w)}`; tx = x(v, m); ty = Yq - 1.2; if (w < lt + 1) { tx = x(v, q.da) - lt / 2 - 3; if (Q[v].some(z => z !== q && z.o === q.o && z.riga === q.riga && z.a > q.da - lt - 4 && z.da < q.da)) tx = x(v, q.a) + lt / 2 + 3; } }
      else { const des = v === 'PL', Xq = des ? X[v] + mu + r : X[v] - r, x0 = des ? X[v] + mu + 1 : X[v] - 1, e = des ? 1.6 : -1.6; g = `<path d="M${x0} ${y(v, q.da)}H${Xq + e}M${x0} ${y(v, q.a)}H${Xq + e}M${Xq} ${y(v, q.da)}V${y(v, q.a)}"/>${frecce(Xq, y(v, q.da), Xq, y(v, q.a), w)}`; tx = Xq - 1.2; ty = y(v, m); if (w < lt + 1) { const sotto = Q[v].some(z => z !== q && z.o === q.o && z.riga === q.riga && z.da < q.a + lt + 4 && z.a > q.a); ty = sotto ? y(v, q.da) + lt / 2 + 3 : y(v, q.a) - lt / 2 - 3; } rot = ` transform="rotate(-90 ${tx} ${ty})"`; }
      const cx = q.o === 'h' ? tx : tx - 2, cy = q.o === 'h' ? ty - 2 : ty;
      h += `<g class="${c}" ${o.scelte?.includes(q.k) ? `data-quota="${q.k}" role="button" tabindex="0" aria-label="quota ${txt}"` : ''} data-cx="${cx}" data-cy="${cy}">${g}<text x="${tx}" y="${ty}"${rot}>${txt}</text></g>`;
    }
  }
  // raggi di proiezione fra viste
  for (const r of o.raggi || []) { const b = rettangolo(inc.scatole[r.i], d, r.da), a = rettangolo(inc.scatole[r.i], d, r.a); if (tolta === r.da || tolta === r.a) continue; const s = [r.da, r.a].sort().join();
    if (s === 'PL,PV') for (const w of b.v) h += `<path class="rag" d="M${X.PV} ${Y.PV - w}H${X.PL + d[2]}"/>`; else if (s === 'PO,PV') for (const u of b.u) h += `<path class="rag" d="M${X.PV + u} ${Y.PV - d[1]}V${Y.PO}"/>`;
    else { const z = r.da === 'PL' ? b.u : b.v.map(w => d[2] - w), ox = X.PL - gx / 2, oy = Y.PV + gy / 2; for (const k of z) { const R1 = k + gx / 2, R2 = k + gy / 2, R = (R1 + R2) / 2; h += `<path class="rag" d="M${X.PO} ${Y.PO - d[2] + k}H${ox}A${R1} ${R2} 0 0 0 ${X.PL + k} ${oy}V${Y.PL - d[1]}"/>`; } } }
  if (o.mobile) { const m = o.mobile, v = m.vista, [mu, mv] = misure(d, v), l = m.o === 'v' ? { o: 'v', pos: m.pos, da: 0, a: mv } : { o: 'h', pos: m.pos, da: 0, a: mu }; h += seg(v, l, 'mob ' + (m.tipo === 't' ? 'tr' : 'gr')); geo.mobile = { cx: m.o === 'v' ? x(v, m.pos) : x(v, mu / 2), cy: m.o === 'v' ? y(v, mv / 2) : y(v, m.pos), x0: X[v], y0: Y[v] }; h += `<circle class="pomo" cx="${geo.mobile.cx}" cy="${geo.mobile.cy}" r="4.2"/>`; }
  if (o.fuoco) h += seg(o.fuoco.v, o.fuoco.l, 'fuo');
  // riquadro delle iscrizioni, con il simbolo del metodo europeo
  if (!o.senzaRiquadro) { const x0 = X.PL - 4, w = W - x0 - 1, y0 = Y.PV + gy - 2, r = (k, t) => `<text class="isc" x="${x0 + 2}" y="${y0 + 5.4 + k * 6.4}">${t}</text>`; h += `<path class="fi" d="M${x0} ${y0}h${w}v30h${-w}z"/>${r(0, inc.nome)}${r(1, inc.materiale)}${r(2, 'Scala ' + inc.scala)}${r(3, 'mm · ISO 2768-m')}`; const cx = x0 + w - 8, cy = y0 + 13.5; h += `<path class="fi" d="M${cx - 14} ${cy - 1.8}L${cx - 7} ${cy - 3.6}V${cy + 3.6}L${cx - 14} ${cy + 1.8}z"/><circle class="fi" cx="${cx}" cy="${cy}" r="3.6"/><circle class="fi" cx="${cx}" cy="${cy}" r="1.8"/>`; geo.fondo = y0 + 30; }
  const alt = Math.max(H, geo.fondo || 0) + 1; return { svg: `<svg class="tav" viewBox="0 0 ${n(W + 1).replace(',', '.')} ${n(alt).replace(',', '.')}" role="${o.attive || o.scelte ? 'group' : 'img'}" aria-label="Disegno in proiezione ortogonale">${h}</svg>`, geo, tocchi: T, W: W + 1, H: alt, X, Y };
}
function frecce(x1, y1, x2, y2, w) { const o = Math.abs(y1 - y2) < 1e-6, s = w < 7 ? -1 : 1, f = (x, y, d) => o ? `<path class="fr" d="M${x} ${y}l${d * 2.4} -.7v1.4z"/>` : `<path class="fr" d="M${x} ${y}l-.7 ${d * 2.4}h1.4z"/>`; return o ? f(x1, y1, s) + f(x2, y2, -s) : f(x1, y1, -s) + f(x2, y2, s); }
// La linea più vicina a un punto toccato, in coordinate della tavola
export function piuVicina(t, px, py, max) { let b = null; for (const q of t.tocchi) { const l = q.l, x0 = t.X[q.v], y0 = t.Y[q.v], [ax, ay, bx, by] = l.o === 'v' ? [x0 + l.pos, y0 - l.da, x0 + l.pos, y0 - l.a] : [x0 + l.da, y0 - l.pos, x0 + l.a, y0 - l.pos], dx = bx - ax, dy = by - ay, k = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))), D = Math.hypot(px - ax - k * dx, py - ay - k * dy); if (D < max && (!b || D < b.D)) b = { ...q, D }; } return b; }
export { vistaLinea };
