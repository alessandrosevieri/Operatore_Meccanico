// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Il campione": "Un pezzo solo può ingannare. Cinque pezzi e una media raccontano come lavora la macchina.",
  "La carta": "Un punto ogni ora. Uno da solo dice poco, una fila di punti dice dove stai andando.",
  "Seguire la macchina": "Chi segue una serie misura, segna e decide. Spesso la decisione giusta è non toccare niente."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Una vaschetta vuota e una carta con i limiti.",
  "banco": "Il pezzo della serie e la carta di un turno intero, se nessuno corregge.",
  "lavora": "La vaschetta con i pezzi prodotti, il micrometro e la carta di controllo.",
  "controlla": "La produzione di un turno, seguita da un collega."
};
export const LEZIONI = [
  { n: 1, tema: "Il campione", t: "Nessuno è uguale", liv: 1, min: 6, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"meta"},{se:"tutta"}],
    tappe: [
      ["fai","Premi «Produci» e fermati a metà."],
      ["guarda","I pallini di uno stesso gruppo sono tutti alla stessa altezza?"],
      ["cambia","Finisci la produzione."],
      ["guarda","Dove stanno andando i gruppi di pallini?"],
      ["concludi","Che cosa si consuma, nella macchina?"]
    ],
    concl: "La placchetta: consumandosi taglia meno e il diametro cresce.",
    sp: [
      "Due cose succedono insieme: i pezzi variano a caso, e intanto si spostano.",
      "Dentro ogni gruppo c’è disordine. Fra un gruppo e l’altro c’è una direzione.",
      "Guardando un pezzo solo, il caso e la direzione si confondono."
    ] },
  { n: 2, tema: "Il campione", t: "La media sale", liv: 1, min: 10, luogo: "casa", pezzo: {h:1}, comandi: ["h"], letture: ["camp","m"], mete: [null,{par:{h:3}}],
    tappe: [
      ["fai","Leggi le cinque misure della prima ora e la loro media."],
      ["guarda","La media è uguale a una delle misure?"],
      ["cambia","Passa al campione della terza ora."],
      ["guarda","Di quanto è salita la media?"],
      ["concludi","Perché si guarda la media e non il pezzo più grosso?"]
    ],
    concl: "Il pezzo più grosso può essere un caso. La media dice dove lavora la macchina.",
    sp: [
      "La media riassume cinque misure in un numero solo. Vedi quando serve.",
      "In due ore tutti i pezzi si sono spostati verso l’alto, non solo uno.",
      "Una media dentro la tolleranza può nascondere un pezzo fuori: guarda anche i singoli."
    ] },
  { n: 3, tema: "Il campione", t: "Quanto sono diversi", liv: 2, min: 10, luogo: "classe", pezzo: {h:3}, comandi: ["h"], letture: ["camp","R","m"], mete: [null,{par:{h:6}}],
    tappe: [
      ["fai","Trova la misura più grande e la più piccola del campione."],
      ["guarda","Quanto fa la differenza?"],
      ["cambia","Passa alla sesta ora."],
      ["guarda","La media è salita. E il campo?"],
      ["concludi","Che cosa penseresti se il campo raddoppiasse all’improvviso?"]
    ],
    concl: "Che qualcosa si è allentato: il pezzo, l’utensile o la pinza.",
    sp: [
      "Media e campo dicono due cose diverse. Una macchina può essere precisa e spostata.",
      "I pezzi sono cresciuti tutti insieme, restando vicini fra loro.",
      "Uno spostamento si corregge con un numero. Un campo grande no: bisogna cercare il guasto."
    ] },
  { n: 4, tema: "La carta", t: "Due usure", liv: 1, min: 8, luogo: "casa", pezzo: {der:0.01}, comandi: ["der"], letture: ["ore"], mete: [null,{par:{der:0.02}}],
    tappe: [
      ["fai","Guarda la fila di punti sulla carta."],
      ["guarda","A quale ora il punto passa la linea tratteggiata?"],
      ["cambia","Raddoppia l’usura: da 0,01 a 0,02 ogni ora."],
      ["guarda","Quante ore restano prima di arrivare a +0,05?"],
      ["concludi","Perché le linee tratteggiate sono più strette della tolleranza?"]
    ],
    concl: "Avvisano prima: danno il tempo di correggere.",
    sp: [
      "La pendenza della fila dice quanto tempo hai. Impari a leggerla.",
      "I punti salgono due volte più in fretta e il limite arriva in metà tempo.",
      "Con un’usura veloce un controllo ogni ora può non bastare."
    ] },
  { n: 5, tema: "La carta", t: "Il segno giusto", liv: 2, min: 10, luogo: "classe", pezzo: {h:3}, comandi: ["corr"], letture: ["m","k"], mete: [null,{par:{corr:-0.04}}],
    tappe: [
      ["fai","Alla terza ora leggi la media e la correzione che serve."],
      ["guarda","Perché la correzione è negativa?"],
      ["cambia","Porta il correttore da 0 a −0,04."],
      ["guarda","Dove si è spostata tutta la fila di punti?"],
      ["concludi","Che cosa succederebbe con +0,04?"]
    ],
    concl: "I pezzi diventerebbero ancora più grossi: 20,08.",
    sp: [
      "Un segno decide se correggi l’errore o lo raddoppi.",
      "Il correttore ha spostato tutti i punti insieme. La pendenza è rimasta: l’usura continua.",
      "Dopo una correzione si misura subito: se il segno era sbagliato, te ne accorgi al primo pezzo."
    ] },
  { n: 6, tema: "La carta", t: "Aspettare costa", liv: 2, min: 10, luogo: "classe", pezzo: {h:3}, comandi: ["h"], letture: ["m","k"], mete: [null,{par:{h:5}}],
    tappe: [
      ["fai","Alla terza ora leggi media e correzione."],
      ["guarda","I pezzi sono ancora in tolleranza?"],
      ["cambia","Passa alla quinta ora, senza correggere."],
      ["guarda","La media è 20,06. Che cosa è successo ai pezzi?"],
      ["concludi","Quando era il momento giusto per intervenire?"]
    ],
    concl: "Alla terza ora, appena il punto ha passato 0,03.",
    sp: [
      "Fra «va ancora bene» e «è tutto da buttare» passano due ore.",
      "In due ore la media ha superato la tolleranza. Un’ora di produzione è persa.",
      "Chi aspetta il primo pezzo sbagliato ne ha già fatti molti altri."
    ] },
  { n: 7, tema: "Seguire la macchina", t: "Un’ora di lavoro", liv: 1, min: 8, luogo: "casa", da: "lavora", pezzo: {}, mete: [{se:"prodotta"},{se:"vista"}],
    tappe: [
      ["fai","Lascia lavorare la macchina per un’ora."],
      ["guarda","Quanti pezzi ha fatto? Li misureresti tutti?"],
      ["cambia","Misura cinque pezzi."],
      ["guarda","Quanto fa la somma, divisa per 5?"],
      ["concludi","Perché i cinque pezzi si prendono uno dopo l’altro?"]
    ],
    concl: "Così raccontano come lavora la macchina in quel momento.",
    sp: [
      "Il controllo deve costare meno del lavoro. Per questo si usa un campione.",
      "Cinque misure su venti pezzi: bastano per sapere dove si trova la macchina.",
      "Se scegli i pezzi più belli, il campione non serve a niente."
    ] },
  { n: 8, tema: "Seguire la macchina", t: "Segna il punto", liv: 1, min: 8, luogo: "casa", da: "lavora", pezzo: {}, avvio: {ore:[{x:[20.01,20.02,20,20.01,20.01],corr:0,media:20.01,fuori:0,visto:1,deciso:0}],pt:20}, mete: [{se:"messa"},{se:"segnata"}],
    tappe: [
      ["fai","Calcola la media delle cinque misure e impostala."],
      ["guarda","Che numero hai trovato?"],
      ["cambia","Segna il punto sulla carta."],
      ["guarda","Il punto è fra le linee tratteggiate?"],
      ["concludi","Perché il punto si segna subito e non a fine turno?"]
    ],
    concl: "La carta serve a decidere adesso. A fine turno i pezzi sono già fatti.",
    sp: [
      "La carta la riempi tu, un punto alla volta. Qui metti il primo.",
      "La macchina è quasi al centro: per ora non c’è niente da fare.",
      "Un punto inventato per non perdere tempo rende inutile tutta la carta."
    ] },
  { n: 9, tema: "Seguire la macchina", t: "Adesso sì", liv: 2, min: 12, luogo: "classe", da: "lavora", pezzo: {}, avvio: {ore:[{x:[20.01,20.02,20,20.01,20.01],corr:0,media:20.01,segnato:20.01,fuori:0,visto:1,deciso:1},{x:[20.02,20.02,20.03,20.02,20.01],corr:0,media:20.02,segnato:20.02,fuori:0,visto:1,deciso:1},{x:[20.04,20.04,20.05,20.04,20.03],corr:0,media:20.04,segnato:20.04,fuori:0,visto:1,deciso:0}]}, mete: [{se:"scelta"},{se:"corretta"}],
    tappe: [
      ["fai","Il terzo punto ha passato il limite. La media è 20,04: imposta la correzione."],
      ["guarda","Che numero e che segno hai messo?"],
      ["cambia","Dai la correzione all’utensile."],
      ["guarda","Dove ti aspetti il prossimo punto?"],
      ["concludi","Perché nelle prime due ore non era giusto correggere?"]
    ],
    concl: "I punti erano dentro i limiti: poteva essere solo il caso.",
    sp: [
      "Hai aspettato il momento giusto. Ora intervieni una volta sola, con un numero ragionato.",
      "La correzione riporta la media al centro. La macchina ha davanti altre due o tre ore buone.",
      "Correggere a metà «per prudenza» obbliga a ripetere tutto dopo un’ora."
    ] },
  { n: 10, tema: "Seguire la macchina", t: "Otto pezzi su 160", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {ore:[{x:[20.01,20.02,20,20.01,20.01],corr:0,media:20.01,segnato:20.01,fuori:0,visto:1,deciso:1},{x:[20.02,20.02,20.03,20.02,20.01],corr:0,media:20.02,segnato:20.02,fuori:0,visto:1,deciso:1},{x:[20.04,20.04,20.05,20.04,20.03],corr:0,media:20.04,segnato:20.04,fuori:0,visto:1,deciso:1},{x:[20.06,20.05,20.05,20.04,20.05],corr:0,media:20.05,segnato:20.05,fuori:4,visto:1,deciso:1,dopo:-0.05},{x:[20.01,20.01,20.02,20.01,20],corr:-0.05,media:20.01,segnato:20.01,fuori:0,visto:1,deciso:1},{x:[20.03,20.02,20.02,20.01,20.02],corr:-0.05,media:20.02,segnato:20.02,fuori:0,visto:1,deciso:1},{x:[20.02,20.04,20.03,20.04,20.02],corr:-0.05,media:20.03,segnato:20.03,fuori:0,visto:1,deciso:1},{x:[20.05,20.05,20.06,20.05,20.04],corr:-0.05,media:20.05,segnato:20.05,fuori:4,visto:1,deciso:1}],corr:-0.05}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Fai i tre controlli e guarda la carta."],
      ["guarda","Quanti pezzi sono fuori?"],
      ["cambia","Decidi che cosa fare della serie."],
      ["guarda","A quale ora bisognava correggere per la prima volta?"],
      ["concludi","Perché otto pezzi sbagliati costano molto più di otto pezzi?"]
    ],
    concl: "Sono mescolati agli altri: per trovarli bisogna misurarli tutti e 160.",
    sp: [
      "La serie sembra quasi perfetta. Guarda quanto costa quel «quasi».",
      "La correzione è arrivata un’ora dopo, e la seconda non è arrivata. I pezzi fuori vanno cercati uno a uno.",
      "Consegnare la serie sperando che nessuno se ne accorga fa perdere il cliente."
    ] }
];
