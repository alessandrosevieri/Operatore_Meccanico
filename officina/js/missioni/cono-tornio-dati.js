// DATI E TESTI DELLA MISSIONE «IL CONO AL TORNIO». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, passataMax: 1.5, tolD: .1, tolA: .2, materiali: ['C45', 'S355JR', '42CrMo4'], nomi: ['Perno conico', 'Codolo', 'Punta fissa', 'Albero per puleggia'] };      // passataMax: mm sul raggio, tolA: gradi. Valori tipici
export const VARIANTE = ['Quote del cono', 'Due diametri', 'Conicità, un diametro da calcolare: più difficile'];
export const SCOPO = { breve: 'Scopo: ricavare l’inclinazione dal disegno e tornire un cono.', saprai: ['leggere le quote di un cono e la conicità;', 'passare dai diametri al raggio;', 'calcolare l’inclinazione del carrino;', 'tornire il cono in più passate;', 'controllare l’angolo con il goniometro.'], argomenti: 'Conicità, inclinazione, tangente di un angolo, carrino superiore del tornio, goniometro.', prima: 'Diametri e raggi, uso della calcolatrice scientifica.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Cono buono', d: 'Diametro e inclinazione sono nei limiti: il cono appoggia su tutta la sua lunghezza.' }, riprendere: { t: 'Cono da riprendere', d: 'C’è ancora materiale da togliere: si può rimettere in macchina.' }, scarto: { t: 'Cono da scartare', d: 'È stato tolto troppo materiale. Non si può rimettere.' } },
  aiuti: {
    inizio: ['Un cono si blocca da solo nella sua sede.', 'Funziona solo se i due coni hanno la stessa inclinazione.', 'Guarda quanta parte del cono tocca la sede.'],
    leggi: ['Il cono ha due diametri e una lunghezza.', 'La lunghezza del cono non è quella di tutto il pezzo.', 'Conicità 1:10 vuol dire 1 mm di diametro ogni 10 mm di lunghezza.'],
    calcola: ['L’utensile lavora da un lato solo: usa la differenza sul raggio.', 'La tangente è il lato che sale diviso il lato lungo.', 'La calcolatrice deve essere in gradi, non in radianti.'],
    lavora: ['Prima gira il carrino e bloccalo. Poi sfiora la punta del pezzo.', 'Lo spostamento parte dalla punta: lì si toglie più materiale.', 'Non cambiare l’inclinazione fra una passata e l’altra.'],
    controlla: ['Diametro in punta troppo grande: manca una passata.', 'Inclinazione troppo grande: il cono è corto e c’è ancora materiale.', 'Inclinazione troppo piccola: è stato tolto materiale dove doveva restare.']
  }
};
export const SCHEDE = [
  { t: 'Conicità', d: 'Dice di quanto cala il diametro per ogni millimetro di lunghezza. 1:10 vuol dire 1 mm ogni 10 mm.', f: '(D − d) / L = 1 / k' },
  { t: 'Inclinazione', d: 'È l’angolo fra l’asse e un lato del cono. È metà dell’angolo intero. Il carrino si gira di questo angolo.', f: 'tan α = (D − d) / (2 · L)' },
  { t: 'Il carrino superiore', d: 'È la piccola slitta che porta l’utensile. Si gira sulla sua base graduata e si blocca. Durante il taglio avanza lei, non il carro.', f: '' },
  { t: 'Perché si usano i coni', d: 'Un cono centra i pezzi e li blocca senza viti. Codoli delle punte e contropunte sono conici.', f: '' },
  { t: 'Controllo', d: 'L’angolo si misura con il goniometro. In produzione si usa un calibro a cono: si segna una riga di colore e si guarda dove si cancella.', f: '' },
  { t: 'Le norme', d: 'Quote e conicità: UNI EN ISO 3040. Serie di conicità: ISO 1119. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Giri e avanzamento sono già impostati. Il carrino qui ha una corsa sempre sufficiente. Gli scarti di misura sono simulati. Non sostituisce l’addestramento con il docente.', f: '' }
];
