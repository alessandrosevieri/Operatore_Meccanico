// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Misure e unità": "Metro, calibro ed etichette parlano lingue diverse. In officina si traduce tutto in millimetri.",
  "Quanti pezzi escono": "Il materiale costa. Un conto fatto prima evita di restare con un pezzo in meno.",
  "Alla segatrice": "Il taglio è la prima lavorazione. Se è sbagliato, tutto il lavoro dopo è inutile."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un avanzo di barra sul banco e un metro a nastro.",
  "banco": "Una barra divisa in spezzoni. Il verde è l’avanzo, sotto c’è uno spezzone visto da vicino.",
  "lavora": "La barra nella morsa della segatrice a nastro. A destra c’è il fermo.",
  "controlla": "Uno spezzone già tagliato da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Misure e unità", t: "Leggi il metro", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {metro:137}, mete: [{se:"tirato"},{se:"letto"}],
    tappe: [
      ["fai","Premi «Tira il metro» e guarda dove finisce la barra."],
      ["guarda","Quale numero grande c’è prima del bordo? In che unità è?"],
      ["cambia","Conta le tacche piccole dopo quel numero. Scrivi la lunghezza in millimetri."],
      ["guarda","Quanto è lunga la barra in millimetri, centimetri e metri?"],
      ["concludi","Come passi dai centimetri del metro ai millimetri del disegno?"]
    ],
    concl: "Moltiplico per 10, poi aggiungo le tacche piccole: ognuna è un millimetro.",
    sp: [
      "Sul metro i numeri sono in centimetri, sul disegno in millimetri. Impari a passare dall’uno all’altro.",
      "Tredici centimetri sono 130 mm. Le sette tacche dopo il 13 hanno dato gli altri 7.",
      "Scrivere 13,7 dove servono millimetri vuol dire sbagliare di dieci volte."
    ] },
  { n: 2, tema: "Misure e unità", t: "La barra in pollici", liv: 2, min: 8, luogo: "casa", pezzo: {pol:36}, comandi: ["pol"], letture: ["mm"], mete: [null,{par:{pol:40}}],
    tappe: [
      ["fai","L’etichetta dice 36 pollici. Leggi quanti millimetri sono."],
      ["guarda","Quanti millimetri vale un pollice?"],
      ["cambia","Porta la barra a 40 pollici."],
      ["guarda","Di quanti millimetri è cresciuta?"],
      ["concludi","Come trasformi i pollici in millimetri?"]
    ],
    concl: "Moltiplico i pollici per 25,4.",
    sp: [
      "Alcune barre e molti tubi sono venduti in pollici. Scopri il numero che serve per tradurli.",
      "Ogni pollice in più ha aggiunto 25,4 mm. Il rapporto è sempre lo stesso.",
      "Usare 2,54 dà centimetri. Se li leggi come millimetri, ordini la barra sbagliata."
    ] },
  { n: 3, tema: "Quanti pezzi escono", t: "Il sovrametallo", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["s"], letture: ["lt","n"], mete: [null,{par:{s:3}}],
    tappe: [
      ["fai","Il pezzo finito è lungo 95. Leggi la lunghezza dello spezzone."],
      ["guarda","Perché lo spezzone è più lungo di 3 mm, se il sovrametallo è 1,5?"],
      ["cambia","Porta il sovrametallo per faccia da 1,5 a 3."],
      ["guarda","Come sono cambiati lo spezzone e il numero di pezzi?"],
      ["concludi","Come trovi la lunghezza di taglio?"]
    ],
    concl: "Lunghezza finita più due volte il sovrametallo.",
    sp: [
      "Le facce tagliate dalla sega sono ruvide e vanno spianate al tornio. Serve materiale in più.",
      "Il sovrametallo è raddoppiato su tutte e due le facce. Lo spezzone è cresciuto di 3 mm.",
      "Se tagli alla quota finita, dopo la spianatura il pezzo è corto. Non si recupera."
    ] },
  { n: 4, tema: "Quanti pezzi escono", t: "La lama mangia materiale", liv: 2, min: 8, luogo: "classe", pezzo: {}, comandi: ["k"], letture: ["lt","n","avanzo"], mete: [null,{par:{k:3}}],
    tappe: [
      ["fai","Leggi quanti spezzoni escono e quanto avanza."],
      ["guarda","Quindici spezzoni da 98 fanno 1470. Dove sono finiti gli altri 30 mm?"],
      ["cambia","Monta una lama più spessa: da 1,5 a 3."],
      ["guarda","Quanti pezzi escono adesso?"],
      ["concludi","Che cosa devi aggiungere a ogni spezzone quando fai il conto?"]
    ],
    concl: "Lo spessore della lama.",
    sp: [
      "A ogni taglio un po’ di barra diventa truciolo. Scopri quanto conta.",
      "La lama più spessa consuma il doppio a ogni taglio. Su quindici tagli manca il posto per un pezzo.",
      "Dividere la barra solo per lo spezzone fa promettere un pezzo che non c’è."
    ] },
  { n: 5, tema: "Quanti pezzi escono", t: "Due millimetri fanno la differenza", liv: 2, min: 10, luogo: "classe", pezzo: {L:97}, comandi: ["L"], letture: ["n","avanzo"], mete: [null,{par:{L:95}}],
    tappe: [
      ["fai","Il pezzo è lungo 97. Leggi numero di pezzi e avanzo."],
      ["guarda","L’avanzo è di 79 mm. Ci sta un altro pezzo?"],
      ["cambia","Porta la lunghezza da 97 a 95."],
      ["guarda","Quanti pezzi escono? Quanto avanza?"],
      ["concludi","Perché il numero di pezzi si arrotonda sempre per difetto?"]
    ],
    concl: "Perché l’ultimo pezzo sarebbe corto. Un pezzo a metà non serve.",
    sp: [
      "Il conto dei pezzi va a scatti. Scopri come una piccola differenza può contare molto.",
      "Con 2 mm in meno per pezzo si è liberato lo spazio per il quindicesimo.",
      "La lunghezza la decide il disegno: non si accorcia un pezzo per farne uno in più."
    ] },
  { n: 6, tema: "Quanti pezzi escono", t: "Una barra più lunga", liv: 2, min: 8, luogo: "casa", pezzo: {}, comandi: ["m"], letture: ["n","avanzo"], mete: [null,{par:{m:2000}}],
    tappe: [
      ["fai","La barra è di 1500 mm. Leggi quanti spezzoni escono."],
      ["guarda","Servono 20 spezzoni. Basta questa barra?"],
      ["cambia","Porta la barra da 1500 a 2000 mm."],
      ["guarda","Adesso basta? Quanto avanza?"],
      ["concludi","Prima di prendere una barra dal magazzino, quale conto fai?"]
    ],
    concl: "Lunghezza della barra diviso spezzone più lama, per difetto.",
    sp: [
      "Il conto si può fare anche al contrario: quanti pezzi servono, quale barra prendo.",
      "In 2000 mm ci stanno venti spezzoni da 98 con i loro venti tagli.",
      "Tagliare quindici pezzi e scoprire che la barra è finita ferma il lavoro."
    ] },
  { n: 7, tema: "Alla segatrice", t: "Prima si intesta", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: 1, pezzo: {L:75,s:2}, mete: [{se:"dritta"},{se:"fermo"}],
    tappe: [
      ["fai","La testa della barra è storta. Avvia e premi «Abbassa», sempre nella zona verde, fino al 100 %."],
      ["guarda","Com’è adesso la testa della barra?"],
      ["cambia","Ferma la lama e sblocca la barra. Porta il fermo a 79 e spingi la barra contro il fermo."],
      ["guarda","Da dove parte ora la misura dei 79 mm?"],
      ["concludi","Perché si taglia via un pezzetto prima di misurare?"]
    ],
    concl: "Per avere una faccia dritta da cui partire. Da una faccia storta la misura non è sicura.",
    sp: [
      "La barra arriva con la testa tagliata male. Vedi perché non si può usare come partenza.",
      "Il primo taglio ha creato una faccia di riferimento. Il fermo misura da lì.",
      "Se appoggi al fermo la testa storta, tocca solo una punta e il pezzo viene corto da un lato."
    ] },
  { n: 8, tema: "Alla segatrice", t: "Troppa fretta", liv: 1, min: 10, luogo: "classe", da: "lavora", pronta: 1, pezzo: {L:75,s:2}, avvio: {intestata:1,fermo:79,spinta:1}, mete: [{se:"verde"},{se:"rotta"}],
    tappe: [
      ["fai","Avvia e premi «Abbassa». Lascia e riprendi, per restare nella zona verde fino a un quarto del taglio."],
      ["guarda","Che cosa fa la pressione quando lasci il comando?"],
      ["cambia","Ora esagera: tieni premuto senza mai lasciare."],
      ["guarda","Che cosa è successo alla lama?"],
      ["concludi","Come si taglia per finire presto senza rompere la lama?"]
    ],
    concl: "Con pressione media e costante, dentro la zona verde.",
    sp: [
      "Premere di più sembra far prima. Scopri fino a dove è vero.",
      "La lama è sottile. Con troppa pressione i denti si impuntano e il nastro si rompe.",
      "Una lama a nastro che si spezza scatta fuori. Riparo chiuso e occhiali servono anche qui."
    ] },
  { n: 9, tema: "Alla segatrice", t: "La barra libera", liv: 1, min: 8, luogo: "classe", da: "lavora", pronta: 1, pezzo: {L:75,s:2}, avvio: {intestata:1,fermo:79,spinta:1,m:{bloccato:false}}, mete: [{se:"negata"},{se:"parte"}],
    tappe: [
      ["fai","La barra è contro il fermo. Prova ad avviare la lama."],
      ["guarda","È partita? Che cosa manca?"],
      ["cambia","Blocca la barra e avvia di nuovo."],
      ["guarda","Che cosa la tiene ferma adesso?"],
      ["concludi","Che cosa può fare una barra tonda non bloccata, quando la lama la tocca?"]
    ],
    concl: "Può girare e saltare. Rompe la lama e può colpire chi lavora.",
    sp: [
      "Una barra tonda è la più difficile da tenere ferma. Vedi perché la morsa viene prima di tutto.",
      "La macchina non è partita finché la barra era libera. Bloccata, può essere tagliata.",
      "Tenere la barra con la mano vicino alla lama è vietato, anche per un taglio corto."
    ] },
  { n: 10, tema: "Alla segatrice", t: "Spezzone corto", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {L:75,s:2}, avvio: {fermo:75,intestata:1,tagliato:{fermo:75,intestata:1}}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Il pezzo finito è lungo 75, con 2 mm di sovrametallo per faccia. Misura lo spezzone."],
      ["guarda","Quanto doveva essere lungo? Quanto è lungo?"],
      ["cambia","Dai il tuo giudizio."],
      ["guarda","Il pezzo finito è 75 e lo spezzone supera 75. Perché non basta?"],
      ["concludi","Quale numero è stato messo sul fermo? Quale serviva?"]
    ],
    concl: "È stata messa la quota finita, 75. Serviva 79.",
    sp: [
      "L’errore più comune al taglio è copiare la quota del disegno. Vedi dove porta.",
      "Il sovrametallo non c’era. Il tornio non può aggiungere quello che manca.",
      "Uno spezzone corto a volte si salva per un pezzo più piccolo, ma non per questo."
    ] }
];
