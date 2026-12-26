// DATI E TESTI DELLA MISSIONE «IL GRUPPO DA MONTARE». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, gioco: .1, tol: .05, aria: .02, alfa: .000012, stanza: 20, Tmax: 110, rasamenti: [.1, .2, .3, .4, .5, .6],      // gioco: mm lungo l'asse. aria: mm in più per infilare. Tmax: °C, valore tipico per cuscinetti a sfere
  cuscinetti: [[40, 80, 18], [40, 90, 23], [45, 85, 19], [50, 90, 20], [55, 100, 21], [60, 110, 22]], nomi: ['Albero di una pompa', 'Albero di un riduttore', 'Rullo di un nastro', 'Albero di un ventilatore'] };      // foro, esterno, larghezza
export const VARIANTE = ['Pezzi in fila', 'Cuscinetto e anello', 'Con un distanziale: più difficile'];
export const SCOPO = { breve: 'Scopo: montare un cuscinetto su un albero, con il gioco giusto e senza rovinarlo.', saprai: ['leggere un disegno d’insieme;', 'fare la catena delle quote;', 'scegliere il rasamento;', 'calcolare a quanti gradi scaldare il cuscinetto;', 'montare i pezzi nell’ordine giusto e controllare.'], argomenti: 'Disegno d’insieme, catena di quote, rasamento, dilatazione, anello elastico.', prima: 'Gioco e interferenza, somme con i decimali.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Gruppo buono', d: 'Il cuscinetto gira libero e ha il gioco richiesto.' }, riprendere: { t: 'Gruppo da riprendere', d: 'Il gioco è sbagliato: si toglie l’anello e si cambia rasamento.' }, scarto: { t: 'Cuscinetto da scartare', d: 'È stato scaldato troppo: l’acciaio e il grasso sono rovinati.' } },
  aiuti: {
    inizio: ['Il foro del cuscinetto è un po’ più piccolo dell’albero.', 'Scaldandosi l’anello si allarga tutto, anche il foro.', 'Quando si raffredda stringe da solo.'],
    leggi: ['Ogni pezzo ha un numero, che rimanda alla distinta.', 'L’anello elastico sta nella gola.', 'Segui i pezzi in fila, dallo spallamento alla gola.'],
    calcola: ['Tutti i pezzi in fila occupano spazio.', 'Il rasamento deve lasciare un po’ di gioco.', 'Il numero della dilatazione è molto piccolo: conta gli zeri.'],
    lavora: ['Il cuscinetto va sempre fino allo spallamento.', 'Mai superare 110 °C.', 'Dopo il cuscinetto vanno distanziale, rasamento e anello.'],
    controlla: ['Il comparatore misura quanto si sposta il cuscinetto.', 'Troppo gioco: serve un rasamento più grosso.', 'Un cuscinetto ingiallito è stato troppo caldo.']
  }
};
export const SCHEDE = [
  { t: 'Il disegno d’insieme', d: 'Mostra i pezzi montati. I numeri rimandano alla distinta, che dice nome, quantità e sigla.', f: '' },
  { t: 'La catena di quote', d: 'Quando più pezzi stanno in fila, lo spazio che avanza si trova togliendo tutti gli spessori.', f: 'g = L − b − a' },
  { t: 'Il rasamento', d: 'È un anello sottile di spessore preciso. Si sceglie dopo avere misurato i pezzi veri.', f: 's = g − t' },
  { t: 'Montare a caldo', d: 'L’acciaio si allarga di 12 milionesimi per ogni grado. Il foro si allarga come tutto il resto.', f: 'ΔT = (u + w) / (α · d)' },
  { t: 'Mai sul fianco sbagliato', d: 'Se si spinge a freddo, la forza va solo sull’anello che è stretto. Attraverso le sfere si rovinano le piste.', f: '' },
  { t: 'L’anello elastico', d: 'Si apre con la pinza quanto basta. Il lato con lo spigolo vivo sta dalla parte che riceve la spinta.', f: '' },
  { t: 'Le norme', d: 'Anelli elastici per alberi: DIN 471. Cuscinetti radiali, dimensioni: ISO 15. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il cuscinetto non si raffredda mentre lo porti all’albero. L’altra estremità del gruppo non si vede. Non sostituisce l’addestramento con il docente.', f: '' }
];
