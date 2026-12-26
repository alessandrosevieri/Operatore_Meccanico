// Quali lezioni vedono gli studenti: tutte, oppure solo quelle scritte nel link con cui sono entrati.
export const LEZIONI = [
  { id: 'tre-viste', titolo: 'Il blocco in tre viste', sotto: 'Leggi il disegno, metti il pezzo in morsa e fresalo.', temi: 'Proiezioni ortogonali, linee, quote, fresatura', url: 'officina/tre-viste.html', guidate: 'lezioni.html?m=tre-viste' },
  { id: 'misura-perno', titolo: 'Il perno da misurare', sotto: 'Trova le quote, misura il perno e decidi se va bene.', temi: 'Calibro, micrometro, scostamenti, tolleranze generali', url: 'officina/misura-perno.html', guidate: 'lezioni.html?m=misura-perno' },
  { id: 'boccola-sezione', titolo: 'La boccola in sezione', sotto: 'Taglia il pezzo per vederlo dentro, poi allarga il foro al tornio.', temi: 'Sezioni, tratteggio, quote interne, barenatura', url: 'officina/boccola-sezione.html', guidate: 'lezioni.html?m=boccola-sezione' },
  { id: 'piastra-forata', titolo: 'La piastra da tracciare e forare', sotto: 'Trova i centri dei fori, tracciali e fora la piastra.', temi: 'Quotatura, riferimenti, simmetria, tracciatura, foratura', url: 'officina/piastra-forata.html', guidate: 'lezioni.html?m=piastra-forata' },
  { id: 'foro-filettato', titolo: 'Il foro filettato', sotto: 'Leggi la sigla, prepara il foro e filettalo a mano.', temi: 'Filettature metriche, passo, preforo, maschiatura', url: 'officina/foro-filettato.html', guidate: 'lezioni.html?m=foro-filettato' },
  { id: 'accoppiamento', titolo: 'L’albero e il suo foro', sotto: 'Scegli l’albero giusto con i calibri e montalo.', temi: 'Tolleranze ISO, gioco, interferenza, passa e non passa', url: 'officina/accoppiamento.html', guidate: 'lezioni.html?m=accoppiamento' },
  { id: 'superficie-finita', titolo: 'La superficie finita', sotto: 'Scegli giri e avanzamento per avere la rugosità del disegno.', temi: 'Rugosità Ra, velocità di taglio, avanzamento, rugosimetro', url: 'officina/superficie-finita.html', guidate: 'lezioni.html?m=superficie-finita' },
  { id: 'materiale-giusto', titolo: 'Il materiale giusto', sotto: 'Quattro barre senza sigla: trova quella del disegno.', temi: 'Sigle dei materiali, densità, massa, durezza', url: 'officina/materiale-giusto.html', guidate: 'lezioni.html?m=materiale-giusto' },
  { id: 'barra-taglio', titolo: 'La barra da tagliare a misura', sotto: 'Calcola la lunghezza dello spezzone e taglialo alla segatrice.', temi: 'Unità di misura, equivalenze, sovrametallo, taglio', url: 'officina/barra-taglio.html', guidate: 'lezioni.html?m=barra-taglio' },
  { id: 'rilievo-pezzo', titolo: 'Dal pezzo al disegno', sotto: 'Il disegno si è perso: misura il pezzo e rifallo.', temi: 'Rilievo, tre viste, linee nascoste, scala, quote', url: 'officina/rilievo-pezzo.html', guidate: 'lezioni.html?m=rilievo-pezzo' }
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
