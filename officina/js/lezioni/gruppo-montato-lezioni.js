// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Il disegno d’insieme": "Tanti pezzi su un foglio solo. I numeri dicono chi sono, la posizione dice in che ordine vanno.",
  "I conti": "Quanto spazio resta e quanto scaldare: due conti piccoli che decidono quanto dura il cuscinetto.",
  "Il montaggio": "Un pezzo montato male si rovina al primo avvio. L’ordine e la temperatura contano come le misure."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un albero e un cuscinetto. Il foro è di pochi millesimi più piccolo.",
  "leggi": "Il disegno d’insieme, con i numeri dei pezzi.",
  "banco": "Il gruppo montato e il suo disegno. Il rasamento è ingrandito.",
  "lavora": "L’albero, i pezzi da montare e il riscaldatore.",
  "controlla": "Un gruppo già montato da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Il disegno d’insieme", t: "Freddo e caldo", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"freddo"},{se:"caldo"}],
    tappe: [
      ["fai","Prova a infilare il cuscinetto freddo."],
      ["guarda","Dove si è fermato?"],
      ["cambia","Ora è caldo. Riprova."],
      ["guarda","Il cuscinetto è lo stesso. Che cosa è cambiato?"],
      ["concludi","Che cosa succede quando si raffredda?"]
    ],
    concl: "Si stringe sull’albero e resta fermo.",
    sp: [
      "Il calore allarga i metalli. Qui lo usi come un attrezzo.",
      "A 85 gradi il foro è diventato più grande dell’albero, e il cuscinetto è scivolato in fondo.",
      "A martellate entrerebbe lo stesso, ma con le piste segnate. Durerebbe poche ore."
    ] },
  { n: 2, tema: "Il disegno d’insieme", t: "Segui i numeri", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 3, pezzo: {}, avvio: {let:{k:0}}, mete: [{se:"cuscinetto"},{se:"letto"}],
    tappe: [
      ["fai","Tocca il numero del cuscinetto."],
      ["guarda","Da che cosa lo riconosci nel disegno?"],
      ["cambia","Tocca il numero dell’anello nella gola, poi la quota che li comprende tutti."],
      ["guarda","Quali pezzi stanno fra lo spallamento e la gola?"],
      ["concludi","A che cosa serve il numero nel cerchietto?"]
    ],
    concl: "Rimanda alla distinta: nome, quantità e sigla per ordinarlo.",
    sp: [
      "Un disegno d’insieme non dà le misure di ogni pezzo. Dice chi c’è e dove sta.",
      "Hai trovato cuscinetto, anello e la quota che chiude la fila.",
      "Un pezzo sottile come il rasamento si dimentica facilmente. Conta i numeri."
    ] },
  { n: 3, tema: "Il disegno d’insieme", t: "Un pezzo in più", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["due"], letture: ["L","g"], mete: [null,{par:{due:true}}],
    tappe: [
      ["fai","Leggi la distanza fra spallamento e gola, e lo spazio che resta."],
      ["guarda","Quali pezzi togli da 20,25 per arrivare a 0,5?"],
      ["cambia","Aggiungi un distanziale da 8 mm."],
      ["guarda","La distanza è cresciuta di 8. E lo spazio che resta?"],
      ["concludi","Che cosa fai con ogni pezzo nuovo che trovi nella fila?"]
    ],
    concl: "Tolgo anche il suo spessore.",
    sp: [
      "Più pezzi in fila, più numeri da togliere. Il ragionamento resta lo stesso.",
      "La gola si è spostata per fare posto al distanziale.",
      "Se dimentichi un pezzo nel conto, il rasamento viene sbagliato di diversi millimetri."
    ] },
  { n: 4, tema: "I conti", t: "La gola è più lontana", liv: 1, min: 10, luogo: "casa", pezzo: {}, comandi: ["go"], letture: ["g","s"], mete: [null,{par:{go:0.2}}],
    tappe: [
      ["fai","Leggi lo spazio che resta e il rasamento."],
      ["guarda","Perché il rasamento è più sottile dello spazio?"],
      ["cambia","Allontana la gola di 0,2 mm."],
      ["guarda","Quale rasamento serve adesso?"],
      ["concludi","Perché il rasamento si sceglie dopo avere misurato i pezzi?"]
    ],
    concl: "Ogni pezzo ha la sua tolleranza: lo spazio vero si conosce solo misurando.",
    sp: [
      "Il rasamento corregge gli errori piccoli di tutti gli altri pezzi.",
      "Due decimi di spazio in più, due decimi di rasamento in più. Il gioco resta 0,1.",
      "Senza gioco, l’albero caldo si allunga e schiaccia il cuscinetto."
    ] },
  { n: 5, tema: "I conti", t: "Meno stretto, meno caldo", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["u"], letture: ["dT","T"], mete: [null,{par:{u:0.008}}],
    tappe: [
      ["fai","Leggi quanto scaldare e la temperatura da raggiungere."],
      ["guarda","Perché la temperatura è 20 gradi più alta dell’aumento?"],
      ["cambia","Porta l’interferenza da 0,014 a 0,008 mm."],
      ["guarda","Che cosa è successo alla temperatura?"],
      ["concludi","Perché serve scaldare anche con un’interferenza piccola?"]
    ],
    concl: "Serve anche un po’ d’aria, altrimenti si blocca mentre lo infili.",
    sp: [
      "Pochi millesimi decidono i gradi. Vedi il legame.",
      "Il foro deve allargarsi meno, quindi basta meno calore.",
      "Scaldare «un po’ di più per sicurezza» è un errore: oltre 110 gradi l’acciaio cambia."
    ] },
  { n: 6, tema: "I conti", t: "Un foro più grande", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["d"], letture: ["dT","T"], mete: [null,{par:{d:60}}],
    tappe: [
      ["fai","L’albero è da 40. Leggi la temperatura."],
      ["guarda","È sotto il massimo di 110 gradi?"],
      ["cambia","Passa a un albero da 60, con la stessa interferenza."],
      ["guarda","La temperatura è salita o scesa?"],
      ["concludi","Perché un cuscinetto grande si monta più facilmente a caldo?"]
    ],
    concl: "A parità di gradi un foro più grande si allarga di più.",
    sp: [
      "Verrebbe da pensare che un pezzo più grosso vada scaldato di più. Controlla.",
      "Ogni millimetro si allunga un po’: con 60 millimetri la somma è maggiore.",
      "Un pezzo grosso però ci mette più tempo a scaldarsi dentro. Il fuori inganna."
    ] },
  { n: 7, tema: "Il montaggio", t: "Scalda quanto serve", liv: 1, min: 8, luogo: "casa", da: "lavora", pronta: true, pezzo: {}, mete: [{se:"impostata"},{se:"calda"}],
    tappe: [
      ["fai","Il conto dà 91 °C. Imposta i 5 gradi subito sopra."],
      ["guarda","Quanto hai impostato?"],
      ["cambia","Premi «Scalda»."],
      ["guarda","Da che cosa capisci che è caldo, senza toccarlo?"],
      ["concludi","Perché non si scalda con la fiamma?"]
    ],
    concl: "La fiamma scalda in un punto solo e lì supera subito i 110 gradi.",
    sp: [
      "Un cuscinetto a 95 gradi sembra uguale a uno freddo. È questo il pericolo.",
      "Il riscaldatore ha portato tutto l’anello alla stessa temperatura.",
      "I guanti termici si mettono prima di avvicinarsi, non dopo avere sentito il calore."
    ] },
  { n: 8, tema: "Il montaggio", t: "Fino in fondo", liv: 2, min: 8, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {T:95,Ti:95}, mete: [{se:"parte"},{se:"infilato"}],
    tappe: [
      ["fai","Il cuscinetto è a 95 °C. Prendilo."],
      ["guarda","Quanto tempo hai prima che si raffreddi: tanto o poco?"],
      ["cambia","Infilalo sull’albero."],
      ["guarda","Contro che cosa si è fermato?"],
      ["concludi","Perché lo tieni premuto finché si stringe?"]
    ],
    concl: "Raffreddandosi si accorcia anche di lato e può staccarsi dallo spallamento.",
    sp: [
      "Il momento giusto dura pochi secondi. Il movimento deve essere uno solo.",
      "Il cuscinetto è scivolato fino allo spallamento, senza forzare.",
      "Se si ferma a metà non si insiste: si estrae subito, prima che stringa."
    ] },
  { n: 9, tema: "Il montaggio", t: "Chi viene dopo", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {su:["cuscinetto"]}, mete: [{se:"ordine"},{se:"rasato"}],
    tappe: [
      ["fai","Il cuscinetto è montato. Prova a mettere subito l’anello elastico."],
      ["guarda","Che cosa ti risponde il programma?"],
      ["cambia","Monta il pezzo giusto. Lo spessore è 0,4."],
      ["guarda","Quale pezzo manca ancora?"],
      ["concludi","Come capisci l’ordine guardando il disegno?"]
    ],
    concl: "Si parte dallo spallamento e si va verso l’estremità libera.",
    sp: [
      "Ogni pezzo montato chiude la strada a quello dopo. L’ordine è scritto nel disegno.",
      "Il rasamento è andato contro il cuscinetto. Ora l’anello può chiudere la fila.",
      "Aprire troppe volte un anello elastico lo snerva: poi esce dalla gola da solo."
    ] },
  { n: 10, tema: "Il montaggio", t: "Balla un po’ troppo", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {su:["cuscinetto","rasamento","anello"],ras:0.2,T:95}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai i tre controlli."],
      ["guarda","Quale non va bene?"],
      ["cambia","Decidi che cosa fare del gruppo."],
      ["guarda","Il gioco è 0,3 e ne serve 0,1. Quale rasamento metti al posto di quello da 0,2?"],
      ["concludi","Bisogna smontare anche il cuscinetto?"]
    ],
    concl: "No: basta togliere l’anello e cambiare il rasamento.",
    sp: [
      "Il gruppo gira bene e sembra finito. Il comparatore dice di no.",
      "Il rasamento era troppo sottile di due decimi. Si cambia in pochi minuti.",
      "Un cuscinetto con troppo gioco batte avanti e indietro a ogni avvio."
    ] }
];
