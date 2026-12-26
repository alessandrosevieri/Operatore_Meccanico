// DATI E TESTI DELLA MISSIONE «DAL DISEGNO AL CICLO». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, sovra: 1, faccia: 1, passataMax: 1.5, f: .2, smusso: 2, gola: [3, 1.5],                                        // sovra: mm sul diametro. faccia: mm da spianare su ogni faccia. f: mm/giro. Valori tipici
  tempi: { taglio: 1.5, spiana: 2, centro: .5, finisce: 1, gola: .8, smussa: .3 },                                                                // minuti, con prese e spostamenti
  giri: [315, 400, 500, 630, 800, 1000, 1250, 1600], materiali: [['C45', 90], ['S235JR', 110], ['42CrMo4', 70]], nomi: ['Perno di guida', 'Perno con gradino', 'Alberino', 'Distanziale'] };
export const VARIANTE = ['Quantità', 'Pezzi in un’ora', 'Lotto con preparazione della macchina: più difficile'];
export const SCOPO = { breve: 'Scopo: mettere in ordine le fasi, calcolare i tempi e fare il pezzo.', saprai: ['ricavare le fasi dal disegno;', 'metterle nell’ordine giusto e dire perché;', 'scegliere l’utensile di ogni fase;', 'calcolare giri, passate e tempi;', 'stimare quanti pezzi escono in un’ora.'], argomenti: 'Ciclo di lavorazione, sovrametallo, velocità di taglio, passate, tempo macchina, lotto.', prima: 'Quote e tolleranze, giri al minuto.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Tutte le fasi sono fatte e le misure sono nei limiti.' }, riprendere: { t: 'Pezzo da riprendere', d: 'C’è ancora materiale da togliere: si ripete una fase.' }, scarto: { t: 'Pezzo da scartare', d: 'Manca materiale. Nessuna fase può rimetterlo.' } },
  aiuti: {
    inizio: ['Guarda che fine fa lo smusso.', 'Ogni fase può rovinare quella prima.', 'L’ordine si decide prima di accendere la macchina.'],
    leggi: ['La quota con la tolleranza è quella da finire.', 'Per ogni fase chiediti: che cosa deve esserci già?', 'Le lavorazioni delicate si fanno per ultime.'],
    calcola: ['I giri si calcolano sul diametro di partenza.', 'La passata è sul raggio, le quote sono sul diametro.', 'Il tempo cala se crescono avanzamento o giri.'],
    lavora: ['Lo spezzone deve essere più lungo: ogni faccia perde 1 mm.', 'Scegli sulla macchina i giri più vicini, senza superare il calcolo.', 'Per la finitura punta al centro della tolleranza.'],
    controlla: ['Diametro sopra il massimo: si può finire ancora.', 'Lunghezza sotto il minimo: il pezzo è perso.', 'Guarda se manca una lavorazione del disegno.']
  }
};
export const SCHEDE = [
  { t: 'Il ciclo di lavorazione', d: 'È l’elenco ordinato delle fasi, con macchina, utensile, dati di taglio e tempi. Chi lo legge deve poter fare il pezzo senza chiedere.', f: '' },
  { t: 'L’ordine', d: 'Prima si crea la superficie da cui si misura. Poi si toglie tanto, poi si finisce. Smussi e gole alla fine.', f: '' },
  { t: 'Il sovrametallo', d: 'È il materiale lasciato apposta per la fase dopo. Sulle facce: 1 mm per parte. Per la finitura: 1 mm sul diametro.', f: 'taglio = L + 2 · 1' },
  { t: 'Giri e passate', d: 'I giri vengono dalla velocità di taglio. Le passate dal materiale da togliere sul raggio.', f: 'n = 1000 · v / (π · D)' },
  { t: 'Il tempo', d: 'L’utensile avanza di f a ogni giro. In un minuto fa f per n millimetri.', f: 't = i · L / (f · n)' },
  { t: 'Il lotto', d: 'La preparazione della macchina si fa una volta. Più pezzi ci sono, meno pesa su ognuno.', f: 'H = a + N · T' },
  { t: 'Il foro da centro', d: 'Serve ad appoggiare il pezzo alla contropunta. Senza, un pezzo lungo si piega sotto l’utensile.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'I tempi delle altre fasi sono già dati e comprendono gli spostamenti. Le passate sono tutte uguali. La seconda faccia si spiana senza far vedere il giro del pezzo. Non sostituisce l’addestramento con il docente.', f: '' }
];
