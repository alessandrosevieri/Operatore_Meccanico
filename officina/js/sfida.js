// Sfida a distanza: tutto è scritto nel link. Nessun server, nessun dato personale oltre al soprannome.
export const pulisci = s => String(s || '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 14);
const LIV = ['osservazione', 'guidato', 'libero'];
export function codifica(o) { const j = JSON.stringify([2, o.n, LIV.indexOf(o.liv), o.ind, o.due ? 1 : 0, o.grezzi, Math.round(o.t), pulisci(o.nome)]); return btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
export function decodifica(s) {
  try { const a = JSON.parse(decodeURIComponent(escape(atob(String(s).replace(/-/g, '+').replace(/_/g, '/'))))), N = (x, lo, hi) => { x = +x; if (!Number.isFinite(x) || x < lo || x > hi) throw 0; return x; };
    if (a[0] !== 2) return null; return { n: Math.floor(N(a[1], 1, 99999)), liv: LIV[N(a[2], 0, 2)] || 'guidato', ind: N(a[3], 0, 100), due: !!N(a[4], 0, 1), grezzi: N(a[5], 1, 99), t: N(a[6], 0, 1e6), nome: pulisci(a[7]) || 'Un compagno' }; } catch { return null; }
}
export const linkSfida = o => location.origin + location.pathname + '?sfida=' + codifica(o);
