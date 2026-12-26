// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Leggere gli strumenti": "Uno strumento preciso serve a poco se lo leggi male. La lettura si impara una volta e vale sempre.",
  "Limiti e tolleranza": "La quota perfetta non esiste. I limiti dicono quanto si può sbagliare.",
  "Misurare bene": "Lo stesso pezzo può dare tre misure diverse. Dipende da come usi lo strumento."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "banco": "La scala di uno strumento, oppure i limiti di una quota molto ingranditi.",
  "lavora": "Un perno sul banco e lo strumento già pronto per misurarlo.",
  "controlla": "Un perno già misurato: ci sono i limiti e le tre misure."
};
export const LEZIONI = [
  { n: 1, tema: "Leggere gli strumenti", t: "Il nonio del calibro", liv: 2, min: 12, luogo: "classe", vista: "nonio", pezzo: {ap:22,lente:0}, comandi: ["ap","lente"], mete: [null,{par:{ap:22.35,lente:7}}],
    tappe: [
      ["fai","Guarda la scala: lo zero del nonio è allineato con una tacca in alto."],
      ["guarda","Quanti millimetri segna il calibro?"],
      ["cambia","Porta l’apertura a 22,35. Poi sposta la lente sulla tacca numero 7 del nonio."],
      ["guarda","Lo zero del nonio dove si trova adesso? Quale tacca è allineata?"],
      ["concludi","Come si leggono i millimetri e come i decimali?"]
    ],
    concl: "I millimetri interi prima dello zero del nonio. I decimali dalla tacca del nonio allineata con una in alto.",
    sp: [
      "Il calibro ha due scale che lavorano insieme. Scopri che cosa dice ognuna.",
      "Ogni tacca del nonio vale 0,05. La settima allineata vale 7 per 0,05, cioè 0,35.",
      "Leggere dal bordo del corsoio invece che dallo zero del nonio dà un numero sbagliato."
    ] },
  { n: 2, tema: "Leggere gli strumenti", t: "Un calibro più fine", liv: 3, min: 10, luogo: "classe", vista: "nonio", pezzo: {ap:14.4,lente:8}, comandi: ["ris","lente"], letture: ["ris"], mete: [null,{par:{ris:0.02,lente:20}}],
    tappe: [
      ["fai","Il calibro da 0,05 è aperto a 14,40. La lente è sulla tacca allineata."],
      ["guarda","Quale numero del nonio è allineato?"],
      ["cambia","Passa al calibro da 0,02 e porta la lente sulla tacca 20."],
      ["guarda","Quale numero del nonio è allineato adesso? Le tacche sono di più o di meno?"],
      ["concludi","Che cosa cambia fra un calibro da 0,05 e uno da 0,02?"]
    ],
    concl: "Quello da 0,02 divide il millimetro in parti più piccole, quindi distingue differenze minori.",
    sp: [
      "In officina trovi calibri diversi. Prima di leggere, devi sapere quale hai in mano.",
      "L’apertura è la stessa e anche la lettura. È cambiato solo in quante parti è diviso il millimetro.",
      "Se conti le tacche da 0,02 come fossero da 0,05, la misura è tutta sbagliata."
    ] },
  { n: 3, tema: "Leggere gli strumenti", t: "Il mezzo millimetro", liv: 2, min: 10, luogo: "classe", vista: "mic", pezzo: {am:7}, comandi: ["am"], mete: [null,{par:{am:7.5}}],
    tappe: [
      ["fai","Il micrometro segna 7,00. Guarda la bussola e il tamburo."],
      ["guarda","Quale numero del tamburo è sulla linea?"],
      ["cambia","Porta l’apertura a 7,50."],
      ["guarda","Il tamburo segna di nuovo 0. Che cosa è comparso sulla bussola?"],
      ["concludi","Che cosa devi guardare prima di leggere il tamburo?"]
    ],
    concl: "Se sulla bussola è scoperta la tacca del mezzo millimetro.",
    sp: [
      "Il micrometro ha un tranello che fa sbagliare di mezzo millimetro. Impari a vederlo.",
      "Un giro di tamburo vale 0,50. Dopo un giro intero il tamburo torna a zero, ma la misura è cresciuta.",
      "Un errore di 0,50 sembra impossibile, ma è il più comune con il micrometro."
    ] },
  { n: 4, tema: "Leggere gli strumenti", t: "I centesimi del tamburo", liv: 2, min: 10, luogo: "casa", vista: "mic", pezzo: {am:7.5}, comandi: ["am"], mete: [null,{par:{am:7.73}}],
    tappe: [
      ["fai","Il micrometro segna 7,50. Trova il mezzo millimetro sulla bussola."],
      ["guarda","Quanto vale una tacca del tamburo?"],
      ["cambia","Porta l’apertura a 7,73."],
      ["guarda","Quale tacca del tamburo è sulla linea?"],
      ["concludi","Come si compone la misura 7,73?"]
    ],
    concl: "7 interi, più 0,50 della tacca sotto, più 0,23 del tamburo.",
    sp: [
      "Il tamburo dà i centesimi. Impari a sommarli a quello che leggi sulla bussola.",
      "Il tamburo ha fatto 23 tacche oltre il mezzo millimetro.",
      "Leggere 7,23 vuol dire avere saltato il mezzo millimetro."
    ] },
  { n: 5, tema: "Limiti e tolleranza", t: "Dentro o fuori", liv: 1, min: 8, luogo: "casa", vista: "campo", pezzo: {mis:19.97}, comandi: ["mis"], mete: [null,{par:{mis:19.94}}],
    tappe: [
      ["fai","La quota è Ø20 con scostamenti 0 e −0,05. Guarda dove cade il pezzo da 19,97."],
      ["guarda","Il pezzo è buono? È uguale al nominale?"],
      ["cambia","Porta la misura del pezzo da 19,97 a 19,94."],
      ["guarda","Dove si trova ora il pezzo rispetto ai limiti?"],
      ["concludi","Che cosa vuol dire che un pezzo è buono?"]
    ],
    concl: "Che la sua misura sta fra la minima e la massima.",
    sp: [
      "Un pezzo non deve essere perfetto, deve stare nei limiti. Vedi il confine.",
      "Sono bastati tre centesimi per passare da buono a fuori. Il limite non si arrotonda.",
      "Un centesimo oltre il limite è già fuori. Non si decide a occhio."
    ] },
  { n: 6, tema: "Limiti e tolleranza", t: "Una tolleranza più stretta", liv: 2, min: 8, luogo: "casa", vista: "campo", pezzo: {mis:19.97}, comandi: ["ei"], letture: ["tolleranza"], mete: [null,{par:{ei:-0.02}}],
    tappe: [
      ["fai","Il pezzo misura 19,97. Leggi i limiti e la tolleranza."],
      ["guarda","Il pezzo è buono?"],
      ["cambia","Porta lo scostamento inferiore da −0,05 a −0,02."],
      ["guarda","Il pezzo è lo stesso. È ancora buono?"],
      ["concludi","Che cosa cambia per chi lavora, se la tolleranza è più stretta?"]
    ],
    concl: "Deve lavorare con più attenzione e misurare con uno strumento più preciso.",
    sp: [
      "Lo stesso pezzo può essere buono per un disegno e no per un altro.",
      "Il pezzo non è cambiato. Si è ristretto lo spazio fra i due limiti, da 0,05 a 0,02.",
      "Una tolleranza stretta costa: più tempo, più controlli, più scarti."
    ] },
  { n: 7, tema: "Limiti e tolleranza", t: "Decidi tu", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {veri:{D:33.9,f:12.3}}, avvio: {mis:{d1:{v:19.97,str:"mic",dif:[]},D:{v:33.9,str:"grandi",dif:[]},f:{v:12.3,str:"piccoli",dif:[]}}}, mete: [null,{se:"deciso"}],
    tappe: [
      ["fai","Confronta ogni misura con i suoi limiti. Il foro è Ø12 ± 0,2."],
      ["guarda","Quale misura è fuori? È troppo grande o troppo piccola?"],
      ["cambia","Decidi che cosa fare del pezzo."],
      ["guarda","Se fosse stato il collare troppo grande, la decisione sarebbe la stessa?"],
      ["concludi","Quando un pezzo fuori misura si può riprendere?"]
    ],
    concl: "Quando c’è ancora materiale da togliere: albero troppo grosso o foro troppo stretto.",
    sp: [
      "Fuori limite non vuol dire sempre da buttare. Impari a distinguere.",
      "Il foro era troppo largo, e il materiale tolto non si rimette. Per questo il pezzo è da scartare.",
      "Due misure buone su tre non salvano il pezzo: decide la peggiore."
    ] },
  { n: 8, tema: "Misurare bene", t: "Il calibro storto", liv: 2, min: 10, luogo: "classe", da: "lavora", pezzo: {veri:{D:33.9}}, avvio: {m:{k:"D",str:"grandi",x:46,th:3}}, mete: [{se:"tocca"},{se:"dritto"}],
    tappe: [
      ["fai","Premi «Chiudi» finché il calibro tocca il collare. Non forzare."],
      ["guarda","Quanto segna il calibro?"],
      ["cambia","Premi «Raddrizza» finché il calibro è dritto."],
      ["guarda","La misura è aumentata o è diminuita? Quanto segna ora?"],
      ["concludi","Come trovi la posizione giusta del calibro su un diametro?"]
    ],
    concl: "Lo muovo piano: la posizione giusta è quella che dà la misura più piccola.",
    sp: [
      "Il calibro tocca il pezzo anche quando è storto, ma non dice la verità.",
      "Da storto i becchi toccavano in diagonale, su una distanza più lunga del diametro.",
      "La quota è Ø34 con limiti 33,80 e 34. Con il calibro storto avresti dato per sbagliato un pezzo buono."
    ] },
  { n: 9, tema: "Misurare bene", t: "Non stringere il micrometro", liv: 2, min: 10, luogo: "classe", da: "lavora", pezzo: {mis:19.97}, avvio: {m:{k:"d1",str:"mic",x:21,th:0}}, mete: [{se:"scatti"},{se:"forzato"}],
    tappe: [
      ["fai","Chiudi con «Frizione» fino a tre scatti."],
      ["guarda","Quanto segna il micrometro?"],
      ["cambia","Ora sbaglia apposta: premi «Tamburo» e stringi ancora."],
      ["guarda","Quanto segna adesso? Il pezzo è diventato più piccolo?"],
      ["concludi","A che cosa serve la frizione?"]
    ],
    concl: "Fa stringere sempre con la stessa forza, quella giusta.",
    sp: [
      "Il micrometro misura i centesimi. A quel livello conta anche quanto stringi.",
      "Stringendo con il tamburo hai piegato un po’ l’arco dello strumento. Sono bastati tre centesimi.",
      "Stringere forte dà una misura falsa e rovina il micrometro. Non è una morsa."
    ] },
  { n: 10, tema: "Misurare bene", t: "Un truciolo di troppo", liv: 1, min: 8, luogo: "casa", da: "lavora", pezzo: {veri:{D:33.9},sporco:["D"]}, avvio: {m:{k:"D",str:"grandi",x:44,th:0}}, mete: [{se:"tocca"},{se:"pulito"}],
    tappe: [
      ["fai","Premi «Chiudi» finché il calibro tocca il pezzo."],
      ["guarda","Quanto segna? Vedi qualcosa sul pezzo?"],
      ["cambia","Premi «Pulisci il pezzo», poi chiudi di nuovo."],
      ["guarda","Quanto segna adesso?"],
      ["concludi","Che cosa fai sempre prima di misurare?"]
    ],
    concl: "Pulisco il pezzo e i becchi dello strumento.",
    sp: [
      "Una misura sbagliata non dipende sempre dagli occhi. Scopri un’altra causa.",
      "Il truciolo stava fra il becco e il pezzo. Il calibro ha misurato anche quello.",
      "I trucioli tagliano: si tolgono con il pennello, non con le dita."
    ] }
];
