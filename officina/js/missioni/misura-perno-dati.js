// DATI E TESTI DELLA MISSIONE «IL PERNO DA MISURARE». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,                                    // pezzi del lotto a disposizione
  risoluzione: { osservazione: .05, guidato: .05, libero: .02 },      // calibro: 1/20 oppure 1/50 di millimetro
  micrometro: .01,                                 // mm per tacca del tamburo
  forzaCalibro: .1, forzaMicrometro: .03,          // errore se si stringe troppo, mm (valori tipici)
  sporcoCalibro: .1, sporcoMicrometro: .04,        // errore con un truciolo sotto il contatto, mm (valori tipici)
  spessoreBecchi: 4, innesto: 8,                   // spessore dei becchi grandi e parte dei becchi piccoli dentro il foro, mm
  scatti: 3,                                       // scatti della frizione
  // Tolleranze generali ISO 2768-1, classe media: oltre, fino a, scostamento
  generali: [[.5, 3, .1], [3, 6, .1], [6, 30, .2], [30, 120, .3]],
  materiali: ['C45', 'S235JR', '11SMnPb37'],
  nomi: ['Perno di guida', 'Perno del rullo', 'Alberino', 'Perno di snodo']
};
export const VARIANTE = ['Micrometro', 'Azzerato', 'Fuori zero: più difficile'];
export const SCOPO = {
  breve: 'Scopo: trovare le quote sul disegno, misurarle con lo strumento giusto e decidere se il pezzo va bene.',
  saprai: ['trovare sul disegno la quota di una superficie;', 'calcolare la misura massima e la minima ammesse;', 'scegliere fra calibro e micrometro guardando la tolleranza;', 'leggere il nonio e il tamburo;', 'decidere se un pezzo è buono, da riprendere o da scartare.'],
  argomenti: 'Quote e scostamenti, tolleranze generali ISO 2768, calibro a corsoio, micrometro per esterni, errori di misura.',
  prima: 'Numeri decimali, somma e sottrazione con il segno.'
};
export const PARTI = { d1: ['il diametro a sinistra', 'Ø a sinistra'], D: ['il diametro del collare', 'Ø del collare'], d2: ['il diametro a destra', 'Ø a destra'], b: ['la larghezza del collare', 'larghezza del collare'], f: ['il diametro del foro', 'Ø del foro'], h: ['la profondità del foro', 'profondità del foro'], l2: ['la lunghezza a destra', 'lunghezza a destra'], L: ['la lunghezza totale', 'lunghezza totale'] };
export const STRUMENTI = { mic: ['Micrometro', '0–25 mm'], grandi: ['Calibro', 'becchi grandi'], piccoli: ['Calibro', 'becchi piccoli'], asta: ['Calibro', 'asta di profondità'] };
export const TESTI = {
  adesso: {
    chiudiPrimo: 'Tieni premuto «Chiudi» finché i becchi toccano il collare, poi lascia.',
    leggiPrimo: 'I becchi toccano. Leggi la misura e scrivila.',
    apriLeggi: 'Hai fatto la prima misura. Ma va bene? Lo dice il disegno.',
    generale: 'Questa quota non ha tolleranza scritta: tocca la riga giusta della tabella.',
    lettoTutto: 'Hai trovato le quote da controllare.',
    pulisci: 'C’è un truciolo dove devi misurare. Puliscilo.',
    strumento: 'Scegli lo strumento: guarda quanto è stretta la tolleranza.',
    zero: 'Prima controlla lo zero del micrometro.', zeroLeggi: 'Il micrometro è chiuso a vuoto. Leggi quanto segna e scrivilo.',
    verso: { grandi: 'Tieni premuto «Chiudi» finché i becchi toccano, poi lascia.', piccoli: 'Tieni premuto «Allarga» finché i becchi toccano il foro, poi lascia.', asta: 'Tieni premuto «Spingi l’asta» finché tocca il fondo, poi lascia.', mic: 'Avvicina con il tamburo, poi finisci con la frizione.' },
    frizione: 'Sei vicino: ora tieni premuta la frizione fino a tre scatti.',
    forzato: 'Hai stretto troppo. Allenta e accosta di nuovo.',
    storto: { grandi: 'Il calibro è storto. Raddrizzalo cercando la misura più piccola.', piccoli: 'Il calibro è storto nel foro. Raddrizzalo cercando la misura più grande.' },
    leggi: { cal: 'Sposta la lente sul nonio, leggi la misura e scrivila.', mic: 'Leggi la bussola, poi il tamburo. Scrivi la misura.' },
    corretta: 'Ora togli l’errore di zero e scrivi la misura corretta.',
    decidi: 'Hai le tre misure. Apri Decidi.', giudica: 'Confronta ogni misura con i suoi limiti e decidi.'
  },
  errori: {
    aria: 'Il contatto non tocca ancora il pezzo.', forza: 'Hai stretto troppo: la misura è falsata. Allenta e accosta di nuovo.', storto: 'Lo strumento è storto: la misura non è quella vera. Raddrizzalo.', sporco: 'C’è un truciolo sotto il contatto. Pulisci e rimisura.', scatti: 'Il micrometro si chiude con la frizione, fino a tre scatti.',
    calibro: 'La lettura è giusta, ma il calibro non basta: la tolleranza è troppo stretta. Usa il micrometro.', zero: 'Prima controlla lo zero del micrometro.'
  },
  nonVa: {
    mic: { D: 'Il micrometro è da 0 a 25 mm: il collare non ci passa.', b: 'Le punte del micrometro qui non hanno spazio. Con questa tolleranza basta il calibro.', f: 'Questo micrometro è per esterni: nel foro non entra.', h: 'Questo micrometro è per esterni: non misura una profondità.' },
    grandi: { f: 'I becchi grandi non entrano nel foro.', h: 'I becchi grandi non arrivano al fondo del foro.' },
    piccoli: { d1: 'I becchi piccoli misurano dentro: questa è una superficie esterna.', d2: 'I becchi piccoli misurano dentro: questa è una superficie esterna.', D: 'I becchi piccoli misurano dentro: questa è una superficie esterna.', b: 'I becchi piccoli misurano dentro: questa è una superficie esterna.', h: 'I becchi piccoli misurano il diametro del foro, non la profondità.' },
    asta: { d1: 'L’asta misura le profondità, non i diametri.', d2: 'L’asta misura le profondità, non i diametri.', D: 'L’asta misura le profondità, non i diametri.', f: 'L’asta misura le profondità, non i diametri.', b: 'Qui l’asta non ha un fondo da toccare.' }
  },
  lettura: {
    vuoto: 'Scrivi un numero, con la virgola per i decimali.', intero: 'I millimetri interi sono quelli prima dello zero del nonio, non quelli dopo.', manca: 'Hai letto solo i millimetri interi: manca la parte del nonio.', dito: 'I decimi e i centesimi si leggono dove due tacche sono allineate.',
    mezzo: 'Guarda sotto la linea della bussola: conta la tacca del mezzo millimetro.', tamburo: 'Millimetri e mezzi vanno bene. Riguarda il tamburo: ogni tacca vale 0,01 mm.', no: 'La misura non è questa. Riguarda prima gli interi, poi i decimali.', corretta: 'Se a vuoto segna di più, segna di più anche sul pezzo. Occhio al segno.'
  },
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: {
    buono: { t: 'Il pezzo è buono', d: 'Le tre misure stanno dentro i limiti.' },
    riprendere: { t: 'Il pezzo è da riprendere', d: 'C’è ancora materiale da togliere: si può rimettere in macchina.' },
    scarto: { t: 'Il pezzo è da scartare', d: 'È stato tolto troppo materiale: non si può rimettere.' }
  },
  sbagliato: {
    buono: { riprendere: 'Lo hai mandato al montaggio, ma non si monta: c’è troppo materiale.', scarto: 'Lo hai mandato al montaggio, ma lì ha troppo gioco.' },
    riprendere: { buono: 'Lo hai rimesso in macchina, ma era già giusto: ora rischi di rovinarlo.', scarto: 'Lo hai rimesso in macchina, ma il materiale mancava già.' },
    scarto: { buono: 'Hai buttato un pezzo buono.', riprendere: 'Hai buttato un pezzo che si poteva riprendere.' }
  },
  aiuti: {
    inizio: ['Il calibro si chiude piano: appena tocca, lascia.', 'Lo zero del nonio dice i millimetri interi.', 'La tacca del nonio allineata con una tacca sopra dice i decimali.'],
    leggi: ['La superficie da misurare è verde sul pezzo.', 'Ø vuol dire diametro. Le lunghezze non hanno simboli.', 'Il foro nel disegno è a tratti: da fuori non si vede.'],
    calcola: ['I due numeri piccoli accanto alla quota sono gli scostamenti.', 'Lo scostamento si somma con il suo segno.', 'Se lo scostamento è negativo, il limite è più piccolo del nominale.'],
    lavora: ['Tolleranza di pochi centesimi: micrometro. Più larga: calibro.', 'Fuori si cerca la misura più piccola, nel foro la più grande.', 'Nel micrometro conta i mezzi millimetri sotto la linea, poi il tamburo.'],
    controlla: ['Una misura uguale al limite è ancora buona.', 'Fuori troppo grande: si riprende. Fuori troppo piccolo: si scarta.', 'Nel foro è il contrario: se è troppo piccolo si può ancora allargare.']
  }
};
export const SCHEDE = [
  { t: 'Quota e scostamenti', d: 'Il numero grande è la misura nominale. I due numeri piccoli dicono di quanto può scostarsi, con il segno.', f: 'max = N + es     min = N + ei' },
  { t: 'Quote senza tolleranza scritta', d: 'Vale l’indicazione nel cartiglio. Qui è ISO 2768-m, classe media. Lo scostamento dipende dalla misura nominale.', f: 'fino a 6: ±0,1     fino a 30: ±0,2     fino a 120: ±0,3' },
  { t: 'Il calibro a corsoio', d: 'Becchi grandi per l’esterno, becchi piccoli per l’interno, asta per le profondità. Lo zero del nonio dà i millimetri interi. La tacca allineata dà i decimali.', f: 'misura = interi + nonio' },
  { t: 'Ventesimale e cinquantesimale', d: 'Il nonio con 20 divisioni legge 0,05 mm. Quello con 50 divisioni legge 0,02 mm.', f: '1/20 = 0,05     1/50 = 0,02' },
  { t: 'Il micrometro', d: 'Sopra la linea ci sono i millimetri, sotto i mezzi. Un giro del tamburo vale 0,5 mm, diviso in 50 tacche da 0,01 mm. Si chiude sempre con la frizione.', f: 'misura = interi + mezzo + tamburo' },
  { t: 'Quale strumento', d: 'Lo strumento deve leggere valori molto più piccoli della tolleranza: in officina si usa spesso un decimo. È una regola pratica.', f: '' },
  { t: 'L’errore di zero', d: 'A vuoto il micrometro deve segnare zero. Se segna altro, quel valore si toglie da ogni lettura.', f: 'misura = lettura − zero' },
  { t: 'Prima di misurare', d: 'Mandrino fermo, sempre. Pezzo pulito, sbavato e a temperatura ambiente: la temperatura di riferimento è 20 °C. Attento agli spigoli vivi. Lo strumento si posa, non si trascina.', f: '' },
  { t: 'Buono, riprendere, scarto', d: 'Se c’è materiale in più si riprende. Se ne manca si scarta. Fuori e dentro sono opposti: un foro troppo piccolo si può allargare.', f: '' },
  { t: 'Le norme', d: 'Quote: UNI ISO 129-1. Scostamenti e limiti: UNI EN ISO 286. Tolleranze generali: ISO 2768-1. Controlla sempre l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Si misura in un punto solo: in officina se ne provano diversi. Gli errori per forza e sporco sono valori tipici. Il pezzo è già sbavato e a 20 °C. Non sostituisce l’addestramento con il docente.', f: '' }
];
