// Banco di misura: perno sul prisma, calibro e micrometro. 1 mm = K unità. L'asse del perno è orizzontale, verso x.
import { THREE, mat, scatola, cilindro, anello, tela } from './utili.js';
export const K = .005, BANCO = .55, ASSE = BANCO + 58 * K;
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), VERDE = new THREE.Color(0x3fc4a8);
const acc = (c, r = .32) => new THREE.MeshStandardMaterial({ color: c, metalness: .72, roughness: r, side: THREE.DoubleSide });
export class BancoMisura {
  constructor(s) {
    const f = new THREE.Group(); s.add(f); const muro = tela(512, 256, (c, w, h) => { c.fillStyle = '#7f8885'; c.fillRect(0, 0, w, h); c.fillStyle = '#47545a'; c.fillRect(0, h * .55, w, h); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), new THREE.MeshStandardMaterial({ map: muro, roughness: .95 })); m.position.set(0, 1.6, -2.4); f.add(m); const m2 = new THREE.Mesh(m.geometry, m.material); m2.rotation.y = Math.PI / 2; m2.position.set(-2.8, 1.6, 0); f.add(m2); const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshStandardMaterial({ color: 0x5d6162, roughness: .9 })); p.rotation.x = -Math.PI / 2; p.position.y = -.6; p.receiveShadow = true; f.add(p);
    scatola(f, mat.legno, 3.1, .08, 1.7, .25, BANCO - .16, 0, .01); scatola(f, mat.ghisa, 2.3, .12, 1.15, .25, BANCO - .06, 0, .01); for (const x of [-1.15, 1.65]) for (const z of [-.7, .7]) scatola(f, mat.telaio, .1, .95, .1, x, BANCO - .67, z);
    this.g = new THREE.Group(); s.add(this.g); this.sup = new THREE.Group(); s.add(this.sup); this.truc = new THREE.Group(); s.add(this.truc); const t = new THREE.MeshStandardMaterial({ color: 0xd9dcdd, metalness: .8, roughness: .25 }); for (let i = 0; i < 3; i++) { const o = anello(this.truc, t, .009 - i * .001, .0022, i * .008, 0, 0, 'x', 14); o.rotation.y = 1.2 + i * .3; }
    this.calibro(s); this.micro(s);
  }
  // ---- calibro: X misura, becchi grandi verso −Y, spessore Z; faccia fissa in X = 0
  calibro(s) {
    const g = this.cal = new THREE.Group(); s.add(g); const c = this.calI = new THREE.Group(); g.add(c); const k = K, A = mat.acciaio, sm = this.cors = new THREE.Group(); this.asta = new THREE.Group(); c.add(sm, this.asta);
    scatola(c, A, 163 * k, 16 * k, 3.4 * k, (163 / 2 - 14) * k, 8 * k, 0, 0);                        // regolo: da −14 a 149
    const becco = (p, s1) => { const b = (w, h, x, y, z = 4) => scatola(p, A, w * k, h * k, z * k, s1 * x * k, y * k, 0, 0); b(14, 12, 7, -6, 3.4); b(10, 14, 5, -19, 3.7); b(5, 14.01, 2.5, -33); };
    becco(c, -1); becco(sm, 1); const dentro = (p, s1) => { scatola(p, A, 3 * k, 6 * k, 2.4 * k, s1 * 2 * k, 19 * k, 0, 0); scatola(p, A, 1.7 * k, 17 * k, 2.2 * k, s1 * .87 * k, 25.5 * k, 0, 0); }; dentro(c, 1); dentro(sm, -1);
    scatola(sm, mat.scuro, 44 * k, 23 * k, 9 * k, 22.2 * k, 7 * k, -.4 * k, .004); scatola(sm, mat.zinco, 40 * k, 6 * k, .8 * k, 22.2 * k, 1.4 * k, 4.4 * k, 0); scatola(sm, mat.scuro, 11 * k, 5 * k, 6 * k, 30 * k, -6.6 * k, 0, .004);
    scatola(this.asta, A, 160 * k, 2.4 * k, 1.5 * k, 0, 5.5 * k, -2.6 * k, 0); g.visible = false;
  }
  // ---- micrometro: faccia fissa in X = 0, l'asta mobile arriva da +X
  micro(s) {
    const g = this.mic = new THREE.Group(); s.add(g); const c = this.micI = new THREE.Group(), k = K, A = mat.acciaio; g.add(c); const a = new THREE.Mesh(new THREE.TorusGeometry(25 * k, 4.2 * k, 12, 40, Math.PI), mat.telaio); a.castShadow = true; a.position.set(16.5 * k, 0, 0); c.add(a); scatola(c, mat.telaio, 8 * k, 9 * k, 7 * k, -8.6 * k, -1 * k, 0, .004); scatola(c, mat.telaio, 9 * k, 9 * k, 7 * k, 41.5 * k, -1 * k, 0, .004); scatola(c, mat.scuro, 26 * k, 5 * k, 9 * k, 16.5 * k, 26.4 * k, 0, .006);
    cilindro(c, A, 3.2 * k, 5 * k, -2.5 * k, 0, 0, 'x'); cilindro(c, mat.zinco, 7 * k, 34 * k, 61 * k, 0, 0, 'x'); this.vite = new THREE.Group(); c.add(this.vite); cilindro(this.vite, A, 3.2 * k, 46 * k, 23 * k, 0, 0, 'x'); this.tam = new THREE.Group(); this.vite.add(this.tam); cilindro(this.tam, mat.zinco, 9 * k, 34 * k, 67.5 * k, 0, 0, 'x'); for (let i = 0; i < 12; i++) scatola(this.tam, mat.scuro, 14 * k, .7 * k, 1.4 * k, 74 * k, 9 * k * Math.cos(i * Math.PI / 6), 9 * k * Math.sin(i * Math.PI / 6), 0).rotation.x = -i * Math.PI / 6; this.friz = cilindro(this.tam, mat.scuro, 5.4 * k, 9 * k, 89 * k, 0, 0, 'x'); g.visible = false;
  }
  costruisci(i) {                                                    // il perno, superficie per superficie
    this.i = i; const v = i.v, g = this.g; while (g.children.length) { const c = g.children[0]; g.remove(c); c.geometry?.dispose(); c.material?.dispose?.(); } while (this.sup.children.length) this.sup.remove(this.sup.children[0]); this.x0 = -(i.l1 + v.b / 2) * K; g.position.set(this.x0, ASSE, 0); this.parti = [];
    const x1 = i.l1, x2 = x1 + v.b, L = v.L, giro = (a, b, chi, col = 0xb4bcc0, r = .3) => { const q = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(a[1] * K, a[0] * K), new THREE.Vector2(b[1] * K, b[0] * K)], 64), acc(col, r)); q.rotation.z = -Math.PI / 2; q.castShadow = q.receiveShadow = true; q.material.color0 = col; g.add(q); this.parti.push({ m: q, chi }); };
    giro([0, 0], [0, v.d1 / 2], [], 0x9aa3a7); giro([0, v.d1 / 2], [x1, v.d1 / 2], ['d1']); giro([x1, v.d1 / 2], [x1, v.D / 2], ['b'], 0xa3acb0); giro([x1, v.D / 2], [x2, v.D / 2], ['D']); giro([x2, v.D / 2], [x2, v.d2 / 2], ['b'], 0xa3acb0); giro([x2, v.d2 / 2], [L, v.d2 / 2], ['d2']); giro([L, v.d2 / 2], [L, v.f / 2], ['h'], 0xa3acb0); giro([L, v.f / 2], [L - v.h, v.f / 2], ['f'], 0x8a9296); giro([L - v.h, v.f / 2], [L - v.h, 0], ['h'], 0x8a9296);
    // prisma e staffa sotto il diametro a sinistra
    const r = v.d1 / 2, apice = -r * Math.SQRT2, cima = -r * .3, w = cima - apice, s = new THREE.Shape(), M = 20, base = -58; [[-M, base], [M, base], [M, cima], [w, cima], [0, apice], [-w, cima], [-M, cima]].forEach(([a, b], n) => n ? s.lineTo(a * K, b * K) : s.moveTo(a * K, b * K)); const o = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 22 * K, bevelEnabled: false }), mat.ghisa); o.rotation.y = Math.PI / 2; o.position.set(this.x0 + 2 * K, ASSE, 0); o.castShadow = o.receiveShadow = true; this.sup.add(o);
    const cx = this.x0 + 13 * K; for (const z of [-17, 17]) scatola(this.sup, mat.zinco, 12 * K, (r + 4 - cima) * K, 4 * K, cx, ASSE + (cima + r + 4) / 2 * K, z * K, 0); scatola(this.sup, mat.zinco, 12 * K, 4 * K, 30 * K, cx, ASSE + (r + 2) * K, 0, 0); cilindro(this.sup, mat.scuro, 4 * K, 7 * K, cx, ASSE + (r + 7.5) * K, 0);
  }
  accendi(k, vetro) { for (const p of this.parti) { const si = p.chi.includes(k), m = p.m.material; m.color.set(si ? VERDE : m.color0); m.emissive?.copy(si ? VERDE : new THREE.Color(0)); m.emissiveIntensity = si ? .22 : 0; const t = vetro && !si && ['d2', 'D', 'b'].some(z => p.chi.includes(z)); m.transparent = !!t; m.opacity = t ? .2 : 1; m.depthWrite = !t; p.m.castShadow = !t; m.needsUpdate = true; } }
  posto(k) { const i = this.i, v = i.v, x2 = i.l1 + v.b; return this.x0 + ({ d1: i.l1 - 13, D: i.l1 + v.b / 2, b: i.l1 + v.b / 2, d2: x2 + v.l2 / 2, f: v.L - 4, h: v.L }[k] || 0) * K; }     // ascissa della misura
  truciolo(k) { this.truc.visible = !!k; if (!k) return; const v = this.i.v, x = this.posto(k), r = k === 'b' ? v.D / 2 : (v[k] || 0) / 2; this.truc.position.set(k === 'f' || k === 'h' ? x + (k === 'f' ? 4 * K : 0) + .003 : x, ASSE + (k === 'f' ? v.f / 2 + 1 : k === 'h' ? -v.d2 / 2 + 1.5 : r + 1.9) * K, 0); }
  // str: strumento, k: quota, x: apertura in mm, th: gradi, via: true se è sollevato per lo zero
  strumento(str, k, x, th = 0, via = false) {
    const cal = ['grandi', 'piccoli', 'asta'].includes(str); this.cal.visible = cal; this.mic.visible = str === 'mic'; if (!str) return; const v = this.i.v, y0 = ASSE, g = cal ? this.cal : this.mic, q = this.posto(k), B = (X, Y) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, X.clone().cross(Y))), gradi = new THREE.Quaternion().setFromAxisAngle(V(0, 1), th * Math.PI / 180);
    if (cal) { this.cors.position.x = x * K; this.asta.position.x = (149 - 80 + x) * K; }
    if (str === 'mic') { this.vite.position.x = x * K; this.tam.rotation.x = -x / .5 * Math.PI * 2; this.micI.position.set(-x / 2 * K, 0, 0); g.quaternion.copy(B(V(0, 0, -1), V(0, 1))); g.position.set(q, y0 + (via ? .22 : 0), 0); }
    else if (str === 'grandi') { const lung = k === 'b', giu = lung ? Math.max(v.d1, v.d2) / 2 + 1.5 : -4; this.calI.position.set(-x / 2 * K, 40 * K, 0); g.quaternion.copy(gradi).multiply(B(lung ? V(1, 0) : V(0, 0, -1), V(0, 1))); g.position.set(q, y0 + giu * K, 0); }
    else if (str === 'piccoli') { this.calI.position.set(-x / 2 * K, -30 * K, 0); g.quaternion.copy(gradi).multiply(B(V(0, 0, -1), V(-1, 0))); g.position.set(q, y0, 0); }
    else { this.calI.position.set(-149 * K, 0, 0); g.quaternion.copy(B(V(-1, 0), V(0, 1))); g.position.set(q, y0 + (v.f / 2 - 4 - 5.5) * K, 0); }
    g.updateWorldMatrix(true, true);
  }
  manico(str) { return str === 'mic' ? this.friz.getWorldPosition(V(0, 0)) : this.cors.localToWorld(V(24 * K, 8 * K, 6 * K)); }
}
