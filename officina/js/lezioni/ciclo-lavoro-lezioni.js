// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "L’ordine": "Ogni fase ha bisogno di qualcosa che è stato fatto prima. L’ordine si decide sul foglio.",
  "I tempi": "Il tempo dice quanto costa un pezzo e quando sarà pronto. Si calcola prima di cominciare.",
  "Fare il pezzo": "Il ciclo si segue fase per fase, con l’utensile giusto e il materiale giusto da togliere."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Una barra nel mandrino del tornio, con lo spigolo ancora vivo.",
  "leggi": "Il disegno del perno e l’elenco delle fasi, in disordine.",
  "banco": "Il perno finito e il suo disegno.",
  "lavora": "Il posto di lavoro, con il pezzo come è arrivato fin qui.",
  "controlla": "Un perno già finito da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "L’ordine", t: "Lo smusso sparito", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"fatto"},{se:"sparito"}],
    tappe: [
      ["fai","Premi «Fai lo smusso» e guarda lo spigolo."],
      ["guarda","Com’è lo spigolo adesso?"],
      ["cambia","Premi «Tornisci»."],
      ["guarda","Che fine ha fatto lo smusso?"],
      ["concludi","Quando si fa lo smusso, prima o dopo la tornitura?"]
    ],
    concl: "Dopo: altrimenti l’utensile lo porta via.",
    sp: [
      "Due lavorazioni giuste nell’ordine sbagliato danno un pezzo sbagliato.",
      "Lo smusso era fatto bene, ma stava sul materiale da togliere.",
      "Rifare una fase costa tempo e una presa in più. Meglio pensarci prima."
    ] },
  { n: 2, tema: "L’ordine", t: "Che cosa manca prima", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 5, pezzo: {}, avvio: {let:{k:4},ordine:[]}, mete: [null,{se:"primo"}],
    tappe: [
      ["fai","Prova a mettere per primo lo smusso."],
      ["guarda","Che cosa ti risponde il programma?"],
      ["cambia","Metti per prima la fase giusta."],
      ["guarda","Quali fasi si possono fare subito dopo?"],
      ["concludi","Quale domanda ti fai davanti a ogni fase?"]
    ],
    concl: "Che cosa deve esserci già sul pezzo?",
    sp: [
      "Non serve imparare l’ordine a memoria. Basta capire che cosa serve a ogni fase.",
      "Senza lo spezzone non si comincia: il taglio è l’unica fase che non ha bisogno di altre.",
      "Se la risposta è «non lo so», fermati e chiedi prima di accendere la macchina."
    ] },
  { n: 3, tema: "L’ordine", t: "Il ciclo intero", liv: 2, min: 12, luogo: "classe", da: "leggi", fino: 5, pezzo: {}, avvio: {let:{k:4},ordine:[]}, mete: [{se:"duefasi"},{se:"ciclo"}],
    tappe: [
      ["fai","Metti le prime due fasi del ciclo."],
      ["guarda","Perché la faccia si spiana prima di fare il foro da centro?"],
      ["cambia","Metti in ordine tutte le altre."],
      ["guarda","Quale fase hai messo subito prima della finitura?"],
      ["concludi","In un ciclo, che cosa si fa prima: togliere tanto o finire?"]
    ],
    concl: "Prima si toglie tanto, poi si finisce.",
    sp: [
      "Sette fasi da mettere in fila. Costruisci un ciclo completo, ragionando.",
      "Taglio, facce, centro, sgrossatura, poi finitura, gola e smusso. La gola può stare anche prima della finitura.",
      "Un ciclo può avere più ordini giusti. Quelli sbagliati sono quelli che rovinano una fase già fatta."
    ] },
  { n: 4, tema: "I tempi", t: "Barra più grossa", liv: 1, min: 10, luogo: "casa", pezzo: {D:35,d:25}, comandi: ["D"], letture: ["n","i","t"], mete: [null,{par:{D:50}}],
    tappe: [
      ["fai","Leggi giri, passate e tempo di sgrossatura."],
      ["guarda","Da quale diametro partono i giri: barra o finito?"],
      ["cambia","Usa una barra da 50 invece che da 35."],
      ["guarda","Come sono cambiati i tre numeri?"],
      ["concludi","Perché conviene partire da una barra vicina alla misura finita?"]
    ],
    concl: "Si toglie meno materiale, con meno passate e meno tempo.",
    sp: [
      "Il pezzo finito è lo stesso, ma la strada per arrivarci cambia molto.",
      "Una barra grossa gira più piano e ha più materiale da togliere: il tempo cresce due volte.",
      "Il materiale tolto si paga e diventa truciolo."
    ] },
  { n: 5, tema: "I tempi", t: "Un acciaio più duro", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["vc"], letture: ["n","i","t"], mete: [null,{par:{vc:70}}],
    tappe: [
      ["fai","Leggi i tre numeri per il C45."],
      ["guarda","Quale dei tre dipende dal materiale?"],
      ["cambia","Passa al 42CrMo4."],
      ["guarda","Che cosa è cambiato? Che cosa è rimasto uguale?"],
      ["concludi","Perché un acciaio più duro costa di più anche da lavorare?"]
    ],
    concl: "Si taglia più piano, quindi ogni pezzo occupa la macchina più a lungo.",
    sp: [
      "Il materiale entra nel tempo passando per la velocità di taglio.",
      "La velocità scende da 90 a 70 metri al minuto: meno giri, stesso percorso.",
      "Se lasci i giri del C45, la placchetta si consuma in fretta."
    ] },
  { n: 6, tema: "I tempi", t: "Più materiale da togliere", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["d"], letture: ["i","t","T","q"], mete: [null,{par:{d:25}}],
    tappe: [
      ["fai","Leggi il tempo di sgrossatura e il tempo di un pezzo."],
      ["guarda","Quale parte del tempo è sgrossatura: tanta o poca?"],
      ["cambia","Porta il diametro finito da 31 a 25."],
      ["guarda","Le passate da 3 sono diventate 5. E i pezzi in un’ora?"],
      ["concludi","Dove guarderesti per risparmiare tempo su questo pezzo?"]
    ],
    concl: "Sulle altre fasi: prese, facce e spostamenti pesano di più.",
    sp: [
      "Verrebbe da pensare che conti solo il taglio. Guarda i numeri interi.",
      "Due passate in più costano meno di un minuto. Il resto del ciclo è rimasto uguale.",
      "Correre con l’avanzamento per guadagnare pochi secondi rovina la superficie."
    ] },
  { n: 7, tema: "I tempi", t: "Un pezzo o cinquanta", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["N"], letture: ["T","H"], mete: [null,{par:{N:50}}],
    tappe: [
      ["fai","La preparazione dura 30 minuti. Leggi i minuti per un pezzo solo."],
      ["guarda","Quanto pesa la preparazione su quel pezzo?"],
      ["cambia","Porta il lotto da 1 a 50 pezzi."],
      ["guarda","Quanto costa in minuti ogni pezzo, adesso?"],
      ["concludi","Perché un pezzo singolo costa molto di più?"]
    ],
    concl: "La preparazione si fa comunque e nessun altro pezzo la divide.",
    sp: [
      "Il cliente chiede un pezzo e si stupisce del prezzo. Qui trovi la spiegazione.",
      "I 30 minuti si sono divisi fra 50 pezzi: 36 secondi a testa.",
      "Il primo pezzo del lotto si misura subito. Se è sbagliato, lo sono anche gli altri 49."
    ] },
  { n: 8, tema: "Fare il pezzo", t: "Lascia il materiale", liv: 1, min: 8, luogo: "casa", da: "lavora", pronta: true, pezzo: {}, avvio: {x:{lt:70,sp:0,df:32},m:{ut:"sega"}}, mete: [{se:"ottanta"},{se:"giusto"}],
    tappe: [
      ["fai","Il pezzo finito è lungo 80. Porta il taglio a 80."],
      ["guarda","Se tagli così, quanto resta dopo avere spianato le due facce?"],
      ["cambia","Aggiungi il materiale da spianare: 1 mm per faccia."],
      ["guarda","Quale lunghezza hai impostato?"],
      ["concludi","Perché lo spezzone è più lungo del pezzo?"]
    ],
    concl: "Le facce tagliate dalla sega sono storte: il materiale in più serve a spianarle.",
    sp: [
      "Il taglio non si fa alla misura del disegno. Scopri che cosa bisogna aggiungere.",
      "Gli 82 mm diventano 80 dopo la spianatura delle due facce.",
      "Tagliare a 80 è l’errore che si scopre solo alla fine, quando il pezzo è finito."
    ] },
  { n: 9, tema: "Fare il pezzo", t: "L’ultimo mezzo millimetro", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {fatte:["taglio","spiana","centro","sgrossa"],lt:82,sp:1,p:3,tn:630,x:{lt:82,sp:0,df:32}}, mete: [{se:"fin"},{se:"finito"}],
    tappe: [
      ["fai","Il pezzo è sgrossato a Ø32. Scegli l’utensile per finire."],
      ["guarda","Quanto materiale resta sul raggio?"],
      ["cambia","Imposta Ø30,95, avvia e finisci il diametro."],
      ["guarda","Perché 30,95 e non 31?"],
      ["concludi","Perché la finitura si fa con una passata piccola?"]
    ],
    concl: "L’utensile spinge poco, il pezzo non si flette e la superficie viene liscia.",
    sp: [
      "La sgrossatura toglie il materiale, la finitura fa la misura. Qui fai la seconda.",
      "Una passata leggera ha portato il diametro al centro della tolleranza.",
      "Se punti proprio al limite, basta poco per uscire."
    ] },
  { n: 10, tema: "Fare il pezzo", t: "Due millimetri in meno", liv: 2, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {fatte:["taglio","spiana","centro","sgrossa","finisce","gola","smussa"],ordine:["taglio","spiana","centro","sgrossa","finisce","gola","smussa"],lt:80,sp:1,df:30.95,p:3,tn:630}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai le tre misure e confrontale con il disegno."],
      ["guarda","Quale misura è fuori? Di quanto?"],
      ["cambia","Decidi che cosa fare del pezzo."],
      ["guarda","In quale fase è nato l’errore?"],
      ["concludi","Si poteva scoprire prima?"]
    ],
    concl: "Sì: bastava misurare lo spezzone prima di metterlo nel tornio.",
    sp: [
      "L’errore si vede alla fine, ma può essere nato all’inizio. Impari a risalire.",
      "Lo spezzone era tagliato alla misura finita. Spianando le facce si sono persi 2 mm.",
      "Sei fasi fatte bene su uno spezzone sbagliato sono tempo buttato."
    ] }
];
