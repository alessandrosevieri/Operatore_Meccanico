// DATI E TESTI DELLA MISSIONE «LA PIASTRA DA TRACCIARE E FORARE». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, toll: .3, punte: [6, 7, 8, 9, 10, 11, 12], materiali: ['S235JR', 'EN AW-6082', 'C45'], nomi: ['Piastra di supporto', 'Piastra di fissaggio', 'Flangetta'] };
export const VARIANTE = ['Quotatura dei fori', 'Dal bordo', 'Simmetrica rispetto all’asse: più difficile'];
export const SCOPO = { breve: 'Scopo: ricavare dal disegno la posizione dei fori, tracciarli e forarli.', saprai: ['riconoscere da quali bordi partono le quote;', 'sommare e sottrarre quote per trovare un asse;', 'tracciare con il truschino;', 'bulinare e forare in sicurezza;', 'controllare la posizione dei fori.'], argomenti: 'Quotatura in serie e in parallelo, piani di riferimento, simmetria, tracciatura, foratura al trapano.', prima: 'Leggere una vista e le quote.' };
export const TESTI = {
  giudizi: { buono: 'È buona', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Piastra buona', d: 'I fori sono dove li vuole il disegno.' }, riprendere: { t: 'Piastra da riprendere', d: 'Manca ancora un foro, o un foro è piccolo: si può finire.' }, scarto: { t: 'Piastra da scartare', d: 'C’è un foro dove non deve esserci, o è troppo grande.' } },
  aiuti: {
    inizio: ['Il truschino incide una linea parallela al piano su cui appoggia.', 'L’altezza si misura dal bordo appoggiato.', 'Due linee che si incrociano danno un punto.'],
    leggi: ['Ogni foro ha due quote: una da un bordo laterale, una dal basso o dall’alto.', 'La linea mista fine è l’asse del foro.', '3×Ø vuol dire tre fori uguali.'],
    calcola: ['Quote una dopo l’altra: si sommano.', 'Se la quota parte dall’alto, toglila dall’altezza della piastra.', 'Se i fori sono simmetrici, i due avanzi ai lati sono uguali.'],
    lavora: ['Appoggiata sul lato sinistro, il truschino traccia le distanze da sinistra.', 'Appoggiata in basso, traccia le altezze.', 'Si bulina solo negli incroci dove c’è un foro sul disegno.'],
    controlla: ['Si misura dal bordo al centro del foro.', 'Un foro spostato non si può riempire.', 'Un foro che manca si può ancora fare.']
  }
};
export const SCHEDE = [
  { t: 'I riferimenti', d: 'Si sceglie un bordo laterale e uno in basso. Tutte le tracce si misurano da lì, anche quando il disegno quota in un altro modo.', f: '' },
  { t: 'Quote in serie', d: 'Una quota parte dove finisce l’altra. Per arrivare al secondo foro si sommano.', f: 'x₂ = a + i' },
  { t: 'Quota dal bordo opposto', d: 'Se la quota parte dall’alto, si toglie dall’altezza totale.', f: 'y₂ = H − c' },
  { t: 'Simmetria', d: 'I due fori hanno la stessa distanza dall’asse. Si divide per due quello che avanza ai lati.', f: 'x₁ = (B − i) / 2' },
  { t: 'Il truschino', d: 'Appoggia sul piano di riscontro. La punta incide una linea alla quota scelta. Si traccia una volta sola, con tratto sottile.', f: '' },
  { t: 'Il bulino', d: 'Fa un piccolo incavo nell’incrocio. Serve a guidare la punta del trapano: senza, la punta scivola.', f: '' },
  { t: 'Sicurezza al trapano', d: 'Pezzo sempre bloccato, mai tenuto a mano. Niente guanti, niente maniche larghe, capelli raccolti. Occhiali, riparo chiuso, chiave tolta.', f: '' },
  { t: 'Le norme', d: 'Quote: UNI ISO 129-1. Tolleranze generali: ISO 2768-m. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La punta scelta fora in una volta: in officina i fori grandi si aprono con una punta più piccola. Giri già impostati. Tolleranza sulla posizione uguale per tutti i fori. Non sostituisce l’addestramento con il docente.', f: '' }
];
