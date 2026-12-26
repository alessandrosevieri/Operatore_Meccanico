// Il risultato di una verifica torna a chi l'ha creata. Il pannello è il modulo comune di tutte le app di scuola: si importa dal suo indirizzo, non si copia qui.
const MODULO = 'https://alessandrosevieri.github.io/consegna.js';
let m = null, corsa = null, giro = 0;
// Un modulo che non si è caricato resta segnato come rotto nel browser: per riprovare serve un indirizzo un po' diverso.
export const carica = () => m ? Promise.resolve(m) : corsa ||= import(MODULO + (giro ? '?riprova=' + giro : '')).then(x => m = x, () => { giro++; return null; }).finally(() => { corsa = null; });
// Le consegne rimaste senza rete ripartono da sole quando il modulo si carica
export const ferme = () => { try { return JSON.parse(localStorage.getItem('docente.inattesa'))?.length > 0; } catch { return false; } };
export function riparti() { if (ferme()) carica(); }
// Un contenitore solo per tutta la pagina: il pannello si crea una volta e conserva quello che lo studente ha scritto
export function contenitore(risultato) {
  const d = document.createElement('div'); d.id = 'consegna'; let fatto = false;
  for (const e of ['click', 'pointerdown', 'keydown', 'keyup', 'input', 'change', 'submit']) d.addEventListener(e, x => x.stopPropagation());   // quello che si scrive qui non muove la macchina
  const prova = async () => {
    if (fatto) return; d.innerHTML = '<p class="tenue" role="status">Preparo la consegna…</p>'; const x = await carica(); if (fatto) return;
    if (x) { fatto = true; d.innerHTML = ''; x.mostra(d, risultato()); return; }
    d.innerHTML = '<div class="resp" role="status"><b>La consegna non si è caricata.</b> Il punteggio è salvo e resta qui anche se ricarichi. Controlla la rete e riprova.</div><button class="primario" type="button">Riprova</button>'; d.querySelector('button').onclick = prova;
  };
  addEventListener('online', prova); prova(); return d;
}
