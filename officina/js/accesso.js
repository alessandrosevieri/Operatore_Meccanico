// Quali lezioni vedono gli studenti: tutte, oppure solo quelle scritte nel link con cui sono entrati.
export const LEZIONI = [
  { id: 'tre-viste', titolo: 'Il blocco in tre viste', sotto: 'Leggi il disegno, metti il pezzo in morsa e fresalo.', temi: 'Proiezioni ortogonali, linee, quote, fresatura', url: 'officina/tre-viste.html', guidate: 'lezioni.html' },
  { id: 'misura-perno', titolo: 'Il perno da misurare', sotto: 'Trova le quote, misura il perno e decidi se va bene.', temi: 'Calibro, micrometro, scostamenti, tolleranze generali', url: 'officina/misura-perno.html' }
];
const Q = new URLSearchParams(location.search), noto = id => LEZIONI.some(l => l.id === id);
// La scelta del docente viaggia nel link: «a.b_20270120» = la lezione a subito, la b dal 20 gennaio 2027.
export const oggi = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
export const scrivi = v => v.map(x => x.dal ? x.id + '_' + x.dal : x.id).join('.');
export const leggi = t => String(t || '').split('.').map(x => { const [id, dal] = x.split('_'); return { id, dal: /^\d{8}$/.test(dal || '') ? +dal : 0 }; }).filter(x => noto(x.id));
export const aperte = t => leggi(t).filter(x => x.dal <= oggi()).map(x => x.id);
// Testo della scelta: vale solo per l'indirizzo aperto adesso. Senza link non c'è nessuna scelta e si vede tutto.
export const scelta = () => Q.has('lezioni') ? scrivi(leggi(Q.get('lezioni'))) : null;
export const coda = () => scelta() === null ? '' : '?lezioni=' + scelta();                        // tiene la scelta passando da una pagina all'altra
export const visibili = () => scelta() === null ? LEZIONI.map(l => l.id) : aperte(scelta());      // una lezione aggiunta a LEZIONI compare da sola
// Una missione si apre se è fra quelle visibili, oppure da un link del docente o di una sfida.
export async function consenti(id) {
  if (Q.has('incarico') || Q.has('sfida') || Q.has('lezione') || Q.has('docente')) return true; if (visibili().includes(id)) return true;
  document.body.innerHTML = `<main style="max-width:460px;margin:18vh auto;padding:0 20px"><h1 style="font-size:23px;margin:0 0 8px">Questa lezione non è ancora aperta</h1><p style="color:#b3babc">Usa l’ultimo link che hai ricevuto.</p><p><a style="color:#f29a2e" href="../${coda()}">Vai alle lezioni aperte</a></p></main>`; return false;
}
