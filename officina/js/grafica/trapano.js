// Trapano a colonna. La punta scende sull'origine; TAV è il piano della tavola. 1 mm = K unità.
import { THREE, mat, scatola, cilindro, vuota } from './utili.js';
import { K } from './stanza.js';
export const TAV = .7;
export class Trapano {
  constructor(s) {
    const g = this.g = new THREE.Group(); s.add(g); scatola(g, mat.telaio, .9, .12, .9, 0, -.5, -.25, .02); cilindro(g, mat.zinco, .06, 2.5, 0, .7, -.62); scatola(g, mat.ghisa, .95, .07, .72, 0, TAV - .035, -.02, .01); scatola(g, mat.ghisa, .2, .12, .3, 0, TAV - .12, -.5, .01); for (const x of [-.28, .28]) scatola(g, mat.scuro, .03, .004, .5, x, TAV + .001, 0, 0);
    scatola(g, mat.telaio, .36, .5, .8, 0, TAV + 1.02, -.42, .04); cilindro(g, mat.scuro, .09, .12, 0, TAV + .74, 0); this.canna = new THREE.Group(); g.add(this.canna); cilindro(this.canna, mat.acciaio, .05, .34, 0, .24, 0); this.gira = new THREE.Group(); this.canna.add(this.gira); cilindro(this.gira, mat.zinco, .055, .09, 0, .045, 0, 'y', .045); this.ut = new THREE.Group(); this.gira.add(this.ut);
    this.chiave = new THREE.Group(); this.canna.add(this.chiave); cilindro(this.chiave, mat.acciaio, .008, .13, .1, .03, 0, 'x'); cilindro(this.chiave, mat.scuro, .006, .1, .16, .03, 0, 'z'); this.leva = new THREE.Group(); this.leva.position.set(.2, TAV + .95, -.2); g.add(this.leva); for (let i = 0; i < 3; i++) { const h = new THREE.Group(); h.rotation.x = i * Math.PI * 2 / 3; this.leva.add(h); cilindro(h, mat.acciaio, .008, .26, .03, .13, 0); const p = new THREE.Mesh(new THREE.SphereGeometry(.024, 14, 10), mat.scuro); p.position.set(.03, .27, 0); h.add(p); }
    const v = new THREE.MeshStandardMaterial({ color: 0xbfe3ea, transparent: true, opacity: .2, depthWrite: false, side: THREE.DoubleSide }); this.riparo = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .2, 32, 1, true, -1.7, 3.4), v); g.add(this.riparo);
    this.morsa = new THREE.Group(); g.add(this.morsa); this.gan = [-1, 1].map(() => scatola(this.morsa, mat.scuro, .05, .1, .26, 0, TAV + .06, 0, .004)); this.fondo = scatola(this.morsa, mat.telaio, .5, .03, .24, 0, TAV + .015, 0, .004); this.staffe = new THREE.Group(); g.add(this.staffe);
  }
  // punta di diametro d (mm), lunga l; y: quota della punta nella scena
  punta(d, y, m, l = 90) { const k = d + '/' + l; if (this.cosa !== k) { this.cosa = k; vuota(this.ut); if (d) { const r = d / 2 * K, c = r * .58; cilindro(this.ut, mat.zinco, r, l * K - c, 0, -l * K / 2 + c / 2, 0, 'y', r, 20); cilindro(this.ut, mat.scuro, .0002, c, 0, -l * K + c / 2, 0, 'y', r, 20); for (let j = 0; j < l / 7; j++) { const o = scatola(this.ut, mat.scuro, r * 1.99, .006, r * .35, 0, -l * K + c + .01 + j * 7 * K * .62, 0, 0); o.rotation.y = j * .75; } } } this.canna.position.y = y + (d ? l * K : 90 * K); this.chiave.visible = !!m.chiave; this.riparo.position.set(0, y + (m.riparo ? .16 : .55) + 0, 0); this.riparo.position.y = m.riparo ? Math.max(TAV + .3, this.canna.position.y - .1) : TAV + .78; }
}
