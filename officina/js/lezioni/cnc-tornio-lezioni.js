// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Le coordinate": "Il programma non conosce le quote del disegno: vuole punti, tutti dallo stesso zero.",
  "Le righe": "Ogni riga fa una cosa sola. Leggerle una per una è il modo per trovare un errore.",
  "Il ciclo": "La macchina esegue tutto, anche gli sbagli. Per questo si prova prima di tagliare."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un tornio CNC con il pezzo già sgrossato e la punta pronta.",
  "banco": "Il pezzo finito e il suo disegno. Il cerchietto bianco e nero è lo zero.",
  "lavora": "Il tornio e il programma di finitura, riga per riga.",
  "controlla": "Un perno già fatto con un programma da controllare."
};
export const LEZIONI = [
  { n: 1, tema: "Le coordinate", t: "Rapido e lavoro", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"rapido"},{se:"lavoro"}],
    tappe: [
      ["fai","Esegui la riga G00 e guarda la punta."],
      ["guarda","La punta ha toccato il pezzo?"],
      ["cambia","Esegui la riga G01."],
      ["guarda","Quale dei due movimenti è più veloce?"],
      ["concludi","Quando si usa G00 e quando G01?"]
    ],
    concl: "G00 fuori dal pezzo, per avvicinarsi. G01 quando si taglia.",
    sp: [
      "Due codici, due velocità. Confonderli è l’errore più pericoloso.",
      "Il rapido ha portato la punta vicino. Il lavoro l’ha fatta avanzare nel materiale.",
      "Un G00 dentro il pezzo è un urto: la macchina non sa che lì c’è del metallo."
    ] },
  { n: 2, tema: "Le coordinate", t: "X è un diametro", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["c"], letture: ["x1","r2"], mete: [null,{par:{c:3}}],
    tappe: [
      ["fai","Lo smusso è di 2 mm. Leggi X all’inizio dello smusso."],
      ["guarda","Il diametro è 24. Perché X è 20 e non 22?"],
      ["cambia","Porta lo smusso da 2 a 3."],
      ["guarda","Quanto vale X adesso?"],
      ["concludi","Che cosa scrivi al posto di X: un raggio o un diametro?"]
    ],
    concl: "Un diametro.",
    sp: [
      "La punta sta da una parte sola, ma il numero che scrivi vale per tutto il diametro.",
      "Ogni millimetro di smusso toglie due millimetri a X.",
      "Se scrivi il raggio, la punta entra fino a metà pezzo."
    ] },
  { n: 3, tema: "Le coordinate", t: "Z ha il segno meno", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["L1"], letture: ["r3","rf"], mete: [null,{par:{L1:36}}],
    tappe: [
      ["fai","Trova lo zero sul disegno e leggi le due righe."],
      ["guarda","Dove finisce il primo diametro, in Z?"],
      ["cambia","Porta il gradino da 26 a 36."],
      ["guarda","Quali numeri sono cambiati nelle righe?"],
      ["concludi","Perché dentro il pezzo Z è negativo?"]
    ],
    concl: "Lo zero è sulla faccia libera e la punta va verso il mandrino.",
    sp: [
      "Lo zero è un punto preciso. Da lì si conta in due direzioni.",
      "Il gradino è più lungo, quindi la punta deve andare più avanti nel pezzo.",
      "Senza il segno meno la punta si allontana dal pezzo e taglia l’aria."
    ] },
  { n: 4, tema: "Le righe", t: "Quote in catena", liv: 2, min: 12, luogo: "classe", pezzo: {}, comandi: ["due"], letture: ["r3","rf"], mete: [null,{par:{due:true}}],
    tappe: [
      ["fai","Leggi la riga che arriva alla barra."],
      ["guarda","A quale Z finisce il gradino?"],
      ["cambia","Aggiungi un secondo gradino, lungo 15 mm."],
      ["guarda","Sul disegno c’è 15. Nella riga che numero c’è?"],
      ["concludi","Come passi dalle quote in catena alle Z del programma?"]
    ],
    concl: "Sommo tutte le lunghezze partendo dalla faccia.",
    sp: [
      "Il disegno conta da un gradino all’altro. Il programma conta sempre dallo zero.",
      "La Z del secondo gradino comprende anche il primo.",
      "Scrivere −15 riporta la punta indietro, dentro il pezzo già finito."
    ] },
  { n: 5, tema: "Le righe", t: "Giri e avanzamento", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["d"], letture: ["n","u"], mete: [null,{par:{d:32}}],
    tappe: [
      ["fai","Leggi i giri e i millimetri al minuto."],
      ["guarda","L’avanzamento è 0,15 mm a giro. Come si ottiene 318?"],
      ["cambia","Porta il diametro da 24 a 32."],
      ["guarda","Che cosa è successo ai due numeri?"],
      ["concludi","Perché su un pezzo più grosso il ciclo dura di più?"]
    ],
    concl: "Gira più piano, quindi anche la punta avanza più piano.",
    sp: [
      "Nel programma scrivi F a giro. Sullo schermo della macchina leggi i millimetri al minuto.",
      "Meno giri vuol dire meno avanzamenti in un minuto.",
      "Se lo schermo segna un valore molto diverso dal tuo conto, fermati e controlla F."
    ] },
  { n: 6, tema: "Le righe", t: "Trova l’errore", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {pr:[{g:0,x:20,z:2},{g:1,x:20,z:0},{g:1,x:24,z:-2},{g:0,x:24,z:-26},{g:1,x:40,z:-26},{g:0,x:60,z:40}],riga:3}, mete: [{se:"urto"},{se:"pulito"}],
    tappe: [
      ["fai","Il programma è scritto. Fai la prova grafica."],
      ["guarda","In quale riga c’è l’urto? Che cosa ha di sbagliato?"],
      ["cambia","Correggi la riga e ripeti la prova grafica."],
      ["guarda","Come è cambiato il colore del percorso?"],
      ["concludi","Quanto costa un errore trovato sullo schermo?"]
    ],
    concl: "Niente. In macchina costa la placchetta, il pezzo e a volte il mandrino.",
    sp: [
      "Leggere un programma scritto da altri è un lavoro di tutti i giorni.",
      "Le coordinate erano giuste: era sbagliato solo il tipo di movimento.",
      "La prova grafica vede gli urti, non le misure sbagliate. Il profilo va confrontato con il disegno."
    ] },
  { n: 7, tema: "Il ciclo", t: "Scrivi una riga", liv: 1, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {pr:[{g:0,x:20,z:2},{g:1,x:20,z:0},{g:1,x:24,z:-2},{g:0,x:0,z:0},{g:1,x:40,z:-26},{g:0,x:60,z:40}],riga:3}, mete: [{se:"meta"},{se:"riga"}],
    tappe: [
      ["fai","La riga N50 tornisce il primo diametro. Scegli il movimento e imposta X 24."],
      ["guarda","La riga prima finiva a X 24. Perché X si ripete?"],
      ["cambia","Ora imposta Z −26."],
      ["guarda","Come leggi a voce la riga che hai scritto?"],
      ["concludi","La riga dice dove va la punta o quanto si sposta?"]
    ],
    concl: "Dove va. Il punto di partenza è quello della riga prima.",
    sp: [
      "Una riga è una frase breve: come muoversi e dove arrivare.",
      "Movimento di lavoro, stesso diametro, nuova profondità. La punta percorre il gradino.",
      "Se sbagli una riga, anche quella dopo parte dal punto sbagliato."
    ] },
  { n: 8, tema: "Il ciclo", t: "La porta", liv: 1, min: 6, luogo: "casa", da: "lavora", pezzo: {}, avvio: {pr:[{g:0,x:20,z:2},{g:1,x:20,z:0},{g:1,x:24,z:-2},{g:1,x:24,z:-26},{g:1,x:40,z:-26},{g:0,x:60,z:40}],graf:1}, mete: [{se:"negata"},{se:"parte"}],
    tappe: [
      ["fai","Il programma è provato. Premi «Prepara la macchina»."],
      ["guarda","Che cosa manca?"],
      ["cambia","Sistema tutto e riprova."],
      ["guarda","Che cosa ferma la porta, oltre ai trucioli?"],
      ["concludi","Perché la macchina non parte con la porta aperta?"]
    ],
    concl: "La punta si muove da sola e in fretta: le mani devono stare fuori.",
    sp: [
      "Sulla macchina automatica il pericolo arriva senza preavviso.",
      "Chiave tolta, occhiali e porta chiusa: la macchina può partire.",
      "Bloccare l’interruttore della porta per guardare meglio è vietato, e ha già fatto molti feriti."
    ] },
  { n: 9, tema: "Il ciclo", t: "Segui le righe", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {pr:[{g:0,x:20,z:2},{g:1,x:20,z:0},{g:1,x:24,z:-2},{g:1,x:24,z:-26},{g:1,x:40,z:-26},{g:0,x:60,z:40}],graf:1}, mete: [{se:"parte"},{se:"finito"}],
    tappe: [
      ["fai","Prepara la macchina e rileggi il programma."],
      ["guarda","In quale riga la punta comincia a tagliare?"],
      ["cambia","Avvia il ciclo e segui la riga accesa."],
      ["guarda","In quale riga il movimento è stato più veloce?"],
      ["concludi","Che cosa guardi durante il primo ciclo di un programma nuovo?"]
    ],
    concl: "La riga in esecuzione e la distanza che manca, con la mano vicino all’arresto.",
    sp: [
      "Il programma scorre e la punta obbedisce. Impari a seguirli insieme.",
      "Avvicinamento, smusso, diametro, uscita: sei righe per tutto il profilo.",
      "Il primo pezzo si fa a velocità ridotta. Gli altri a velocità piena."
    ] },
  { n: 10, tema: "Il ciclo", t: "Dalla misura alla riga", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {pr:[{g:0,x:20,z:2},{g:1,x:20,z:0},{g:1,x:24,z:-2},{g:1,x:24,z:-22},{g:1,x:40,z:-22},{g:0,x:60,z:40}],cnc:[{g:0,x:20,z:2},{g:1,x:20,z:0},{g:1,x:24,z:-2},{g:1,x:24,z:-22},{g:1,x:40,z:-22},{g:0,x:60,z:40}],eseguito:1}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai le tre misure e confrontale con il disegno."],
      ["guarda","Quale misura è sbagliata? Di quanto?"],
      ["cambia","Decidi che cosa fare del pezzo."],
      ["guarda","Quale numero del programma va cambiato?"],
      ["concludi","Se il programma è sbagliato, che cosa succede al secondo pezzo?"]
    ],
    concl: "Viene sbagliato uguale: la macchina ripete.",
    sp: [
      "Una misura sbagliata porta a una riga precisa. Impari a risalire.",
      "Mancano 4 mm di tornitura. C’è ancora materiale, quindi si corregge e si rilancia.",
      "Se la Z fosse stata troppo grande, il pezzo sarebbe perso."
    ] }
];
