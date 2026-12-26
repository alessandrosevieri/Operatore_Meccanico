// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Guardare e misurare": "Quando un pezzo si rompe e non c’è il disegno, si parte da qui: guardarlo bene e misurarlo.",
  "Scala": "La scala cambia la grandezza del disegno, non quella del pezzo.",
  "Disegnare e quotare": "Un disegno serve a un’altra persona. Deve bastare da solo, senza doppioni."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un pezzo sul banco. La lettera F segna la faccia davanti.",
  "leggi": "Un pezzo senza disegno. La lettera F segna la faccia davanti.",
  "banco": "Un pezzo e il suo disegno in tre viste. Il foglio si vede sempre alla stessa grandezza.",
  "lavora": "Il pezzo sul banco e il foglio con le viste da finire.",
  "controlla": "Un disegno già fatto da qualcun altro e il pezzo vero."
};
export const LEZIONI = [
  { n: 1, tema: "Guardare e misurare", t: "Giragli intorno", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {p:14}, mete: [{se:"meta"},{se:"tutto"}],
    tappe: [
      ["fai","Premi «Gira il pezzo» e fermati quando vedi la faccia dietro."],
      ["guarda","Che cosa vedi della cava da dietro?"],
      ["cambia","Riprendi e finisci il giro."],
      ["guarda","Da quali lati si vede la forma della cava? Da quali no?"],
      ["concludi","Perché prima di disegnare si guarda il pezzo da ogni lato?"]
    ],
    concl: "Per non perdere una lavorazione che da un lato solo non si vede.",
    sp: [
      "Il disegno comincia dagli occhi. Impari a guardare prima di misurare.",
      "Girando il pezzo la cava è apparsa e sparita. Dai fianchi la copre il materiale.",
      "Una lavorazione dimenticata nel rilievo manca anche nel pezzo nuovo."
    ] },
  { n: 2, tema: "Guardare e misurare", t: "Prima gli ingombri", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 1, pezzo: {}, avvio: {let:{k:0}}, mete: [{se:"ingombri"},{se:"cavaDue"}],
    tappe: [
      ["fai","Misura larghezza, altezza e profondità del pezzo."],
      ["guarda","Quali misure hai trovato?"],
      ["cambia","Misura la distanza della cava dal bordo e la sua larghezza."],
      ["guarda","Quanto materiale resta dall’altra parte della cava? Trovalo senza misurarlo."],
      ["concludi","Perché conviene partire dalle misure più grandi?"]
    ],
    concl: "Danno il blocco di partenza. Le altre misure si controllano rispetto a quelle.",
    sp: [
      "Misurare a caso fa dimenticare qualcosa. Impari un ordine.",
      "Con gli ingombri e due misure della cava hai potuto ricavare la terza.",
      "Se la misura ricavata non torna con quella vera, una delle altre è sbagliata: rimisura."
    ] },
  { n: 3, tema: "Guardare e misurare", t: "Trova il profilo", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 2, pezzo: {}, avvio: {ril:{W:1,H:1,D:1,a0:1,b0:1,p0:1},let:{k:1}}, mete: [null,{se:"profilo"}],
    tappe: [
      ["fai","Premi Davanti, Alto e Sinistra e guarda la cava."],
      ["guarda","Da quale lato la cava ha la forma di una U?"],
      ["cambia","Tocca la risposta giusta."],
      ["guarda","Come si vede la cava dagli altri due lati?"],
      ["concludi","Quale vista disegni per prima?"]
    ],
    concl: "Quella dove si vede il profilo, perché dice di più sul pezzo.",
    sp: [
      "Una delle tre viste racconta la forma meglio delle altre. Impari a riconoscerla.",
      "La cava corre dal davanti al fondo. Guardandola lungo la sua corsa si vede la U.",
      "Se parti da una vista che non dice niente, chi legge deve indovinare."
    ] },
  { n: 4, tema: "Scala", t: "Il disegno raddoppia", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["scala"], letture: ["vera","foglio"], mete: [null,{par:{scala:"2:1"}}],
    tappe: [
      ["fai","Il disegno è in scala 1:1. Leggi la quota della larghezza."],
      ["guarda","Quanto è lunga la linea sul foglio?"],
      ["cambia","Passa alla scala 2:1."],
      ["guarda","La linea è più lunga? Il numero della quota è cambiato?"],
      ["concludi","Che cosa scrivi nella quota, qualunque sia la scala?"]
    ],
    concl: "La misura vera del pezzo.",
    sp: [
      "La scala confonde spesso. Scopri che cosa cambia e che cosa resta uguale.",
      "Il disegno si è ingrandito due volte. Il pezzo e i numeri sono rimasti gli stessi.",
      "Chi misura il foglio con il righello invece di leggere la quota fa un pezzo doppio."
    ] },
  { n: 5, tema: "Scala", t: "Il disegno si dimezza", liv: 2, min: 8, luogo: "casa", pezzo: {scala:"1:2"}, comandi: ["W"], letture: ["vera","foglio"], mete: [null,{par:{W:80}}],
    tappe: [
      ["fai","La scala è 1:2. Leggi larghezza del pezzo e lunghezza sul foglio."],
      ["guarda","Il disegno è più grande o più piccolo del pezzo?"],
      ["cambia","Porta la larghezza del pezzo da 60 a 80."],
      ["guarda","Il pezzo è cresciuto di 20. Di quanto è cresciuta la linea sul foglio?"],
      ["concludi","Con la scala 1:2, come trovi la lunghezza da tracciare?"]
    ],
    concl: "Divido la misura vera per 2.",
    sp: [
      "Un pezzo grande non sta sul foglio. Impari a disegnarlo ridotto.",
      "Ogni misura del pezzo sul foglio diventa la metà. Vale anche per le differenze.",
      "Scambiare 1:2 con 2:1 fa uscire il disegno dal foglio."
    ] },
  { n: 6, tema: "Disegnare e quotare", t: "Completa le viste", liv: 2, min: 12, luogo: "classe", da: "lavora", pezzo: {}, avvio: {fase:"PV",tr:[{v:"PV",o:"v",pos:16,da:20,a:30,tipo:"c"},{v:"PV",o:"v",pos:28,da:20,a:30,tipo:"c"},{v:"PL",o:"h",pos:20,da:0,a:40,tipo:"t"}]}, mete: [{se:"PV"},{se:"PO"}],
    tappe: [
      ["fai","In P.V. manca il fondo della cava. Tocca i suoi due estremi per tracciarlo."],
      ["guarda","Hai usato una linea continua o a tratti? Perché?"],
      ["cambia","Passa a P.O. e traccia i due spigoli della cava."],
      ["guarda","In che verso corrono? Dove li hai allineati?"],
      ["concludi","Che legame c’è fra le linee di P.V. e quelle di P.O.?"]
    ],
    concl: "Sono allineate. La stessa larghezza si ritrova una sotto l’altra.",
    sp: [
      "Una vista aiuta a disegnare l’altra. Impari a riportare le linee.",
      "I fianchi della cava hanno la stessa distanza dal bordo nelle due viste.",
      "Due viste non allineate dicono due misure diverse. Chi lavora non sa a quale credere."
    ] },
  { n: 7, tema: "Disegnare e quotare", t: "Correggi la linea", liv: 2, min: 10, luogo: "classe", da: "lavora", pezzo: {}, avvio: {fase:"PL",tr:[{v:"PV",o:"v",pos:16,da:20,a:30,tipo:"c"},{v:"PV",o:"v",pos:28,da:20,a:30,tipo:"c"},{v:"PV",o:"h",pos:20,da:16,a:28,tipo:"c"},{v:"PO",o:"v",pos:16,da:0,a:40,tipo:"c"},{v:"PO",o:"v",pos:28,da:0,a:40,tipo:"c"},{v:"PL",o:"h",pos:20,da:0,a:40,tipo:"c"}]}, mete: [{se:"tolta"},{se:"PL"}],
    tappe: [
      ["fai","In P.L. il fondo della cava è disegnato continuo. Prendi la gomma e cancellalo."],
      ["guarda","Perché quella linea era sbagliata?"],
      ["cambia","Scegli «A tratti» e ridisegna la linea alla stessa altezza."],
      ["guarda","Che cosa dice adesso questa vista a chi la legge?"],
      ["concludi","Quando si usa la linea a tratti?"]
    ],
    concl: "Per gli spigoli che ci sono, ma da quel lato sono coperti.",
    sp: [
      "Una linea del tipo sbagliato racconta un altro pezzo. Lo correggi tu.",
      "Con la linea continua sembrava uno spigolo in vista sul fianco. A tratti dice che sta dentro.",
      "Leggendo continua al posto di tratti, qualcuno potrebbe fare la cava sul lato sbagliato."
    ] },
  { n: 8, tema: "Disegnare e quotare", t: "Quali quote servono", liv: 2, min: 10, luogo: "casa", da: "lavora", pezzo: {}, avvio: {fase:"Q",tr:[{v:"PV",o:"v",pos:16,da:20,a:30,tipo:"c"},{v:"PV",o:"v",pos:28,da:20,a:30,tipo:"c"},{v:"PV",o:"h",pos:20,da:16,a:28,tipo:"c"},{v:"PO",o:"v",pos:16,da:0,a:40,tipo:"c"},{v:"PO",o:"v",pos:28,da:0,a:40,tipo:"c"},{v:"PL",o:"h",pos:20,da:0,a:40,tipo:"t"}],qu:["W","H","D"]}, mete: [{se:"posto"},{se:"quote"}],
    tappe: [
      ["fai","Gli ingombri ci sono già. Aggiungi la distanza della cava dal bordo e la sua larghezza."],
      ["guarda","Con queste quote si può già fare la cava? Che cosa manca?"],
      ["cambia","Aggiungi la profondità della cava."],
      ["guarda","Quante quote ci sono in tutto?"],
      ["concludi","Come capisci se le quote bastano?"]
    ],
    concl: "Provo a immaginare di fare il pezzo. Se mi manca un numero, manca una quota.",
    sp: [
      "Un disegno senza una quota non si può usare. Impari a controllare se è completo.",
      "La cava ha bisogno di tre numeri: dove comincia, quanto è larga, quanto è profonda.",
      "Se manca una quota l’operatore si ferma, oppure misura il foglio e sbaglia."
    ] },
  { n: 9, tema: "Disegnare e quotare", t: "La quota di troppo", liv: 3, min: 10, luogo: "classe", da: "lavora", pezzo: {}, avvio: {fase:"Q",tr:[{v:"PV",o:"v",pos:16,da:20,a:30,tipo:"c"},{v:"PV",o:"v",pos:28,da:20,a:30,tipo:"c"},{v:"PV",o:"h",pos:20,da:16,a:28,tipo:"c"},{v:"PO",o:"v",pos:16,da:0,a:40,tipo:"c"},{v:"PO",o:"v",pos:28,da:0,a:40,tipo:"c"},{v:"PL",o:"h",pos:20,da:0,a:40,tipo:"t"}],qu:["W","H","D","a0","b0","c0","p0"]}, mete: [null,{se:"quote"}],
    tappe: [
      ["fai","Somma le due distanze della cava dai bordi e la sua larghezza."],
      ["guarda","Che numero ottieni? Lo conosci già?"],
      ["cambia","Togli una delle tre quote che hai sommato."],
      ["guarda","La misura che hai tolto è andata persa?"],
      ["concludi","Perché una quota doppia può creare problemi?"]
    ],
    concl: "Ogni misura vera ha un piccolo errore. Con una quota in più non tutte possono essere rispettate insieme.",
    sp: [
      "Più quote non vuol dire più chiaro. Scopri quando una è di troppo.",
      "Le tre misure insieme danno la larghezza totale. Una qualunque delle tre si può togliere.",
      "Si toglie la quota meno importante per il montaggio, non una a caso."
    ] },
  { n: 10, tema: "Disegnare e quotare", t: "Controlla il foglio", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {tr:[{v:"PV",o:"v",pos:16,da:20,a:30,tipo:"c"},{v:"PV",o:"v",pos:28,da:20,a:30,tipo:"c"},{v:"PV",o:"h",pos:20,da:16,a:28,tipo:"c"},{v:"PO",o:"v",pos:16,da:0,a:40,tipo:"c"},{v:"PO",o:"v",pos:28,da:0,a:40,tipo:"c"}],qu:["W","H","D","a0","b0","p0"]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Confronta le tre viste con il pezzo e rileggi le quote."],
      ["guarda","In quale vista non c’è nessuna linea dentro il contorno?"],
      ["cambia","Dai il tuo giudizio sul disegno."],
      ["guarda","Che cosa mancava? Di che tipo doveva essere la linea?"],
      ["concludi","Le altre due viste erano giuste. Perché il disegno va corretto lo stesso?"]
    ],
    concl: "Ogni vista deve essere completa. Chi guarda P.L. penserebbe a un blocco senza cava.",
    sp: [
      "Un disegno si controlla come un pezzo: vista per vista.",
      "Da sinistra la cava non si vede, e chi ha disegnato se l’è dimenticata.",
      "Gli spigoli nascosti sono quelli che si dimenticano di più. Cercali per ultimi, apposta."
    ] }
];
