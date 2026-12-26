// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Che cos’è Ra": "Sul disegno un simbolo dice quanto deve essere liscia una superficie. Da quello dipende quanto dura il pezzo.",
  "Avanzamento e punta": "La rugosità non viene a caso. La decidono due numeri che scegli tu.",
  "Tornire e controllare": "Diametro e rugosità si controllano tutti e due. Un pezzo può essere giusto di misura e sbagliato di superficie."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un alberino con una parte ruvida e una liscia, e il rugosimetro sul banco.",
  "banco": "Un alberino tornito e il profilo della sua superficie, molto ingrandito in altezza.",
  "lavora": "L’alberino nel tornio. Giri, avanzamento e zero sono già a posto.",
  "controlla": "Un alberino già tornito da qualcun altro, con il rugosimetro."
};
export const LEZIONI = [
  { n: 1, tema: "Che cos’è Ra", t: "Ruvido e liscio", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"ruvida"},{se:"liscia"}],
    tappe: [
      ["fai","Muovi il tastatore sulla parte ruvida e guarda il profilo che si disegna."],
      ["guarda","Com’è il profilo?"],
      ["cambia","Ora muovi il tastatore sulla parte liscia."],
      ["guarda","Che cosa è cambiato nel profilo?"],
      ["concludi","Che cosa misura il rugosimetro?"]
    ],
    concl: "Quanto il profilo sale e scende rispetto alla linea media. Più è piccolo il numero, più è liscio.",
    sp: [
      "Una superficie tornita sembra liscia, ma ha dei solchi. Il rugosimetro te li fa vedere.",
      "La punta ha seguito i solchi lasciati dall’utensile. Sulla parte liscia erano molto più bassi.",
      "Il dito non basta: due superfici che al tatto sono uguali possono avere rugosità diversa."
    ] },
  { n: 2, tema: "Avanzamento e punta", t: "Avanza il doppio", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["f"], letture: ["Ra"], mete: [null,{par:{f:0.32}}],
    tappe: [
      ["fai","Leggi la rugosità con avanzamento 0,16."],
      ["guarda","Il disegno chiede Ra 1,6 al massimo. Questa superficie va bene?"],
      ["cambia","Porta l’avanzamento da 0,16 a 0,32."],
      ["guarda","L’avanzamento è doppio. Quante volte è cresciuta la rugosità?"],
      ["concludi","Che cosa succede alla superficie se raddoppi l’avanzamento?"]
    ],
    concl: "La rugosità diventa quattro volte più grande.",
    sp: [
      "L’avanzamento è il primo comando della rugosità. Scopri quanto è forte il suo effetto.",
      "I solchi sono diventati più larghi e molto più alti. L’altezza cresce con il quadrato dell’avanzamento.",
      "Aumentare l’avanzamento per fare prima può mandare fuori Ra con uno scatto solo."
    ] },
  { n: 3, tema: "Avanzamento e punta", t: "Troppo liscio costa", liv: 2, min: 8, luogo: "casa", pezzo: {}, comandi: ["f"], letture: ["Ra"], mete: [null,{par:{f:0.08}}],
    tappe: [
      ["fai","Leggi la rugosità con 0,16. Il disegno chiede Ra 1,6 al massimo."],
      ["guarda","C’è bisogno di farla più liscia?"],
      ["cambia","Porta l’avanzamento a 0,08."],
      ["guarda","Quanto è diventata la rugosità? Quanti giri servono ora per fare 16 mm?"],
      ["concludi","Perché conviene l’avanzamento più grande che rispetta Ra?"]
    ],
    concl: "Il pezzo va bene lo stesso e si fa in meno tempo.",
    sp: [
      "Più liscio non vuol dire sempre meglio. Scopri il prezzo che si paga.",
      "La rugosità è scesa a un quarto, ma l’utensile ci mette il doppio.",
      "Con avanzamenti troppo piccoli l’utensile struscia invece di tagliare, e si consuma."
    ] },
  { n: 4, tema: "Avanzamento e punta", t: "La punta più tonda", liv: 2, min: 8, luogo: "classe", pezzo: {r:0.4}, comandi: ["r"], letture: ["Ra"], mete: [null,{par:{r:1.2}}],
    tappe: [
      ["fai","L’inserto ha la punta con raggio 0,4. Leggi la rugosità."],
      ["guarda","Con questo inserto rispetti Ra 1,6?"],
      ["cambia","Cambia inserto: raggio 1,2."],
      ["guarda","L’avanzamento è lo stesso. Com’è la rugosità?"],
      ["concludi","Quale inserto scegli per una superficie liscia, a parità di avanzamento?"]
    ],
    concl: "Quello con il raggio di punta più grande.",
    sp: [
      "Non conta solo quanto avanzi, ma anche la forma della punta che taglia.",
      "Una punta più tonda lascia creste più basse. Il raggio è triplicato e la rugosità è scesa a un terzo.",
      "Una punta molto tonda spinge di più sul pezzo. Un alberino sottile può vibrare."
    ] },
  { n: 5, tema: "Avanzamento e punta", t: "Pochi giri", liv: 2, min: 8, luogo: "classe", pezzo: {}, comandi: ["n"], letture: ["Ra","Vc"], mete: [null,{par:{n:500}}],
    tappe: [
      ["fai","Leggi rugosità e velocità con 1400 giri."],
      ["guarda","Per questo acciaio si consigliano circa 120 m/min. Ci siamo?"],
      ["cambia","Porta i giri a 500."],
      ["guarda","L’avanzamento non è cambiato. Che cosa è successo alla superficie?"],
      ["concludi","La rugosità dipende solo dall’avanzamento?"]
    ],
    concl: "No. Se la velocità è troppo bassa, il materiale si strappa invece di tagliarsi bene.",
    sp: [
      "Anche con l’avanzamento giusto la superficie può venire brutta. Scopri un’altra causa.",
      "A 44 m/min il truciolo non si stacca bene e lascia strappi. Nel simulatore l’effetto è semplificato.",
      "Girare troppo forte non risolve: l’inserto si scalda e si consuma in fretta."
    ] },
  { n: 6, tema: "Avanzamento e punta", t: "Pezzo grande, meno giri", liv: 3, min: 10, luogo: "classe", pezzo: {n:1000}, comandi: ["d","n"], letture: ["Vc"], mete: [{par:{d:56,n:1000}},{par:{d:56,n:500}}],
    tappe: [
      ["fai","Il pezzo è Ø28 e gira a 1000 giri. Leggi la velocità, poi porta il diametro a 56."],
      ["guarda","I giri sono gli stessi. Che cosa è successo alla velocità del bordo?"],
      ["cambia","Porta i giri da 1000 a 500."],
      ["guarda","Quale velocità ritrovi?"],
      ["concludi","Se il diametro raddoppia, che cosa fai con i giri?"]
    ],
    concl: "Li dimezzo, così la velocità di taglio resta la stessa.",
    sp: [
      "Quello che conta per l’utensile è la velocità del bordo, non il numero di giri.",
      "A ogni giro il bordo del pezzo grande fa il doppio della strada. Con metà giri si torna alla stessa velocità.",
      "Montare un pezzo grande e lasciare i giri del pezzo piccolo brucia l’inserto."
    ] },
  { n: 7, tema: "Tornire e controllare", t: "Metà per parte", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: 1, pezzo: {}, avvio: {fin:[{d:30,Ra:9.5,f:0.4},{d:40,Ra:5,f:0.32}],m:{n:1400,f:0.16,zero:true}}, mete: [{se:"una"},{se:"finita"}],
    tappe: [
      ["fai","Il pezzo è Ø30. Porta lo spostamento a 0,5, avvia e premi «Avanza»."],
      ["guarda","Quale diametro ti aspetti di trovare?"],
      ["cambia","Dai un’altra passata uguale: spostamento 0,5 e «Avanza». Poi ferma il tornio."],
      ["guarda","Quanto è adesso il diametro? Quanto hai tolto in tutto?"],
      ["concludi","Per togliere 2 mm dal diametro, di quanto sposti l’utensile in tutto?"]
    ],
    concl: "Di 1 mm: la metà.",
    sp: [
      "Come per il foro, anche fuori l’utensile lavora sul raggio.",
      "Il pezzo gira, quindi l’utensile toglie materiale tutto attorno. Ogni mezzo millimetro ne vale uno sul diametro.",
      "In finitura si toglie poco. Se sbagli qui non resta materiale per rimediare."
    ] },
  { n: 8, tema: "Tornire e controllare", t: "Il verso del tastatore", liv: 1, min: 10, luogo: "classe", da: "controlla", pezzo: {}, avvio: {fin:[{d:28,Ra:1.01,f:0.16,n:1400},{d:40,Ra:5,f:0.32}]}, mete: [{se:"attorno"},{se:"asse"}],
    tappe: [
      ["fai","Premi «Rugosimetro». Scegli «Attorno al pezzo» e muovi il tastatore."],
      ["guarda","La misura è venuta? Che cosa seguiva la punta?"],
      ["cambia","Ora scegli «Lungo l’asse» e muovi di nuovo il tastatore."],
      ["guarda","Che cosa attraversa la punta questa volta?"],
      ["concludi","In quale direzione si misura la rugosità di un pezzo tornito?"]
    ],
    concl: "Lungo l’asse, cioè di traverso ai solchi lasciati dall’utensile.",
    sp: [
      "Lo stesso strumento può dare un numero giusto o uno falso. Dipende dal verso.",
      "I solchi del tornio girano attorno al pezzo. Solo attraversandoli la punta sale e scende.",
      "Una misura nel verso sbagliato fa sembrare liscia una superficie ruvida."
    ] },
  { n: 9, tema: "Tornire e controllare", t: "Misura giusta, superficie no", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {fin:[{d:28,Ra:4.04,f:0.32,n:1400},{d:40,Ra:5,f:0.32}]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Il disegno chiede Ø28 (da 27,9 a 28) e Ra 1,6. Misura il diametro e la rugosità."],
      ["guarda","Quale delle due misure è fuori?"],
      ["cambia","Dai il tuo giudizio."],
      ["guarda","Perché non basta un’altra passata più fine?"],
      ["concludi","Quale valore era sbagliato in macchina?"]
    ],
    concl: "L’avanzamento: era troppo grande.",
    sp: [
      "Un pezzo può avere il diametro perfetto e non essere buono.",
      "Per togliere i solchi servirebbe altro materiale, ma non ce n’è più.",
      "Controlla avanzamento e inserto prima dell’ultima passata: dopo è tardi."
    ] },
  { n: 10, tema: "Tornire e controllare", t: "C’è ancora materiale", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {fin:[{d:29,Ra:4.04,f:0.32,n:1400},{d:40,Ra:5,f:0.32}]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Il disegno chiede Ø28 (da 27,9 a 28) e Ra 1,6. Misura il diametro e la rugosità."],
      ["guarda","Che cosa c’è di sbagliato?"],
      ["cambia","Dai il tuo giudizio."],
      ["guarda","Che differenza c’è con un pezzo già a Ø28 e ruvido?"],
      ["concludi","Che cosa imposti per l’ultima passata?"]
    ],
    concl: "Spostamento 0,5 e un avanzamento più piccolo, per esempio 0,16.",
    sp: [
      "Due pezzi ugualmente ruvidi possono avere destini diversi.",
      "La superficie ruvida sparisce insieme al materiale ancora da togliere.",
      "Per questo si lascia sempre un po’ di sovrametallo per la finitura."
    ] }
];
