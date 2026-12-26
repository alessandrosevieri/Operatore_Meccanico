// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "La forma del cono": "Punte, contropunte e portafrese hanno il codolo conico. Il cono centra e blocca senza viti.",
  "Inclinazione": "Il carrino si gira di un angolo solo. Se lo sbagli, il cono non appoggia nella sede.",
  "Al tornio": "Al tornio contano l’ordine delle regolazioni e la passata. Il cono si fa un po’ alla volta."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un cono e la sua sede, già pronti sul banco.",
  "banco": "Il pezzo con il cono e il suo disegno. Se cambi un valore, cambiano tutti e due.",
  "lavora": "Il pezzo nel tornio. L’utensile sta sul carrino, che si può girare.",
  "controlla": "Un cono già tornito da qualcun altro, sul banco."
};
export const LEZIONI = [
  { n: 1, tema: "La forma del cono", t: "Si blocca da solo", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [null,{se:"spinto"}],
    tappe: [
      ["fai","Guarda il cono e la sede. Confronta l’inclinazione dei due."],
      ["guarda","Il cono è più largo davanti o dietro?"],
      ["cambia","Spingi il cono nella sua sede."],
      ["guarda","Dove si è fermato? Quanta parte tocca la sede?"],
      ["concludi","Perché un cono resta fermo senza viti?"]
    ],
    concl: "I due coni hanno la stessa inclinazione: si toccano dappertutto e l’attrito li tiene.",
    sp: [
      "Molti utensili si montano solo spingendo un cono. Scopri perché basta.",
      "Il cono è entrato finché ha trovato la sede. Il contatto è lungo, quindi tiene bene.",
      "Se c’è un truciolo nella sede, il cono appoggia male e l’utensile gira storto."
    ] },
  { n: 2, tema: "La forma del cono", t: "Punta più sottile", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["d"], letture: ["dif","alfa"], mete: [null,{par:{d:20}}],
    tappe: [
      ["fai","Leggi sul disegno i due diametri e la lunghezza del cono."],
      ["guarda","Di quanti millimetri cala il diametro?"],
      ["cambia","Porta il diametro piccolo da 28 a 20."],
      ["guarda","Che cosa è successo all’inclinazione?"],
      ["concludi","Con la stessa lunghezza, da che cosa dipende l’inclinazione?"]
    ],
    concl: "Dalla differenza fra i due diametri: più è grande, più il cono è inclinato.",
    sp: [
      "Un cono si descrive con tre misure. Cambiandone una vedi quale effetto fa.",
      "La differenza è passata da 8 a 16 mm sulla stessa lunghezza. Il lato del cono scende di più.",
      "Se leggi male un diametro, l’angolo che calcoli è sbagliato e il cono non entra."
    ] },
  { n: 3, tema: "La forma del cono", t: "Lo stesso salto, più lungo", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["L"], letture: ["dif","alfa"], mete: [null,{par:{L:80}}],
    tappe: [
      ["fai","Leggi la lunghezza del cono e l’inclinazione."],
      ["guarda","La quota di 40 mm riguarda tutto il pezzo?"],
      ["cambia","Porta la lunghezza del cono da 40 a 80."],
      ["guarda","I diametri sono cambiati? E l’inclinazione?"],
      ["concludi","Come si fa un cono poco inclinato?"]
    ],
    concl: "Con poca differenza fra i diametri, oppure con una lunghezza grande.",
    sp: [
      "Due coni con gli stessi diametri possono essere molto diversi. Cambia la lunghezza e guarda.",
      "Lo stesso calo di 8 mm è distribuito sul doppio della lunghezza: il lato è meno inclinato.",
      "Se usi la lunghezza di tutto il pezzo, trovi un angolo troppo piccolo."
    ] },
  { n: 4, tema: "La forma del cono", t: "Due modi di scriverlo", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["con"], letture: ["dif","k"], mete: [null,{par:{con:true}}],
    tappe: [
      ["fai","Trova sul disegno il diametro grande e quello piccolo."],
      ["guarda","Quanti millimetri di lunghezza servono per perdere 1 mm di diametro?"],
      ["cambia","Premi «Quota con la conicità»."],
      ["guarda","Quale quota è sparita? Che cosa c’è al suo posto?"],
      ["concludi","Come trovi il diametro piccolo se c’è scritto 1:5?"]
    ],
    concl: "Divido la lunghezza per 5 e tolgo il risultato dal diametro grande: 36 − 8 = 28.",
    sp: [
      "Lo stesso cono si può quotare in due modi. Impari a passare da uno all’altro.",
      "Il pezzo è rimasto uguale. È cambiato solo il modo di scrivere il cono.",
      "La conicità è sul diametro. Se la conti sul raggio, tutto viene doppio."
    ] },
  { n: 5, tema: "Inclinazione", t: "Dal diametro al raggio", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["d"], letture: ["dif","a"], mete: [null,{par:{d:30}}],
    tappe: [
      ["fai","Leggi la differenza dei diametri e quanto si toglie sul raggio."],
      ["guarda","Che rapporto c’è fra i due numeri?"],
      ["cambia","Porta il diametro piccolo da 28 a 30."],
      ["guarda","La differenza è calata di 2 mm. Di quanto è calato l’altro numero?"],
      ["concludi","Perché l’utensile si sposta di metà della differenza?"]
    ],
    concl: "Il pezzo gira: quello che si toglie da un lato si toglie anche dall’altro.",
    sp: [
      "Il disegno parla di diametri, l’utensile lavora sul raggio. Qui vedi come si passa.",
      "Ogni millimetro in meno sul diametro è mezzo millimetro sul raggio.",
      "Se imposti la differenza intera, togli il doppio e il pezzo è da buttare."
    ] },
  { n: 6, tema: "Inclinazione", t: "Un lato solo", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["d"], letture: ["int","alfa"], mete: [null,{par:{d:32}}],
    tappe: [
      ["fai","Leggi l’angolo intero del cono e l’inclinazione del carrino."],
      ["guarda","Quale dei due è l’angolo fra l’asse e un lato?"],
      ["cambia","Porta il diametro piccolo da 28 a 32."],
      ["guarda","I due angoli sono cambiati. Il loro rapporto è cambiato?"],
      ["concludi","Quale dei due angoli imposti sul carrino?"]
    ],
    concl: "L’inclinazione, cioè metà dell’angolo intero.",
    sp: [
      "In un cono ci sono due angoli. È l’errore più comune: impari a non scambiarli.",
      "Il cono è diventato più dolce e i due angoli sono scesi insieme.",
      "Con il carrino girato di tutto l’angolo, il cono esce il doppio più inclinato."
    ] },
  { n: 7, tema: "Al tornio", t: "Gira il carrino", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {m:{ang:5,bl:true}}, mete: [{se:"libero"},{se:"girato"}],
    tappe: [
      ["fai","Il carrino è bloccato a 5°. Allentalo."],
      ["guarda","Se resta allentato mentre taglia, che cosa può succedere?"],
      ["cambia","Giralo a 5,7° e bloccalo di nuovo."],
      ["guarda","L’utensile e il suo carrello sono girati insieme?"],
      ["concludi","Perché l’angolo si imposta prima di sfiorare il pezzo?"]
    ],
    concl: "Girando il carrino la punta dell’utensile si sposta: lo zero preso prima non vale più.",
    sp: [
      "Il cono nasce dalla direzione in cui avanza l’utensile. Qui prepari quella direzione.",
      "Hai allentato, girato di sette decimi di grado e bloccato. Ora la direzione è quella del cono.",
      "Su un carrino vero i decimi di grado non sono segnati: si stimano, poi si prova e si misura."
    ] },
  { n: 8, tema: "Al tornio", t: "La prima passata", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {m:{ang:5.7,bl:true,zero:true}}, mete: [{se:"parte"},{se:"passata"}],
    tappe: [
      ["fai","Sposta l’utensile di 1,5 mm e avvia il tornio."],
      ["guarda","Quanto manca per arrivare ai 4 mm da togliere?"],
      ["cambia","Premi «Avanza» e aspetta la fine della passata."],
      ["guarda","Il cono è già lungo come sul disegno?"],
      ["concludi","Perché il cono non si fa in una passata sola?"]
    ],
    concl: "La passata sarebbe di 4 mm sul raggio: troppo per la placchetta.",
    sp: [
      "Un cono si allunga una passata dopo l’altra. Qui fai la prima.",
      "L’utensile ha tolto di più in punta e sempre meno verso il mandrino, fino a uscire dal pezzo.",
      "Se dopo la prima passata cambi l’angolo, i due pezzi di cono non combaciano."
    ] },
  { n: 9, tema: "Al tornio", t: "Il tornio non parte", liv: 1, min: 8, luogo: "casa", da: "lavora", pezzo: {}, avvio: {m:{ang:5.7,bl:true,zero:true,a:1}}, mete: [{se:"negata"},{se:"parte"}],
    tappe: [
      ["fai","Premi «Avvia il tornio» così com’è."],
      ["guarda","Che cosa manca? Leggi il messaggio."],
      ["cambia","Metti a posto le quattro cose e avvia di nuovo."],
      ["guarda","Che cosa succederebbe con la chiave ancora nel mandrino?"],
      ["concludi","Perché al tornio si tolgono i guanti?"]
    ],
    concl: "Una parte che gira può afferrare il guanto e tirare la mano.",
    sp: [
      "Prima di avviare si controlla sempre la stessa cosa, nello stesso ordine.",
      "Con chiave tolta, mani libere, occhiali e riparo chiuso il tornio è partito.",
      "In alcune macchine vere niente ti ferma: il controllo lo devi fare tu."
    ] },
  { n: 10, tema: "Al tornio", t: "Decidi tu", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {tagli:[{a:4,ang:11.4}]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Misura il diametro in punta e l’inclinazione."],
      ["guarda","Quale delle due misure è fuori?"],
      ["cambia","Decidi che cosa fare del pezzo."],
      ["guarda","Che numero riconosci in quell’inclinazione?"],
      ["concludi","Perché questo pezzo non è da buttare?"]
    ],
    concl: "Il cono è troppo corto, quindi c’è ancora materiale da togliere.",
    sp: [
      "Una misura giusta non basta a dire che il pezzo è buono. Impari a cercare la causa.",
      "Il diametro in punta è giusto, ma il cono sale troppo in fretta. Rimesso in macchina si può correggere.",
      "Se il carrino fosse stato troppo poco girato, il materiale mancherebbe e il pezzo sarebbe perso."
    ] }
];
