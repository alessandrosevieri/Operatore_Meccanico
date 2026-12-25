// DATI E TESTI DELLA MISSIONE «DAL PEZZO AL DISEGNO». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, scale: [['1:2', .5], ['2:1', 2]], materiali: ['S235JR', 'C45', 'EN AW-6082'], nomi: ['Blocchetto', 'Tassello', 'Appoggio', 'Guida'] };
export const VARIANTE = ['Lavorazioni sul pezzo', 'Una', 'Due: più difficile'];
export const SCOPO = { breve: 'Scopo: misurare un pezzo vero e farne il disegno in tre viste.', saprai: ['misurare un pezzo partendo dai bordi giusti;', 'portare le misure nella scala del foglio;', 'disegnare le tre viste allineate;', 'scegliere fra linea continua e linea a tratti;', 'mettere le quote che servono, senza doppioni.'], argomenti: 'Rilievo dal vero, proiezioni ortogonali, tipi di linea, scala, quotatura.', prima: 'Le tre viste e il calibro.' };
export const TESTI = {
  giudizi: { buono: 'È completo', riprendere: 'Va corretto' },
  esiti: { buono: { t: 'Disegno giusto', d: 'Con questo foglio un altro operatore può rifare il pezzo.' }, riprendere: { t: 'Disegno da correggere', d: 'Chi lo legge farebbe un pezzo diverso, o non saprebbe come farlo.' }, scarto: { t: '', d: '' } },
  aiuti: {
    inizio: ['Guarda il pezzo da tutti i lati prima di misurare.', 'La lettera F segna la faccia davanti.', 'Da ogni lato vedi una forma diversa.'],
    leggi: ['Si misurano prima gli ingombri, poi le lavorazioni.', 'Il profilo di una cava si vede guardando lungo la cava.', 'Se una faccia piena copre lo spigolo, la linea è a tratti.'],
    calcola: ['Scala 1:2: sul foglio è la metà.', 'Scala 2:1: sul foglio è il doppio.', 'Nel disegno si scrive sempre la misura vera.'],
    lavora: ['P.V. e P.O. sono allineate in verticale, P.V. e P.L. in orizzontale.', 'Usa i pulsanti Davanti, Alto e Sinistra per guardare il pezzo.', 'Una quota ricavabile dalle altre non si scrive.'],
    controlla: ['Guarda il pezzo dallo stesso lato della vista e confronta.', 'Conta gli spigoli: quelli nascosti vanno a tratti.', 'Controlla che nessuna quota sia doppia.']
  }
};
export const SCHEDE = [
  { t: 'Il rilievo', d: 'È il contrario della lavorazione: si parte dal pezzo e si arriva al disegno. Serve quando un pezzo va rifatto e il disegno non c’è più.', f: '' },
  { t: 'L’ordine giusto', d: 'Osserva, scegli la vista principale, misura gli ingombri, poi le lavorazioni. Solo dopo si disegna.', f: '' },
  { t: 'La scala', d: 'Il primo numero è il foglio, il secondo il pezzo. 1:2 riduce, 2:1 ingrandisce.', f: 'misura sul foglio = misura vera · scala' },
  { t: 'Continua o a tratti', d: 'Spigolo che si vede: linea continua grossa. Spigolo coperto da materiale: linea a tratti.', f: '' },
  { t: 'Le quote necessarie', d: 'Devono bastare per rifare il pezzo e non ripetersi. Se la somma di due quote dà la terza, la terza non si scrive.', f: '' },
  { t: 'Le norme', d: 'Viste e linee: UNI EN ISO 128 e 5456. Scale: UNI EN ISO 5455. Quote: UNI ISO 129-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'I lati del blocco che restano interi sono già disegnati. I punti da unire nascono dalle misure prese. Delle quote si sceglie quali servono, non dove metterle. Non sostituisce l’addestramento con il docente.', f: '' }
];
