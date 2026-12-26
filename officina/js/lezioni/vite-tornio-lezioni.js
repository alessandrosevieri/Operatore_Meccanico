// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Il filetto": "Una vite trasforma un giro in un avanzamento. La sigla dice quanto.",
  "I conti": "Profondità, giri e passate si calcolano prima: al tornio non c’è tempo per pensarci.",
  "Al tornio": "Filettare è un lavoro di precisione e di prudenza: il carro corre verso il mandrino."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un pezzo nel tornio e un utensile a punta. Il mandrino si gira a mano.",
  "banco": "Una vite finita e il suo disegno. Se cambi un valore, cambiano tutti e due.",
  "lavora": "Il pezzo nel tornio, pronto da filettare.",
  "controlla": "Una vite già filettata da qualcun altro, sul banco."
};
export const LEZIONI = [
  { n: 1, tema: "Il filetto", t: "Un giro, un passo", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"due"},{se:"cinque"}],
    tappe: [
      ["fai","Premi «Gira il mandrino». Dopo due giri premi di nuovo per fermarlo."],
      ["guarda","Di quanto si è spostato l’utensile in due giri?"],
      ["cambia","Continua fino a cinque giri."],
      ["guarda","Quanti millimetri fa il carro a ogni giro?"],
      ["concludi","Perché il carro non può muoversi da solo, a piacere?"]
    ],
    concl: "Mandrino e carro devono restare legati, altrimenti il solco non torna mai nello stesso posto.",
    sp: [
      "Il filetto nasce da due movimenti insieme. Qui li vedi lentamente.",
      "A ogni giro il carro ha fatto sempre la stessa strada: quella strada è il passo.",
      "Se il collegamento fra mandrino e carro si stacca a metà, il filetto è rovinato."
    ] },
  { n: 2, tema: "Il filetto", t: "Un passo più grosso", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["p"], letture: ["sig","P"], mete: [null,{par:{p:3}}],
    tappe: [
      ["fai","Leggi la sigla e trova il passo."],
      ["guarda","Quale numero della sigla è il passo?"],
      ["cambia","Porta il passo da 2 a 3."],
      ["guarda","Il diametro esterno è cambiato? E le creste?"],
      ["concludi","Due viti M20 si possono avvitare nello stesso dado, se hanno passo diverso?"]
    ],
    concl: "No: serve lo stesso passo, oltre allo stesso diametro.",
    sp: [
      "Il diametro da solo non basta a dire quale vite è. Scopri che cosa manca.",
      "Le creste distano 3 mm invece di 2. Il disegno è cambiato solo nella sigla.",
      "Una vite che entra due giri e poi si blocca ha quasi sempre il passo sbagliato."
    ] },
  { n: 3, tema: "Il filetto", t: "Due filetti affiancati", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["due"], letture: ["sig","P","Ph"], mete: [null,{par:{due:true}}],
    tappe: [
      ["fai","Leggi la distanza fra due creste e quanto avanza la vite in un giro."],
      ["guarda","I due numeri sono uguali?"],
      ["cambia","Affianca un secondo filetto."],
      ["guarda","Quale dei due numeri è raddoppiato?"],
      ["concludi","Dove si usano viti che avanzano tanto in un giro?"]
    ],
    concl: "Dove serve muoversi in fretta: morse rapide, presse a mano, rubinetti.",
    sp: [
      "Passo e avanzamento sembrano la stessa cosa. Con due filetti si separano.",
      "In un giro la vite salta di due creste. Il profilo è rimasto uguale.",
      "Se imposti il passo al posto dell’avanzamento, i due filetti si mangiano a vicenda."
    ] },
  { n: 4, tema: "I conti", t: "Quanto è fondo", liv: 1, min: 8, luogo: "casa", pezzo: {p:2.5}, comandi: ["p"], letture: ["h","noc"], mete: [null,{par:{p:1.5}}],
    tappe: [
      ["fai","Leggi la profondità e il diametro sul fondo."],
      ["guarda","La profondità è più grande o più piccola del passo?"],
      ["cambia","Porta il passo da 2,5 a 1,5."],
      ["guarda","Come sono cambiati i due numeri?"],
      ["concludi","Perché per le pareti sottili si sceglie un passo fine?"]
    ],
    concl: "Il filetto è meno fondo, quindi resta più materiale.",
    sp: [
      "La profondità non si sceglie: viene dal passo. Vedi come.",
      "Con un passo più piccolo il triangolo del filetto è più basso.",
      "Se entri con la profondità di un passo grosso, la vite resta troppo sottile."
    ] },
  { n: 5, tema: "I conti", t: "Vite grossa, giri bassi", liv: 1, min: 8, luogo: "casa", pezzo: {d:16}, comandi: ["d"], letture: ["n","h"], mete: [null,{par:{d:30}}],
    tappe: [
      ["fai","Leggi i giri per filettare un M16 con passo 2."],
      ["guarda","Sono tanti o pochi, rispetto a una tornitura normale?"],
      ["cambia","Porta il diametro da 16 a 30."],
      ["guarda","Che cosa è cambiato? Che cosa è rimasto uguale?"],
      ["concludi","Perché si filetta così piano?"]
    ],
    concl: "A ogni giro il carro corre di un passo intero: serve tempo per fermarlo nella gola.",
    sp: [
      "In filettatura la velocità la decide anche la tua mano. Scopri perché.",
      "Un pezzo più grosso ha il bordo più veloce, quindi deve girare più piano.",
      "Con troppi giri l’utensile arriva alla testa prima che tu riesca a fermarlo."
    ] },
  { n: 6, tema: "I conti", t: "Poco alla volta", liv: 2, min: 10, luogo: "classe", pezzo: {p:1.5}, comandi: ["p"], letture: ["h","i"], mete: [null,{par:{p:3}}],
    tappe: [
      ["fai","Ogni passata entra al massimo di 0,4 mm. Leggi quante ne servono."],
      ["guarda","Quanto fa la profondità divisa per 0,4? Come si arrotonda?"],
      ["cambia","Porta il passo da 1,5 a 3."],
      ["guarda","Il passo è raddoppiato. E le passate?"],
      ["concludi","Perché si arrotonda sempre per eccesso?"]
    ],
    concl: "Con una passata in meno, ognuna sarebbe più grossa di 0,4 mm.",
    sp: [
      "Il numero di passate viene da una divisione, ma non è mai un numero con la virgola.",
      "Il filetto è due volte più fondo. Le passate non raddoppiano per via dell’arrotondamento.",
      "In un filetto l’utensile taglia su due fianchi: se entri troppo si spezza la punta."
    ] },
  { n: 7, tema: "Al tornio", t: "Prima di partire", liv: 1, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, mete: [{se:"scelti"},{se:"pronto"}],
    tappe: [
      ["fai","La vite è M20×2. Scegli avanzamento e angolo dell’utensile."],
      ["guarda","Perché l’avanzamento è uguale al passo?"],
      ["cambia","I giri calcolati sono 239. Scegli il valore più vicino sotto, poi sfiora il diametro."],
      ["guarda","Quale valore hai scelto?"],
      ["concludi","Che cosa succede se cambi avanzamento fra una passata e l’altra?"]
    ],
    concl: "L’utensile taglia fuori dal solco e rovina il filetto.",
    sp: [
      "Tre scelte e uno zero: se sono giusti, il resto viene da solo.",
      "Avanzamento 2, utensile da 60°, 200 giri. Lo zero è sul diametro esterno.",
      "Un utensile da 55° fa un filetto che sembra giusto, ma non si avvita."
    ] },
  { n: 8, tema: "Al tornio", t: "La prima passata", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {m:{av:2,ut:60,n:200,zero:true}}, mete: [{se:"parte"},{se:"passata"}],
    tappe: [
      ["fai","Imposta la prima profondità, 0,4 mm, e avvia il tornio."],
      ["guarda","Quanto manca per arrivare a 1,23 mm?"],
      ["cambia","Premi «Passata» e guarda il solco."],
      ["guarda","Il filetto è già a punta?"],
      ["concludi","Come fa la seconda passata a ricadere nello stesso solco?"]
    ],
    concl: "Mandrino e carro restano legati: a ogni giro l’utensile passa dallo stesso punto.",
    sp: [
      "La prima passata è leggera. Serve anche a controllare il passo prima di andare avanti.",
      "È comparso un solco a spirale, poco profondo. Le passate dopo lo allargano.",
      "Dopo la prima passata si ferma e si prova il contafiletti: correggere adesso è facile."
    ] },
  { n: 9, tema: "Al tornio", t: "La punta si spezza", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {m:{av:2,ut:60,n:200,zero:true,a:0.8}}, mete: [{se:"rotta"},{se:"passata"}],
    tappe: [
      ["fai","La profondità è già su 0,8 mm. Avvia e fai una passata."],
      ["guarda","Che cosa è successo?"],
      ["cambia","Sfiora di nuovo, imposta 0,4 mm e riprova."],
      ["guarda","Questa volta com’è andata?"],
      ["concludi","Perché in un filetto si entra meno che in una tornitura normale?"]
    ],
    concl: "L’utensile taglia su tutti e due i fianchi e la punta è sottile.",
    sp: [
      "Qui l’errore è voluto: serve a sapere dov’è il limite.",
      "Con metà profondità la punta ha retto. Il resto si toglie nelle passate dopo.",
      "Una scheggia di utensile resta nel solco e spezza anche la punta nuova. Va tolta."
    ] },
  { n: 10, tema: "Al tornio", t: "L’anello si blocca", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {tagli:[{pr:0,a:1.1,av:2,ut:60}]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai i quattro controlli."],
      ["guarda","Quali non tornano?"],
      ["cambia","Decidi che cosa fare della vite."],
      ["guarda","L’anello «non passa» si ferma: è un buon segno?"],
      ["concludi","Perché la vite si può ancora salvare?"]
    ],
    concl: "C’è ancora materiale da togliere: basta entrare un po’ di più.",
    sp: [
      "I due anelli vanno letti insieme. Uno solo può ingannare.",
      "Il passo è giusto, ma il filetto è profondo 1,1 invece di 1,23. Si riprende nello stesso solco.",
      "Per riprenderla bisogna ritrovare il solco: se l’utensile non ci ricade, si rovina tutto."
    ] }
];
