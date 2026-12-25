// Stanza, banco, pezzi torniti e tornio. 1 mm = K unità della scena.
import { THREE, mat, scatola, cilindro, tela, vuota } from './utili.js';
export const K = .005, VERDE = new THREE.Color(0x3fc4a8);
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
export function stanza(s, banco = true) {
  const f = new THREE.Group(); s.add(f); const muro = tela(512, 256, (c, w, h) => { c.fillStyle = '#7f8885'; c.fillRect(0, 0, w, h); c.fillStyle = '#47545a'; c.fillRect(0, h * .55, w, h); }), mm = new THREE.MeshStandardMaterial({ map: muro, roughness: .95 }), g = new THREE.PlaneGeometry(14, 5);
  for (const [x, z, r] of [[0, -2.4, 0], [-2.8, 0, Math.PI / 2]]) { const m = new THREE.Mesh(g, mm); m.position.set(x, 1.6, z); m.rotation.y = r; f.add(m); } const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshStandardMaterial({ color: 0x5d6162, roughness: .9 })); p.rotation.x = -Math.PI / 2; p.position.y = -.6; p.receiveShadow = true; f.add(p);
  const b = new THREE.Group(); s.add(b); if (banco) { scatola(b, mat.legno, 3, .08, 1.7, 0, .39, 0, .01); scatola(b, mat.ghisa, 2.2, .12, 1.15, 0, .49, 0, .01); for (const x of [-1.35, 1.35]) for (const z of [-.7, .7]) scatola(b, mat.telaio, .1, .95, .1, x, -.12, z); } return b;
}
export const BANCO = .55;
export const metallo = (c = 0xb4bcc0, r = .32, m = .7) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r, side: THREE.DoubleSide });
// Pezzo di rivoluzione, asse x. tratti: [[xa, xb, Rest, Rint, chiaveEst, chiaveInt]], misure in mm. Le facce piane hanno chiave 'f' + ascissa
export class Tornito {
  constructor() { this.g = new THREE.Group(); this.tappo = new THREE.Group(); this.g.add(this.tappo); this.parti = []; }
  costruisci(tr, col = 0xb4bcc0, colInt = 0x9aa4a8) {
    const firma = JSON.stringify([tr, col]); if (firma === this.firma) return; this.firma = firma; this.tr = tr; for (const p of this.parti) { this.g.remove(p.m); p.m.geometry.dispose(); p.m.material.dispose(); } this.parti = [];
    const giro = (xa, ra, xb, rb, k, c) => { if (Math.abs(xa - xb) + Math.abs(ra - rb) < 1e-6) return; const m = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(ra * K, xa * K), new THREE.Vector2(rb * K, xb * K)], 72), metallo(c)); m.rotation.z = -Math.PI / 2; m.castShadow = m.receiveShadow = true; this.g.add(m); this.parti.push({ m, k, c }); };
    tr.forEach(([xa, xb, R, r, ke, ki], i) => { giro(xa, R, xb, R, ke, col); if (r) giro(xa, r, xb, r, ki, colInt); const p = tr[i - 1]; if (!p) giro(xa, r, xa, R, 'f' + xa, col); else { if (p[2] !== R) giro(xa, p[2], xa, R, 'f' + xa, col); if (p[3] !== r) giro(xa, p[3], xa, r, 'i' + xa, colInt); } if (i === tr.length - 1) giro(xb, r, xb, R, 'f' + xb, col); });
  }
  accendi(k, vetro) { for (const p of this.parti) { const si = k && [].concat(k).includes(p.k), m = p.m.material, est = vetro && p.c !== undefined && !si && !String(p.k).startsWith('i') && vetro.includes?.(p.k); m.color.set(si ? VERDE : p.c); m.emissive.copy(si ? VERDE : new THREE.Color(0)); m.emissiveIntensity = si ? .22 : 0; m.transparent = !!est; m.opacity = est ? .22 : 1; m.depthWrite = !est; m.needsUpdate = true; } }
  // taglia il pezzo con un piano parallelo all'asse, a distanza z0 (mm) verso chi guarda. null: intero
  taglia(z0, y0 = 0, zAsse = 0) {
    vuota(this.tappo); const cp = z0 === null ? null : [new THREE.Plane(V(0, 0, -1), zAsse + z0 * K)]; for (const p of this.parti) { p.m.material.clippingPlanes = cp; p.m.material.clipShadows = false; } if (z0 === null) return; const c = r => r > Math.abs(z0) ? Math.sqrt(r * r - z0 * z0) : 0, m = new THREE.MeshStandardMaterial({ map: trat(), side: THREE.DoubleSide, roughness: .7, metalness: .1 });
    for (const [xa, xb, R, r] of this.tr) { const a = c(R), b = r ? c(r) : 0; if (!a) continue; for (const s of b ? [1, -1] : [0]) { const h = b ? a - b : 2 * a, y = b ? s * (a + b) / 2 : 0, g = new THREE.PlaneGeometry((xb - xa) * K, h * K), u = g.attributes.uv, q = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, ((xa + xb) / 2 * K + q.getX(i)) / .05, (y * K + q.getY(i)) / .05); const o = new THREE.Mesh(g, m); o.position.set((xa + xb) / 2 * K, y * K, z0 * K + .0004); this.tappo.add(o); } } void y0;
  }
}
let TR; const trat = () => TR ||= (() => { const t = tela(64, 64, c => { c.fillStyle = '#d9b48a'; c.fillRect(0, 0, 64, 64); c.strokeStyle = '#5a3a1c'; c.lineWidth = 4; for (const d of [-32, 0, 32, 64]) { c.beginPath(); c.moveTo(d, 64); c.lineTo(d + 64, 0); c.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
// Tornio parallelo: asse lungo x a quota ASSE, faccia delle griffe in x = 0
export const ASSE = .95;
export class Tornio {
  constructor(s) {
    const g = this.g = new THREE.Group(); s.add(g); scatola(g, mat.telaio, .7, .95, .75, -.72, ASSE - .02, -.05, .03); scatola(g, mat.ghisa, 2.7, .12, .3, .55, ASSE - .42, .14, .01); scatola(g, mat.ghisa, 2.7, .12, .22, .55, ASSE - .42, -.24, .01); scatola(g, mat.telaio, 2.9, .5, .72, .45, ASSE - .75, -.05, .02); cilindro(g, mat.zinco, .24, .08, -.33, ASSE, 0, 'x');
    const m = this.man = new THREE.Group(); m.position.set(-.05, ASSE, 0); g.add(m); cilindro(m, mat.ghisa, .3, .2, -.13, 0, 0, 'x'); this.griffe = [0, 1, 2].map(i => { const h = new THREE.Group(); h.rotation.x = i * Math.PI * 2 / 3; m.add(h); const o = scatola(h, mat.acciaio, .1, .14, .07, .02, .2, 0, .003); return o; });
    this.chiave = new THREE.Group(); m.add(this.chiave); cilindro(this.chiave, mat.scuro, .022, .1, -.12, .33, 0); cilindro(this.chiave, mat.acciaio, .012, .28, -.12, .38, 0, 'x'); this.riparo = new THREE.Group(); g.add(this.riparo); const v = new THREE.MeshStandardMaterial({ color: 0xe8c65a, transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false }), c = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .3, 40, 1, true, -.4, 2.6), v); c.rotation.z = Math.PI / 2; c.rotation.y = 0; this.riparo.add(c);
    const t = this.slitta = new THREE.Group(); g.add(t); this.base = scatola(t, mat.telaio, .34, .1, .62, 0, ASSE - .31, .1, .01); this.torre = scatola(t, mat.scuro, .16, .2, .16, 0, ASSE - .13, 0, .008); this.ut = new THREE.Group(); t.add(this.ut);
  }
  // presa: raggio e lunghezza stretti dalle griffe, in mm
  stato(m, presa, lungo = 9) { for (const o of this.griffe) { o.position.y = presa * K + .07; o.position.x = .05 - (.1 - lungo * K) / 2 - 0; } this.chiave.visible = !!m.chiave; this.riparo.position.set(-.13, ASSE + (m.riparo ? 0 : .5), 0); }
  // barra per interni: punta in (x, r), mm; rb raggio della barra
  barra(x, r, rb, via) { const k = rb + '/i'; if (this.cosa !== k) { this.cosa = k; vuota(this.ut); cilindro(this.ut, mat.scuro, rb * K, 90 * K, 46 * K, 0, 0, 'x'); this.tip = scatola(this.ut, mat.giallo, 3 * K, 1.6 * K, 3.4 * K, 1.5 * K, 0, 0, 0); } const zc = (r - rb - 1.4) * K; this.ut.position.set(0, ASSE, zc); this.tip.position.set(1.5 * K, 0, (rb + 1.4 - 1.7) * K); this.slitta.position.set(x * K, 0, via ? .02 : 0); this.torre.position.set(98 * K, ASSE - .09, zc); this.torre.scale.y = 1; this.base.position.set(98 * K, ASSE - .28, .1); }
  // utensile per esterni: punta in (x, r) dalla parte di chi guarda
  esterno(x, r) { if (this.cosa !== 'e') { this.cosa = 'e'; vuota(this.ut); const s = new THREE.Shape(); [[0, 0], [2, 9], [14, 12], [14, 3]].forEach(([a, b], i) => i ? s.lineTo(a * K, b * K) : s.moveTo(a * K, b * K)); const o = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 3 * K, bevelEnabled: false }), mat.giallo); o.rotation.x = Math.PI / 2; o.position.y = 0; this.ut.add(o); scatola(this.ut, mat.scuro, 13 * K, 12 * K, 70 * K, 9.5 * K, -9.2 * K, 41 * K, 0); } this.ut.position.set(0, ASSE, 0); this.slitta.position.set(x * K, 0, r * K); this.torre.position.set(9 * K, ASSE - .08, 72 * K); this.base.position.set(9 * K, ASSE - .28, 72 * K); }
}
