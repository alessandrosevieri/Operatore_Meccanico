// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Il simbolo": "Sul disegno il cordone non si disegna: c’è un simbolo. Chi salda deve saperlo leggere da solo.",
  "Quanto metallo": "Il filo che esce diventa cordone. Velocità della torcia e grossezza del cordone sono legate.",
  "Saldare e controllare": "Un cordone bello da fuori può non tenere. Contano la preparazione, le protezioni e il controllo."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Due lamiere a T e la torcia di una saldatrice a filo.",
  "leggi": "Il disegno del giunto: a sinistra la vista di fianco con il simbolo.",
  "banco": "Il giunto saldato e il suo disegno.",
  "lavora": "Il giunto da saldare, con la torcia e i comandi dell’impianto.",
  "controlla": "Un giunto già saldato da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Il simbolo", t: "Leggi la freccia", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 3, pezzo: {}, avvio: {let:{k:0}}, mete: [{se:"simbolo"},{se:"letto"}],
    tappe: [
      ["fai","Tocca il simbolo che dice «cordone d’angolo»."],
      ["guarda","Che forma ha? Dove punta la freccia?"],
      ["cambia","Tocca prima la misura della gola, poi la lunghezza."],
      ["guarda","Quale numero sta prima del triangolo e quale dopo?"],
      ["concludi","Che cosa ti dice «a4», poi il triangolo, poi 150?"]
    ],
    concl: "Un cordone d’angolo con gola di 4 mm, lungo 150 mm.",
    sp: [
      "Il simbolo dice tutto in poco spazio. Impari a leggerlo un pezzo alla volta.",
      "Hai trovato tipo, misura e lunghezza del cordone. La freccia dice dove va.",
      "Senza la lettera a, il numero può essere un lato: il cordone sarebbe più piccolo."
    ] },
  { n: 2, tema: "Il simbolo", t: "Gola e lato", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["a"], letture: ["z"], mete: [null,{par:{a:6}}],
    tappe: [
      ["fai","Leggi l’altezza di gola sul disegno e il lato qui sopra."],
      ["guarda","Quale dei due è più grande?"],
      ["cambia","Porta la gola da 4 a 6."],
      ["guarda","Di quanto è cresciuto il lato?"],
      ["concludi","Che differenza c’è fra gola e lato?"]
    ],
    concl: "La gola è l’altezza del triangolo. Il lato è quanto si appoggia sulla lamiera.",
    sp: [
      "Lo stesso cordone ha due misure. Se le scambi, il pezzo è debole.",
      "Il lato è sempre 1,41 volte la gola: crescono insieme.",
      "Un cordone con lato 4 ha una gola di soli 2,8 mm: tiene molto meno."
    ] },
  { n: 3, tema: "Il simbolo", t: "Quanto deve essere grande", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["s"], letture: ["min"], mete: [null,{par:{s:8}}],
    tappe: [
      ["fai","Leggi lo spessore della lamiera in piedi e la gola consigliata."],
      ["guarda","Quanto fa 0,7 per lo spessore?"],
      ["cambia","Porta lo spessore più sottile da 6 a 8."],
      ["guarda","La gola del disegno basta ancora?"],
      ["concludi","Quale spessore guardi, se le due lamiere sono diverse?"]
    ],
    concl: "Quello più sottile.",
    sp: [
      "Il cordone deve essere adatto alle lamiere, non il più grosso possibile.",
      "Con lamiere più spesse serve più gola. La regola 0,7 dà una prima misura.",
      "È una regola pratica: la misura che vale è quella scritta sul disegno."
    ] },
  { n: 4, tema: "Quanto metallo", t: "Piano o veloce", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"una"},{se:"due"}],
    tappe: [
      ["fai","Fai il primo cordone: la torcia va piano."],
      ["guarda","Com’è il cordone, grosso o sottile?"],
      ["cambia","Fai il secondo: la torcia va veloce."],
      ["guarda","Filo e corrente erano gli stessi. Che cosa è cambiato?"],
      ["concludi","Come fai a ottenere un cordone più sottile?"]
    ],
    concl: "Muovo la torcia più veloce.",
    sp: [
      "La grossezza del cordone non si regola solo sulla macchina. Vedi che cosa dipende dalla mano.",
      "Il filo esce sempre uguale. Se la torcia corre, ne resta meno in ogni punto.",
      "Troppo veloce fa un cordone stretto e debole. Troppo piano fa colare il metallo."
    ] },
  { n: 5, tema: "Quanto metallo", t: "Il doppio di gola", liv: 2, min: 12, luogo: "classe", pezzo: {a:3}, comandi: ["a"], letture: ["A","v"], mete: [null,{par:{a:6}}],
    tappe: [
      ["fai","Leggi l’area del cordone e la velocità della torcia."],
      ["guarda","Come si ottiene 9 partendo dalla gola?"],
      ["cambia","Raddoppia la gola: da 3 a 6."],
      ["guarda","L’area è raddoppiata anche lei?"],
      ["concludi","Perché un cordone inutilmente grosso costa caro?"]
    ],
    concl: "Con il doppio di gola servono il quadruplo di filo e di tempo.",
    sp: [
      "La gola cresce di poco, il metallo di molto. Qui vedi quanto.",
      "Con quattro volte il metallo la torcia deve andare quattro volte più piano.",
      "Più metallo vuol dire anche più calore: le lamiere si deformano."
    ] },
  { n: 6, tema: "Quanto metallo", t: "Meno filo", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["vf"], letture: ["Q","v","t"], mete: [null,{par:{vf:5}}],
    tappe: [
      ["fai","Leggi quanto metallo esce e quanto va veloce la torcia."],
      ["guarda","Quanti secondi servono per 150 mm?"],
      ["cambia","Riduci il filo da 8 a 5 metri al minuto."],
      ["guarda","Per avere lo stesso cordone, la torcia va più piano o più veloce?"],
      ["concludi","Se cambi la velocità del filo, che cosa devi cambiare anche tu?"]
    ],
    concl: "La velocità della torcia.",
    sp: [
      "Filo e torcia vanno regolati insieme. Cambiando il primo vedi che cosa fa il secondo.",
      "Esce meno metallo, quindi serve più tempo per riempire lo stesso cordone.",
      "Con meno filo cala anche la corrente: su una lamiera spessa il cordone può non fondere."
    ] },
  { n: 7, tema: "Saldare e controllare", t: "La torcia a metà", liv: 1, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {pulito:1,m:{riga:2,v:40,inc:60,gas:true}}, mete: [{se:"meta"},{se:"vel"}],
    tappe: [
      ["fai","La torcia è a 60°. Portala a metà fra le due lamiere."],
      ["guarda","Quanti gradi sono?"],
      ["cambia","La velocità calcolata è 39,3. Imposta il valore più vicino."],
      ["guarda","Verso quale lamiera andrebbe il metallo con la torcia a 60°?"],
      ["concludi","Che cosa succede se la torcia guarda di più una lamiera?"]
    ],
    concl: "Un lato del cordone viene lungo e l’altro corto.",
    sp: [
      "Un cordone buono ha i due lati uguali. Dipende da come tieni la torcia.",
      "A 45° il metallo si divide in parti uguali fra le due lamiere.",
      "Se un lato resta corto, da quella parte il giunto si apre."
    ] },
  { n: 8, tema: "Saldare e controllare", t: "Prima di accendere l’arco", liv: 1, min: 8, luogo: "casa", da: "lavora", pezzo: {}, avvio: {pulito:1,m:{riga:2,v:39,inc:45,gas:true}}, mete: [{se:"negata"},{se:"parte"}],
    tappe: [
      ["fai","Premi «Prendi la torcia» così com’è."],
      ["guarda","Quali protezioni mancano?"],
      ["cambia","Mettile tutte e riprova."],
      ["guarda","Quale protegge i polmoni?"],
      ["concludi","Perché devi avvisare chi ti sta vicino?"]
    ],
    concl: "La luce dell’arco brucia gli occhi anche a chi guarda da lontano.",
    sp: [
      "Qui i guanti si mettono, al tornio si tolgono. Ogni lavoro ha le sue protezioni.",
      "Con maschera, guanti e aspiratore puoi cominciare.",
      "Il bruciore agli occhi arriva ore dopo. Sul momento non ti accorgi di niente."
    ] },
  { n: 9, tema: "Saldare e controllare", t: "Un cordone intero", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {pulito:1,m:{riga:2,v:39,inc:45,gas:true}}, mete: [{se:"parte"},{se:"fatto"}],
    tappe: [
      ["fai","Leggi le regolazioni, poi prendi la torcia."],
      ["guarda","Il gas è aperto. A che cosa serve?"],
      ["cambia","Premi «Salda» e aspetta la fine del cordone."],
      ["guarda","Il cordone è venuto uguale dall’inizio alla fine?"],
      ["concludi","Perché un cordone si fa tutto di seguito?"]
    ],
    concl: "Dove ti fermi e riparti il metallo si raffredda e può nascere un difetto.",
    sp: [
      "Con le regolazioni giuste resta una cosa sola: una mano regolare. Qui la guardi.",
      "La torcia ha tenuto 39 cm al minuto per tutta la lunghezza.",
      "Il pezzo scotta anche quando non è più rosso. Si segna e si lascia raffreddare."
    ] },
  { n: 10, tema: "Saldare e controllare", t: "I buchini", liv: 2, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {pulito:1,cord:{riga:2,v:39,inc:45,gas:0,pulito:1}}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Misura la gola e i lati, poi guarda la superficie."],
      ["guarda","Le misure sono giuste? E la superficie?"],
      ["cambia","Decidi che cosa fare del giunto."],
      ["guarda","Quale regolazione era stata dimenticata?"],
      ["concludi","Perché non basta una seconda passata sopra?"]
    ],
    concl: "I pori restano dentro il cordone, coperti: il giunto resta debole.",
    sp: [
      "Un cordone può avere le misure giuste e non valere niente. Impari a guardarlo.",
      "L’aria è entrata nel metallo fuso e ha lasciato bolle. Il cordone è da scartare.",
      "In officina certi cordoni si possono togliere con la mola e rifare. Lo decide chi è responsabile."
    ] }
];
