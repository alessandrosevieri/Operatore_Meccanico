// DATI E TESTI DELLA MISSIONE «IL PROGRAMMA DEL TORNIO». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, f: .15, sovra: 1, fondo: 4, materiali: [['C45', 160], ['S235JR', 200], ['11SMnPb37', 220], ['42CrMo4', 140]], nomi: ['Perno di centraggio', 'Codolo', 'Alberino', 'Boccola piena'] };      // f: mm/giro. sovra: mm sul diametro lasciati dalla sgrossatura. fondo: mm sul raggio che spezzano la placchetta. Valori tipici per placchette rivestite
export const VARIANTE = ['Quote per il programma', 'Un gradino', 'Due gradini con quote in catena: più difficile'];
export const SCOPO = { breve: 'Scopo: scrivere il programma di finitura di un perno e farlo eseguire al tornio CNC.', saprai: ['trovare le coordinate X e Z dal disegno;', 'distinguere rapido G00 e lavoro G01;', 'scrivere il profilo riga per riga;', 'provare il percorso prima di tagliare;', 'collegare un errore alla riga che lo ha causato.'], argomenti: 'Linguaggio ISO, coordinate assolute, G00, G01, zero pezzo, prova grafica.', prima: 'Quote, numeri negativi, giri al minuto.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Il profilo è quello del disegno. Il programma si può usare per tutta la serie.' }, riprendere: { t: 'Pezzo da riprendere', d: 'C’è ancora materiale: si corregge la riga e si rilancia il programma.' }, scarto: { t: 'Pezzo da scartare', d: 'Il programma ha tolto materiale dove doveva restare.' } },
  aiuti: {
    inizio: ['Il rapido va diritto e veloce, senza tagliare.', 'Il lavoro va piano e taglia.', 'La macchina fa quello che è scritto, anche se è sbagliato.'],
    leggi: ['Lo zero di Z è sulla faccia libera.', 'Verso il mandrino Z è negativo.', 'X è sempre un diametro.'],
    calcola: ['Uno smusso di 2 mm toglie 4 mm sul diametro.', 'Con le quote in catena devi sommare per arrivare allo zero.', 'L’avanzamento in un minuto è giri per avanzamento a giro.'],
    lavora: ['Ogni riga dice dove arriva la punta, non quanto si sposta.', 'Fuori dal pezzo usa G00, dentro il pezzo usa G01.', 'Fai sempre la prova grafica prima di avviare.'],
    controlla: ['Una lunghezza sbagliata viene da una Z.', 'Un diametro sbagliato viene da una X.', 'Cerca la riga che finisce in quel punto.']
  }
};
export const SCHEDE = [
  { t: 'Il programma', d: 'È una lista di righe. Ognuna porta la punta in un punto. La macchina le esegue in ordine.', f: 'N30 G01 X24 Z-20' },
  { t: 'G00 e G01', d: 'G00 è il rapido: velocità massima, serve solo fuori dal pezzo. G01 è il movimento di lavoro, in linea retta, alla velocità F.', f: '' },
  { t: 'X e Z', d: 'Z corre lungo l’asse. X è il diametro, anche se la punta si sposta sul raggio. Lo zero è al centro della faccia libera.', f: '' },
  { t: 'Coordinate assolute', d: 'Tutti i numeri partono dallo stesso zero. Le quote in catena del disegno vanno sommate.', f: 'Z = −(A + B)' },
  { t: 'S, F e M', d: 'S sono i giri, F l’avanzamento a ogni giro, M03 avvia il mandrino, M30 finisce il programma.', f: '' },
  { t: 'La prova grafica', d: 'Lo schermo disegna il percorso senza muovere la macchina. Un rapido dentro il pezzo si vede subito.', f: '' },
  { t: 'Le norme', d: 'Codici del programma: ISO 6983-1. Ogni controllo ha le sue varianti: vale il manuale della macchina.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La sgrossatura è già fatta e lascia 1 mm sul diametro. Il raggio della punta non si conta. Lo zero è già preso. Sulla macchina vera i decimali si scrivono con il punto. Non sostituisce l’addestramento con il docente.', f: '' }
];
