// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "Primo sguardo": "Prima dei numeri, si guarda che cosa succede davvero fra un foro e un albero.",
  "Leggere la sigla": "Due lettere e due numeri dicono se un albero scorre o resta bloccato. È la lingua di tutti i montaggi.",
  "Gioco e interferenza": "Pochi millesimi decidono se un pezzo gira, scorre o non si muove più.",
  "Calibri e montaggio": "Con i calibri si controlla in fretta. Con il montaggio giusto non si rovina il pezzo."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "Un foro e due alberi che sembrano uguali.",
  "banco": "Foro e albero montati. Nel riquadro ci sono i loro limiti, molto ingranditi. La linea a tratti è la misura nominale.",
  "lavora": "Un foro, quattro alberi e la forcella con i due lati.",
  "controlla": "Un albero già montato da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "Primo sguardo", t: "Due alberi quasi uguali", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"primo"},{se:"secondo"}],
    tappe: [
      ["fai","Premi «Spingi» e infila il primo albero."],
      ["guarda","È entrato con fatica o senza sforzo?"],
      ["cambia","Ora spingi il secondo albero."],
      ["guarda","Dove si è fermato?"],
      ["concludi","A occhio erano uguali. Che cosa decide se un albero entra?"]
    ],
    concl: "La differenza fra il diametro del foro e quello dell’albero, anche se è di pochi centesimi.",
    sp: [
      "Due pezzi che a occhio sono uguali possono comportarsi in modo opposto.",
      "Il primo albero era un po’ più sottile del foro, il secondo un po’ più grosso.",
      "Chi prova a far entrare il secondo con il martello rovina tutti e due i pezzi."
    ] },
  { n: 2, tema: "Leggere la sigla", t: "Da g a h", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["cl"], letture: ["campo"], mete: [null,{par:{cl:"h6"}}],
    tappe: [
      ["fai","Guarda il riquadro dell’albero g6 e la linea dello zero."],
      ["guarda","L’albero sta sopra o sotto lo zero? Tocca il riquadro del foro?"],
      ["cambia","Cambia la sigla dell’albero da g6 a h6."],
      ["guarda","Dove arriva ora il bordo in alto dell’albero?"],
      ["concludi","Con H7/h6 può succedere che il gioco sia zero?"]
    ],
    concl: "Sì: se il foro è al minimo e l’albero al massimo, hanno la stessa misura.",
    sp: [
      "La lettera dice dove sta il campo rispetto alla misura nominale. Lo vedi spostarsi.",
      "Il campo dell’albero è salito di qualche micrometro. Il foro H7 non si è mosso.",
      "Con h l’albero può entrare molto preciso. Un granello di sporco basta a bloccarlo."
    ] },
  { n: 3, tema: "Leggere la sigla", t: "Da g a p", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["cl"], letture: ["campo"], mete: [null,{par:{cl:"p6"}}],
    tappe: [
      ["fai","Con H7/g6 guarda dove sono i due riquadri."],
      ["guarda","Quale dei due sta più in alto?"],
      ["cambia","Cambia la sigla dell’albero da g6 a p6."],
      ["guarda","Chi sta più in alto adesso? Com’è diventato il segno del gioco?"],
      ["concludi","Che cosa vuol dire un gioco negativo?"]
    ],
    concl: "Che l’albero è più grosso del foro. Si chiama interferenza, e si monta con la pressa.",
    sp: [
      "Cambiando una lettera si passa da un albero che scorre a uno che resta fisso.",
      "Il campo dell’albero ha scavalcato quello del foro. Qualunque coppia di pezzi ora è forzata.",
      "Leggere g al posto di p vuol dire montare lento un pezzo che deve restare fisso."
    ] },
  { n: 4, tema: "Leggere la sigla", t: "Stessa sigla, albero più grande", liv: 2, min: 8, luogo: "casa", pezzo: {}, comandi: ["nom"], letture: ["campo"], mete: [null,{par:{nom:40}}],
    tappe: [
      ["fai","Leggi i numeri di H7 e g6 per il diametro 20."],
      ["guarda","Quanto è alto il campo del foro, da sotto a sopra?"],
      ["cambia","Porta il diametro nominale da 20 a 40."],
      ["guarda","I campi sono diventati più larghi o più stretti?"],
      ["concludi","Perché la tabella ha una riga per ogni gruppo di diametri?"]
    ],
    concl: "A parità di sigla, su un pezzo più grande è permesso un errore un po’ più grande.",
    sp: [
      "La sigla da sola non basta: serve anche il diametro. Scopri come cambia la tabella.",
      "La sigla è la stessa, ma i micrometri sono cambiati, sia per il foro sia per l’albero.",
      "Leggere la riga sbagliata della tabella fa accettare pezzi fuori misura."
    ] },
  { n: 5, tema: "Gioco e interferenza", t: "Il foro al limite", liv: 2, min: 8, luogo: "casa", pezzo: {foro:5}, comandi: ["foro"], letture: ["gioco"], mete: [null,{par:{foro:20}}],
    tappe: [
      ["fai","Le tacche bianche sono i due pezzi veri. Leggi il gioco."],
      ["guarda","Il foro è a +5 e l’albero a −12. Come si ottiene il gioco?"],
      ["cambia","Porta il foro da 5 a 20."],
      ["guarda","Il foro è ancora nei limiti? E il gioco com’è cambiato?"],
      ["concludi","Due montaggi con la stessa sigla hanno sempre lo stesso gioco?"]
    ],
    concl: "No. Il gioco dipende dai due pezzi veri. La sigla dà solo il minimo e il massimo.",
    sp: [
      "La sigla dà dei limiti, non un numero solo. Scopri quanto può cambiare il gioco.",
      "Hai cambiato solo il foro, restando nei limiti. Il gioco è aumentato di 15 µm.",
      "Togliere un meno per meno è l’errore più comune: 5 meno −12 fa 17, non −7."
    ] },
  { n: 6, tema: "Gioco e interferenza", t: "L’accoppiamento incerto", liv: 3, min: 10, luogo: "classe", pezzo: {cl:"k6",alb:4}, comandi: ["alb"], letture: ["gioco"], mete: [null,{par:{alb:14}}],
    tappe: [
      ["fai","Con k6 i due riquadri si sovrappongono. Leggi il gioco di questi due pezzi."],
      ["guarda","L’albero entrerebbe a mano?"],
      ["cambia","Porta l’albero da 4 a 14."],
      ["guarda","L’albero è ancora nei limiti? Che cosa è diventato il gioco?"],
      ["concludi","Perché questo accoppiamento si chiama incerto?"]
    ],
    concl: "Perché può venire con gioco oppure con interferenza: dipende dai due pezzi.",
    sp: [
      "Esistono accoppiamenti che dal disegno non dicono se l’albero entra a mano.",
      "Tutti e due gli alberi erano buoni. Con lo stesso foro uno entra e l’altro no.",
      "Con un accoppiamento incerto si misurano i pezzi prima di montarli, non dopo."
    ] },
  { n: 7, tema: "Calibri e montaggio", t: "Passa e non passa", liv: 1, min: 10, luogo: "classe", da: "lavora", pezzo: {alberi:[-12,6,-28,14]}, mete: [{se:"passa"},{se:"ferma"}],
    tappe: [
      ["fai","Prendi l’albero 1. Lascia «Lato passa» e appoggia la forcella."],
      ["guarda","La forcella è scesa o si è fermata?"],
      ["cambia","Scegli «Lato non passa» e appoggia di nuovo la forcella."],
      ["guarda","Che cosa ha fatto questa volta?"],
      ["concludi","Come deve comportarsi la forcella su un albero buono?"]
    ],
    concl: "Il lato passa deve scendere, il lato non passa deve fermarsi.",
    sp: [
      "La forcella non dà numeri: dice solo sì o no. Impari a leggerla.",
      "I due lati sono fatti sui due limiti. L’albero sta in mezzo: più sottile del massimo, più grosso del minimo.",
      "La forcella scende con il suo peso. Se la spingi si apre un po’, e fa passare un albero sbagliato."
    ] },
  { n: 8, tema: "Calibri e montaggio", t: "Troppo grosso, troppo sottile", liv: 2, min: 10, luogo: "classe", da: "lavora", pezzo: {alberi:[-12,6,-28,14]}, mete: [{se:"grosso"},{se:"sottile"}],
    tappe: [
      ["fai","Prendi l’albero 2 e prova il lato passa."],
      ["guarda","La forcella scende? L’albero è troppo grosso o troppo sottile?"],
      ["cambia","Prendi l’albero 3 e prova il lato non passa."],
      ["guarda","La forcella scende? Che cosa vuol dire?"],
      ["concludi","Quale dei due alberi si può ancora salvare?"]
    ],
    concl: "Il 2, togliendo ancora un po’ di materiale. Il 3 è da scartare.",
    sp: [
      "Un albero può essere sbagliato in due modi. La forcella ti dice quale.",
      "Il primo ha fallito sul limite massimo, il secondo sul limite minimo.",
      "Se provi solo il lato passa, l’albero troppo sottile ti sembra buono."
    ] },
  { n: 9, tema: "Calibri e montaggio", t: "A mano o con la pressa", liv: 2, min: 10, luogo: "classe", da: "lavora", pezzo: {cl:"p6",alberi:[28,31,25,40]}, avvio: {sel:0,pr:{"0":{P:true,N:false}}}, mete: [{se:"mano"},{se:"montato"}],
    tappe: [
      ["fai","L’accoppiamento è H7/p6. L’albero 1 è buono. Scegli «A mano» e premi «Infila»."],
      ["guarda","Fin dove è entrato?"],
      ["cambia","Scegli «Con la pressa» e infila di nuovo. Guarda la barra dello sforzo."],
      ["guarda","Com’è cambiato lo sforzo mentre l’albero entrava?"],
      ["concludi","Perché qui serve la pressa?"]
    ],
    concl: "L’albero è più grosso del foro. Per entrare deve comprimere il materiale.",
    sp: [
      "Con l’interferenza le mani non bastano. Vedi che cosa cambia con la pressa.",
      "L’albero buono di p6 è sempre più grosso del foro. La pressa lo ha spinto dentro con forza costante e dritto.",
      "Davanti a una pressa le mani stanno lontane. Un pezzo storto può scattare via."
    ] },
  { n: 10, tema: "Calibri e montaggio", t: "Gioco giusto, albero sbagliato", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {alberi:[-12,6,-28,14]}, avvio: {sel:2,montato:2,modo:"mano",mont:1}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Accoppiamento Ø20 H7/g6. Misura foro, albero e gioco. I limiti dell’albero sono 19,980 e 19,993."],
      ["guarda","Il gioco può andare da 7 a 41 µm. Quale misura è fuori?"],
      ["cambia","Dai il tuo giudizio sull’albero."],
      ["guarda","Il gioco era nei limiti. Perché l’albero non va lo stesso?"],
      ["concludi","Che cosa si controlla: il gioco o i singoli pezzi?"]
    ],
    concl: "I singoli pezzi. Se ognuno è nei suoi limiti, il gioco va bene con qualunque foro.",
    sp: [
      "Un montaggio può sembrare riuscito anche con un pezzo sbagliato. Scopri come accorgertene.",
      "Questo foro era piuttosto stretto e ha compensato l’albero sottile. È stato un caso.",
      "I pezzi di ricambio si montano su fori qualsiasi. Un albero fuori limite prima o poi balla."
    ] }
];
