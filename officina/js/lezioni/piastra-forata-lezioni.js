// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Quote e riferimenti": "Ogni quota parte da un bordo o da un foro. Se sbagli il punto di partenza, il foro finisce nel posto sbagliato.",
  "Tracciare e bulinare": "La tracciatura porta il disegno sul pezzo. Un errore qui si vede prima di forare, e si può ancora correggere.",
  "Forare e controllare": "Un foro non si sposta più. Per questo si controlla prima e si misura dopo."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "banco": "Una piastra con tre fori e il suo disegno. Quando cambi una quota, i fori si spostano.",
  "lavora": "La piastra sul banco di lavoro. Accanto ci sono i comandi.",
  "controlla": "Una piastra già forata da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Quote e riferimenti", t: "Sposta il primo foro", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["a"], letture: ["secondo"], mete: [null,{par:{a:26}}],
    tappe: [
      ["fai","Trova le due quote dei fori in basso: quella dal bordo e quella fra i centri."],
      ["guarda","Da dove parte ognuna delle due quote?"],
      ["cambia","Porta la distanza dal bordo da 18 a 26."],
      ["guarda","Quanti fori in basso si sono spostati? Di quanto?"],
      ["concludi","Perché si muove anche il secondo foro, se non hai cambiato la sua quota?"]
    ],
    concl: "La sua quota parte dal primo foro. Se si sposta quello, si sposta anche lui.",
    sp: [
      "Le quote una dopo l’altra sono in serie. Scopri che effetto ha un cambiamento.",
      "Il secondo foro dipende dal primo. La distanza fra i centri è rimasta 46.",
      "Nelle quote in serie un errore sul primo foro passa anche a tutti gli altri."
    ] },
  { n: 2, tema: "Quote e riferimenti", t: "Avvicina i due fori", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["i"], letture: ["secondo"], mete: [null,{par:{i:36}}],
    tappe: [
      ["fai","Leggi la distanza fra i centri dei fori in basso."],
      ["guarda","A che distanza dal bordo sinistro sta il secondo foro?"],
      ["cambia","Porta la distanza fra i centri da 46 a 36."],
      ["guarda","Quale foro è rimasto fermo? Quale si è mosso?"],
      ["concludi","Come trovi la posizione del secondo foro dal bordo sinistro?"]
    ],
    concl: "Sommando le due quote: distanza dal bordo più distanza fra i centri.",
    sp: [
      "Il truschino misura dal bordo, il disegno a volte misura da un foro. Impari a passare dall’uno all’altro.",
      "Solo il secondo foro dipende da questa quota. Ora sta a 54 mm dal bordo.",
      "Se tracci il secondo foro a 36 dal bordo, dimentichi la prima quota e il foro è sbagliato."
    ] },
  { n: 3, tema: "Quote e riferimenti", t: "La quota dall’alto", liv: 2, min: 8, luogo: "casa", pezzo: {}, comandi: ["c"], letture: ["alto"], mete: [null,{par:{c:24}}],
    tappe: [
      ["fai","Trova la quota del foro in alto."],
      ["guarda","Da quale bordo parte?"],
      ["cambia","Porta quella quota da 16 a 24."],
      ["guarda","La quota è aumentata. Il foro è salito o sceso?"],
      ["concludi","La piastra è alta 60. Come trovi l’altezza del foro dal basso?"]
    ],
    concl: "Altezza della piastra meno la quota: 60 − 24 = 36.",
    sp: [
      "Non tutte le quote partono dal basso. Impari ad accorgertene.",
      "La quota misura quanto il foro è lontano dal bordo in alto. Se cresce, il foro scende.",
      "Il truschino misura dal basso. Se imposti la quota così com’è, fori dalla parte sbagliata."
    ] },
  { n: 4, tema: "Quote e riferimenti", t: "Una piastra più alta", liv: 2, min: 8, luogo: "classe", pezzo: {}, comandi: ["H"], letture: ["alto"], mete: [null,{par:{H:75}}],
    tappe: [
      ["fai","Guarda da quale bordo parte la quota di ogni foro."],
      ["guarda","Se la piastra diventa più alta, quali fori si allontaneranno dal bordo in basso?"],
      ["cambia","Porta l’altezza da 60 a 75."],
      ["guarda","Quali fori sono rimasti vicino al bordo in basso?"],
      ["concludi","Che cosa segue un foro quando la piastra cambia misura?"]
    ],
    concl: "Segue il bordo da cui parte la sua quota.",
    sp: [
      "Il bordo da cui parte una quota si chiama riferimento. Scopri che cosa decide.",
      "Le quote dei fori non sono cambiate. È cambiato il bordo in alto, e il suo foro lo ha seguito.",
      "Se il grezzo è più alto del disegno, il foro quotato dall’alto finisce in un altro punto."
    ] },
  { n: 5, tema: "Quote e riferimenti", t: "Fori simmetrici", liv: 2, min: 10, luogo: "classe", pezzo: {simm:true}, comandi: ["B"], letture: ["bordo"], mete: [null,{par:{B:110}}],
    tappe: [
      ["fai","Cerca l’asse in mezzo alla piastra, con due trattini in alto e in basso."],
      ["guarda","Quanto c’è fra il bordo e il primo foro? Da quali numeri lo ricavi?"],
      ["cambia","Porta la larghezza della piastra da 90 a 110."],
      ["guarda","I fori sono ancora in mezzo? Quanto c’è ora ai lati?"],
      ["concludi","Con i fori simmetrici, come trovi la distanza dal bordo?"]
    ],
    concl: "Larghezza meno distanza fra i centri, diviso 2.",
    sp: [
      "Un disegno può non scrivere una quota perché la dice il segno di simmetria.",
      "I 20 mm in più si sono divisi a metà fra i due lati. La distanza fra i fori non è cambiata.",
      "Se tracci partendo da un lato senza dividere per 2, i fori vengono tutti da una parte."
    ] },
  { n: 6, tema: "Quote e riferimenti", t: "Punta più grande", liv: 1, min: 6, luogo: "casa", pezzo: {Ø:7}, comandi: ["Ø"], mete: [null,{par:{Ø:11}}],
    tappe: [
      ["fai","Leggi la scritta con il diametro dei fori."],
      ["guarda","Che cosa vuol dire il 3 davanti al diametro?"],
      ["cambia","Porta il diametro da 7 a 11."],
      ["guarda","I centri dei fori si sono spostati?"],
      ["concludi","Devi tenere conto del diametro quando tracci i centri?"]
    ],
    concl: "No. Le quote arrivano già al centro del foro.",
    sp: [
      "Le quote dei fori arrivano al centro, non al bordo del foro. Lo vedi cambiando la punta.",
      "I fori si sono allargati, ma assi e quote sono rimasti dov’erano.",
      "Aggiungere il raggio alla quota è un errore comune: sposta il foro."
    ] },
  { n: 7, tema: "Tracciare e bulinare", t: "Due linee, un centro", liv: 1, min: 10, luogo: "classe", da: "lavora", pezzo: {}, avvio: {fase:"traccia"}, mete: [{se:"prima"},{se:"seconda"}],
    tappe: [
      ["fai","Il primo foro è a 18 da sinistra e 14 dal basso. Porta l’altezza a 18 e premi «Traccia»."],
      ["guarda","Che cosa hai segnato? Sai già dov’è il centro?"],
      ["cambia","Appoggia la piastra sul lato in basso. Porta l’altezza a 14 e traccia."],
      ["guarda","Dove si trova adesso il centro del foro?"],
      ["concludi","Quante linee servono per trovare un centro? Perché?"]
    ],
    concl: "Due. Una dà la distanza da un bordo, l’altra la distanza dall’altro bordo.",
    sp: [
      "Il truschino segna una distanza per volta. Impari come due linee danno un punto.",
      "La prima linea dice quanto da sinistra, la seconda quanto dal basso. Solo l’incrocio rispetta tutte e due.",
      "Se non giri la piastra, tracci due linee parallele. Non si incontrano mai."
    ] },
  { n: 8, tema: "Tracciare e bulinare", t: "Quattro incroci, tre fori", liv: 2, min: 10, luogo: "classe", da: "lavora", pezzo: {}, avvio: {fase:"bulina",tr:[["x",18],["x",64],["y",14],["y",44]]}, mete: [{se:"bassi"},{se:"tre"}],
    tappe: [
      ["fai","Le linee sono già tracciate. Bulina i due centri in basso: 18 · 14 e 64 · 14."],
      ["guarda","Quanti incroci ci sono in tutto? Quanti fori vuole il disegno?"],
      ["cambia","Il foro in alto è a 18 da sinistra e 44 dal basso. Bulina anche quello."],
      ["guarda","Quale incrocio è rimasto senza bulino?"],
      ["concludi","Basta un incrocio di linee per dire che lì va un foro?"]
    ],
    concl: "No. Lo decide il disegno: un incrocio può nascere solo perché le linee attraversano tutta la piastra.",
    sp: [
      "Le linee attraversano tutta la piastra e si incrociano anche dove non serve.",
      "Quattro linee hanno dato quattro incroci. Hai bulinato solo quelli che sul disegno sono fori.",
      "Un foro di troppo non si toglie: la piastra è da buttare."
    ] },
  { n: 9, tema: "Forare e controllare", t: "La piastra che gira", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: 1, pezzo: {}, avvio: {fase:"fora",tr:[["x",18],["x",64],["y",14],["y",44]],bul:[[18,14],[64,14],[18,44]],punto:[18,14],m:{punta:9,bloccato:false}}, mete: [{se:"negata"},{se:"parte"}],
    tappe: [
      ["fai","Il centro è sotto la punta. Prova ad avviare il trapano così com’è."],
      ["guarda","Il trapano è partito? Che cosa manca?"],
      ["cambia","Blocca il pezzo e avvia di nuovo."],
      ["guarda","Che cosa tiene ferma la piastra adesso?"],
      ["concludi","Che cosa succederebbe tenendo la piastra con le mani?"]
    ],
    concl: "La punta può trascinarla e farla girare. Una piastra che gira taglia come una lama.",
    sp: [
      "Il trapano sembra una macchina tranquilla. Scopri perché il pezzo va sempre bloccato.",
      "La macchina non è partita finché il pezzo era libero. Con le staffe può lavorare.",
      "Il momento peggiore è quando la punta esce sotto: si aggancia e tira forte."
    ] },
  { n: 10, tema: "Forare e controllare", t: "Il foro al contrario", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {H:80,c:28}, avvio: {fase:"fora",bul:[[18,14],[64,14],[18,28]],fatti:[[18,14,9],[64,14,9],[18,28,9]]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","La piastra è alta 80. Il foro in alto è quotato a 28 dal bordo in alto. Misura tutto."],
      ["guarda","Quale foro è fuori posto? A che altezza è stato fatto?"],
      ["cambia","Dai il tuo giudizio."],
      ["guarda","A che altezza dal basso doveva stare?"],
      ["concludi","Che errore ha fatto chi ha tracciato?"]
    ],
    concl: "Ha usato la quota partendo dal basso, ma quella quota parte dal bordo in alto.",
    sp: [
      "Un foro fuori posto racconta l’errore di chi ha tracciato. Impari a leggerlo.",
      "La misura 28 è giusta come numero, ma è stata presa dal bordo sbagliato.",
      "Prima di tracciare, segna su ogni quota da quale bordo parte."
    ] }
];
