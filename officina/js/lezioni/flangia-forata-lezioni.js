// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Fori in cerchio": "Il disegno dice «sei fori» e una circonferenza. Il resto lo devi ricavare tu.",
  "Da angolo a X e Y": "La macchina si muove in due direzioni. Gli angoli vanno trasformati in due numeri con il segno.",
  "Alla fresatrice": "Con lo zero al centro bastano pochi numeri per fare tutti i fori. Contano i segni."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Due flange che dovrebbero combaciare.",
  "banco": "Una flangia forata e il suo disegno. Il cerchio verde passa per i centri dei fori.",
  "lavora": "La flangia sulla tavola della fresatrice, sotto la punta.",
  "controlla": "Una flangia già forata da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Fori in cerchio", t: "Una vite non entra", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [null,{se:"appoggiata"}],
    tappe: [
      ["fai","Guarda i fori delle due flange."],
      ["guarda","A occhio, combaciano tutti?"],
      ["cambia","Appoggia una flangia sull’altra."],
      ["guarda","Quante viti entrano?"],
      ["concludi","Se cinque fori su sei sono giusti, la flangia va bene?"]
    ],
    concl: "No: basta un foro fuori posto perché le due flange non si montino.",
    sp: [
      "Un errore di pochi millimetri a occhio non si vede. Il montaggio lo scopre subito.",
      "Un foro era spostato di circa 4 mm. Gli altri erano giusti, ma non basta.",
      "Allargare il foro per farla entrare indebolisce la flangia: non è una riparazione."
    ] },
  { n: 2, tema: "Fori in cerchio", t: "Dividere il giro", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["N"], letture: ["al"], mete: [null,{par:{N:3}}],
    tappe: [
      ["fai","Conta i fori e leggi l’angolo fra due vicini."],
      ["guarda","Quanto fa 360 diviso 6?"],
      ["cambia","Passa da 6 a 3 fori."],
      ["guarda","Come è cambiato l’angolo?"],
      ["concludi","Con 5 fori, quanti spazi ci sono fra un foro e l’altro?"]
    ],
    concl: "Cinque: dopo l’ultimo foro si torna al primo.",
    sp: [
      "Il primo conto da fare è sempre lo stesso. Lo ricavi guardando.",
      "Con metà dei fori, ogni spazio è grande il doppio. Il giro resta di 360°.",
      "Chi conta quattro spazi per cinque fori divide male il cerchio."
    ] },
  { n: 3, tema: "Fori in cerchio", t: "Un cerchio più grande", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["Dc"], letture: ["al","R","c"], mete: [null,{par:{Dc:100}}],
    tappe: [
      ["fai","Leggi angolo, raggio e distanza fra due fori vicini."],
      ["guarda","Con 6 fori, quali due numeri sono uguali?"],
      ["cambia","Porta la circonferenza dei fori da 80 a 100."],
      ["guarda","Quale dei tre numeri non è cambiato?"],
      ["concludi","Che cosa puoi misurare con il calibro per controllare i fori?"]
    ],
    concl: "La distanza fra due fori vicini.",
    sp: [
      "Angolo e distanza sono cose diverse. Una dipende dal cerchio, l’altra no.",
      "I fori si sono allontanati dal centro e fra loro. L’angolo è rimasto lo stesso.",
      "L’angolo non si misura con il calibro: per questo si calcola la distanza."
    ] },
  { n: 4, tema: "Da angolo a X e Y", t: "Due numeri per un foro", liv: 1, min: 10, luogo: "casa", pezzo: {}, comandi: ["N"], letture: ["be","x","y"], mete: [null,{par:{N:8}}],
    tappe: [
      ["fai","Cerca il foro 2 sul disegno e leggi X e Y."],
      ["guarda","Il foro 2 è più spostato di lato o in alto?"],
      ["cambia","Passa da 6 a 8 fori."],
      ["guarda","Ora l’angolo è 45°. Com’è X rispetto a Y?"],
      ["concludi","Quale dei due si trova con il coseno?"]
    ],
    concl: "X, lo spostamento di lato.",
    sp: [
      "Un angolo e un raggio diventano due spostamenti. Vedi come si dividono.",
      "A 45° il foro è spostato in parti uguali di lato e in alto.",
      "Se scambi seno e coseno, a 45° non te ne accorgi. Con un altro angolo sì."
    ] },
  { n: 5, tema: "Da angolo a X e Y", t: "Dall’altra parte", liv: 2, min: 10, luogo: "classe", pezzo: {N:8}, comandi: ["N"], letture: ["be","x","y"], mete: [null,{par:{N:3}}],
    tappe: [
      ["fai","Il foro 2 è a destra o a sinistra del centro?"],
      ["guarda","Com’è il segno di X?"],
      ["cambia","Passa da 8 a 3 fori."],
      ["guarda","Dove è finito il foro 2? Che cosa è successo a X?"],
      ["concludi","Come saranno i segni di un foro in basso a sinistra?"]
    ],
    concl: "Negativi tutti e due.",
    sp: [
      "Il segno non è un dettaglio: dice da che parte va la tavola.",
      "Con un angolo di 120° il foro supera la verticale e passa a sinistra.",
      "La calcolatrice dà già il segno giusto. L’errore nasce quando lo dimentichi copiando."
    ] },
  { n: 6, tema: "Da angolo a X e Y", t: "Il primo foro è girato", liv: 3, min: 12, luogo: "classe", pezzo: {N:4}, comandi: ["a0"], letture: ["al","be","x","y"], mete: [null,{par:{a0:45}}],
    tappe: [
      ["fai","Con 4 fori, leggi l’angolo del foro 2 e le sue posizioni."],
      ["guarda","Perché X vale zero?"],
      ["cambia","Gira il primo foro di 45°."],
      ["guarda","L’angolo fra due fori è cambiato? E quello del foro 2?"],
      ["concludi","Come trovi l’angolo del foro 2 se il primo non parte da zero?"]
    ],
    concl: "Sommo l’angolo del primo foro e l’angolo fra due fori.",
    sp: [
      "Non sempre il primo foro sta sull’asse. Il disegno lo dice con un angolo.",
      "Tutta la fila di fori è girata insieme. Le distanze non sono cambiate.",
      "Se dimentichi l’angolo di partenza, i fori sono precisi ma nel posto sbagliato."
    ] },
  { n: 7, tema: "Alla fresatrice", t: "Prima lo zero", liv: 1, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, mete: [{se:"zero"},{se:"primo"}],
    tappe: [
      ["fai","Prendi lo zero al centro della flangia."],
      ["guarda","Che cosa segnano X e Y adesso?"],
      ["cambia","Porta la punta sul foro 1: X 40, Y 0."],
      ["guarda","Si è mossa la punta o la tavola?"],
      ["concludi","Perché lo zero si prende al centro e non sul bordo?"]
    ],
    concl: "I fori sono disposti attorno al centro: da lì i numeri sono semplici e si ripetono.",
    sp: [
      "Prima di muoversi bisogna dire alla macchina da dove si parte.",
      "Con lo zero al centro, il foro 1 è spostato solo di lato, di un raggio.",
      "Se dopo lo zero sblocchi il pezzo, lo zero non vale più."
    ] },
  { n: 8, tema: "Alla fresatrice", t: "Il foro 2", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {zero:1,x:20,y:34.64}, mete: [{se:"parte"},{se:"foro"}],
    tappe: [
      ["fai","La tavola è già su X 20, Y 34,64. Avvia il mandrino."],
      ["guarda","La punta è sopra il cerchio dei fori?"],
      ["cambia","Premi «Fora» e aspetta che la punta risalga."],
      ["guarda","Come controlli subito che il foro sia al posto giusto?"],
      ["concludi","Perché si guarda la posizione prima di forare e non dopo?"]
    ],
    concl: "Un foro sbagliato non si può spostare.",
    sp: [
      "Un ultimo sguardo prima di scendere costa due secondi. Qui prendi l’abitudine.",
      "La punta è scesa nel punto calcolato e ha attraversato la flangia.",
      "All’uscita la punta tende a strappare: si rallenta negli ultimi millimetri."
    ] },
  { n: 9, tema: "Alla fresatrice", t: "Cambia solo il segno", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {zero:1,x:20,y:34.64,fori:[[20,34.64]]}, mete: [{se:"specchio"},{se:"due"}],
    tappe: [
      ["fai","Il foro 2 è fatto. Cambia X da 20 a −20."],
      ["guarda","Sopra quale foro è adesso la punta?"],
      ["cambia","Avvia il mandrino e fora."],
      ["guarda","Quanti conti nuovi hai fatto per questo foro?"],
      ["concludi","Quanti numeri diversi servono per fare tutti e sei i fori, senza contare i segni?"]
    ],
    concl: "Quattro: 40, 20, 34,64 e zero.",
    sp: [
      "I fori sono simmetrici. Approfittane: meno conti, meno errori.",
      "Il foro 3 è lo specchio del foro 2. Y è uguale, X ha il segno opposto.",
      "Un segno dimenticato manda la punta su un foro già fatto, o in un punto sbagliato."
    ] },
  { n: 10, tema: "Alla fresatrice", t: "Due millimetri fuori", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {fori:[[40,0],[18,34.64],[-20,34.64],[-40,0],[-20,-34.64],[20,-34.64]]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai i tre controlli."],
      ["guarda","Il numero di fori è giusto. Che cosa non torna?"],
      ["cambia","Decidi che cosa fare della flangia."],
      ["guarda","Quale distanza dovevi trovare fra due fori vicini?"],
      ["concludi","Perché non si può riprendere?"]
    ],
    concl: "Il foro c’è già: non si può spostare né chiudere.",
    sp: [
      "Contare i fori non basta. La misura fra due vicini trova l’errore.",
      "Il foro 2 era a X 18 invece di 20. Due millimetri bastano a fermare la vite.",
      "Prima di forare tutta la serie si controlla la prima flangia."
    ] }
];
