// DATI E TESTI DELLA MISSIONE «L'ALBERO E IL SUO FORO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, campi: [[6, 10], [10, 18], [18, 30], [30, 50]],                                   // oltre, fino a (mm)
  // Scostamenti in micrometri, UNI EN ISO 286-2: [superiore, inferiore] per ogni campo
  H7: [[15, 0], [18, 0], [21, 0], [25, 0]],
  alberi: { f7: [[-13, -28], [-16, -34], [-20, -41], [-25, -50]], g6: [[-5, -14], [-6, -17], [-7, -20], [-9, -25]], h6: [[0, -9], [0, -11], [0, -13], [0, -16]], k6: [[10, 1], [12, 1], [15, 2], [18, 2]], p6: [[24, 15], [29, 18], [35, 22], [42, 26]] },
  diametri: [[8, 10], [12, 16, 18], [20, 25, 28, 30], [35, 40, 45]], nomi: ['Puleggia e albero', 'Boccola e perno', 'Ruota e perno', 'Leva e perno'], materiali: ['C45', 'C45 / GJL-250', '42CrMo4']
};
export const VARIANTE = ['Tipo di accoppiamento', 'Con gioco', 'Incerto o con interferenza: più difficile'];
export const SCOPO = { breve: 'Scopo: capire una sigla come H7/g6, scegliere l’albero giusto e montarlo.', saprai: ['distinguere la sigla del foro da quella dell’albero;', 'trovare gli scostamenti in tabella;', 'calcolare gioco e interferenza;', 'usare calibri passa e non passa;', 'scegliere se montare a mano o con la pressa.'], argomenti: 'Tolleranze ISO, sistema foro base, gioco e interferenza, calibri a tampone e a forcella.', prima: 'Scostamenti, limiti, numeri con il segno.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Accoppiamento buono', d: 'Foro e albero sono nei limiti e si montano come vuole il disegno.' }, riprendere: { t: 'Albero da riprendere', d: 'L’albero è troppo grosso: va ripassato in macchina. Intanto montane un altro.' }, scarto: { t: 'Albero da scartare', d: 'L’albero è troppo sottile: non si può aggiungere materiale.' } },
  aiuti: {
    inizio: ['I due alberi sembrano uguali: cambiano di pochi centesimi.', 'Se l’albero è più grosso del foro, a mano non entra.', 'Non forzare: guarda dove si ferma.'],
    leggi: ['La lettera maiuscola è del foro, la minuscola dell’albero.', 'La riga della tabella si sceglie con il diametro nominale.', 'H vuol dire che il foro parte da zero.'],
    calcola: ['Gioco massimo: foro più grande con albero più piccolo.', 'Gioco minimo: foro più piccolo con albero più grande.', 'Un gioco negativo è un’interferenza.'],
    lavora: ['Il lato passa deve passare. Il lato non passa deve fermarsi.', 'Se si ferma anche il passa, l’albero è troppo grosso.', 'Con interferenza a mano non entra: serve la pressa.'],
    controlla: ['Il gioco è la differenza fra foro e albero.', 'Albero troppo grosso: si può ripassare.', 'Albero troppo sottile: si scarta.']
  }
};
export const SCHEDE = [
  { t: 'La sigla', d: 'Ø25 H7/g6: 25 è il diametro nominale, H7 il campo del foro, g6 quello dell’albero. La lettera dà la posizione, il numero la larghezza.', f: '' },
  { t: 'Sistema foro base', d: 'Il foro ha sempre lettera H: parte dal nominale e può solo essere più grande. Si cambia l’albero per avere gioco o interferenza.', f: 'EI = 0' },
  { t: 'Gioco e interferenza', d: 'Se il gioco minimo è positivo, c’è sempre gioco. Se il massimo è negativo, c’è sempre interferenza. Negli altri casi è incerto.', f: 'Gmax = ES − ei     Gmin = EI − es' },
  { t: 'Il micrometro (µm)', d: 'Un micrometro è un millesimo di millimetro.', f: '1 µm = 0,001 mm' },
  { t: 'Calibri passa e non passa', d: 'Tampone per il foro, forcella per l’albero. Il lato passa controlla che ci sia posto, il non passa che non ce ne sia troppo. Entrano con il loro peso, senza spingere.', f: '' },
  { t: 'Usi tipici', d: 'g6: scorre bene. h6: si infila a mano. k6: preciso, con mazzuola o pressa leggera. p6: fisso, con la pressa. Sono indicazioni generali.', f: '' },
  { t: 'Montare con la pressa', d: 'Pezzi puliti e oliati, albero dritto, mani lontane. Se lo sforzo sale subito, ci si ferma: è storto.', f: '' },
  { t: 'Le norme', d: 'Tolleranze e accoppiamenti: UNI EN ISO 286-1 e 286-2. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il foro è già buono. Gli alberi sono quattro e solo uno è giusto. Lo sforzo della pressa è indicativo. Rugosità ed errori di forma non contano. Non sostituisce l’addestramento con il docente.', f: '' }
];
