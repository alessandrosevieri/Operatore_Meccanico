// Fresatrice verticale: testa con mandrino, tavola e morsa. 1 mm = k unità, k si sceglie nella missione.
import { THREE, mat, scatola, cilindro } from './utili.js';
export class Fresa {
  constructor(s, y) {
    const g = this.g = new THREE.Group(); s.add(g); this.tav = new THREE.Group(); g.add(this.tav); scatola(this.tav, mat.ghisa, 1.3, .05, .62, 0, y - .025, 0, .006); const t = this.testa = new THREE.Group(); g.add(t); scatola(t, mat.telaio, .3, .42, .36, 0, .7, -.1, .03); cilindro(t, mat.zinco, .05, .16, 0, .42, 0); this.gira = new THREE.Group(); t.add(this.gira); cilindro(this.gira, mat.scuro, .034, .09, 0, .31, 0); this.punta = new THREE.Group(); this.gira.add(this.punta); cilindro(this.punta, mat.acciaio, .016, .26, 0, .152, 0); cilindro(this.punta, mat.acciaio, .0005, .022, 0, .011, 0, 'y', .016);
    this.tast = new THREE.Group(); this.gira.add(this.tast); cilindro(this.tast, mat.zinco, .024, .13, 0, .22, 0); cilindro(this.tast, mat.acciaio, .008, .13, 0, .1, 0); this.sfera = new THREE.Mesh(new THREE.SphereGeometry(.02, 20, 14), new THREE.MeshStandardMaterial({ color: 0xc8ced1, metalness: .8, roughness: .25 })); this.sfera.position.y = .02; this.tast.add(this.sfera); this.luce = new THREE.MeshBasicMaterial({ color: 0x39444a }); cilindro(this.tast, this.luce, .0255, .016, 0, .2, 0);
    this.rip = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .18, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xe8c65a, transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false })); t.add(this.rip);
  }
  // morsa: ganasce davanti e dietro al pezzo, mezza larghezza b, lunghe L, alte h (unità di scena)
  morsa(b, L, h, y) { if (this.m) this.tav.remove(this.m); const m = this.m = new THREE.Group(); this.tav.add(m); scatola(m, mat.telaio, L, .03, b * 2 + .24, 0, y + .015, 0, .004); for (const z of [-1, 1]) scatola(m, mat.scuro, L, h, .07, 0, y + .03 + h / 2, z * (b + .035), .004); }
  tastatore(si, acceso) { this.tast.visible = si; this.punta.visible = !si; this.luce.color.set(acceso ? 0x5dffc8 : 0x39444a); }
}
