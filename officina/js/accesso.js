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
  { id: 'rilievo-pezzo', titolo: 'Dal pezzo al disegno', sotto: 'Il disegno si è perso: misura il pezzo e rifallo.', temi: 'Rilievo, tre viste, linee nascoste, scala, quote', url: 'officina/rilievo-pezzo.html', guidate: 'lezioni.html?m=rilievo-pezzo' },
  { id: 'cono-tornio', titolo: 'Il cono al tornio', sotto: 'Calcola l’inclinazione, gira il carrino e tornisci il cono.', temi: 'Conicità, inclinazione, tangente, goniometro', url: 'officina/cono-tornio.html', guidate: 'lezioni.html?m=cono-tornio' },
  { id: 'esagono-divisore', titolo: 'L’esagono con il divisore', sotto: 'Calcola i giri della manovella e fresa facce tutte uguali.', temi: 'Divisore, frazioni di giro, misura di chiave, angoli', url: 'officina/esagono-divisore.html', guidate: 'lezioni.html?m=esagono-divisore' },
  { id: 'lamiera-piegata', titolo: 'La lamiera da piegare', sotto: 'Calcola lo sviluppo, taglia la lamiera e piegala.', temi: 'Fibra neutra, sviluppo, ritorno elastico, pressa piegatrice', url: 'officina/lamiera-piegata.html', guidate: 'lezioni.html?m=lamiera-piegata' },
  { id: 'cordone-angolo', titolo: 'Il cordone d’angolo', sotto: 'Leggi il simbolo, regola l’impianto e salda il giunto.', temi: 'Saldatura MAG, simboli, altezza di gola, difetti', url: 'officina/cordone-angolo.html', guidate: 'lezioni.html?m=cordone-angolo' },
  { id: 'albero-oscillante', titolo: 'L’albero che oscilla', sotto: 'Misura la piega con il comparatore e raddrizza l’albero.', temi: 'Tolleranze geometriche, comparatore, oscillazione, eccentricità', url: 'officina/albero-oscillante.html', guidate: 'lezioni.html?m=albero-oscillante' },
  { id: 'ciclo-lavoro', titolo: 'Dal disegno al ciclo', sotto: 'Metti in ordine le fasi, calcola i tempi e fai il pezzo.', temi: 'Ciclo di lavorazione, giri, passate, tempi, lotto', url: 'officina/ciclo-lavoro.html', guidate: 'lezioni.html?m=ciclo-lavoro' },
  { id: 'vite-tornio', titolo: 'La vite al tornio', sotto: 'Leggi la sigla, calcola la profondità e filetta in più passate.', temi: 'Filettatura esterna, passo, principi, anelli', url: 'officina/vite-tornio.html', guidate: 'lezioni.html?m=vite-tornio' },
  { id: 'flangia-forata', titolo: 'I fori sulla flangia', sotto: 'Trova X e Y di ogni foro e fora la flangia.', temi: 'Coordinate, angoli, seno e coseno, visualizzatore', url: 'officina/flangia-forata.html', guidate: 'lezioni.html?m=flangia-forata' },
  { id: 'cnc-tornio', titolo: 'Il programma del tornio', sotto: 'Scrivi il programma riga per riga, provalo e fallo eseguire.', temi: 'Linguaggio ISO, G00 e G01, coordinate, prova grafica', url: 'officina/cnc-tornio.html', guidate: 'lezioni.html?m=cnc-tornio' },
  { id: 'zero-pezzo', titolo: 'Lo zero del pezzo', sotto: 'Di’ alla fresatrice CNC dove si trova il pezzo, poi fora.', temi: 'Zero macchina, zero pezzo, G54, tastatore, blocchetto', url: 'officina/zero-pezzo.html', guidate: 'lezioni.html?m=zero-pezzo' },
  { id: 'rettifica-piana', titolo: 'La piastra rettificata', sotto: 'Porta una piastra a misura, un centesimo alla volta.', temi: 'Rettifica, millesimi, velocità della mola, passate a zero', url: 'officina/rettifica-piana.html', guidate: 'lezioni.html?m=rettifica-piana' },
  { id: 'gruppo-montato', titolo: 'Il gruppo da montare', sotto: 'Scegli il rasamento, scalda il cuscinetto e monta il gruppo.', temi: 'Disegno d’insieme, catena di quote, dilatazione, cuscinetti', url: 'officina/gruppo-montato.html', guidate: 'lezioni.html?m=gruppo-montato' },
  { id: 'carta-controllo', titolo: 'Il controllo della serie', sotto: 'Segui otto ore di produzione e correggi prima che i pezzi siano sbagliati.', temi: 'Campione, media, carta di controllo, correttore', url: 'officina/carta-controllo.html', guidate: 'lezioni.html?m=carta-controllo' }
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
