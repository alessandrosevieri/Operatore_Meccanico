// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Il comparatore": "Il comparatore non dice quanto è grande un pezzo. Dice di quanto cambia mentre si muove.",
  "Oscillazione ed eccentricità": "Sono due numeri diversi per la stessa piega. Il disegno dà il primo, alla pressa serve il secondo.",
  "Alla pressa": "Raddrizzare vuol dire piegare al contrario, della quantità giusta e nel punto giusto."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un albero su due appoggi e un comparatore che lo tocca.",
  "leggi": "Il disegno dell’albero, con il riquadro della tolleranza e tre sezioni.",
  "banco": "L’albero piegato e il suo disegno. La piega che vedi è ingrandita.",
  "lavora": "L’albero sotto la pressa, con il comparatore vicino al punzone.",
  "controlla": "Un albero già passato sotto la pressa."
};
export const LEZIONI = [
  { n: 1, tema: "Il comparatore", t: "Guarda l’ago", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"mezzo"},{se:"giro"}],
    tappe: [
      ["fai","Premi «Gira» e ferma l’albero a mezzo giro."],
      ["guarda","L’ago si è spostato?"],
      ["cambia","Finisci il giro."],
      ["guarda","Dove si trova l’ago dopo un giro intero?"],
      ["concludi","Come si comporterebbe l’ago con un albero dritto?"]
    ],
    concl: "Resterebbe fermo per tutto il giro.",
    sp: [
      "Una piega di pochi decimi a occhio non si vede. L’ago invece se ne accorge.",
      "In un giro l’ago è salito e sceso una volta, poi è tornato dov’era.",
      "Se dopo un giro l’ago non torna al punto di partenza, qualcosa si è mosso: rifai la prova."
    ] },
  { n: 2, tema: "Il comparatore", t: "Il riquadro sul disegno", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 3, pezzo: {}, avvio: {let:{k:0}}, mete: [{se:"tipo"},{se:"riquadro"}],
    tappe: [
      ["fai","Tocca il segno dell’oscillazione, nella prima casella."],
      ["guarda","Che forma ha?"],
      ["cambia","Tocca prima il valore ammesso, poi il riferimento."],
      ["guarda","Dove trovi sul disegno le lettere A e B?"],
      ["concludi","Come leggi il riquadro a voce?"]
    ],
    concl: "L’oscillazione può essere al massimo 0,05 mm, rispetto all’asse per A e B.",
    sp: [
      "Il riquadro è una frase in tre parole. Impari a leggerla da sinistra a destra.",
      "Hai trovato tipo, valore e riferimento. Le tre caselle sono sempre in quest’ordine.",
      "Se appoggi l’albero in altri punti misuri un’altra cosa, anche se l’albero è lo stesso."
    ] },
  { n: 3, tema: "Il comparatore", t: "Sposta lo zero", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["base"], letture: ["M","m","f"], mete: [null,{par:{base:0.7}}],
    tappe: [
      ["fai","Leggi la lettura più alta, la più bassa e l’oscillazione."],
      ["guarda","Come si ottiene 0,80 dalle altre due?"],
      ["cambia","Abbassa il comparatore: porta la lettura più bassa da 0,2 a 0,7."],
      ["guarda","Quali numeri sono cambiati? Quale no?"],
      ["concludi","Conta di più la lettura più alta o la differenza?"]
    ],
    concl: "La differenza: non dipende da dove metto il comparatore.",
    sp: [
      "Due persone montano il comparatore in modo diverso e leggono numeri diversi. Chi ha ragione?",
      "L’albero è lo stesso. È cambiato solo il punto di partenza dell’ago.",
      "Chi annota solo la lettura più alta non sa quanto oscilla l’albero."
    ] },
  { n: 4, tema: "Oscillazione ed eccentricità", t: "Una piega doppia", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["e"], letture: ["f","e"], mete: [null,{par:{e:0.8}}],
    tappe: [
      ["fai","Leggi oscillazione ed eccentricità."],
      ["guarda","Quale delle due è il doppio dell’altra?"],
      ["cambia","Porta l’eccentricità da 0,4 a 0,8."],
      ["guarda","Quanto vale adesso l’oscillazione?"],
      ["concludi","Perché l’ago si muove del doppio?"]
    ],
    concl: "In mezzo giro il centro passa da sopra a sotto: fa due volte la sua distanza dall’asse.",
    sp: [
      "L’asse è spostato di poco, ma l’ago si muove di più. Scopri il rapporto.",
      "I due numeri crescono insieme e il primo resta sempre il doppio del secondo.",
      "Se alla pressa usi l’oscillazione, raddrizzi troppo e pieghi dall’altra parte."
    ] },
  { n: 5, tema: "Oscillazione ed eccentricità", t: "Sotto lo zero", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["base"], letture: ["M","m","f"], mete: [null,{par:{base:-0.3}}],
    tappe: [
      ["fai","Leggi le due letture e l’oscillazione."],
      ["guarda","Sono tutte e due sopra lo zero?"],
      ["cambia","Porta la lettura più bassa da 0,2 a −0,3."],
      ["guarda","L’oscillazione è sempre 0,80. Come la trovi adesso?"],
      ["concludi","Che cosa fai quando una lettura è negativa?"]
    ],
    concl: "Tengo il segno: togliere un numero negativo vuol dire sommare.",
    sp: [
      "L’ago può passare dall’altra parte dello zero. Il conto resta una differenza.",
      "Da −0,30 a 0,50 l’ago attraversa lo zero. La strada è 0,30 più 0,50.",
      "Chi dimentica il segno trova 0,20 e dà per buono un albero storto."
    ] },
  { n: 6, tema: "Oscillazione ed eccentricità", t: "Tre sezioni", liv: 2, min: 12, luogo: "classe", da: "leggi", fino: 5, pezzo: {}, avvio: {let:{k:3}}, mete: [{se:"duesez"},{se:"tresez"}],
    tappe: [
      ["fai","Fai un giro nella sezione 1, poi nella 2."],
      ["guarda","In quale delle due l’ago si muove di più?"],
      ["cambia","Fai un giro anche nella sezione 3."],
      ["guarda","In quale sezione l’oscillazione è più grande?"],
      ["concludi","Perché non basta misurare in un punto solo?"]
    ],
    concl: "La piega non è uguale dappertutto: potrei misurare dove è piccola.",
    sp: [
      "Un albero lungo si controlla in più punti. Cerchi quello più storto.",
      "Vicino agli appoggi l’albero oscilla poco. Il massimo è dove è stato piegato.",
      "Se una sola sezione è fuori tolleranza, tutto l’albero è fuori tolleranza."
    ] },
  { n: 7, tema: "Alla pressa", t: "Il punto alto", liv: 1, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {m:{k:1,ang:0,s:1.9}}, mete: [{se:"novanta"},{se:"alto"}],
    tappe: [
      ["fai","Gira l’albero di 90° e guarda il comparatore."],
      ["guarda","La lettura è salita o scesa?"],
      ["cambia","Continua a piccoli passi, fino alla lettura più alta."],
      ["guarda","A quanti gradi sei? Quanto segna il comparatore?"],
      ["concludi","Perché il punto alto deve stare sotto il punzone?"]
    ],
    concl: "La pressa spinge in giù: la piega deve essere rivolta in su.",
    sp: [
      "La pressa spinge in una sola direzione. Bisogna mettere l’albero nel verso giusto.",
      "Il massimo del comparatore ti ha detto dove sporge l’albero.",
      "Se superi il massimo la lettura ricomincia a scendere: torna indietro di un passo."
    ] },
  { n: 8, tema: "Alla pressa", t: "Torna indietro da solo", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {m:{k:1,ang:120,s:0.4}}, mete: [{se:"prima"},{se:"seconda"}],
    tappe: [
      ["fai","La corsa è 0,40: solo l’eccentricità. Accendi la pressa e premi."],
      ["guarda","L’albero è migliorato?"],
      ["cambia","Porta la corsa a 1,90 e premi di nuovo."],
      ["guarda","Quanto segna adesso il comparatore? È sceso?"],
      ["concludi","Perché la corsa deve essere più lunga della piega?"]
    ],
    concl: "La prima parte della corsa è elastica: torna indietro. Resta solo quello che la supera.",
    sp: [
      "L’acciaio è elastico: prima cede, poi resta piegato. Provi tutte e due le situazioni.",
      "I primi 1,50 mm erano elastici. Gli altri 0,40 sono rimasti.",
      "In officina il ritorno elastico non si conosce: si aumenta la corsa poco alla volta."
    ] },
  { n: 9, tema: "Alla pressa", t: "Un albero più elastico", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["r"], letture: ["e","s"], mete: [null,{par:{r:2.5}}],
    tappe: [
      ["fai","Leggi eccentricità e corsa della pressa."],
      ["guarda","Quanto vale il ritorno elastico, se la corsa è 1,90?"],
      ["cambia","Porta il ritorno elastico da 1,5 a 2,5."],
      ["guarda","L’eccentricità è cambiata? E la corsa?"],
      ["concludi","Quali due misure sommi per trovare la corsa?"]
    ],
    concl: "Ritorno elastico ed eccentricità.",
    sp: [
      "Due alberi con la stessa piega possono chiedere corse diverse. Vedi perché.",
      "Il materiale cede di più prima di restare piegato, quindi si preme di più.",
      "La corsa giusta per un albero può rovinarne un altro. Non si copia dal lavoro prima."
    ] },
  { n: 10, tema: "Alla pressa", t: "Quasi dritto", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {q:{x:-0.05,y:0.0866},spinte:[{k:1,ang:120,s:1.8,resta:0.3}],m:{k:1,ang:120,s:1.8}}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai un giro nelle tre sezioni e guarda la superficie."],
      ["guarda","La tolleranza è 0,05. Quali sezioni sono fuori?"],
      ["cambia","Decidi che cosa fare dell’albero."],
      ["guarda","La corsa era 1,80. Quanto mancava?"],
      ["concludi","Perché è meglio premere poco che troppo?"]
    ],
    concl: "Se manca qualcosa si preme ancora. Se è troppo può nascere una crepa.",
    sp: [
      "Un albero migliorato non è ancora un albero buono. Decide la tolleranza.",
      "La superficie è sana e l’albero oscilla ancora un po’. Si rimette sotto la pressa.",
      "Dopo ogni spinta si misura di nuovo: i numeri di prima non valgono più."
    ] }
];
