// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Sezione": "Molti pezzi hanno la parte importante dentro. La sezione la fa vedere senza rompere niente.",
  "Quote interne": "Dalle quote interne nascono i numeri della barra: quanto largo e quanto in fondo.",
  "Al tornio": "Il diametro si legge, il raggio si imposta. Chi li confonde butta il pezzo."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Una boccola sul banco e un piano verde che la può tagliare.",
  "leggi": "Il disegno della boccola: a sinistra la sezione, a destra la vista da sinistra.",
  "banco": "La boccola tagliata a metà e il suo disegno. Quando cambi un valore, cambiano insieme.",
  "lavora": "La boccola nel mandrino del tornio, con la barra pronta. Lo zero è già preso.",
  "controlla": "Una boccola già lavorata da qualcun altro, sul banco."
};
export const LEZIONI = [
  { n: 1, tema: "Sezione", t: "Taglia e guarda dentro", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"meta"},{se:"dentro"}],
    tappe: [
      ["fai","Premi «Taglia». Quando il piano è entrato un po’ nel pezzo, premi di nuovo per fermarlo."],
      ["guarda","Quanto sembra largo il foro in quel punto?"],
      ["cambia","Riprendi e arriva fino all’asse."],
      ["guarda","Che cosa vedi adesso che da fuori non si vedeva?"],
      ["concludi","Perché il piano deve passare proprio per l’asse?"]
    ],
    concl: "Solo sull’asse il foro si vede con il suo diametro vero. Più in là sembra più stretto.",
    sp: [
      "Da fuori un foro mostra solo l’ingresso. Tagliando il pezzo scopri la forma interna.",
      "Il piano è avanzato fino all’asse. Man mano il foro è apparso più largo, poi si è visto il gradino.",
      "Se leggi una sezione che non passa per l’asse, il diametro che misuri sul foglio è sbagliato."
    ] },
  { n: 2, tema: "Sezione", t: "Che cosa si tratteggia", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 2, pezzo: {}, avvio: {let:{k:1}}, mete: [{se:"zone"},{se:"campite"}],
    tappe: [
      ["fai","Tocca la zona sopra il foro e quella sotto. Non premere ancora «Campisci»."],
      ["guarda","Quali zone hai lasciato bianche? Che cosa c’è lì?"],
      ["cambia","Premi «Campisci»."],
      ["guarda","Come sono le linee del tratteggio?"],
      ["concludi","Che cosa ti dice il tratteggio quando leggi una sezione?"]
    ],
    concl: "Dice dove il piano ha tagliato il materiale. Il bianco è vuoto.",
    sp: [
      "In una sezione bisogna distinguere il pieno dal vuoto. Lo dice il tratteggio.",
      "Hai segnato le due parti piene. Il foro è rimasto bianco, anche se è circondato dal materiale.",
      "Scambiare un vuoto per un pieno porta a non fare un foro che serve."
    ] },
  { n: 3, tema: "Sezione", t: "La traccia del taglio", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 1, pezzo: {}, avvio: {let:{k:0}}, mete: [null,{se:"traccia"}],
    tappe: [
      ["fai","Guarda la vista a destra. Cerca due frecce con la stessa lettera."],
      ["guarda","Quale lettera trovi? La ritrovi anche nell’altra vista?"],
      ["cambia","Tocca la traccia sul disegno."],
      ["guarda","Da che parte guardano le frecce?"],
      ["concludi","A che cosa servono le lettere e le frecce della traccia?"]
    ],
    concl: "Le lettere dicono quale sezione è. Le frecce dicono da che parte si guarda il pezzo tagliato.",
    sp: [
      "La sezione non dice da sola dove è stato fatto il taglio. Impari dove leggerlo.",
      "La traccia è una linea vista di taglio: è il piano, disegnato nell’altra vista.",
      "Con più sezioni sullo stesso foglio, se non guardi le lettere leggi quella sbagliata."
    ] },
  { n: 4, tema: "Quote interne", t: "Allarga il foro", liv: 1, min: 8, luogo: "casa", pezzo: {D1:22}, comandi: ["D1"], mete: [null,{par:{D1:28}}],
    tappe: [
      ["fai","Trova sul disegno il diametro del foro largo."],
      ["guarda","In quale vista è quotato? Come si vede lo stesso foro nell’altra vista?"],
      ["cambia","Porta il foro largo da 22 a 28."],
      ["guarda","Che cosa è cambiato in tutte e due le viste?"],
      ["concludi","Perché nella vista da sinistra il foro largo è a tratti?"]
    ],
    concl: "Da quella parte si apre il foro stretto. Il foro largo è dietro, coperto dal materiale.",
    sp: [
      "Lo stesso foro ha due aspetti diversi. Impari a riconoscerlo in tutte e due le viste.",
      "Il foro si è allargato. In sezione gli spigoli sono continui, nella vista da sinistra restano nascosti.",
      "Il cerchio che si vede bene è il foro stretto. Se allarghi quello, il pezzo è da buttare."
    ] },
  { n: 5, tema: "Quote interne", t: "Più in fondo", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["p"], mete: [null,{par:{p:30}}],
    tappe: [
      ["fai","Cerca la quota che dice quanto entra il foro largo."],
      ["guarda","Da quale faccia parte la quota?"],
      ["cambia","Porta la profondità da 16 a 30."],
      ["guarda","Quale vista è cambiata? Quale è rimasta identica?"],
      ["concludi","Da quale vista leggi quanto deve entrare la barra?"]
    ],
    concl: "Dalla sezione. La vista da sinistra mostra i diametri, non le profondità.",
    sp: [
      "La profondità di un foro si legge in una vista sola. Scopri quale.",
      "Il gradino si è spostato verso la flangia. Guardando lungo l’asse non si nota.",
      "Se la barra entra troppo, taglia anche la parte che deve restare stretta."
    ] },
  { n: 6, tema: "Quote interne", t: "Due modi di quotare", liv: 2, min: 10, luogo: "classe", pezzo: {p:18}, comandi: ["resto"], mete: [null,{par:{resto:true}}],
    tappe: [
      ["fai","Leggi la profondità del foro largo e la lunghezza totale."],
      ["guarda","Quanto è lunga la parte dove il foro resta stretto?"],
      ["cambia","Premi «Quota la parte che resta»."],
      ["guarda","Il pezzo è cambiato? Quale numero è sparito e quale è comparso?"],
      ["concludi","Con la nuova quota, come trovi quanto deve entrare la barra?"]
    ],
    concl: "Lunghezza totale meno la parte che resta: 50 − 32 = 18.",
    sp: [
      "Lo stesso pezzo si può quotare in modi diversi. Non sempre la quota è già il numero che imposti.",
      "È cambiato solo il modo di scrivere la misura. La somma delle due parti è sempre la lunghezza totale.",
      "Impostare sul fermo la quota che resta, invece della profondità, rovina il pezzo."
    ] },
  { n: 7, tema: "Quote interne", t: "Lo spessore della parete", liv: 2, min: 10, luogo: "casa", pezzo: {D1:28}, comandi: ["De"], letture: ["parete"], mete: [null,{par:{De:40}}],
    tappe: [
      ["fai","Leggi il diametro del corpo, il foro largo e la parete."],
      ["guarda","Il corpo è 36, il foro 28. Perché la parete non è 8?"],
      ["cambia","Porta il corpo da 36 a 40."],
      ["guarda","Il diametro è cresciuto di 4. Di quanto è cresciuta la parete?"],
      ["concludi","Come si passa dai due diametri allo spessore della parete?"]
    ],
    concl: "Si fa la differenza dei diametri e si divide per 2.",
    sp: [
      "Un diametro conta due volte il raggio. Qui lo vedi sullo spessore della parete.",
      "I 4 mm in più si sono divisi fra sopra e sotto. Ogni parete ne ha presi 2.",
      "Una parete troppo sottile si deforma mentre la barra taglia. Va controllata prima."
    ] },
  { n: 8, tema: "Al tornio", t: "Raggio o diametro?", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: 1, pezzo: {}, avvio: {m:{zero:true,z:16}}, mete: [{se:"uno"},{se:"due"}],
    tappe: [
      ["fai","Il foro è Ø16. Porta lo spostamento a 1, avvia e premi «Avanza»."],
      ["guarda","Hai spostato la barra di 1 mm. Quanto pensi che sia largo il foro?"],
      ["cambia","Porta lo spostamento a 2,5 e fai un’altra passata. Poi ferma il tornio."],
      ["guarda","Quanto è largo adesso il foro? Di quanto è cresciuto in tutto?"],
      ["concludi","Se il foro deve crescere di 10 mm, di quanto sposti la barra?"]
    ],
    concl: "Di 5 mm: la metà.",
    sp: [
      "La barra si sposta sul raggio, il disegno dà il diametro. Vedi che cosa comporta.",
      "Il pezzo gira, quindi la barra toglie materiale da tutte e due le parti. Ogni millimetro vale doppio.",
      "Chi imposta tutta la differenza dei diametri fa un foro troppo largo. Il pezzo è da scartare."
    ] },
  { n: 9, tema: "Al tornio", t: "La barra non è infinita", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: 1, pezzo: {}, avvio: {m:{zero:true,z:16}}, mete: [{se:"buona"},{se:"rotta"}],
    tappe: [
      ["fai","Porta lo spostamento a 1,5, avvia e fai la prima passata."],
      ["guarda","La barra ha lavorato bene? Quanto materiale ha tolto sul raggio?"],
      ["cambia","Ora esagera: porta lo spostamento a 4 e avanza."],
      ["guarda","Che cosa è successo? Quanto materiale aveva davanti la barra?"],
      ["concludi","Quanto puoi togliere al massimo a ogni passata con questa barra?"]
    ],
    concl: "1,5 mm sul raggio. Se ne servono di più, si fanno più passate.",
    sp: [
      "La barra è lunga e sottile: si piega. Scopri dove sta il suo limite.",
      "La seconda passata toglieva 2,5 mm in una volta. La forza era troppa per la barra.",
      "Una barra che si spezza può volare via. Il riparo chiuso serve proprio a questo."
    ] },
  { n: 10, tema: "Al tornio", t: "Il foro del collega", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {D1:22}, avvio: {tagli:[{r:14,z:16}]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Il disegno chiede Ø22, profondo 16. Partiva da Ø16. Misura il foro."],
      ["guarda","Quale misura non va? Di quanto?"],
      ["cambia","Dai il tuo giudizio sul pezzo."],
      ["guarda","Si poteva salvare? Perché?"],
      ["concludi","Che errore ha fatto il collega con lo spostamento della barra?"]
    ],
    concl: "Ha spostato la barra di 6 mm, tutta la differenza dei diametri. Doveva spostarla di 3.",
    sp: [
      "Dalle misure di un pezzo sbagliato puoi risalire all’errore.",
      "La differenza fra 22 e 16 è 6. Spostando la barra di 6 il foro è cresciuto di 12.",
      "Prima di avanzare, chiediti sempre se il numero che imposti è sul raggio o sul diametro."
    ] }
];
