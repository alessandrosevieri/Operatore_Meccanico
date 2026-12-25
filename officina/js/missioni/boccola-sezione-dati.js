// DATI E TESTI DELLA MISSIONE «LA BOCCOLA IN SEZIONE». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, passataMax: 1.5, tolD: [.1, 0], tolP: .2, materiali: ['C45', 'S355JR', 'CuSn12'], nomi: ['Boccola flangiata', 'Bussola di guida', 'Boccola del rullo'] };      // passataMax: mm sul raggio (valore tipico per barra sottile)
export const VARIANTE = ['Quota della profondità', 'Quotata la profondità', 'Quotato quello che resta: più difficile'];
export const SCOPO = { breve: 'Scopo: leggere un pezzo in sezione e allargare il suo foro al tornio.', saprai: ['dire dove passa il piano di taglio;', 'distinguere il materiale tagliato dai vuoti;', 'leggere diametri e profondità interni;', 'passare dal diametro allo spostamento sul raggio;', 'controllare un foro a gradino.'], argomenti: 'Sezioni e tratteggio, traccia del piano, quote interne, barenatura al tornio.', prima: 'Le viste, diametro e raggio, somma e sottrazione.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Il foro a gradino è come lo vuole il disegno.' }, riprendere: { t: 'Pezzo da riprendere', d: 'C’è ancora materiale da togliere: si può rimettere in macchina.' }, scarto: { t: 'Pezzo da scartare', d: 'È stato tolto troppo materiale. Non si può rimettere.' } },
  aiuti: {
    inizio: ['Da fuori il foro si vede solo alle estremità.', 'Se il piano non passa per l’asse, il foro sembra più stretto.', 'Il taglio giusto passa per il centro del pezzo.'],
    leggi: ['Il tratteggio va solo dove il piano taglia il materiale.', 'Un foro è vuoto: resta bianco.', 'La traccia A–A dice dove passa il piano. Le frecce dicono da che parte si guarda.'],
    calcola: ['La barra si sposta sul raggio, ma il disegno dà il diametro.', 'Un millimetro sul raggio allarga il foro di due millimetri.', 'Il numero di passate si arrotonda sempre per eccesso.'],
    lavora: ['Azzera: la punta tocca il foro e la faccia.', 'Aumenta lo spostamento a poco a poco: 1,5 mm al massimo per passata.', 'Il fermo di profondità resta lo stesso in tutte le passate.'],
    controlla: ['In un foro il materiale in più lo rende più stretto.', 'Foro stretto o corto: si riprende.', 'Foro largo o troppo profondo: si scarta.']
  }
};
export const SCHEDE = [
  { t: 'Che cos’è una sezione', d: 'Si immagina di tagliare il pezzo con un piano e di togliere la parte davanti. Si disegna quello che resta. Il pezzo vero non viene tagliato.', f: '' },
  { t: 'Il tratteggio', d: 'Linee fini a 45° sulle parti tagliate dal piano. I vuoti restano bianchi. Lo stesso pezzo ha sempre lo stesso tratteggio.', f: '' },
  { t: 'La traccia del piano', d: 'Linea mista, grossa alle estremità, con due frecce e due lettere uguali. Sopra la sezione si scrivono le stesse lettere.', f: 'A–A' },
  { t: 'Che cosa non si tratteggia', d: 'Alberi, viti, perni, chiavette e nervature tagliati per il lungo di solito si disegnano interi.', f: '' },
  { t: 'Diametro e raggio', d: 'La barra per interni si sposta sul raggio. Il foro cresce del doppio.', f: 'a = (D − d) / 2' },
  { t: 'Passate', d: 'La barra è sottile e flette: qui ogni passata arriva al massimo a 1,5 mm sul raggio. È un valore tipico: controlla sul manuale.', f: 'n = a / 1,5, per eccesso' },
  { t: 'Le norme', d: 'Sezioni e tratteggio: UNI EN ISO 128. Quote: UNI ISO 129-1. Tolleranze generali: ISO 2768. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Durante la lavorazione il pezzo è mostrato trasparente. Giri e avanzamento sono già impostati. Il foro passante c’è già. Gli scarti di misura sono simulati. Non sostituisce l’addestramento con il docente.', f: '' }
];
