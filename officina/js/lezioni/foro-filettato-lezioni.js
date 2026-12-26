// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Sigla e passo": "Nella sigla c’è il diametro, nella tabella il passo. Con questi due numeri si prepara tutto il foro.",
  "Preparare il foro": "Se il preforo è sbagliato, il filetto non tiene oppure il maschio si spezza.",
  "Maschiare": "Il maschio è duro ma fragile. Se si rompe dentro il pezzo, spesso si butta tutto."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Una vite sopra un blocchetto di prova, già filettato e tagliato a metà.",
  "banco": "Un foro filettato visto in sezione e il suo disegno. Cambiano insieme.",
  "lavora": "Il blocchetto da lavorare, tagliato a metà per vedere dentro. È mostrato più grande del vero.",
  "controlla": "Un foro già filettato da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Sigla e passo", t: "Un giro, un passo", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"alcuni"},{se:"dieci"}],
    tappe: [
      ["fai","Premi «Avvita». Dopo qualche giro premi di nuovo per fermare la vite."],
      ["guarda","Leggi giri e discesa. Quanti millimetri scende a ogni giro?"],
      ["cambia","Riprendi e arriva a dieci giri."],
      ["guarda","Di quanto è scesa in tutto?"],
      ["concludi","Che cosa vuol dire «passo» di una filettatura?"]
    ],
    concl: "È quanto si sposta la vite a ogni giro completo.",
    sp: [
      "Il passo è il numero più importante di un filetto dopo il diametro. Qui lo vedi muoversi.",
      "Dieci giri hanno fatto dieci passi. Giri e discesa crescono sempre insieme.",
      "Con un passo sbagliato la vite entra per un giro o due, poi si blocca e rovina il filetto."
    ] },
  { n: 2, tema: "Sigla e passo", t: "Da M10 a M16", liv: 1, min: 8, luogo: "casa", pezzo: {giri:10}, comandi: ["M"], letture: ["passo","lungo"], mete: [null,{par:{M:16}}],
    tappe: [
      ["fai","Leggi la sigla sul disegno e il passo qui sotto."],
      ["guarda","Quanto è profondo il filetto con dieci giri?"],
      ["cambia","Passa da M10 a M16."],
      ["guarda","Che cosa è successo al passo e alla profondità? I giri sono cambiati?"],
      ["concludi","Il passo grosso è uguale per tutti i diametri?"]
    ],
    concl: "No. Nel passo grosso ISO cresce con il diametro, e si legge in tabella.",
    sp: [
      "La sigla M10 non scrive il passo. Impari che cambia da un diametro all’altro.",
      "Il passo è passato da 1,5 a 2. Con gli stessi giri il maschio è sceso di più.",
      "Usare il passo di un’altra vite fa sbagliare preforo e numero di giri."
    ] },
  { n: 3, tema: "Sigla e passo", t: "Filetto più lungo", liv: 2, min: 8, luogo: "casa", pezzo: {giri:8}, comandi: ["giri"], letture: ["passo","lungo"], mete: [null,{par:{giri:16}}],
    tappe: [
      ["fai","Leggi il passo e la profondità del filetto con 8 giri."],
      ["guarda","Come si passa da 8 giri a 12 mm?"],
      ["cambia","Porta i giri da 8 a 16."],
      ["guarda","La profondità è raddoppiata?"],
      ["concludi","Il disegno chiede 18 mm con passo 1,5. Quanti giri servono?"]
    ],
    concl: "12 giri: 18 diviso 1,5.",
    sp: [
      "Sul disegno c’è la profondità, con il maschio si contano i giri. Impari a passare dall’una agli altri.",
      "Il doppio dei giri ha dato il doppio della profondità. Il passo non è cambiato.",
      "Chi maschia senza contare i giri fa un filetto corto, oppure tocca il fondo."
    ] },
  { n: 4, tema: "Sigla e passo", t: "Linea grossa e linea fine", liv: 2, min: 8, luogo: "classe", pezzo: {M:12,giri:8}, comandi: ["M"], mete: [null,{par:{M:6}}],
    tappe: [
      ["fai","Nella sezione cerca le due linee ai lati del foro: una grossa e una fine."],
      ["guarda","Quale delle due è più lontana dall’asse?"],
      ["cambia","Passa da M12 a M6."],
      ["guarda","Le due linee sono ancora due? Come sono messe?"],
      ["concludi","Che cosa indicano la linea grossa e la linea fine?"]
    ],
    concl: "La grossa è il foro prima di filettare. La fine è il fondo del filetto, cioè il diametro scritto nella sigla.",
    sp: [
      "Un filetto non si disegna con tutti i denti. Impari il segno che si usa al loro posto.",
      "È cambiata la misura, ma il modo di disegnare è lo stesso.",
      "Se misuri la linea grossa pensando che sia M12, prendi il maschio sbagliato."
    ] },
  { n: 5, tema: "Preparare il foro", t: "Punta giusta e punta grande", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: 1, pezzo: {}, avvio: {fase:"fora",m:{z:22.5}}, mete: [{se:"giusto"},{se:"largo"}],
    tappe: [
      ["fai","Per M10 monta la punta 8,5. Togli la chiave, avvia e abbassa. Poi ferma il trapano."],
      ["guarda","Quanto materiale resta fra il foro e il diametro del filetto?"],
      ["cambia","Ora sbaglia apposta: monta la punta 10, togli la chiave, avvia e abbassa."],
      ["guarda","Quanto materiale trova adesso il maschio?"],
      ["concludi","Perché il preforo deve essere più piccolo del filetto?"]
    ],
    concl: "Il maschio deve avere materiale da tagliare. È da lì che nascono i denti.",
    sp: [
      "Prima del filetto si fa un foro più piccolo. Scopri che cosa succede se è troppo grande.",
      "Con 8,5 restava materiale per i denti. Con 10 non è rimasto niente.",
      "Un foro troppo largo non si recupera. La vite entra, ma non tiene."
    ] },
  { n: 6, tema: "Preparare il foro", t: "Spazio in fondo", liv: 2, min: 8, luogo: "casa", pezzo: {}, comandi: ["liberi"], letture: ["lungo","sotto"], mete: [null,{par:{liberi:1}}],
    tappe: [
      ["fai","Confronta la profondità del filetto e quella del foro."],
      ["guarda","Quanto spazio c’è sotto il filetto? Quanti passi sono?"],
      ["cambia","Porta i passi liberi da 3 a 1."],
      ["guarda","Quale quota è cambiata e quale no?"],
      ["concludi","A che cosa serve lo spazio sotto il filetto?"]
    ],
    concl: "La punta del maschio è conica e non filetta fino in fondo. Lì sotto si raccoglie anche il truciolo.",
    sp: [
      "Il foro è sempre più profondo del filetto. Impari quanto e perché.",
      "Hai accorciato il foro senza toccare il filetto. Lo spazio libero è sceso a un passo solo.",
      "Con poco spazio il maschio tocca il fondo e si spezza."
    ] },
  { n: 7, tema: "Preparare il foro", t: "L’imbocco svasato", liv: 1, min: 6, luogo: "casa", da: "lavora", pezzo: {}, avvio: {fase:"svasa",foro:8.5,prof:22.5}, mete: [null,{se:"svasato"}],
    tappe: [
      ["fai","Premi «Dentro» e guarda il bordo del foro in alto."],
      ["guarda","Com’è lo spigolo dell’imbocco?"],
      ["cambia","Premi «Svasa l’imbocco»."],
      ["guarda","Che cosa è cambiato all’imbocco?"],
      ["concludi","In che modo lo smusso aiuta il maschio?"]
    ],
    concl: "Lo guida al centro, così parte dritto. Toglie anche la bava.",
    sp: [
      "Fra il foro e il maschio c’è un lavoro piccolo ma importante.",
      "Lo spigolo è diventato un invito a cono. I primi denti del maschio appoggiano tutti insieme.",
      "Un maschio partito storto va avanti storto, e di solito si rompe."
    ] },
  { n: 8, tema: "Maschiare", t: "Mezzo giro indietro", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: 1, pezzo: {}, avvio: {fase:"maschia",foro:8.5,prof:22.5,sv:1,olio:1}, mete: [{se:"giro"},{se:"spezzato"}],
    tappe: [
      ["fai","Premi «Avvita» e fermati dopo circa un giro. Guarda la barra dello sforzo."],
      ["guarda","Lo sforzo è salito o è rimasto uguale?"],
      ["cambia","Premi «Indietro» per circa mezzo giro."],
      ["guarda","Che cosa è successo allo sforzo? I giri fatti sono diminuiti?"],
      ["concludi","Perché ogni tanto si torna indietro?"]
    ],
    concl: "Per spezzare il truciolo. Così non si incastra fra i denti e il maschio gira libero.",
    sp: [
      "Maschiare non è solo avvitare. Scopri che cosa si accumula fra i denti.",
      "Il truciolo si allungava e frenava il maschio. Tornando indietro si è spezzato.",
      "Chi ha fretta e non torna indietro sente il maschio duro solo quando è tardi."
    ] },
  { n: 9, tema: "Maschiare", t: "Sempre avanti", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: 1, pezzo: {}, avvio: {fase:"maschia",foro:8.5,prof:22.5,sv:1,olio:1}, mete: [{se:"giro"},{se:"rotto"}],
    tappe: [
      ["fai","Premi «Avvita» e fermati dopo circa un giro."],
      ["guarda","A che punto è la barra dello sforzo?"],
      ["cambia","Questa volta non tornare indietro: continua ad avvitare e guarda lo sforzo."],
      ["guarda","Che cosa è successo? Dopo quanti giri circa?"],
      ["concludi","Quale regola ti avrebbe salvato il maschio?"]
    ],
    concl: "Dopo ogni giro in avanti, mezzo giro indietro.",
    sp: [
      "In laboratorio non lo puoi provare: qui sì. Vedi che cosa succede senza spezzare il truciolo.",
      "Il truciolo ha riempito gli spazi fra i denti. Lo sforzo è salito fino alla rottura.",
      "Un maschio spezzato resta nel foro ed è durissimo da togliere. Spesso il pezzo è perso."
    ] },
  { n: 10, tema: "Maschiare", t: "La prova del tampone", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {fase:"maschia",foro:9,prof:22.5,sv:1,olio:1,giri:12,pos:12}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Il filetto è M10, con preforo 8,5. Prova i due lati del tampone e misura le profondità."],
      ["guarda","Che cosa fa il lato «non passa»? Che cosa dovrebbe fare?"],
      ["cambia","Dai il tuo giudizio."],
      ["guarda","Le profondità erano giuste. Perché allora il pezzo non va?"],
      ["concludi","Quale errore è stato fatto prima di maschiare?"]
    ],
    concl: "Il preforo era troppo grande, quindi i denti sono bassi.",
    sp: [
      "Un filetto si giudica con un calibro a due lati. Impari che cosa ti dice ognuno.",
      "Il lato «passa» controlla che la vite entri. Il lato «non passa» controlla che il filetto non sia largo.",
      "Controllare solo il lato «passa» fa sembrare buono anche un filetto che non tiene."
    ] }
];
