// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Le facce": "Quadri ed esagoni servono per far presa con una chiave. Contano la misura di chiave e l’angolo.",
  "Dividere il giro": "Il divisore trasforma giri di manovella in piccoli spostamenti del pezzo.",
  "Alla fresatrice": "Le facce si fanno una alla volta. Fra una e l’altra il pezzo gira, durante il taglio resta fermo."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un divisore: a sinistra la manovella, a destra il pezzo nel mandrino.",
  "banco": "Il pezzo con le facce e il suo disegno, con la vista dalla parte delle facce.",
  "lavora": "Il pezzo sul divisore, sotto la fresa.",
  "controlla": "Un pezzo già fresato da qualcun altro, sul banco."
};
export const LEZIONI = [
  { n: 1, tema: "Le facce", t: "Chiave e diametro", liv: 1, min: 8, luogo: "casa", pezzo: {S:28}, comandi: ["S"], letture: ["p"], mete: [null,{par:{S:26}}],
    tappe: [
      ["fai","Trova sul disegno il diametro del tondo e la chiave."],
      ["guarda","In quale vista si legge la chiave?"],
      ["cambia","Porta la chiave da 28 a 26."],
      ["guarda","Come sono cambiate le facce?"],
      ["concludi","Che cosa misura la chiave?"]
    ],
    concl: "La distanza fra due facce opposte.",
    sp: [
      "La chiave che stringe un dado non tocca gli spigoli, ma due facce. Impari a leggerne la misura.",
      "Con una chiave più piccola la fresa scende di più e ogni faccia si allarga.",
      "Se scambi chiave e diametro, il dado viene troppo grosso e la chiave non entra."
    ] },
  { n: 2, tema: "Le facce", t: "Quattro, sei, otto", liv: 1, min: 8, luogo: "casa", pezzo: {S:28,N:4}, comandi: ["N"], letture: ["gr"], mete: [null,{par:{N:8}}],
    tappe: [
      ["fai","Conta le facce sul disegno e leggi di quanto gira il pezzo."],
      ["guarda","Quanto fa 360 diviso per il numero di facce?"],
      ["cambia","Passa da 4 a 8 facce."],
      ["guarda","Come è cambiato l’angolo fra una faccia e l’altra?"],
      ["concludi","Come trovi l’angolo se le facce sono 5?"]
    ],
    concl: "Divido 360 per 5: 72°.",
    sp: [
      "Un giro intero va diviso in parti uguali. Vedi come il numero di facce decide l’angolo.",
      "Le facce sono raddoppiate e l’angolo si è dimezzato. Il giro è sempre di 360°.",
      "Un angolo sbagliato di poco si somma a ogni faccia: l’ultima cade fuori posto."
    ] },
  { n: 3, tema: "Le facce", t: "Spigoli vivi", liv: 3, min: 12, luogo: "classe", pezzo: {D:36}, comandi: ["D"], letture: ["min","p"], mete: [null,{par:{D:30}}],
    tappe: [
      ["fai","La chiave è 26. Leggi quale tondo serve per avere spigoli vivi."],
      ["guarda","Il tondo di 36 è più grande del necessario? Di quanto?"],
      ["cambia","Porta il tondo da 36 a 30."],
      ["guarda","Quanto materiale si toglie adesso da ogni faccia?"],
      ["concludi","Che cosa cambia se il tondo è un po’ più piccolo del necessario?"]
    ],
    concl: "Gli spigoli restano tondi, ma le facce hanno la distanza giusta.",
    sp: [
      "Il tondo di partenza si sceglie. Troppo grande vuol dire tempo e materiale buttati.",
      "Con 30 mm gli spigoli vengono vivi e la fresa lavora molto meno.",
      "Un tondo troppo piccolo lascia facce strette: la chiave può scivolare."
    ] },
  { n: 4, tema: "Dividere il giro", t: "Dieci giri, un quarto", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"mezzo"},{se:"quarto"}],
    tappe: [
      ["fai","Premi «Gira la manovella». Dopo circa 5 giri premi di nuovo."],
      ["guarda","Di quanto è girato il pezzo?"],
      ["cambia","Continua fino a 10 giri."],
      ["guarda","Quanti gradi fa il pezzo per ogni giro di manovella?"],
      ["concludi","Quanti giri servono per far fare al pezzo un giro intero?"]
    ],
    concl: "40 giri: 10 giri per ogni quarto.",
    sp: [
      "Il divisore è un riduttore: giri tanto da una parte, poco dall’altra.",
      "Dieci giri di manovella hanno fatto un quarto di giro del pezzo.",
      "Altri divisori hanno un rapporto diverso. Leggilo sempre sulla targa."
    ] },
  { n: 5, tema: "Dividere il giro", t: "Più facce, meno giri", liv: 1, min: 8, luogo: "casa", pezzo: {S:28,N:4}, comandi: ["N"], letture: ["g","gr"], mete: [null,{par:{N:8}}],
    tappe: [
      ["fai","Leggi quanti giri di manovella servono fra una faccia e l’altra."],
      ["guarda","Quanto fa 40 diviso 4?"],
      ["cambia","Passa da 4 a 8 facce."],
      ["guarda","I giri sono aumentati o calati?"],
      ["concludi","Quale operazione dà i giri della manovella?"]
    ],
    concl: "Il rapporto del divisore diviso per il numero di facce.",
    sp: [
      "La regola del divisore è una divisione sola. Qui la ricavi guardando.",
      "Con il doppio delle facce il pezzo si sposta di metà, quindi bastano metà giri.",
      "Se dividi al contrario trovi un numero minore di uno: è il segnale dell’errore."
    ] },
  { n: 6, tema: "Dividere il giro", t: "Quando non viene intero", liv: 2, min: 12, luogo: "classe", pezzo: {S:28,N:8}, comandi: ["N"], letture: ["g","f"], mete: [null,{par:{N:6}}],
    tappe: [
      ["fai","Con 8 facce leggi i giri della manovella."],
      ["guarda","È un numero intero?"],
      ["cambia","Passa a 6 facce."],
      ["guarda","Quanti giri interi? E che cosa si usa per il resto?"],
      ["concludi","Come si fa una parte di giro senza andare a occhio?"]
    ],
    concl: "Si contano i fori del disco: ogni foro è una parte precisa del giro.",
    sp: [
      "L’esagono è il caso più comune, e i giri non vengono interi. Scopri a che cosa servono i fori.",
      "40 diviso 6 fa 6 e due terzi. Due terzi di 24 fori sono 16 fori.",
      "Il foro di partenza non si conta: si contano gli spazi."
    ] },
  { n: 7, tema: "Dividere il giro", t: "Un altro cerchio di fori", liv: 3, min: 12, luogo: "classe", pezzo: {S:28,H:24}, comandi: ["H"], letture: ["f","gr"], mete: [null,{par:{H:18}}],
    tappe: [
      ["fai","Per l’esagono leggi giri e fori sul cerchio da 24."],
      ["guarda","Quale parte del cerchio sono 16 fori su 24?"],
      ["cambia","Usa il cerchio da 18 fori."],
      ["guarda","I fori da contare sono cambiati? E l’angolo del pezzo?"],
      ["concludi","Perché per l’esagono vanno bene i cerchi da 15, 18, 24 e 27?"]
    ],
    concl: "Sono tutti divisibili per 3: due terzi danno un numero intero di fori.",
    sp: [
      "Lo stesso spostamento si può fare con cerchi diversi. Scopri che cosa devono avere in comune.",
      "12 su 18 e 16 su 24 sono la stessa parte di giro. Il pezzo si ferma nello stesso punto.",
      "Con un cerchio da 20 fori due terzi non cadono su un foro: quel cerchio non va bene."
    ] },
  { n: 8, tema: "Alla fresatrice", t: "La prima faccia", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {m:{bloccato:true,zero:true}}, mete: [{se:"parte"},{se:"faccia"}],
    tappe: [
      ["fai","Il tondo è Ø30, la chiave 26. Imposta la profondità di una faccia e avvia."],
      ["guarda","Perché non hai impostato 4 mm?"],
      ["cambia","Premi «Avanza» e aspetta la fine della faccia."],
      ["guarda","Se adesso misuri dalla faccia al lato opposto, quanto trovi?"],
      ["concludi","Quando diventa giusta la misura di chiave?"]
    ],
    concl: "Quando è fatta anche la faccia opposta.",
    sp: [
      "La chiave è una misura fra due facce. Con una faccia sola non è ancora finita.",
      "La fresa ha tolto 2 mm da un lato. Gli altri 2 li toglierai dalla parte opposta.",
      "Chi toglie tutto da una parte trova la misura giusta, ma le facce non sono centrate."
    ] },
  { n: 9, tema: "Alla fresatrice", t: "Verso la seconda", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {N:4}, avvio: {facce:[{ang:0,p:2}],m:{bloccato:true,zero:true,p:2}}, mete: [{se:"dieci"},{se:"seconda"}],
    tappe: [
      ["fai","Il pezzo ha 4 facce. Imposta 10 giri e sblocca il divisore."],
      ["guarda","Perché prima della fresatura il divisore era bloccato?"],
      ["cambia","Premi «Gira la manovella» e aspetta la fine dei giri."],
      ["guarda","Di quanto si è spostata la faccia già fatta?"],
      ["concludi","Che cosa devi fare prima di avviare di nuovo la fresa?"]
    ],
    concl: "Bloccare il divisore.",
    sp: [
      "Fra una faccia e l’altra si ripete sempre la stessa sequenza. Qui la provi una volta.",
      "Dieci giri hanno portato in alto il punto della seconda faccia.",
      "Se giri la manovella nel verso sbagliato per correggere, il gioco degli ingranaggi sposta la faccia."
    ] },
  { n: 10, tema: "Alla fresatrice", t: "Conta le facce", liv: 1, min: 10, luogo: "classe", da: "controlla", pezzo: {}, avvio: {facce:[{ang:0,p:2},{ang:60,p:2},{ang:120,p:2},{ang:180,p:2},{ang:240,p:2}]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai i tre controlli: chiave, numero di facce, angolo."],
      ["guarda","Quali controlli non tornano?"],
      ["cambia","Decidi che cosa fare del pezzo."],
      ["guarda","Perché l’angolo più grande è di 120°?"],
      ["concludi","Perché questo pezzo si può salvare?"]
    ],
    concl: "Manca solo una lavorazione: il materiale c’è ancora.",
    sp: [
      "Due misure sbagliate possono avere una causa sola. Impari a cercarla.",
      "Manca una faccia. Si rimette il pezzo sul divisore e si fresa quella.",
      "Se una faccia fosse fuori posto, il materiale tolto non tornerebbe più."
    ] }
];
