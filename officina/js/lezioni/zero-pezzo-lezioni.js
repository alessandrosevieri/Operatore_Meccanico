// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Due zeri": "La macchina ha il suo zero, il disegno ha il suo. Qualcuno deve dire quanto distano: tu.",
  "Tastatore e blocchetto": "Due attrezzi semplici danno tre letture. Vanno corrette, sempre nello stesso modo.",
  "Il foro": "Il foro dice se lo zero era giusto. Se è sbagliato, dice anche quale numero era sbagliato."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Una piastra nella morsa della fresatrice. Il programma è quello del pezzo di prima.",
  "leggi": "La piastra nella morsa, con tastatore e utensile pronti.",
  "banco": "La piastra e il suo disegno. L’anello verde è lo zero del pezzo.",
  "lavora": "La piastra nella morsa e le tre caselle di G54.",
  "controlla": "Una piastra già forata da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Due zeri", t: "Stesso programma, altro posto", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [null,{se:"forato"}],
    tappe: [
      ["fai","Il pezzo è stato tolto e rimesso nella morsa. Guarda dove sta la punta."],
      ["guarda","La punta sembra sopra il punto giusto?"],
      ["cambia","Lancia il programma."],
      ["guarda","Dove è finito il foro?"],
      ["concludi","Il programma era sbagliato?"]
    ],
    concl: "No: era sbagliato il punto di partenza. Il pezzo si è spostato e nessuno l’ha detto alla macchina.",
    sp: [
      "La macchina non vede il pezzo. Va dove dicono i numeri.",
      "La punta è scesa dove si trovava il pezzo di prima.",
      "Dopo ogni smontaggio lo zero va controllato, anche se il pezzo sembra nello stesso posto."
    ] },
  { n: 2, tema: "Due zeri", t: "Spostato di 50", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["X"], letture: ["tx","x0"], mete: [null,{par:{X:-250.5}}],
    tappe: [
      ["fai","Leggi la lettura del tastatore e lo zero di X."],
      ["guarda","Di quanto sono diversi?"],
      ["cambia","Sposta il pezzo: porta la posizione da −300,5 a −250,5."],
      ["guarda","Il disegno è cambiato? E lo zero?"],
      ["concludi","Perché il programma non va riscritto?"]
    ],
    concl: "Le quote del programma partono dallo zero del pezzo: basta spostare quello.",
    sp: [
      "Il pezzo si sposta, il programma resta. Cambia un numero solo.",
      "Lo zero si è spostato di 50 mm, come il pezzo.",
      "Aggiungere 50 a −300,5 fa −250,5. Con i numeri negativi si sbaglia spesso verso."
    ] },
  { n: 3, tema: "Due zeri", t: "Dal bordo o dal centro", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["due"], letture: ["tx","x0"], mete: [null,{par:{due:true}}],
    tappe: [
      ["fai","Guarda dove si trova il cerchietto bianco e nero sul disegno."],
      ["guarda","Da dove partono le quote del foro?"],
      ["cambia","Passa alle quote dal centro."],
      ["guarda","Il foro si è spostato? E lo zero di X?"],
      ["concludi","La piastra è lunga 100. Che cosa hai aggiunto alla lettura?"]
    ],
    concl: "Il raggio del tastatore, 5, e mezza lunghezza, 50.",
    sp: [
      "Lo zero non è sempre sullo spigolo. Sta dove il disegno comincia a contare.",
      "Lo stesso foro ha quote diverse, perché si parte da un altro punto.",
      "Se metti lo zero sullo spigolo e il disegno quota dal centro, il foro va fuori posto di mezza piastra."
    ] },
  { n: 4, tema: "Tastatore e blocchetto", t: "Tre letture", liv: 1, min: 10, luogo: "casa", da: "leggi", fino: 4, pezzo: {}, avvio: {let:{k:3}}, mete: [{se:"toccox"},{se:"tutti"}],
    tappe: [
      ["fai","Tocca il lato sinistro con il tastatore."],
      ["guarda","Che cosa succede alla luce? Che numero leggi?"],
      ["cambia","Tocca il lato davanti, poi appoggia l’utensile sul blocchetto."],
      ["guarda","Perché per Z si usa un blocchetto e non si tocca il pezzo?"],
      ["concludi","Quali tre numeri ti servono per trovare lo zero?"]
    ],
    concl: "Una lettura per X, una per Y e una per Z.",
    sp: [
      "La macchina sa sempre dove si trova. Basta portarla in tre punti conosciuti.",
      "Due lati e la cima del blocchetto: ogni lettura vale per una direzione.",
      "Un truciolo sotto il blocchetto falsa la Z di tutto lo spessore del truciolo."
    ] },
  { n: 5, tema: "Tastatore e blocchetto", t: "Un pezzo più alto", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["H"], letture: ["tz","z0"], mete: [null,{par:{H:35}}],
    tappe: [
      ["fai","Leggi la quota sul blocchetto e lo zero di Z."],
      ["guarda","Di quanto sono diversi? Da dove viene quel numero?"],
      ["cambia","Porta lo spessore del pezzo da 25 a 35."],
      ["guarda","I due numeri sono saliti o scesi?"],
      ["concludi","Dove sta lo zero di Z rispetto alla cima del blocchetto?"]
    ],
    concl: "50 mm più in basso, sulla faccia del pezzo.",
    sp: [
      "L’utensile tocca il blocchetto, ma a te serve la faccia del pezzo.",
      "Il pezzo è più alto, quindi anche la sua faccia. La differenza di 50 è rimasta.",
      "Con un pezzo più alto e lo zero vecchio, l’utensile entra di 10 mm in rapido."
    ] },
  { n: 6, tema: "Tastatore e blocchetto", t: "Scrivi G54", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, mete: [{se:"gx"},{se:"gz"}],
    tappe: [
      ["fai","Il tastatore ha diametro 10. Correggi X partendo dalla lettura."],
      ["guarda","Quanto hai aggiunto? Perché non 10?"],
      ["cambia","Ora correggi Z: il blocchetto è alto 50."],
      ["guarda","Il numero di Z è cresciuto o calato?"],
      ["concludi","Perché in X si aggiunge e in Z si toglie?"]
    ],
    concl: "Il bordo sta più a destra della sfera. La faccia sta più in basso del blocchetto.",
    sp: [
      "Tre caselle, tre correzioni. Qui ne fai due.",
      "X è diventata meno negativa, Z più negativa. Sono andate nel verso del pezzo.",
      "Prima di confermare, chiediti: questo punto è dentro la macchina, vicino al pezzo?"
    ] },
  { n: 7, tema: "Il foro", t: "Chiudi e prepara", liv: 1, min: 6, luogo: "casa", da: "lavora", pezzo: {}, avvio: {g:{x:-295.5,y:-205.2,z:-230.4}}, mete: [{se:"negata"},{se:"parte"}],
    tappe: [
      ["fai","Lo zero è scritto. Premi «Prepara la macchina»."],
      ["guarda","Che cosa manca?"],
      ["cambia","Sistema e riprova."],
      ["guarda","Che cosa controlli ancora prima di avviare il ciclo?"],
      ["concludi","Perché gli occhiali servono anche con la porta chiusa?"]
    ],
    concl: "Quando la apri ci sono ancora trucioli e gocce che cadono.",
    sp: [
      "La macchina automatica protegge solo se la usi chiusa.",
      "Con occhiali e porta chiusa la macchina è pronta.",
      "La fretta fa saltare il controllo dei numeri: è lì che nascono gli urti."
    ] },
  { n: 8, tema: "Il foro", t: "Il foro al suo posto", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {g:{x:-295.5,y:-205.2,z:-230.4}}, mete: [{se:"parte"},{se:"finito"}],
    tappe: [
      ["fai","Rileggi G54, poi prepara la macchina."],
      ["guarda","Il foro sta a X 30 dal bordo. A quale quota macchina scenderà la punta?"],
      ["cambia","Avvia il ciclo."],
      ["guarda","La punta è scesa dentro il pezzo, lontano dal bordo?"],
      ["concludi","Che cosa somma la macchina per trovare il punto?"]
    ],
    concl: "Lo zero del pezzo e la quota del programma.",
    sp: [
      "La macchina fa una somma. Se la sai fare anche tu, puoi controllarla.",
      "Zero −295,50 più 30: la punta è scesa a −265,50.",
      "Al primo ciclo si tiene la mano vicino all’arresto e si guarda la distanza che manca."
    ] },
  { n: 9, tema: "Il foro", t: "Il foro che non c’è", liv: 2, min: 10, luogo: "classe", da: "controlla", pezzo: {}, avvio: {foro:{x:-295.5,y:-205.2,z:-180.4}}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Il ciclo è finito. Fai i tre controlli."],
      ["guarda","Quanto è profondo il foro?"],
      ["cambia","Decidi che cosa fare del pezzo."],
      ["guarda","Lo zero di Z era −180,40. Che cosa era stato dimenticato?"],
      ["concludi","Perché questo errore è meno grave di quello opposto?"]
    ],
    concl: "La punta è rimasta in aria. Con lo zero troppo basso avrebbe sbattuto sul pezzo.",
    sp: [
      "Un ciclo può finire senza errori e senza fare niente. Impari a capire perché.",
      "La macchina credeva che il pezzo fosse alla cima del blocchetto.",
      "Correggendo a caso, e nel verso sbagliato, l’errore innocuo diventa un urto."
    ] },
  { n: 10, tema: "Il foro", t: "Cinque millimetri", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {foro:{x:-300.5,y:-205.2,z:-230.4}}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Misura la posizione e la profondità del foro."],
      ["guarda","Quale misura è sbagliata? Di quanto?"],
      ["cambia","Decidi che cosa fare del pezzo."],
      ["guarda","Quale numero conosci che vale proprio 5?"],
      ["concludi","Come ti aiuta sapere di quanto è spostato il foro?"]
    ],
    concl: "Lo spostamento indica quale correzione è stata dimenticata.",
    sp: [
      "Gli errori di zero lasciano una firma. Impari a leggerla.",
      "La lettura era stata copiata senza aggiungere il raggio. Y e Z erano giuste.",
      "Uno spostamento di 10 mm vorrebbe dire che il raggio è stato tolto invece che aggiunto."
    ] }
];
