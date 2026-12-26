// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Massa e densità": "La bilancia riconosce i materiali più diversi in pochi secondi, senza rovinare il pezzo.",
  "Magnete e durezza": "Quando la massa non basta, servono altre prove. Ognuna scarta qualche materiale.",
  "Riconoscere la barra": "Una barra senza sigla non si mette in macchina finché non sai che cos’è."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Due barre con le stesse misure e una bilancia.",
  "banco": "Una barra e il suo disegno. Qui sotto leggi quello che segnano gli strumenti.",
  "lavora": "Quattro barre senza sigla, la bilancia, il magnete e il durometro.",
  "controlla": "La barra che un collega ha già scelto, con i tre strumenti per ricontrollarla."
};
export const LEZIONI = [
  { n: 1, tema: "Massa e densità", t: "Uguali ma non troppo", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"una"},{se:"due"}],
    tappe: [
      ["fai","Appoggia la prima barra sulla bilancia e leggi i grammi."],
      ["guarda","Quanto pesa?"],
      ["cambia","Ora pesa la seconda barra, che ha le stesse misure."],
      ["guarda","Quante volte pesa più della prima, circa?"],
      ["concludi","Che cosa puoi concludere sulle due barre?"]
    ],
    concl: "Sono di materiali diversi. A parità di misure cambia la densità.",
    sp: [
      "Due barre con la stessa forma possono non essere dello stesso materiale. Scopri un modo per accorgertene.",
      "La prima era una lega di alluminio, la seconda acciaio. Occupano lo stesso spazio, ma l’acciaio è molto più denso.",
      "Un pezzo in alluminio al posto dell’acciaio monta bene, poi cede sotto carico."
    ] },
  { n: 2, tema: "Massa e densità", t: "Dall’acciaio all’alluminio", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["k"], letture: ["massa","volume"], mete: [null,{par:{k:5}}],
    tappe: [
      ["fai","La barra è di C45. Leggi massa e volume."],
      ["guarda","Quanti grammi pesa ogni centimetro cubo, circa?"],
      ["cambia","Cambia materiale: passa a EN AW-6082."],
      ["guarda","Il volume è cambiato? E la massa?"],
      ["concludi","Che cosa dice la densità di un materiale?"]
    ],
    concl: "Quanti grammi pesa un centimetro cubo di quel materiale.",
    sp: [
      "Massa e volume insieme danno la densità, che è come una firma del materiale.",
      "La forma è rimasta identica. È cambiato solo quanto pesa ogni centimetro cubo.",
      "Per calcolare il peso da sollevare serve il materiale, non solo le misure."
    ] },
  { n: 3, tema: "Massa e densità", t: "Lunga il doppio", liv: 1, min: 6, luogo: "casa", pezzo: {}, comandi: ["L"], letture: ["massa"], mete: [null,{par:{L:160}}],
    tappe: [
      ["fai","Leggi la massa della barra lunga 80."],
      ["guarda","Se la barra fosse lunga il doppio, quanto peserebbe secondo te?"],
      ["cambia","Porta la lunghezza da 80 a 160."],
      ["guarda","La tua previsione era giusta?"],
      ["concludi","Come cambia la massa quando cambia la lunghezza?"]
    ],
    concl: "Cresce insieme: doppia lunghezza, doppia massa.",
    sp: [
      "Prima di pesare puoi già stimare. Parti dal caso più semplice, la lunghezza.",
      "Hai messo in fila due barre uguali, quindi anche la massa è raddoppiata.",
      "Una barra lunga pesa più di quanto sembra. Prima di sollevarla da solo, fai il conto."
    ] },
  { n: 4, tema: "Massa e densità", t: "Grossa il doppio", liv: 2, min: 8, luogo: "classe", pezzo: {d:20}, comandi: ["d"], letture: ["massa"], mete: [null,{par:{d:40}}],
    tappe: [
      ["fai","La barra è Ø20. Leggi la massa."],
      ["guarda","Se il diametro raddoppia, quanto peserà la barra secondo te?"],
      ["cambia","Porta il diametro da 20 a 40."],
      ["guarda","La massa è raddoppiata o è cresciuta di più?"],
      ["concludi","Perché il diametro conta più della lunghezza?"]
    ],
    concl: "Perché nell’area del cerchio il diametro è al quadrato: due per due fa quattro.",
    sp: [
      "Il diametro inganna. Scopri quanto pesa davvero nel conto del volume.",
      "La barra è diventata grossa il doppio in larghezza e anche in altezza. Il volume è quattro volte tanto.",
      "Chi stima a occhio una barra grossa sbaglia di molto, anche quando la solleva."
    ] },
  { n: 5, tema: "Magnete e durezza", t: "Acciaio o ghisa?", liv: 2, min: 8, luogo: "classe", pezzo: {k:0}, comandi: ["k"], letture: ["massa","mag","dur"], mete: [null,{par:{k:4}}],
    tappe: [
      ["fai","La barra è di S235JR. Leggi massa, magnete e durezza."],
      ["guarda","Il magnete si attacca? Che durezza trovi?"],
      ["cambia","Cambia materiale: passa a GJL-250, che è ghisa."],
      ["guarda","Quali valori sono cambiati? Quale no?"],
      ["concludi","Il magnete basta per distinguere l’acciaio dalla ghisa?"]
    ],
    concl: "No: attira tutti e due. Servono la massa e la durezza.",
    sp: [
      "Il magnete è comodo, ma non dice tutto. Scopri che cosa non riesce a distinguere.",
      "Acciaio al carbonio e ghisa sono fatti soprattutto di ferro. Per questo il magnete si attacca a tutti e due.",
      "La ghisa si rompe senza piegarsi. Scambiarla per acciaio può essere pericoloso."
    ] },
  { n: 6, tema: "Magnete e durezza", t: "L’acciaio che non attacca", liv: 2, min: 8, luogo: "casa", pezzo: {}, comandi: ["k"], letture: ["massa","mag"], mete: [null,{par:{k:3}}],
    tappe: [
      ["fai","La barra è di C45. Leggi massa e magnete."],
      ["guarda","Come si comporta il magnete?"],
      ["cambia","Passa a X5CrNi18-10, un acciaio inossidabile."],
      ["guarda","La bilancia riesce a distinguerli? E il magnete?"],
      ["concludi","Una barra pesa come l’acciaio, ma il magnete non si attacca. Che cosa può essere?"]
    ],
    concl: "Un acciaio inossidabile di questo tipo.",
    sp: [
      "Non tutti gli acciai sono attratti dal magnete. Scopri quale fa eccezione.",
      "La densità è quasi la stessa, ma la struttura interna è diversa. Il magnete non lo attira.",
      "Dopo una lavorazione anche questo inox può diventare un po’ magnetico. Con un dubbio, fai un’altra prova."
    ] },
  { n: 7, tema: "Riconoscere la barra", t: "Prima la bilancia", liv: 1, min: 8, luogo: "casa", da: "lavora", pezzo: {barre:[1,5,3,7]}, mete: [{se:"peso1"},{se:"peso2"}],
    tappe: [
      ["fai","Una barra di C45 con queste misure pesa circa 444 g. Prendi la barra 1 e pesala."],
      ["guarda","Può essere C45? Puoi già esserne sicuro?"],
      ["cambia","Prendi la barra 2 e pesala."],
      ["guarda","Può essere C45?"],
      ["concludi","Perché conviene cominciare dalla bilancia?"]
    ],
    concl: "È rapida e scarta subito i materiali con densità diversa.",
    sp: [
      "Con quattro barre senza sigla serve un ordine. Impari da dove partire.",
      "La prima barra è rimasta fra le possibili, la seconda è stata scartata con una sola prova.",
      "La bilancia scarta, ma non conferma: più materiali possono avere la stessa massa."
    ] },
  { n: 8, tema: "Riconoscere la barra", t: "Poi il magnete", liv: 2, min: 8, luogo: "classe", da: "lavora", pezzo: {barre:[1,3,5,0]}, avvio: {st:"mag",sel:0,pr:{"0":{bil:444},"1":{bil:447}}}, mete: [{se:"mag1"},{se:"mag2"}],
    tappe: [
      ["fai","Cerchi una barra di C45. Le barre 1 e 2 pesano quasi uguale. Avvicina il magnete alla barra 1."],
      ["guarda","Che cosa succede?"],
      ["cambia","Prendi la barra 2 e avvicina il magnete."],
      ["guarda","Quale delle due non può essere C45?"],
      ["concludi","Quando serve il magnete, se hai già pesato le barre?"]
    ],
    concl: "Quando due barre hanno quasi la stessa massa.",
    sp: [
      "La bilancia ha lasciato due barre in gara. Vedi come un’altra prova decide.",
      "La barra 2 è acciaio inossidabile. Pesa come il C45, ma il magnete non lo attira.",
      "Tieni pulito il magnete: i trucioli attaccati falsano la prova."
    ] },
  { n: 9, tema: "Riconoscere la barra", t: "Alla fine la durezza", liv: 3, min: 12, luogo: "classe", da: "lavora", pezzo: {barre:[0,1,2,5]}, avvio: {st:"dur",sel:0,pr:{"0":{bil:444,mag:1},"1":{bil:444,mag:1},"2":{bil:444,mag:1}}}, mete: [{se:"dur1"},{se:"dur3"}],
    tappe: [
      ["fai","Tre barre hanno la stessa massa e il magnete si attacca a tutte. Misura la durezza della barra 1."],
      ["guarda","Il C45 va da 170 a 220 HBW. Può essere la barra 1?"],
      ["cambia","Misura la durezza delle barre 2 e 3."],
      ["guarda","Quale delle tre è il C45?"],
      ["concludi","Che cosa distingue questi tre acciai?"]
    ],
    concl: "La durezza. Massa e magnete sono uguali.",
    sp: [
      "Acciai diversi possono essere identici per bilancia e magnete. Serve una prova in più.",
      "Il durometro ha lasciato un’impronta. Più il materiale è duro, più l’impronta è piccola.",
      "La prova lascia un segno: si fa dove il pezzo verrà lavorato, non su una superficie finita."
    ] },
  { n: 10, tema: "Riconoscere la barra", t: "La scelta del collega", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {barre:[1,3,5,0]}, avvio: {sel:1,scelta:1}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Il disegno vuole C45: circa 444 g, attratto dal magnete, da 170 a 220 HBW. Rifai le tre prove."],
      ["guarda","Quali prove vanno bene? Quale no?"],
      ["cambia","Dai il tuo giudizio."],
      ["guarda","Il collega aveva controllato massa e durezza. Che cosa ha saltato?"],
      ["concludi","Quando puoi dire che una barra è quella giusta?"]
    ],
    concl: "Quando passa tutte le prove, non solo alcune.",
    sp: [
      "Due prove su tre giuste possono ingannare. Vedi perché si fanno tutte.",
      "La barra è acciaio inossidabile. Per massa e durezza sembra C45, ma non lo è.",
      "Una barra sbagliata si scopre spesso a pezzo finito, o peggio quando si rompe in uso."
    ] }
];
