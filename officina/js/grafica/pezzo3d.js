// Il pezzo: superfici, spigoli e lavorazioni evidenziate. 1 mm = K unità della scena.
import { THREE } from './utili.js';
import { celle } from '../fisica/solido.js';
export const K = .005;
const GREZZO = new THREE.Color(0x5f7078), LAVORATO = new THREE.Color(0xd3d9da), ACCESO = new THREE.Color(0x3fc4a8), ROSSO = new THREE.Color(0xd85a48), fuori = [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]];
export class Pezzo3d {
  constructor() {
    this.g = new THREE.Group(); this.c = new THREE.Group(); this.g.add(this.c); this.m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .35, roughness: .5 })); this.m.castShadow = this.m.receiveShadow = true;
    this.l = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x14181a })); this.c.add(this.m, this.l); this.firma = '';
  }
  // accese: scatole da colorare; colore 1 verde, 2 rosso
  costruisci(dim, tagli, accese = []) {
    const f = JSON.stringify([dim, tagli, accese]); if (f === this.firma) return; this.firma = f; this.dim = dim; const C = celle({ dim, tagli }), P = [], N = [], Q = [], E = [], q = [0, 0, 0], c = new THREE.Color();
    for (q[0] = 0; q[0] < C.n[0]; q[0]++) for (q[1] = 0; q[1] < C.n[1]; q[1]++) for (q[2] = 0; q[2] < C.n[2]; q[2]++) { if (!C.ha(...q)) continue; for (const [a, s] of fuori) {
      const v = [...q]; v[a] += s; if (C.ha(...v)) continue; const x = C.g[a][q[a] + (s > 0 ? 1 : 0)], b = (a + 1) % 3, d = (a + 2) % 3, bordo = x < 1e-6 || x > dim[a] - 1e-6, B = [C.g[b][q[b]], C.g[b][q[b] + 1]], D = [C.g[d][q[d]], C.g[d][q[d] + 1]]; c.copy(bordo ? GREZZO : LAVORATO);
      const m = []; m[b] = (B[0] + B[1]) / 2; m[d] = (D[0] + D[1]) / 2; for (const z of accese) { const u = z.b; if ((Math.abs(x - u[a][0]) < 1e-6 || Math.abs(x - u[a][1]) < 1e-6) && !bordo && m[b] > u[b][0] && m[b] < u[b][1] && m[d] > u[d][0] && m[d] < u[d][1]) c.copy(z.c === 2 ? ROSSO : ACCESO); }
      const p = (i, j) => { const o = []; o[a] = x; o[b] = B[i]; o[d] = D[j]; return o; }, V = [p(0, 0), p(1, 0), p(1, 1), p(0, 1)], ord = s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]; for (const i of ord) { P.push(...V[i].map((w, k) => (w - dim[k] / 2) * K)); N.push(a === 0 ? s : 0, a === 1 ? s : 0, a === 2 ? s : 0); Q.push(c.r, c.g, c.b); } } }
    for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, d = (a + 2) % 3; for (let i = 0; i < C.n[a]; i++) for (let j = 0; j <= C.n[b]; j++) for (let k = 0; k <= C.n[d]; k++) { const h = (x, y) => { const o = []; o[a] = i; o[b] = j + x; o[d] = k + y; return C.ha(...o) ? 1 : 0; }, v = [h(-1, -1), h(-1, 0), h(0, -1), h(0, 0)], n = v[0] + v[1] + v[2] + v[3]; if (n === 1 || n === 3 || (n === 2 && v[0] === v[3])) for (const e of [0, 1]) { const o = []; o[a] = C.g[a][i + e]; o[b] = C.g[b][j]; o[d] = C.g[d][k]; E.push(...o.map((w, z) => (w - dim[z] / 2) * K * 1.0008)); } } }
    const set = (o, n, v) => o.setAttribute(n, new THREE.Float32BufferAttribute(v, 3)); this.m.geometry.dispose(); this.m.geometry = new THREE.BufferGeometry(); set(this.m.geometry, 'position', P); set(this.m.geometry, 'normal', N); set(this.m.geometry, 'color', Q); this.l.geometry.dispose(); this.l.geometry = new THREE.BufferGeometry(); set(this.l.geometry, 'position', E);
  }
  static giro(R) { const m = new THREE.Matrix4(), e = m.elements; e.fill(0); e[15] = 1; R.forEach(([a, s], r) => { e[a * 4 + r] = s; }); return new THREE.Quaternion().setFromRotationMatrix(m); }
  gira(q) { this.c.quaternion.copy(q); }
  punto(v) { this.g.updateWorldMatrix(true, true); return this.c.localToWorld(new THREE.Vector3(...v.map((w, k) => (w - this.dim[k] / 2) * K))); }   // coordinate del pezzo → scena
}
