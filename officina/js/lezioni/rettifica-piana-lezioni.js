// LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi (al massimo 25 parole), concl la conclusione mostrata dopo quella dello studente.
// sp: che cosa si vuole capire (si legge prima), che cosa è successo e che cosa può andare storto (si leggono dopo).
// mete: quando compare la spunta. «par» sono i valori da raggiungere, «se» un fatto descritto nel file «-banco.js». Se cambi un numero nei testi, cambialo anche qui. Poi: node officina/test/lezioni-missioni.test.mjs
export const TEMI = {
  "I millesimi": "In rettifica si parla di millesimi. A questa scala anche la macchina si flette.",
  "I conti": "Pochi centesimi da togliere, ma divisi bene. E una mola che non deve correre troppo.",
  "Alla rettificatrice": "Mola sana, pezzo fermo, acqua aperta. Poi si scende poco, e alla fine non si scende più."
};
export const ARGOMENTI = Object.keys(TEMI);
export const VEDI = {
  "inizio": "La mola gira ferma sul posto. La tavola porta il pezzo avanti e indietro.",
  "leggi": "Il disegno della piastra: sopra la vista di fianco, sotto la vista dall’alto.",
  "banco": "La piastra e il suo disegno.",
  "lavora": "La rettificatrice, con la piastra sul piano magnetico.",
  "controlla": "Una piastra già rettificata da qualcun altro."
};
export const LEZIONI = [
  { n: 1, tema: "I millesimi", t: "Guarda le scintille", liv: 1, min: 8, luogo: "casa", da: "inizio", pezzo: {}, mete: [{se:"una"},{se:"tre"}],
    tappe: [
      ["fai","La mola è scesa di 0,02 mm. Fai una passata."],
      ["guarda","Quanto materiale ha tolto davvero?"],
      ["cambia","Passa ancora due volte, senza scendere."],
      ["guarda","La mola era ferma in altezza. Perché ha tolto altro materiale?"],
      ["concludi","Che cosa vuol dire quando le scintille finiscono?"]
    ],
    concl: "La mola non trova più niente da togliere: il pezzo è a misura.",
    sp: [
      "Una macchina sembra rigida, ma a questa scala si piega. Vedi l’effetto.",
      "Tolto 0,012, poi 0,017, poi 0,019: ogni volta un po’ meno.",
      "Se misuri dopo la prima passata, credi di avere sbagliato e scendi troppo."
    ] },
  { n: 2, tema: "I millesimi", t: "Più o meno cinque", liv: 1, min: 8, luogo: "casa", da: "leggi", fino: 2, pezzo: {}, avvio: {let:{k:0}}, mete: [{se:"quota"},{se:"scelta"}],
    tappe: [
      ["fai","Tocca la quota più precisa del disegno."],
      ["guarda","Fra quali valori deve stare lo spessore?"],
      ["cambia","Scegli la piastra buona fra le tre."],
      ["guarda","Di quanti millesimi era sopra la quota?"],
      ["concludi","Che differenza c’è fra 0,05 e 0,005 mm?"]
    ],
    concl: "Il secondo è dieci volte più piccolo: cinque millesimi invece di cinque centesimi.",
    sp: [
      "Uno zero in più cambia tutto. Impari a leggere la terza cifra.",
      "Una piastra era 12 millesimi sopra, una 9 sotto, una dentro i limiti.",
      "Il calibro qui non serve: legge i centesimi. Ci vuole un micrometro millesimale."
    ] },
  { n: 3, tema: "I millesimi", t: "Un po’ meno lavoro", liv: 1, min: 8, luogo: "casa", pezzo: {}, comandi: ["z"], letture: ["m","z","i"], mete: [null,{par:{z:0.08}}],
    tappe: [
      ["fai","Leggi spessore di partenza, materiale da togliere e passate."],
      ["guarda","Quanto fa 0,12 meno l’ultimo centesimo, diviso 0,02?"],
      ["cambia","Porta il materiale in più da 0,12 a 0,08."],
      ["guarda","Quante passate hai risparmiato?"],
      ["concludi","Perché chi fresa il pezzo prima non deve lasciare troppo materiale?"]
    ],
    concl: "Ogni centesimo in più è una passata lenta in più.",
    sp: [
      "Il tempo della rettifica si decide prima, in fresatura.",
      "Quattro centesimi in meno sono due passate in meno.",
      "Se il materiale lasciato è troppo poco, restano i segni della fresa e il pezzo è perso."
    ] },
  { n: 4, tema: "I conti", t: "Metà per parte", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["due"], letture: ["m","z","i"], mete: [null,{par:{due:true}}],
    tappe: [
      ["fai","Leggi quanto materiale si toglie e guarda i simboli sul disegno."],
      ["guarda","Su quante facce c’è il simbolo Ra?"],
      ["cambia","Passa a due facce da rettificare."],
      ["guarda","Quanto si toglie adesso da ogni faccia?"],
      ["concludi","Perché conviene dividere il materiale in parti uguali?"]
    ],
    concl: "Le due facce lavorano uguale e la piastra resta dritta.",
    sp: [
      "Il simbolo della rugosità dice quali facce si toccano. Il conto parte da lì.",
      "Lo spessore da togliere è lo stesso, ma si divide fra due facce.",
      "Se togli tutto da una parte, l’altra resta grezza e la piastra può incurvarsi."
    ] },
  { n: 5, tema: "I conti", t: "Una mola più grande", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["D"], letture: ["v","max"], mete: [null,{par:{D:250}}],
    tappe: [
      ["fai","Leggi la velocità del bordo e il massimo scritto sulla mola."],
      ["guarda","La mola è sotto il limite?"],
      ["cambia","Monta una mola da 250 invece che da 200."],
      ["guarda","I giri sono gli stessi. Che cosa è successo?"],
      ["concludi","Che cosa devi controllare quando cambi mola?"]
    ],
    concl: "Diametro, giri e velocità massima scritta sull’etichetta.",
    sp: [
      "A parità di giri, un cerchio più grande corre di più sul bordo.",
      "Con 5 centimetri in più la mola ha superato la velocità ammessa.",
      "Una mola oltre il limite può scoppiare. I pezzi partono come proiettili."
    ] },
  { n: 6, tema: "I conti", t: "Giri dimezzati", liv: 2, min: 10, luogo: "classe", pezzo: {}, comandi: ["n"], letture: ["v","i"], mete: [null,{par:{n:1450}}],
    tappe: [
      ["fai","Leggi la velocità della mola da 200 a 2850 giri."],
      ["guarda","Quanti metri fa il bordo in un secondo?"],
      ["cambia","Porta i giri a 1450."],
      ["guarda","La velocità si è dimezzata. E le passate?"],
      ["concludi","Perché non si gira sempre pianissimo, per stare sicuri?"]
    ],
    concl: "Troppo piano la mola si consuma in fretta e lascia una superficie ruvida.",
    sp: [
      "Più piano non vuol dire sempre meglio. Ogni mola ha un campo giusto.",
      "Metà dei giri, metà della velocità. Il materiale da togliere è lo stesso.",
      "Si resta sotto il massimo, ma vicino alla velocità consigliata."
    ] },
  { n: 7, tema: "Alla rettificatrice", t: "Quattro controlli", liv: 1, min: 8, luogo: "casa", da: "lavora", pezzo: {}, avvio: {acqua:1,m:{zero:true}}, mete: [{se:"negata"},{se:"parte"}],
    tappe: [
      ["fai","Premi «Avvia la mola» così com’è."],
      ["guarda","Che cosa manca?"],
      ["cambia","Sistema le quattro cose e avvia."],
      ["guarda","Che cosa succederebbe con il magnete spento?"],
      ["concludi","Come si prova se una mola è sana?"]
    ],
    concl: "La si batte piano con un manico di legno: se suona limpida è sana.",
    sp: [
      "La mola è fatta di granelli incollati. Va trattata con rispetto.",
      "Suono limpido, pezzo fermo, occhiali e riparo: adesso può girare.",
      "Nel primo minuto dopo l’avvio si sta di lato, mai davanti alla mola."
    ] },
  { n: 8, tema: "Alla rettificatrice", t: "La prima passata", liv: 2, min: 10, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {acqua:1,m:{zero:true}}, mete: [{se:"sceso"},{se:"passata"}],
    tappe: [
      ["fai","Avvia la mola e scegli di scendere di 0,02 mm."],
      ["guarda","Quante volte sta 0,02 dentro lo spessore di un capello, circa 0,06?"],
      ["cambia","Fai la passata e guarda le scintille."],
      ["guarda","Sono tante o poche?"],
      ["concludi","Perché l’acqua deve essere già aperta quando la mola tocca?"]
    ],
    concl: "Se arriva dopo, il pezzo caldo si raffredda di colpo e può creparsi.",
    sp: [
      "Due centesimi sembrano niente. Per una mola sono una passata piena.",
      "La mola è scesa e ha tolto una parte del materiale. Il resto verrà dopo.",
      "Con 0,04 mm la mola si scheggia: qui il limite è vicino."
    ] },
  { n: 9, tema: "Alla rettificatrice", t: "Passate a zero", liv: 2, min: 12, luogo: "classe", da: "lavora", pronta: true, pezzo: {}, avvio: {acqua:1,passe:7,f:[{dato:0.12,tolto:0.111}],m:{zero:true,inc:0}}, mete: [{se:"otto"},{se:"nove"}],
    tappe: [
      ["fai","La mola è già scesa di 0,12. Avvia e passa senza scendere."],
      ["guarda","Le scintille sono tante o poche?"],
      ["cambia","Fai un’altra passata a zero."],
      ["guarda","Che cosa dicono adesso le scintille?"],
      ["concludi","Quando si smette di passare?"]
    ],
    concl: "Quando non si vedono più scintille.",
    sp: [
      "La mola è arrivata, il pezzo non ancora. Qui lo aspetti.",
      "Mancavano 9 millesimi. Due passate a zero li hanno quasi tolti tutti.",
      "Se invece scendi ancora di un centesimo, il pezzo diventa troppo sottile."
    ] },
  { n: 10, tema: "Alla rettificatrice", t: "Quattro millesimi di troppo", liv: 3, min: 12, luogo: "classe", da: "controlla", pezzo: {}, avvio: {acqua:1,passe:7,f:[{dato:0.12,tolto:0.111}]}, mete: [{se:"misurato"},{se:"giudicato"}],
    tappe: [
      ["fai","Misura lo spessore e guarda la superficie."],
      ["guarda","Di quanti millesimi supera il massimo, 10,005?"],
      ["cambia","Decidi che cosa fare della piastra."],
      ["guarda","La mola era scesa di 0,12, come nel conto. Che cosa mancava?"],
      ["concludi","Di quanto fai scendere la mola per riprenderla?"]
    ],
    concl: "Di niente: basta ripassare alla stessa altezza.",
    sp: [
      "Il conto era giusto e il pezzo è spesso. La causa sta nella macchina che cede.",
      "Ripassando a zero la mola toglie quello che manca. Non serve scendere.",
      "Un pezzo appena finito è caldo e sembra più spesso. Si misura quando è freddo."
    ] }
];
