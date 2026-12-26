// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Dentro la piega": "Quando si piega, la lamiera si allunga fuori e si accorcia dentro. Da qui nascono tutti i conti.",
  "Sviluppo": "La lamiera si taglia piana. Se la lunghezza è sbagliata, dopo la piega non si rimedia.",
  "Alla pressa": "La piegatrice schiaccia forte e in fretta. Le mani restano sempre lontane dal punzone."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Una striscia spessa, con righe disegnate sul bordo.",
  "banco": "La squadretta piegata e il suo disegno.",
  "lavora": "Il posto di lavoro: prima il taglio della lamiera, poi la piegatrice.",
  "controlla": "Una squadretta già piegata da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Dentro la piega", t: "Fuori, dentro, in mezzo", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"mezza"},{se:"piegata"}],
    tappe: [
      ["fai","Premi «Piega» e ferma la striscia a metà strada."],
      ["guarda","Le righe fuori sono più larghe o più strette di prima?"],
      ["cambia","Finisci la piega."],
      ["guarda","Quale delle tre lunghezze non è cambiata?"],
      ["concludi","Dove misuri la lunghezza della curva?"]
    ],
    concl: "Sulla riga verde, circa in mezzo allo spessore: la fibra neutra.",
    sp: [
      "La lamiera non cambia lunghezza dappertutto. Trovi il punto che resta uguale.",
      "Fuori si è allungata, dentro si è accorciata. In mezzo è rimasta com’era.",
      "Se misuri la curva dentro, tagli la lamiera corta. Se la misuri fuori, la tagli lunga."
    ] },
  { n: 2, tema: "Dentro la piega", t: "Un raggio più grande", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["r"], letture: ["ab","l"], mete: [null,{par:{r:5}}],
    tappe: [
      ["fai","Leggi il raggio interno, i tratti dritti e la lunghezza della curva."],
      ["guarda","Il lato A misura 40. Perché il tratto dritto è solo 35?"],
      ["cambia","Porta il raggio da 3 a 5."],
      ["guarda","Che cosa è successo ai tratti dritti e alla curva?"],
      ["concludi","Da che cosa dipende la lunghezza della curva?"]
    ],
    concl: "Dal raggio e dallo spessore.",
    sp: [
      "Una quota esterna comprende anche la curva. Impari a separare le due parti.",
      "La curva comincia prima, quindi i tratti dritti sono più corti.",
      "Un raggio troppo piccolo fa crepare la lamiera dalla parte esterna."
    ] },
  { n: 3, tema: "Dentro la piega", t: "Lamiera più spessa", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["s"], letture: ["ab","l","L"], mete: [null,{par:{s:3}}],
    tappe: [
      ["fai","Leggi lo spessore e lo sviluppo."],
      ["guarda","Le quote A e B sono misurate fuori o dentro?"],
      ["cambia","Porta lo spessore da 2 a 3."],
      ["guarda","Lo sviluppo è cresciuto o calato?"],
      ["concludi","Perché con le stesse quote esterne serve meno lamiera?"]
    ],
    concl: "Lo spessore occupa una parte delle quote esterne: i tratti dritti sono più corti.",
    sp: [
      "Verrebbe da dire che più spessore vuol dire più lunghezza. Controlla se è vero.",
      "I tratti dritti hanno perso 1 mm ciascuno. La curva è cresciuta di poco.",
      "Se cambi spessore devi rifare il conto: lo sviluppo vecchio non vale più."
    ] },
  { n: 4, tema: "Sviluppo", t: "Non è la somma dei lati", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["A"], letture: ["som","L"], mete: [null,{par:{A:50}}],
    tappe: [
      ["fai","Confronta la somma dei lati con lo sviluppo."],
      ["guarda","Di quanto è più lunga la somma?"],
      ["cambia","Porta il lato A da 40 a 50."],
      ["guarda","La differenza fra i due numeri è cambiata?"],
      ["concludi","Perché non si possono sommare le quote esterne?"]
    ],
    concl: "Le due quote si incontrano nell’angolo: quel pezzo verrebbe contato due volte.",
    sp: [
      "Sommare i lati è l’errore più comune con la lamiera. Vedi quanto costa.",
      "La differenza dipende solo dalla piega, non dai lati. Con la stessa piega è sempre uguale.",
      "Con la somma dei lati un lato viene troppo lungo e va tagliato dopo."
    ] },
  { n: 5, tema: "Sviluppo", t: "Due pieghe", liv: 2, min: 12, luogo: "classe", pezzo: {}, comandi: ["due"], letture: ["som","L","ab"], mete: [null,{par:{due:true}}],
    tappe: [
      ["fai","Leggi i tratti dritti e lo sviluppo con una piega."],
      ["guarda","Quante curve ci sono?"],
      ["cambia","Aggiungi la seconda piega: il pezzo diventa a U."],
      ["guarda","Quanto è diventata grande la differenza fra somma e sviluppo?"],
      ["concludi","Che cosa devi sommare per lo sviluppo di un pezzo a U?"]
    ],
    concl: "Due tratti A, un tratto B e due curve.",
    sp: [
      "Con più pieghe il conto è lo stesso, ripetuto. Impari a non dimenticare niente.",
      "Il lato in mezzo perde spessore e raggio da tutte e due le parti.",
      "Dimenticare una curva accorcia la lamiera di 6 mm: il pezzo è da buttare."
    ] },
  { n: 6, tema: "Sviluppo", t: "Dove si ferma la lamiera", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["r"], letture: ["ab","l","q"], mete: [null,{par:{r:5}}],
    tappe: [
      ["fai","Leggi il riscontro, il tratto dritto del lato A e la curva."],
      ["guarda","Quanto fa il tratto dritto più mezza curva?"],
      ["cambia","Porta il raggio da 3 a 5."],
      ["guarda","Il riscontro è cambiato? Di tanto o di poco?"],
      ["concludi","Che cosa segna il riscontro?"]
    ],
    concl: "Dove cade il punzone: a metà della curva.",
    sp: [
      "Il riscontro è il fermo dietro alla lamiera. Scopri da quale conto arriva.",
      "Il punzone tocca la lamiera nel mezzo della curva, non all’inizio.",
      "Se metti il riscontro alla quota A, quel lato viene troppo lungo."
    ] },
  { n: 7, tema: "Alla pressa", t: "Taglia a misura", liv: 1, min: 8, luogo: "casa", da: "lavora", pronta: true, pezzo: {}, avvio: {fase:"taglia",L:85}, schede: [], mete: [{se:"misura"},{se:"tagliata"}],
    tappe: [
      ["fai","Lo sviluppo è 95,97 mm. Imposta la lunghezza al mezzo millimetro più vicino."],
      ["guarda","Che numero hai impostato?"],
      ["cambia","Taglia la lamiera."],
      ["guarda","Si può ancora allungare?"],
      ["concludi","Perché si controlla la misura prima di tagliare e non dopo?"]
    ],
    concl: "Un taglio sbagliato in meno non si recupera: la lamiera è persa.",
    sp: [
      "Il taglio è la prima operazione, e non si torna indietro. Qui prendi l’abitudine giusta.",
      "La lamiera è lunga 96 mm. I 3 centesimi di differenza non si sentono sul pezzo.",
      "Il bordo appena tagliato è una lama: si prende con i guanti antitaglio."
    ] },
  { n: 8, tema: "Alla pressa", t: "La lamiera si riapre", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["mat"], letture: ["rit","th"], mete: [null,{par:{mat:"X5CrNi18-10"}}],
    tappe: [
      ["fai","Leggi il ritorno elastico e l’angolo sotto la pressa."],
      ["guarda","Il disegno vuole 90°. Perché la pressa va a 88°?"],
      ["cambia","Cambia materiale: passa all’acciaio inox X5CrNi18-10."],
      ["guarda","Come sono cambiati i due numeri?"],
      ["concludi","Come trovi l’angolo da impostare?"]
    ],
    concl: "Tolgo da 90° il ritorno elastico di quel materiale.",
    sp: [
      "La lamiera è un po’ una molla. Bisogna piegarla più del necessario.",
      "L’inox torna indietro di più: serve una piega più chiusa.",
      "I valori sono tipici. In officina si prova su un ritaglio e si corregge."
    ] },
  { n: 9, tema: "Alla pressa", t: "Una piega vera", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {fase:"piega",L:96,tagliata:96,q:38,th:88,m:{r:3}}, mete: [{se:"parte"},{se:"fatta"}],
    tappe: [
      ["fai","Controlla punzone, riscontro e angolo. Poi accendi la pressa."],
      ["guarda","Dove sono le tue mani in questo momento?"],
      ["cambia","Premi «Scendi» e aspetta che il punzone risalga."],
      ["guarda","Che cosa ha fatto la lamiera quando il punzone è risalito?"],
      ["concludi","Perché la lamiera si tiene da davanti, con i palmi aperti?"]
    ],
    concl: "La lamiera sale di colpo: le dita sotto o vicino al punzone resterebbero schiacciate.",
    sp: [
      "Hai tutte le regolazioni pronte. Osservi la piega dall’inizio alla fine.",
      "Il punzone è sceso fino a 88°, poi la lamiera è tornata a 90°.",
      "Quando la lamiera si piega, il lato davanti si alza: non stare sopra con il viso."
    ] },
  { n: 10, tema: "Alla pressa", t: "Aperta di due gradi", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {finito:{L:96,q:38,th:90,r:3},tagliata:96,fatte:1,m:{r:3}}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai le quattro misure e confrontale con il disegno."],
      ["guarda","Quale misura è fuori?"],
      ["cambia","Decidi che cosa fare del pezzo."],
      ["guarda","A quale angolo era stata messa la pressa?"],
      ["concludi","Che cosa era stato dimenticato?"]
    ],
    concl: "Il ritorno elastico.",
    sp: [
      "Dal difetto si può risalire all’errore. Qui l’indizio è un angolo.",
      "La piega è un po’ aperta. Si rimette sotto la pressa e si chiude ancora.",
      "Se fosse troppo chiusa sarebbe peggio: riaprire una piega rovina la lamiera."
    ] }
];
