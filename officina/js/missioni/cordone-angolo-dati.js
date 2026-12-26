// DATI E TESTI DELLA MISSIONE «IL CORDONE D'ANGOLO». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, filo: 1, tolSu: 1, tolGiu: .3,                                                     // filo pieno Ø1 mm. Tolleranze tipiche per la gola
  // spessore più sottile, gola, velocità del filo in m/min, corrente in A, tensione in V: valori tipici per MAG con miscela 82/18
  tabella: [{ s: 3, a: 2, vf: 3, I: 80, U: 17 }, { s: 4, a: 3, vf: 5, I: 120, U: 19 }, { s: 6, a: 4, vf: 8, I: 175, U: 22 }, { s: 8, a: 5.5, vf: 11, I: 220, U: 26 }],
  materiali: ['S235JR', 'S275JR', 'S355JR'], nomi: ['Piede di supporto', 'Mensola', 'Nervatura', 'Attacco a T'] };
export const VARIANTE = ['Quota del cordone', 'Gola sul disegno', 'Gola da ricavare dallo spessore: più difficile'];
export const SCOPO = { breve: 'Scopo: leggere il simbolo di saldatura e fare un cordone d’angolo della misura giusta.', saprai: ['leggere il simbolo di un cordone d’angolo;', 'distinguere altezza di gola e lato;', 'scegliere i valori dalla tabella;', 'calcolare la velocità della torcia;', 'riconoscere i difetti più comuni.'], argomenti: 'Saldatura MAG, simboli, altezza di gola, corrente e velocità del filo, difetti, protezioni.', prima: 'Area del triangolo, unità di misura.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Cordone buono', d: 'La gola è giusta, i due lati sono uguali e non ci sono difetti.' }, riprendere: { t: 'Cordone da riprendere', d: 'La gola è bassa: si può aggiungere un’altra passata.' }, scarto: { t: 'Cordone da scartare', d: 'C’è un difetto che non si copre con un’altra passata.' } },
  aiuti: {
    inizio: ['Il filo diventa cordone: tanto ne esce, tanto ne resta.', 'Se vai piano, il cordone è grosso.', 'Se vai veloce, il cordone è sottile.'],
    leggi: ['Il triangolino indica un cordone d’angolo.', 'La lettera a dice l’altezza di gola.', 'Il numero dopo il triangolo è la lunghezza.'],
    calcola: ['Il cordone è mezzo quadrato appoggiato alle due lamiere.', 'La gola è l’altezza di quel triangolo.', 'Il metallo che esce in un minuto riempie area per lunghezza.'],
    lavora: ['Scegli la riga della tabella con la lamiera più sottile.', 'La torcia sta a metà fra le due lamiere: 45°.', 'Apri il gas, pulisci i bordi e abbassa la maschera prima di partire.'],
    controlla: ['Gola bassa: si può fare un’altra passata.', 'Pori: mancava il gas o c’era sporco.', 'Cordone incollato: il calore era troppo poco.']
  }
};
export const SCHEDE = [
  { t: 'Il simbolo', d: 'Una freccia indica il giunto. Il triangolo dice che è un cordone d’angolo. Prima del triangolo c’è la misura, dopo c’è la lunghezza.', f: 'a4 ▷ 150' },
  { t: 'Gola e lato', d: 'La gola a è l’altezza del triangolo. Il lato z è quanto il cordone si appoggia su ogni lamiera.', f: 'z = 1,41 · a' },
  { t: 'Quanto deve essere grande', d: 'Di solito basta una gola di 0,7 volte lo spessore più sottile. Più grande scalda e deforma senza servire.', f: 'a = 0,7 · s' },
  { t: 'Corrente e filo', d: 'Nel MAG la velocità del filo decide la corrente. Più filo vuol dire più calore e più metallo. Valori tipici: controlla la scheda del tuo impianto.', f: '' },
  { t: 'I difetti', d: 'Pori: manca il gas o c’è sporco. Incollatura: poco calore, il cordone è appoggiato ma non fuso. Sfondamento: troppo calore.', f: '' },
  { t: 'Le protezioni', d: 'Maschera, guanti da saldatore, grembiule e aspirazione dei fumi. L’arco brucia gli occhi anche da lontano: avvisa chi è vicino.', f: '' },
  { t: 'Le norme', d: 'Simboli: UNI EN ISO 2553. Livelli di qualità: UNI EN ISO 5817. Qualifica dei saldatori: UNI EN ISO 9606-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La torcia avanza da sola, sempre alla stessa velocità. Le perdite di metallo non si contano. Le deformazioni non si vedono. Non sostituisce l’addestramento con il docente.', f: '' }
];
