// DATI E TESTI DELLA MISSIONE «IL FORO FILETTATO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, passi: [[6, 1], [8, 1.25], [10, 1.5], [12, 1.75], [16, 2]],                       // filettatura metrica ISO a passo grosso: diametro, passo
  punte: { 6: 5, 8: 6.8, 10: 8.5, 12: 10.2, 16: 14 },                                            // punta commerciale più vicina a D − P
  giriLiberi: 1, giriRottura: 2.2, extra: 3,                                                     // giri prima di rompere il truciolo, giri dopo i quali il maschio si spezza (valori tipici), passi in più del preforo
  tollProf: 1, materiali: ['S235JR', 'C45', 'EN AW-6082'], nomi: ['Blocchetto di fissaggio', 'Supporto', 'Piastra base']
};
export const VARIANTE = ['Profondità del foro', 'Quotata', 'Da calcolare: più difficile'];
export const SCOPO = { breve: 'Scopo: leggere una filettatura sul disegno, preparare il foro e maschiarlo.', saprai: ['capire una sigla come M10;', 'trovare il passo in tabella;', 'calcolare il diametro del preforo;', 'maschiare senza rompere l’utensile;', 'controllare con il tampone passa e non passa.'], argomenti: 'Filettature metriche ISO, rappresentazione convenzionale, preforo, maschiatura a mano.', prima: 'Leggere una sezione, diametri, sottrazione con i decimali.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Filetto buono', d: 'Il lato passa entra, il non passa si ferma e la profondità è giusta.' }, riprendere: { t: 'Filetto da riprendere', d: 'Il filetto è corto: si può continuare con il maschio.' }, scarto: { t: 'Pezzo da scartare', d: 'Il filetto non tiene, oppure il foro è troppo profondo.' } },
  aiuti: {
    inizio: ['La vite entra solo se il foro ha lo stesso filetto.', 'M8 vuol dire filetto metrico, diametro esterno 8 mm.', 'Guarda quanti giri fa la vite per scendere: ogni giro è un passo.'],
    leggi: ['Nel foro filettato la linea grossa è la cresta, quella fine è il fondo del filetto.', 'La quota più corta è la parte filettata.', 'Il foro è sempre più profondo del filetto.'],
    calcola: ['Il preforo è più piccolo del filetto: il maschio taglia il resto.', 'A ogni giro il maschio scende di un passo.', 'Sotto il filetto servono almeno tre passi liberi.'],
    lavora: ['Prima foro, poi svasatura, poi maschio.', 'Un giro avanti, poi mezzo giro indietro: così il truciolo si spezza.', 'L’olio riduce lo sforzo e migliora il filetto.'],
    controlla: ['Il lato passa deve avvitarsi fino in fondo.', 'Il lato non passa può prendere al massimo due giri.', 'Se anche il non passa entra, il foro era troppo largo.']
  }
};
export const SCHEDE = [
  { t: 'La sigla', d: 'M10 è un filetto metrico ISO con diametro nominale 10 mm e passo grosso. Se il passo è fine si scrive: M10×1.', f: '' },
  { t: 'Il passo', d: 'È la distanza fra due creste. A ogni giro la vite avanza di un passo.', f: 'avanzamento = giri · P' },
  { t: 'Il preforo', d: 'Si fora più piccolo del diametro nominale. Poi si prende la punta commerciale più vicina.', f: 'd = D − P' },
  { t: 'Passi grossi più usati', d: 'M6: 1. M8: 1,25. M10: 1,5. M12: 1,75. M16: 2.', f: '' },
  { t: 'Profondità del foro cieco', d: 'Il maschio ha la punta conica: non filetta fino in fondo. Qui si lasciano tre passi. È una regola pratica: controlla sul manuale.', f: 'p = l + 3 · P' },
  { t: 'Come si disegna', d: 'Foro filettato in sezione: linea grossa per il diametro interno, linea fine per il diametro nominale. Il tratteggio arriva alla linea grossa.', f: '' },
  { t: 'Maschiare a mano', d: 'Maschio dritto, olio, un giro avanti e mezzo indietro per spezzare il truciolo. Se si indurisce non si forza.', f: '' },
  { t: 'Il tampone filettato', d: 'Il lato passa deve entrare tutto. Il lato non passa si ferma entro due giri.', f: '' },
  { t: 'Le norme', d: 'Filettatura metrica: ISO 68-1, ISO 261, ISO 724. Rappresentazione: UNI EN ISO 6410. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il blocchetto è mostrato tagliato a metà per vedere dentro. Un solo maschio al posto della serie di tre. Giri del trapano già impostati. I giri che spezzano il maschio sono un valore tipico. Non sostituisce l’addestramento con il docente.', f: '' }
];
