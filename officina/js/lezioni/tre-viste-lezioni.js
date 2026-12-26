// LE 100 LEZIONI GUIDATE. File pensato per essere corretto da un docente.
// n numero, t titolo, liv 1 facile 2 media 3 difficile, min minuti, luogo dove conviene farla, tappe i testi, concl la conclusione mostrata dopo quella dello studente.
// Al massimo 25 parole per tappa. Se cambi un numero nei testi, cambialo anche in mete (il valore che fa comparire la spunta). Poi: node officina/test/lezioni.test.mjs
export const ARGOMENTI = ["Viste","Linee","Vista principale","Quote","Progetta","Spostamento","Passate","Sicurezza","Controllo"];
export const LEZIONI = [
  { n: 1, tema: "Viste", t: "Che cosa mostra ogni vista", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0p"], mete: [null,{par:{"0p":14}}], 
    tappe: [
      ["fai","Premi Davanti, Alto e Sinistra. Ogni volta cerca la stessa vista sul disegno."],
      ["guarda","In quale vista riconosci la forma della cava? Nelle altre due che cosa c’è al suo posto?"],
      ["cambia","Porta la profondità della cava da 8 a 14."],
      ["guarda","Quali viste sono cambiate? Quale è rimasta uguale?"],
      ["concludi","Quale vista guardi per sapere quanto è profonda la cava?"]
    ],
    concl: "P.V., dove si vede il profilo. Anche P.L. dà l’altezza del fondo, ma non la forma." },
  { n: 2, tema: "Viste", t: "La larghezza in comune", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0b"], mete: [null,{par:{"0b":20}}], 
    tappe: [
      ["fai","Trova la larghezza della cava sul disegno, in tutte le viste in cui compare."],
      ["guarda","In quali viste la puoi vedere?"],
      ["cambia","Porta la larghezza da 12 a 20."],
      ["guarda","Quali viste sono cambiate?"],
      ["concludi","Quale misura hanno in comune P.V. e P.O.?"]
    ],
    concl: "La larghezza. Per questo stanno una sopra l’altra, allineate." },
  { n: 3, tema: "Viste", t: "L’altezza in comune", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["H"], mete: [null,{par:{H:38}}], 
    tappe: [
      ["fai","Guarda le tre viste e cerca la quota 30."],
      ["guarda","In quali viste potresti misurare l’altezza del blocco?"],
      ["cambia","Porta l’altezza del blocco da 30 a 38."],
      ["guarda","Quale vista non è cambiata? Perché?"],
      ["concludi","Quale misura hanno in comune P.V. e P.L.?"]
    ],
    concl: "L’altezza. Per questo stanno una accanto all’altra, allineate." },
  { n: 4, tema: "Viste", t: "La profondità in comune", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["D"], mete: [null,{par:{D:50}}], 
    tappe: [
      ["fai","Cerca sul disegno la profondità del blocco, cioè quanto è lungo dal davanti al fondo."],
      ["guarda","In quali viste compare?"],
      ["cambia","Porta la profondità del blocco da 40 a 50."],
      ["guarda","Quale vista è rimasta uguale?"],
      ["concludi","Quale misura hanno in comune P.O. e P.L.?"]
    ],
    concl: "La profondità." },
  { n: 5, tema: "Viste", t: "Dov’è il davanti", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:1,tipo:"gradino",a:0,b:10,p:10,lato:-1}]}, comandi: ["0lato"], mete: [null,{par:{"0lato":1}}], 
    tappe: [
      ["fai","Il gradino è sul davanti, dalla parte della F. Cercalo in P.L. e in P.O."],
      ["guarda","In P.L. è a destra o a sinistra? In P.O. è in alto o in basso?"],
      ["cambia","Passa il gradino al lato opposto, cioè sul fondo."],
      ["guarda","Dove si è spostato in P.L. e in P.O.? Che cosa è successo in P.V.?"],
      ["concludi","Da che parte sta il davanti del pezzo in P.L. e in P.O.?"]
    ],
    concl: "In P.L. il davanti è a destra. In P.O. è in basso." },
  { n: 6, tema: "Viste", t: "Apri i piani", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1},{faccia:1,tipo:"gradino",a:0,b:10,p:10,lato:-1}]}, da: "leggi", 
    tappe: [
      ["fai","Premi «Apri i piani». Quando sei circa a metà, premi di nuovo per fermarti."],
      ["guarda","Quale piano sta scendendo? Quale si apre verso destra?"],
      ["cambia","Riprendi e apri i piani del tutto. Poi guarda il disegno."],
      ["guarda","Dove è finita la vista dall’alto? E quella da sinistra?"],
      ["concludi","Perché la vista da sinistra sta a destra?"]
    ],
    concl: "Il piano su cui si proietta sta dietro al pezzo, dalla parte opposta a chi guarda. È il metodo europeo." },
  { n: 7, tema: "Viste", t: "Sposta la cava", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0a"], mete: [null,{par:{"0a":30}}], 
    tappe: [
      ["fai","Guarda dove si trova la cava in tutte le viste."],
      ["guarda","Da quale vista capisci se è più vicina al lato sinistro o al destro?"],
      ["cambia","Porta la distanza dal bordo da 16 a 30."],
      ["guarda","Quale vista è rimasta identica?"],
      ["concludi","Se hai solo la P.L., sai dire dove si trova la cava?"]
    ],
    concl: "No: la P.L. dice quanto è profonda, non a che distanza è dal fianco." },
  { n: 8, tema: "Viste", t: "Il profilo cambia vista", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0faccia"], mete: [null,{par:{"0faccia":1}}], 
    tappe: [
      ["fai","Trova la vista in cui si vede il profilo della cava, a forma di U."],
      ["guarda","In quale vista è?"],
      ["cambia","Premi «Cambia faccia» una volta: la cava ora corre da sinistra a destra."],
      ["guarda","In quale vista è finito il profilo?"],
      ["concludi","Dove devi metterti, rispetto alla cava, per vederne il profilo?"]
    ],
    concl: "In fondo alla cava, guardando nel verso in cui corre la fresa." },
  { n: 9, tema: "Viste", t: "La cava sul davanti", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:2,tipo:"cava",a:8,b:10,p:8,lato:1}]}, comandi: ["0faccia"], mete: [null,{par:{"0faccia":3}}], 
    tappe: [
      ["fai","La cava è sulla faccia davanti e corre in verticale. Cerca il suo profilo."],
      ["guarda","In quale vista si vede il profilo? Che cosa si vede in P.V.?"],
      ["cambia","Premi «Cambia faccia» una volta: ora corre da sinistra a destra."],
      ["guarda","In quale vista è il profilo adesso?"],
      ["concludi","La stessa cava può avere il profilo in viste diverse. Da che cosa dipende?"]
    ],
    concl: "Dalla direzione in cui corre la cava." },
  { n: 10, tema: "Viste", t: "La cava sul fianco", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:4,tipo:"cava",a:8,b:10,p:8,lato:1}]}, comandi: ["0faccia"], mete: [null,{par:{"0faccia":5}}], 
    tappe: [
      ["fai","La cava è sul fianco sinistro e corre dal davanti al fondo. Premi Sinistra."],
      ["guarda","Come appare in P.L.? E in P.O.?"],
      ["cambia","Premi «Cambia faccia» una volta: ora corre in verticale."],
      ["guarda","Dove si vede ora il profilo?"],
      ["concludi","Perché in P.L. le linee della cava sono continue in tutti e due i casi?"]
    ],
    concl: "La cava è aperta verso sinistra, cioè verso chi guarda in P.L." },
  { n: 11, tema: "Viste", t: "Tre quadrati uguali", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[40,40,40],lav:[{faccia:0,tipo:"cava",a:14,b:12,p:8,lato:1,via:true}]}, comandi: ["0via","0faccia"], mete: [null,{par:{"0via":false}}], 
    tappe: [
      ["fai","Il pezzo è un cubo da 40. Guarda le tre viste."],
      ["guarda","Se ti coprissero le scritte, riusciresti a distinguerle?"],
      ["cambia","Premi «Cava: rimetti»."],
      ["guarda","Ora quali viste riconosci? Da che cosa?"],
      ["concludi","A che cosa servono le lavorazioni e i segni per orientarsi su un pezzo?"]
    ],
    concl: "Senza un riferimento un pezzo simmetrico si può prendere in più modi. Servono una lavorazione o un segno." },
  { n: 12, tema: "Viste", t: "Destra o sinistra", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:8,b:12,p:8,lato:1}]}, comandi: ["0lato"], mete: [null,{par:{"0lato":-1}}], 
    tappe: [
      ["fai","La cava è vicina al fianco sinistro. Premi Sinistra e guarda la P.L."],
      ["guarda","Dalla P.L. capisci da che parte è la cava?"],
      ["cambia","Passa la cava al lato opposto."],
      ["guarda","Quale vista è rimasta identica?"],
      ["concludi","Quali viste usi per sapere se una cava è a destra o a sinistra?"]
    ],
    concl: "P.V. e P.O. Da sinistra si guarda proprio lungo la larghezza, quindi non si vede." },
  { n: 13, tema: "Viste", t: "Una vista quadrata", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["H","W"], mete: [null,{par:{H:60}}], 
    tappe: [
      ["fai","Il blocco è largo 60, alto 30 e profondo 40."],
      ["guarda","Quale vista è più larga che alta? Quale è più vicina a un quadrato?"],
      ["cambia","Porta l’altezza da 30 a 60."],
      ["guarda","Quale vista è diventata quadrata?"],
      ["concludi","Una vista quadrata vuol dire che il pezzo è un cubo?"]
    ],
    concl: "No: manca la terza misura, che si legge in un’altra vista." },
  { n: 14, tema: "Viste", t: "Il punto cieco di P.V.", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:3,tipo:"cava",a:8,b:10,p:8,lato:1}]}, comandi: ["0p"], mete: [null,{par:{"0p":16}}], 
    tappe: [
      ["fai","La cava è sul davanti e corre da sinistra a destra. Guarda la P.V."],
      ["guarda","Dalla P.V. sai quanto è profonda?"],
      ["cambia","Porta la profondità della cava da 8 a 16."],
      ["guarda","Quale vista non si è accorta del cambiamento?"],
      ["concludi","Che cosa non si vede mai guardando da davanti?"]
    ],
    concl: "La profondità, cioè quanto una lavorazione entra dalla faccia davanti." },
  { n: 15, tema: "Viste", t: "Il punto cieco di P.L.", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:4,tipo:"cava",a:8,b:10,p:8,lato:1}]}, comandi: ["0p"], mete: [null,{par:{"0p":16}}], 
    tappe: [
      ["fai","La cava è sul fianco sinistro. Guarda la P.L."],
      ["guarda","Che cosa vedi della cava in P.L.? Che cosa non puoi sapere?"],
      ["cambia","Porta la profondità della cava da 8 a 16."],
      ["guarda","Quali viste sono cambiate?"],
      ["concludi","Ogni vista ha un punto cieco. Qual è quello di P.V., di P.O. e di P.L.?"]
    ],
    concl: "P.V. non vede la profondità, P.O. l’altezza, P.L. la larghezza." },
  { n: 16, tema: "Viste", t: "Il gradino cambia direzione", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:10,lato:1}]}, comandi: ["0faccia"], mete: [null,{par:{"0faccia":1}}], 
    tappe: [
      ["fai","Cerca la vista in cui il gradino appare come una L."],
      ["guarda","Quale vista è?"],
      ["cambia","Premi «Cambia faccia» una volta."],
      ["guarda","Dove è finita la forma a L? Come si vede il gradino in P.V.?"],
      ["concludi","Come riconosci un gradino in una vista in cui non si vede la L?"]
    ],
    concl: "È una sola linea, continua o a tratti, parallela a un bordo." },
  { n: 17, tema: "Linee", t: "Quando la linea diventa a tratti", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:8,lato:1}]}, comandi: ["0lato"], mete: [null,{par:{"0lato":-1}}], 
    tappe: [
      ["fai","Il gradino è a sinistra. Premi Sinistra e guarda la linea in P.L."],
      ["guarda","La linea è continua o a tratti?"],
      ["cambia","Passa il gradino al lato opposto. Premi ancora Sinistra."],
      ["guarda","Che cosa è cambiato in P.L.? La linea si è spostata?"],
      ["concludi","Che cosa vuol dire una linea a tratti?"]
    ],
    concl: "Lo spigolo c’è, ma da quella parte non si vede perché è coperto dal pezzo." },
  { n: 18, tema: "Linee", t: "Basta un millimetro", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0a"], mete: [null,{par:{"0a":1}}], 
    tappe: [
      ["fai","Guarda la linea della cava in P.L."],
      ["guarda","Perché è a tratti?"],
      ["cambia","Avvicina la cava al fianco sinistro: porta la distanza da 16 a 1."],
      ["guarda","La parete è di un solo millimetro. La linea in P.L. è cambiata?"],
      ["concludi","Quanto deve essere spessa una parete per nascondere uno spigolo?"]
    ],
    concl: "Lo spessore non conta: se c’è materiale davanti, lo spigolo è nascosto." },
  { n: 19, tema: "Linee", t: "Una linea copre l’altra", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:8,lato:1},{faccia:0,tipo:"cava",a:26,b:12,p:14,lato:1}]}, comandi: ["1p"], mete: [null,{par:{"1p":8}}], 
    tappe: [
      ["fai","Il pezzo ha un gradino e una cava più profonda. Conta le linee dentro P.L."],
      ["guarda","Quante sono? Di che tipo?"],
      ["cambia","Porta la profondità della cava da 14 a 8, come il gradino."],
      ["guarda","Quante linee vedi ora in P.L.? La cava c’è ancora?"],
      ["concludi","Se una linea continua e una a tratti cadono nello stesso punto, quale si disegna?"]
    ],
    concl: "La continua." },
  { n: 20, tema: "Linee", t: "Togli la cava", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0via"], mete: [null,{par:{"0via":true}}], 
    tappe: [
      ["fai","Conta le linee che appartengono alla cava in ogni vista, senza il contorno."],
      ["guarda","Quante sono in P.V., in P.O. e in P.L.?"],
      ["cambia","Premi «Cava: togli»."],
      ["guarda","Che cosa è sparito? Che cosa è cambiato nel contorno di P.V.?"],
      ["concludi","Una sola lavorazione quante linee porta sul disegno?"]
    ],
    concl: "Più di una: vanno cercate in tutte le viste." },
  { n: 21, tema: "Linee", t: "Una vista non basta", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:8,b:10,p:6,lato:1},{faccia:0,tipo:"cava",a:8,b:10,p:6,lato:-1}]}, comandi: ["1p"], mete: [null,{par:{"1p":14}}], 
    tappe: [
      ["fai","Guarda solo la P.O. e confronta le due cave."],
      ["guarda","Dalla P.O. sembrano uguali?"],
      ["cambia","Porta la profondità della cava 2 da 6 a 14."],
      ["guarda","La P.O. è cambiata? Dove si vede la differenza?"],
      ["concludi","Perché un disegno ha più di una vista?"]
    ],
    concl: "Ogni vista mostra due misure su tre. La terza va cercata in un’altra vista." },
  { n: 22, tema: "Linee", t: "Cave che si incrociano", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:24,b:12,p:8,lato:1},{faccia:1,tipo:"cava",a:14,b:12,p:8,lato:1}]}, comandi: ["0p","1p"], mete: [null,{par:{"1p":14}}], 
    tappe: [
      ["fai","Due cave della stessa profondità si incrociano. Guarda l’incrocio in P.O."],
      ["guarda","Dentro l’incrocio ci sono linee?"],
      ["cambia","Porta la profondità della cava 2 da 8 a 14."],
      ["guarda","Quali linee compaiono nell’incrocio?"],
      ["concludi","Che cosa indica una linea fra due zone viste dall’alto?"]
    ],
    concl: "Un cambio di altezza. Dove il fondo è allo stesso livello non c’è linea." },
  { n: 23, tema: "Linee", t: "Due gradini, una linea", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:10,p:8,lato:1},{faccia:0,tipo:"gradino",a:0,b:14,p:8,lato:-1}]}, comandi: ["1p"], mete: [null,{par:{"1p":14}}], 
    tappe: [
      ["fai","Il pezzo ha due gradini, uno a sinistra e uno a destra. Guarda la P.L."],
      ["guarda","Quante linee vedi? Quanti sono i gradini?"],
      ["cambia","Porta la profondità del gradino 2 da 8 a 14."],
      ["guarda","Che cosa è comparso in P.L.?"],
      ["concludi","Se in una vista c’è una linea sola, puoi dire che c’è una sola lavorazione?"]
    ],
    concl: "No: più lavorazioni possono cadere sulla stessa linea." },
  { n: 24, tema: "Linee", t: "Cave incrociate viste da davanti", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:24,b:12,p:8,lato:1},{faccia:1,tipo:"cava",a:14,b:12,p:8,lato:1}]}, comandi: ["1p"], mete: [null,{par:{"1p":14}}], 
    tappe: [
      ["fai","Due cave della stessa profondità si incrociano. Guarda solo la P.V."],
      ["guarda","Il fondo della cava 2 si vede? Con quale linea?"],
      ["cambia","Porta la profondità della cava 2 da 8 a 14."],
      ["guarda","Che cosa è cambiato in P.V.?"],
      ["concludi","Perché il fondo della cava 2, da davanti, è a tratti?"]
    ],
    concl: "Perché davanti c’è ancora materiale: la cava 2 corre dietro la faccia davanti." },
  { n: 25, tema: "Linee", t: "Dove passa il contorno", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:10,lato:1}]}, comandi: ["0b"], mete: [null,{par:{"0b":30}}], 
    tappe: [
      ["fai","Segui con il dito il contorno esterno della P.V."],
      ["guarda","Quanti lati ha?"],
      ["cambia","Porta la larghezza del gradino da 12 a 30."],
      ["guarda","Il numero di lati è cambiato? Che cosa è cambiato in P.O.?"],
      ["concludi","Se il contorno di una vista non è un rettangolo, che cosa capisci?"]
    ],
    concl: "Che lì manca del materiale: è la vista del profilo." },
  { n: 26, tema: "Linee", t: "La linea che scende", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:8,lato:1}]}, comandi: ["0p"], mete: [null,{par:{"0p":14}}], 
    tappe: [
      ["fai","Guarda la linea del gradino in P.L."],
      ["guarda","A quale altezza è, partendo dal basso?"],
      ["cambia","Porta la profondità del gradino da 8 a 14."],
      ["guarda","Dove si è spostata la linea? È sempre continua?"],
      ["concludi","Come leggi in P.L. quanto è profondo il gradino?"]
    ],
    concl: "È la distanza fra la linea e il bordo superiore." },
  { n: 27, tema: "Linee", t: "Lo spigolo visto di punta", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["D"], mete: [null,{par:{D:50}}], 
    tappe: [
      ["fai","Il bordo della cava, sopra, corre dal davanti al fondo. Cercalo in P.O."],
      ["guarda","Quanto è lungo in P.O.? Che cosa diventa in P.V.?"],
      ["cambia","Porta la profondità del blocco da 40 a 50."],
      ["guarda","Dove si è allungato lo spigolo? In P.V. è cambiato qualcosa?"],
      ["concludi","Quando uno spigolo diventa un punto?"]
    ],
    concl: "Quando è diretto verso chi guarda." },
  { n: 28, tema: "Linee", t: "Quante linee per un gradino", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:8,lato:1}]}, comandi: ["0via"], mete: [null,{par:{"0via":true}}], 
    tappe: [
      ["fai","Conta le linee del gradino in ogni vista, senza il contorno esterno."],
      ["guarda","Quante sono in P.O. e in P.L.?"],
      ["cambia","Premi «Gradino: togli»."],
      ["guarda","Che cosa è sparito? Quale forma ha adesso la P.V.?"],
      ["concludi","Confronta con la cava: chi lascia più linee, una cava o un gradino?"]
    ],
    concl: "La cava: ha due fianchi, il gradino uno solo." },
  { n: 29, tema: "Linee", t: "Nascosta di qui, visibile di là", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:8,lato:-1}]}, segue: true, mete: [null,{giro:"-x+y-z",R:[[0,-1],[1,1],[2,-1]]}], 
    tappe: [
      ["fai","Il gradino è a destra. Guarda la linea in P.L."],
      ["guarda","È continua o a tratti?"],
      ["cambia","Premi due volte «davanti a destra»: il pezzo fa mezzo giro."],
      ["guarda","Che cosa è diventata la linea in P.L.?"],
      ["concludi","Una linea a tratti è un difetto del pezzo o del punto di vista?"]
    ],
    concl: "Del punto di vista. Lo spigolo è sempre lo stesso." },
  { n: 30, tema: "Vista principale", t: "Scegli il davanti", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, segue: true, mete: [null,{giro:"+z+y-x",R:[[2,1],[1,1],[0,-1]]}], 
    tappe: [
      ["fai","Qui il disegno segue il pezzo. Conta le linee a tratti in tutte e tre le viste."],
      ["guarda","Quante sono? In quale vista si vede il profilo?"],
      ["cambia","Premi «davanti a destra»: il pezzo fa un quarto di giro."],
      ["guarda","In quale vista è il profilo ora? Le linee a tratti sono di più o di meno?"],
      ["concludi","Quale faccia conviene scegliere come davanti?"]
    ],
    concl: "Quella in cui si vede meglio la forma del pezzo." },
  { n: 31, tema: "Vista principale", t: "Meno tratti possibile", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:8,lato:-1},{faccia:0,tipo:"cava",a:16,b:12,p:14,lato:1}]}, segue: true, 
    tappe: [
      ["fai","Conta le linee a tratti in tutte le viste."],
      ["guarda","Quante sono?"],
      ["cambia","Gira il pezzo come vuoi. Cerca la posizione con meno linee a tratti."],
      ["guarda","Quante ne restano? In che posizione è il pezzo?"],
      ["concludi","Perché è meglio un disegno con poche linee a tratti?"]
    ],
    concl: "Le linee continue si leggono e si quotano meglio. Troppi tratti confondono." },
  { n: 32, tema: "Vista principale", t: "Mezzo giro", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:24,b:12,p:8,lato:1}]}, comandi: ["0a"], segue: true, mete: [{giro:"-x+y-z",R:[[0,-1],[1,1],[2,-1]]},{par:{"0a":16},giro:"-x+y-z",R:[[0,-1],[1,1],[2,-1]]}], 
    tappe: [
      ["fai","La cava è al centro. Premi due volte «davanti a destra»: è mezzo giro."],
      ["guarda","Il disegno è cambiato?"],
      ["cambia","Rimetti com’era. Porta la distanza dal bordo da 24 a 16, poi rifai mezzo giro."],
      ["guarda","Il disegno è uguale a prima del mezzo giro?"],
      ["concludi","Quando puoi mettere un pezzo in morsa in due modi senza sbagliare?"]
    ],
    concl: "Quando è simmetrico. Se non lo è, il verso conta." },
  { n: 33, tema: "Vista principale", t: "Il davanti va in alto", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1},{faccia:1,tipo:"gradino",a:0,b:10,p:10,lato:1}]}, segue: true, mete: [null,{giro:"+x+z-y",R:[[0,1],[2,1],[1,-1]]}], 
    tappe: [
      ["fai","Fai uno schizzo della P.V."],
      ["guarda","Che forma ha?"],
      ["cambia","Premi «davanti in su»: la faccia davanti va in alto."],
      ["guarda","In quale vista ritrovi lo schizzo che hai fatto?"],
      ["concludi","Se la fresa lavora dall’alto, quale faccia metti in alto?"]
    ],
    concl: "Quella da lavorare. La vista di quella faccia diventa ciò che vede la fresa." },
  { n: 34, tema: "Vista principale", t: "Il fianco va davanti", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1},{faccia:1,tipo:"gradino",a:0,b:10,p:10,lato:1}]}, segue: true, mete: [null,{giro:"+z+y-x",R:[[2,1],[1,1],[0,-1]]}], 
    tappe: [
      ["fai","Fai uno schizzo della P.L."],
      ["guarda","Quali linee sono a tratti?"],
      ["cambia","Premi «davanti a destra»: il fianco sinistro viene davanti."],
      ["guarda","In quale vista ritrovi lo schizzo?"],
      ["concludi","Il pezzo è cambiato? Che cosa è cambiato?"]
    ],
    concl: "Il pezzo è lo stesso. È cambiata solo la faccia scelta come davanti." },
  { n: 35, tema: "Vista principale", t: "Quattro quarti di giro", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1},{faccia:1,tipo:"gradino",a:0,b:10,p:10,lato:1}]}, segue: true, mete: [{giro:"+z+y-x",R:[[2,1],[1,1],[0,-1]]},{giro:"+x+y+z",R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Premi una volta «davanti a destra»."],
      ["guarda","Quali viste sono cambiate?"],
      ["cambia","Premilo altre tre volte."],
      ["guarda","Com’è il disegno rispetto all’inizio?"],
      ["concludi","Quanti disegni diversi ottieni girando un pezzo sul piano?"]
    ],
    concl: "Al massimo quattro, uno per ogni faccia laterale messa davanti." },
  { n: 36, tema: "Vista principale", t: "Conta anche l’ordine", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1},{faccia:1,tipo:"gradino",a:0,b:10,p:10,lato:1}]}, segue: true, mete: [{giro:"+z-x-y",R:[[2,1],[0,-1],[1,-1]]},{giro:"-y+z-x",R:[[1,-1],[2,1],[0,-1]]}], 
    tappe: [
      ["fai","Premi «davanti a destra» e poi «davanti in su». Fai uno schizzo della P.V."],
      ["guarda","Dov’è finita la F?"],
      ["cambia","Rimetti com’era. Fai gli stessi movimenti al contrario: prima «davanti in su», poi «davanti a destra»."],
      ["guarda","Il pezzo è nella stessa posizione di prima?"],
      ["concludi","Perché le istruzioni per girare un pezzo vanno date in ordine?"]
    ],
    concl: "Le stesse mosse in ordine diverso portano a posizioni diverse." },
  { n: 37, tema: "Vista principale", t: "A testa in giù", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, segue: true, mete: [null,{giro:"+x-y-z",R:[[0,1],[1,-1],[2,-1]]}], 
    tappe: [
      ["fai","Guarda la cava in P.O."],
      ["guarda","Le due linee sono continue o a tratti?"],
      ["cambia","Premi due volte «davanti in su»: il pezzo è capovolto."],
      ["guarda","Che cosa sono diventate le linee in P.O.? Dov’è la cava in P.V.?"],
      ["concludi","Prima di stringere la morsa, come controlli che la faccia giusta sia in alto?"]
    ],
    concl: "La lavorazione deve vedersi dall’alto: se sarebbe a tratti, il pezzo è capovolto." },
  { n: 38, tema: "Quote", t: "Quote in serie", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0a"], mete: [null,{par:{"0a":20}}], 
    tappe: [
      ["fai","Leggi le due quote della cava: 16 e 12."],
      ["guarda","Da dove parte ciascuna?"],
      ["cambia","Porta la distanza dal bordo da 16 a 20."],
      ["guarda","Quante quote della cava sono cambiate? Di quanto si è spostato il bordo destro?"],
      ["concludi","Nelle quote in serie, se sbagli la prima che cosa succede alla seconda lavorazione?"]
    ],
    concl: "Si sposta anche tutto quello che viene dopo: l’errore passa avanti." },
  { n: 39, tema: "Quote", t: "Quote in parallelo", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1,quota:"parallelo"}]}, comandi: ["0a"], mete: [null,{par:{"0a":20}}], 
    tappe: [
      ["fai","Leggi le due quote della cava: 16 e 28."],
      ["guarda","Da dove partono? Quanto è larga la cava?"],
      ["cambia","Porta la distanza dal bordo da 16 a 20."],
      ["guarda","Quante quote sono cambiate? La larghezza è cambiata?"],
      ["concludi","Come trovi la larghezza se le quote sono in parallelo?"]
    ],
    concl: "Quota più lunga meno quota più corta." },
  { n: 40, tema: "Quote", t: "Stesso pezzo, quote diverse", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0quota"], mete: [null,{par:{"0quota":"parallelo"}}], 
    tappe: [
      ["fai","Scrivi le quote della cava."],
      ["guarda","Quali sono?"],
      ["cambia","Premi «quote in parallelo»."],
      ["guarda","Quale quota è cambiata? Il pezzo è cambiato?"],
      ["concludi","Che cosa controlli prima di sommare due quote?"]
    ],
    concl: "Da dove parte ognuna. Si sommano solo se una comincia dove finisce l’altra." },
  { n: 41, tema: "Quote", t: "Quello che togli, quello che resta", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0resto","0p"], mete: [{par:{"0resto":true}},{par:{"0p":12,"0resto":true}}], 
    tappe: [
      ["fai","La quota 8 è la profondità della cava. Premi «quota il materiale che resta»."],
      ["guarda","Quale numero compare? Come si ottiene da 30 e 8?"],
      ["cambia","Porta la profondità della cava da 8 a 12."],
      ["guarda","La quota è salita o scesa? Di quanto?"],
      ["concludi","Se è quotato il materiale che resta, come trovi quanto deve scendere la fresa?"]
    ],
    concl: "Altezza del pezzo meno materiale che resta." },
  { n: 42, tema: "Quote", t: "Se cambia l’altezza del grezzo", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1,resto:true}]}, comandi: ["H","0resto"], mete: [null,{par:{H:36,"0resto":false}}], 
    tappe: [
      ["fai","La cava è profonda 8. Sul disegno è quotato il materiale che resta: 22."],
      ["guarda","Quanto è alto il blocco?"],
      ["cambia","Porta l’altezza da 30 a 36. Guarda la quota, poi premi «quota la profondità»."],
      ["guarda","Quale quota cambia con l’altezza? Quale resta uguale?"],
      ["concludi","Quale quota scegli se conta la profondità della cava?"]
    ],
    concl: "La profondità, perché non dipende dall’altezza del grezzo." },
  { n: 43, tema: "Quote", t: "Da quale bordo parte", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0lato"], mete: [null,{par:{"0lato":-1}}], 
    tappe: [
      ["fai","Trova il bordo da cui parte la quota 16."],
      ["guarda","È quello sinistro o quello destro?"],
      ["cambia","Passa la cava al lato opposto."],
      ["guarda","I numeri sono cambiati? Da quale bordo parte ora la quota?"],
      ["concludi","Bastano i numeri per fare il pezzo giusto?"]
    ],
    concl: "No: serve anche il bordo di riferimento. È l’errore più comune." },
  { n: 44, tema: "Quote", t: "La scala non cambia le quote", liv: 1, min: 6, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["scala"], mete: [null,{par:{scala:"2:1"}}], 
    tappe: [
      ["fai","Leggi la scala nel riquadro e la quota 60."],
      ["guarda","Quanto è largo il pezzo vero?"],
      ["cambia","Cambia la scala: ora è 2:1."],
      ["guarda","La quota 60 è cambiata? Quanto sarebbe lunga la linea sul foglio stampato?"],
      ["concludi","Perché non si misura mai il disegno con il righello?"]
    ],
    concl: "La quota è la misura vera. La lunghezza sul foglio dipende dalla scala e dalla stampa." },
  { n: 45, tema: "Quote", t: "La cava al centro", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0a","0b"], aiuta: 0, mete: [{par:{"0a":24}},{par:{"0a":20,"0b":20}}], 
    tappe: [
      ["fai","Il blocco è largo 60 e la cava 12. Calcola la distanza che la mette al centro, poi impostala."],
      ["guarda","Quanto misura? Quanto resta a destra?"],
      ["cambia","Porta la larghezza della cava da 12 a 20. Rimettila al centro."],
      ["guarda","Quale distanza serve adesso?"],
      ["concludi","Scrivi la regola per centrare una cava di qualunque larghezza."]
    ],
    concl: "(larghezza del pezzo − larghezza della cava) / 2." },
  { n: 46, tema: "Quote", t: "La quota che non c’è", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["W"], mete: [null,{par:{W:70}}], 
    tappe: [
      ["fai","Sul disegno manca la distanza fra la cava e il bordo destro."],
      ["guarda","Come la calcoli? Quanto vale?"],
      ["cambia","Porta la larghezza del blocco da 60 a 70."],
      ["guarda","Quanto vale adesso la distanza che manca?"],
      ["concludi","Perché sul disegno questa quota non si scrive?"]
    ],
    concl: "Si ricava dalle altre. Scriverla due volte può creare contraddizioni." },
  { n: 47, tema: "Quote", t: "La parete fra due cave", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:8,b:10,p:8,lato:1},{faccia:0,tipo:"cava",a:8,b:10,p:8,lato:-1}]}, comandi: ["1b"], mete: [null,{par:{"1b":20}}], 
    tappe: [
      ["fai","Le due cave sono larghe 10 e distano 8 dai bordi."],
      ["guarda","Quanto è spessa la parete in mezzo?"],
      ["cambia","Porta la larghezza della cava 2 da 10 a 20."],
      ["guarda","Quanto è spessa ora?"],
      ["concludi","Che cosa controlli prima di allargare una cava?"]
    ],
    concl: "Quanto materiale resta accanto: una parete sottile si piega mentre la fresi." },
  { n: 48, tema: "Quote", t: "La cava si allarga", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0b"], mete: [null,{par:{"0b":18}}], 
    tappe: [
      ["fai","Leggi le quote della cava. Calcola quanto resta fra la cava e il bordo destro."],
      ["guarda","Quanto resta?"],
      ["cambia","Porta la larghezza della cava da 12 a 18."],
      ["guarda","Quale bordo della cava si è spostato? Quanto resta ora?"],
      ["concludi","Con la quota a sinistra, da che parte cresce la cava?"]
    ],
    concl: "Verso destra, cioè lontano dal bordo di riferimento." },
  { n: 49, tema: "Quote", t: "Dal gradino alla cava", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:10,p:8,lato:1},{faccia:0,tipo:"cava",a:24,b:12,p:8,lato:1}]}, comandi: ["0b"], mete: [null,{par:{"0b":18}}], 
    tappe: [
      ["fai","Il gradino è largo 10, la cava parte a 24 dal bordo."],
      ["guarda","Quanto è larga la parete fra gradino e cava?"],
      ["cambia","Porta la larghezza del gradino da 10 a 18."],
      ["guarda","Quanto è larga adesso? La quota 24 è cambiata?"],
      ["concludi","Le due quote partono dallo stesso bordo. Quale operazione serve per la parete?"]
    ],
    concl: "Una sottrazione." },
  { n: 50, tema: "Quote", t: "Millimetri, centimetri, metri", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["W"], mete: [null,{par:{W:75}}], 
    tappe: [
      ["fai","La quota 60 è in millimetri. Scrivila in centimetri e in metri."],
      ["guarda","Quanto vale?"],
      ["cambia","Porta la larghezza a 75. Scrivila in centimetri e in metri."],
      ["guarda","Quanto vale adesso?"],
      ["concludi","Perché nel disegno meccanico si usano solo millimetri?"]
    ],
    concl: "Tutti leggono la stessa unità e non serve scriverla: meno errori." },
  { n: 51, tema: "Quote", t: "Quasi due pollici", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["W"], aiuta: 0, mete: [{par:{W:51}},{par:{W:76}}], 
    tappe: [
      ["fai","Un pollice vale 25,4 mm. Porta la larghezza al millimetro più vicino a due pollici."],
      ["guarda","Quale numero hai impostato? Di quanto si discosta?"],
      ["cambia","Ora portala al millimetro più vicino a tre pollici."],
      ["guarda","Quale numero serve?"],
      ["concludi","Perché un pezzo in pollici e uno in millimetri spesso non si montano?"]
    ],
    concl: "Le misure tonde in pollici non sono tonde in millimetri: restano piccole differenze." },
  { n: 52, tema: "Quote", t: "Il gradino quotato in due modi", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:8,lato:1}]}, comandi: ["0resto","0p"], mete: [{par:{"0resto":true}},{par:{"0p":10,"0resto":true}}], 
    tappe: [
      ["fai","Il gradino è profondo 8. Premi «quota il materiale che resta»."],
      ["guarda","Quale quota compare?"],
      ["cambia","Porta la profondità del gradino da 8 a 10."],
      ["guarda","La quota è salita o scesa?"],
      ["concludi","Quale delle due quote puoi misurare con il pezzo appoggiato sul piano?"]
    ],
    concl: "Il materiale che resta: si misura dal piano d’appoggio al gradino." },
  { n: 53, tema: "Quote", t: "Quanto pesa il blocco", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1,via:true}]}, comandi: ["W"], mete: [null,{par:{W:30}}], 
    tappe: [
      ["fai","Il blocco è 60 × 30 × 40 mm, in acciaio: 7,85 g ogni cm³. Calcola volume e massa."],
      ["guarda","Quanti cm³? Quanti grammi?"],
      ["cambia","Porta la larghezza da 60 a 30. Prevedi la massa prima di calcolarla."],
      ["guarda","Quanto pesa ora?"],
      ["concludi","Se dimezzi una sola misura, che cosa succede alla massa?"]
    ],
    concl: "Si dimezza anche la massa." },
  { n: 54, tema: "Quote", t: "Quanto truciolo", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0p"], mete: [null,{par:{"0p":16}}], 
    tappe: [
      ["fai","La cava è 12 × 8 e corre per 40 mm. Calcola il volume tolto."],
      ["guarda","Quanti mm³? Quanti cm³?"],
      ["cambia","Porta la profondità da 8 a 16."],
      ["guarda","Quanto truciolo fai adesso?"],
      ["concludi","Che cosa costa di più fare: una cava profonda 8 o una profonda 16? Perché?"]
    ],
    concl: "Quella profonda 16: più truciolo, più passate, più tempo." },
  { n: 55, tema: "Progetta", t: "Fai sparire i tratti", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:12,p:8,lato:1},{faccia:0,tipo:"cava",a:26,b:12,p:14,lato:1}]}, comandi: ["0p","1p"], 
    tappe: [
      ["fai","In P.L. c’è una linea a tratti. Falla sparire senza togliere la cava."],
      ["guarda","Che cosa hai cambiato?"],
      ["cambia","Rimetti com’era. Trova un secondo modo."],
      ["guarda","I due pezzi sono uguali?"],
      ["concludi","Quando una linea nascosta non si disegna?"]
    ],
    concl: "Quando cade sotto una linea continua." },
  { n: 56, tema: "Progetta", t: "Un pezzo simmetrico", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:8,p:6,lato:1},{faccia:0,tipo:"gradino",a:0,b:14,p:10,lato:-1}]}, comandi: ["0b","0p","1b","1p"], 
    tappe: [
      ["fai","I due gradini sono diversi. Cambia le misure finché la P.V. è uguale a destra e a sinistra."],
      ["guarda","Quali misure hai reso uguali?"],
      ["cambia","Aumenta di 2 la larghezza di un solo gradino."],
      ["guarda","In quali viste si perde la simmetria?"],
      ["concludi","Un pezzo simmetrico in quanti modi si può mettere in morsa?"]
    ],
    concl: "In due modi, girandolo di mezzo giro: il risultato è lo stesso." },
  { n: 57, tema: "Progetta", t: "Stessa P.L., pezzi diversi", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0a","0b","0p"], 
    tappe: [
      ["fai","Cambia il pezzo quanto vuoi, ma la P.L. deve restare identica."],
      ["guarda","Quali comandi puoi usare?"],
      ["cambia","Ora cambia l’unica misura che modifica la P.L."],
      ["guarda","Quale misura è?"],
      ["concludi","Quanti pezzi diversi possono avere la stessa P.L.?"]
    ],
    concl: "Moltissimi: la P.L. non dice né dove sta la cava né quanto è larga." },
  { n: 58, tema: "Progetta", t: "Una parete da 4", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0a"], aiuta: 0, mete: [{par:{"0a":4}},{par:{"0a":44}}], 
    tappe: [
      ["fai","Sposta la cava finché a sinistra resta una parete di 4 mm."],
      ["guarda","Quale distanza hai impostato?"],
      ["cambia","Ora la parete da 4 deve essere a destra. Calcola prima, poi imposta."],
      ["guarda","Quale distanza serve? Come l’hai calcolata?"],
      ["concludi","Quale vista usi per controllare?"]
    ],
    concl: "P.V. o P.O. La P.L. non cambia." },
  { n: 59, tema: "Progetta", t: "Tre viste uguali", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:12,b:12,p:8,lato:1,via:true}]}, comandi: ["W","H"], aiuta: 0, mete: [{par:{W:40,H:40}},{par:{W:40,H:50}}], 
    tappe: [
      ["fai","Il blocco è 60 × 30 × 40. Cambia due misure finché le tre viste sono uguali."],
      ["guarda","Quali misure hai impostato?"],
      ["cambia","Porta l’altezza a 50."],
      ["guarda","Quale vista è rimasta quadrata?"],
      ["concludi","Quali misure confronti per capire se un blocco è un cubo?"]
    ],
    concl: "Tutte e tre: servono almeno due viste." },
  { n: 60, tema: "Progetta", t: "Niente linee continue in P.O.", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:8,b:10,p:8,lato:1}]}, comandi: ["0faccia"], 
    tappe: [
      ["fai","Cambia la faccia della cava finché in P.O. la cava ha solo linee a tratti."],
      ["guarda","Su quale faccia si trova?"],
      ["cambia","Cerca un’altra faccia che dia lo stesso risultato."],
      ["guarda","Qual è? In quale verso corre?"],
      ["concludi","Quando una lavorazione, dall’alto, è tutta a tratti?"]
    ],
    concl: "Quando sopra c’è materiale che la copre." },
  { n: 61, tema: "Progetta", t: "Il profilo in P.L.", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:8,b:10,p:8,lato:1}]}, comandi: ["0faccia"], 
    tappe: [
      ["fai","Cambia la faccia della cava finché il profilo a U si vede in P.L."],
      ["guarda","Quale faccia hai trovato?"],
      ["cambia","Cerca la seconda faccia che dà il profilo in P.L."],
      ["guarda","Qual è?"],
      ["concludi","Che cosa hanno in comune le due cave?"]
    ],
    concl: "Corrono tutte e due da sinistra a destra, cioè nel verso in cui guarda P.L." },
  { n: 62, tema: "Progetta", t: "La cava più larga possibile", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, comandi: ["0a","0b"], aiuta: 0, mete: [{par:{"0a":5,"0b":50}},{par:{"0a":8,"0b":44}}], 
    tappe: [
      ["fai","Vuoi due pareti da 5 mm e la cava più larga possibile. Calcola distanza e larghezza, poi impostale."],
      ["guarda","Quali valori hai trovato?"],
      ["cambia","Ora le pareti devono essere da 8. Rifai i conti e imposta."],
      ["guarda","Quali valori servono?"],
      ["concludi","Scrivi la regola per la larghezza massima."]
    ],
    concl: "Larghezza del blocco meno due volte la parete." },
  { n: 63, tema: "Progetta", t: "Tre pareti uguali", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:8,b:10,p:8,lato:1},{faccia:0,tipo:"cava",a:8,b:10,p:8,lato:-1}]}, comandi: ["W","0a","1a"], aiuta: 0, mete: [{par:{W:65,"0a":15,"1a":15}},{par:{W:80,"0a":20,"1a":20}}], 
    tappe: [
      ["fai","Porta il blocco a 65. Con due cave da 10 vuoi tre pareti uguali. Calcola e imposta le distanze."],
      ["guarda","Quanto misura ogni parete?"],
      ["cambia","Porta il blocco a 80 e rimetti le pareti uguali."],
      ["guarda","Quanto misurano adesso?"],
      ["concludi","Scrivi la regola per tre pareti uguali."]
    ],
    concl: "(larghezza del blocco − larghezza delle cave) / 3." },
  { n: 64, tema: "Spostamento", t: "S senza la larghezza", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{passate:[{S:16,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:28,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Imposta S 16 e p 6. Avvia, poi premi «Avanza» e aspetta la fine."],
      ["guarda","Ferma, libera il pezzo e misuralo in Controlla. A che distanza dai bordi è la cava?"],
      ["cambia","Rimetti com’era. Rifai tutto con S 28."],
      ["guarda","Misura ancora. Corrisponde al disegno?"],
      ["concludi","Che cosa bisogna sommare per trovare S?"]
    ],
    concl: "Distanza dal bordo più larghezza della cava: 16 + 12 = 28." },
  { n: 65, tema: "Spostamento", t: "Un millimetro in più", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{passate:[{S:29,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:27,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Imposta S 29 e p 6, poi fai la passata."],
      ["guarda","Libera il pezzo e misuralo. Lo puoi correggere?"],
      ["cambia","Rimetti com’era. Prova con S 27."],
      ["guarda","Anche questo è da scartare?"],
      ["concludi","Un errore su S si può rimediare con un’altra passata?"]
    ],
    concl: "No. Il materiale tolto dalla parte sbagliata non torna." },
  { n: 66, tema: "Spostamento", t: "La fresa più stretta", liv: 3, min: 15, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:4,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:8,zero:1}, mete: [{passate:[{S:24,p:4,fresa:8}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:24,p:4,fresa:8},{S:28,p:4,fresa:8}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","La cava è larga 12, la fresa è da 8. Imposta S 24 e p 4, poi fai la passata."],
      ["guarda","Guarda il pezzo: la cava è finita?"],
      ["cambia","Senza liberare il pezzo, porta S a 28 e fai un’altra passata."],
      ["guarda","Libera e misura. Quanto è larga la cava?"],
      ["concludi","Si può fare una cava con una fresa più stretta? A quale prezzo?"]
    ],
    concl: "Sì, con più passate affiancate e più tempo." },
  { n: 67, tema: "Spostamento", t: "La fresa troppo larga", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:16,zero:1}, mete: [{passate:[{S:28,p:6,fresa:16}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:28,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","La cava è larga 12, ma è montata la fresa da 16. Imposta S 28 e p 6, poi fai la passata."],
      ["guarda","Libera e misura. Quanto è larga la cava? Si può recuperare?"],
      ["cambia","Rimetti com’era. Monta la fresa da 12, sfiora il fianco, poi rifai la passata."],
      ["guarda","Ora la misura è giusta?"],
      ["concludi","Quale fresa non puoi mai usare per una cava?"]
    ],
    concl: "Una fresa più larga della cava." },
  { n: 68, tema: "Spostamento", t: "Un gradino, due frese", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:10,p:5,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:10,zero:1}, mete: [{passate:[{S:10,p:5,fresa:10}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:10,p:5,fresa:20}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Il gradino è largo 10. Imposta S 10 e p 5, poi fai la passata."],
      ["guarda","Libera e misura. È giusto?"],
      ["cambia","Rimetti com’era. Monta la fresa da 20, sfiora, poi rifai con S 10 e p 5."],
      ["guarda","Il risultato è diverso?"],
      ["concludi","Perché per un gradino la fresa può essere più larga e per una cava no?"]
    ],
    concl: "Il gradino è aperto da un lato: la parte di fresa in più lavora fuori dal pezzo." },
  { n: 69, tema: "Spostamento", t: "Da dove parte S", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{vuoto:1,passate:[{S:0,p:6,fresa:12}]},{passate:[{S:1,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Lascia S a 0 e metti p 6. Avvia e premi «Avanza»."],
      ["guarda","La fresa taglia?"],
      ["cambia","Porta S a 1 e riprova."],
      ["guarda","Che cosa ha tolto la fresa?"],
      ["concludi","Dove si trova il filo della fresa quando S vale 0?"]
    ],
    concl: "Sul fianco del pezzo, dove ha sfiorato." },
  { n: 70, tema: "Spostamento", t: "Mezzo giro con il grezzo", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{passate:[{S:28,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:28,p:6,fresa:12}],R:[[0,-1],[1,1],[2,-1]]}], 
    tappe: [
      ["fai","Imposta S 28 e p 6, fai la passata e controlla il pezzo."],
      ["guarda","È buono?"],
      ["cambia","Rimetti com’era. Libera, premi due volte «davanti a destra», stringi, sfiora, poi rifai con S 28 e p 6."],
      ["guarda","Il pezzo è ancora buono?"],
      ["concludi","Perché girare un blocco grezzo non cambia il risultato?"]
    ],
    concl: "Il grezzo è simmetrico: dopo mezzo giro è identico a prima." },
  { n: 71, tema: "Spostamento", t: "Mezzo giro con un gradino già fatto", liv: 3, min: 18, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:28,b:12,p:6,lato:1},{faccia:0,tipo:"gradino",a:0,b:10,p:8,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {fatte:[1],giro:0,mezzo:1,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{passate:[{S:40,p:6,fresa:12}],R:[[0,-1],[1,1],[2,-1]]},{passate:[{S:40,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Il gradino è già fatto. Il pezzo è in morsa girato di mezzo giro. Imposta S 40 e p 6, poi fai la passata."],
      ["guarda","Controlla. Le misure della cava sono giuste? E il pezzo?"],
      ["cambia","Rimetti com’era. Libera, premi due volte «davanti a destra», stringi, sfiora e rifai."],
      ["guarda","Adesso è buono?"],
      ["concludi","Da quando il verso del pezzo diventa importante?"]
    ],
    concl: "Dalla prima lavorazione in poi: il pezzo non è più simmetrico." },
  { n: 72, tema: "Spostamento", t: "Allargare una cava", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{passate:[{S:28,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:28,p:6,fresa:12},{S:34,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Imposta S 28 e p 6, poi fai la passata."],
      ["guarda","Quanto è larga la cava?"],
      ["cambia","Senza liberare, porta S a 34 e fai un’altra passata."],
      ["guarda","Libera e misura. Quanto è larga adesso?"],
      ["concludi","Con una fresa da 12, quale S serve per una cava larga 20 che parte a 16?"]
    ],
    concl: "Una prima passata con S 28, l’ultima con S 36." },
  { n: 73, tema: "Spostamento", t: "La cava al centro, in macchina", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:24,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{passate:[{S:36,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:36,p:6,fresa:12}],R:[[0,-1],[1,1],[2,-1]]}], 
    tappe: [
      ["fai","La cava è al centro. Calcola S, impostalo con p 6 e fai la passata."],
      ["guarda","Quanto vale S? Il pezzo è buono?"],
      ["cambia","Rimetti com’era. Libera, premi due volte «davanti a destra», stringi, sfiora e rifai con lo stesso S."],
      ["guarda","È ancora buono?"],
      ["concludi","Quando S è uguale partendo da destra o da sinistra?"]
    ],
    concl: "Quando la lavorazione è al centro." },
  { n: 74, tema: "Spostamento", t: "Due cave senza girare il pezzo", liv: 3, min: 15, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:8,b:10,p:4,lato:1},{faccia:0,tipo:"cava",a:8,b:10,p:4,lato:-1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:10,zero:1}, mete: [{passate:[{S:18,p:4,fresa:10}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:18,p:4,fresa:10},{S:52,p:4,fresa:10}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","La prima cava parte a 8 dal bordo sinistro ed è larga 10. Imposta S 18 e p 4, poi fai la passata."],
      ["guarda","Quanto deve valere S per la seconda cava, a 8 dal bordo destro?"],
      ["cambia","Senza liberare il pezzo, porta S a 52 e fai la passata."],
      ["guarda","Libera e controlla. È buono?"],
      ["concludi","Che vantaggio c’è a non girare il pezzo?"]
    ],
    concl: "Meno tempo e meno rischio di sbagliare il verso: il riferimento resta lo stesso." },
  { n: 75, tema: "Spostamento", t: "Il gradino a destra", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:10,p:5,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1,mezzo:1}, mete: [{passate:[{S:62,p:5,fresa:12}],R:[[0,-1],[1,1],[2,-1]]},{passate:[{S:60,p:5,fresa:12}],R:[[0,-1],[1,1],[2,-1]]}], 
    tappe: [
      ["fai","Il gradino, largo 10, va sul lato destro. La fresa è da 12. Imposta S 62 e p 5, poi fai la passata."],
      ["guarda","Perché S è più grande del pezzo, che è largo 60?"],
      ["cambia","Rimetti com’era. Prova con S 60."],
      ["guarda","Quanto è largo ora il gradino? Si può riprendere?"],
      ["concludi","Quale regola usi per S quando la lavorazione è aperta a destra?"]
    ],
    concl: "Posizione del bordo sinistro della lavorazione più diametro della fresa: 50 + 12." },
  { n: 76, tema: "Spostamento", t: "Una cava da 16 con la fresa da 6", liv: 3, min: 18, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:16,p:3,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:6,zero:1}, mete: [{passate:[{S:22,p:3,fresa:6}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:22,p:3,fresa:6},{S:28,p:3,fresa:6},{S:32,p:3,fresa:6}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Imposta S 22 e p 3, poi fai la passata."],
      ["guarda","Quanto manca ancora per arrivare a 16 di larghezza?"],
      ["cambia","Continua senza liberare: S 28, poi S 32."],
      ["guarda","Libera e misura. Quanto è larga?"],
      ["concludi","Perché l’ultimo S è 32 e non 34?"]
    ],
    concl: "Il bordo lontano della cava è a 16 + 16 = 32: oltre si rovina il pezzo." },
  { n: 77, tema: "Spostamento", t: "Cambi la fresa, perdi lo zero", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, 
    tappe: [
      ["fai","È montata la fresa da 12, già azzerata. Monta quella da 16."],
      ["guarda","Che cosa è successo a S? Prova ad avviare."],
      ["cambia","Premi «Sfiora il fianco» e avvia di nuovo."],
      ["guarda","Ora parte?"],
      ["concludi","Perché dopo ogni cambio di fresa si rifà lo zero?"]
    ],
    concl: "Il diametro è cambiato: il filo che tocca il pezzo è in un altro punto." },
  { n: 78, tema: "Passate", t: "Il limite della passata", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:12,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{passate:[{S:28,p:6,fresa:12}],R:[[0,1],[1,1],[2,1]]},{rompe:1,passate:[{S:28,p:7,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","La fresa è da 12. Imposta S 28 e p 6, poi fai la passata."],
      ["guarda","È andata bene?"],
      ["cambia","Rimetti com’era. Riprova con p 7."],
      ["guarda","Che cosa è successo?"],
      ["concludi","In questa officina quanto può scendere una fresa in una passata?"]
    ],
    concl: "Metà del suo diametro. È un valore tipico: quello vero si legge sul manuale." },
  { n: 79, tema: "Passate", t: "Fresa più grossa, passata più profonda", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:8,p:8,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:8,zero:1}, mete: [{rompe:1,passate:[{S:8,p:5,fresa:8}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:8,p:5,fresa:16}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Il gradino è largo 8, la fresa è da 8. Imposta S 8 e p 5, poi avanza."],
      ["guarda","Che cosa succede?"],
      ["cambia","Rimetti com’era. Monta la fresa da 16, sfiora, poi rifai con S 8 e p 5."],
      ["guarda","E adesso?"],
      ["concludi","Perché una fresa più grossa sopporta una passata più profonda?"]
    ],
    concl: "È più robusta: si piega meno." },
  { n: 80, tema: "Passate", t: "Una passata dopo l’altra", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:8,p:8,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:8,zero:1}, mete: [{passate:[{S:24,p:4,fresa:8},{S:24,p:8,fresa:8}],R:[[0,1],[1,1],[2,1]]},{rompe:1,passate:[{S:24,p:8,fresa:8}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Imposta S 24 e p 4. Fai la passata, poi porta p a 8 e avanza ancora."],
      ["guarda","La fresa ha tenuto? Eppure p è 8."],
      ["cambia","Rimetti com’era. Imposta subito S 24 e p 8."],
      ["guarda","Che cosa cambia?"],
      ["concludi","Che cosa conta: la profondità totale o il materiale davanti alla fresa?"]
    ],
    concl: "Il materiale davanti alla fresa in quella passata." },
  { n: 81, tema: "Passate", t: "Quante passate servono", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:8,p:12,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:8,zero:1}, mete: [{passate:[{S:8,p:4,fresa:8},{S:8,p:8,fresa:8},{S:8,p:12,fresa:8}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:8,p:6,fresa:12},{S:8,p:12,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Il gradino è profondo 12. Con la fresa da 8 calcola quante passate servono, poi falle."],
      ["guarda","Quante ne hai fatte?"],
      ["cambia","Rimetti com’era. Monta la fresa da 12, sfiora e rifai il gradino con meno passate possibile."],
      ["guarda","Quante ne bastano?"],
      ["concludi","Scrivi la regola per calcolare il numero di passate."]
    ],
    concl: "Profondità diviso metà diametro, arrotondando per eccesso." },
  { n: 82, tema: "Passate", t: "Passate piccole o grandi", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:12,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{passate:[{S:28,p:3,fresa:12},{S:28,p:6,fresa:12},{S:28,p:9,fresa:12},{S:28,p:12,fresa:12}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:28,p:6,fresa:12},{S:28,p:12,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Imposta S 28. Fai la cava con quattro passate da 3."],
      ["guarda","Libera e misura. È buona?"],
      ["cambia","Rimetti com’era. Rifai la cava con due passate da 6."],
      ["guarda","Il pezzo è diverso?"],
      ["concludi","Che cosa guadagni con passate più profonde? Che cosa rischi?"]
    ],
    concl: "Risparmi tempo. Se superi il limite, rompi la fresa." },
  { n: 83, tema: "Passate", t: "La fresa più piccola", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:6,p:8,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:6,zero:1}, mete: [{passate:[{S:6,p:3,fresa:6}],R:[[0,1],[1,1],[2,1]]},{rompe:1,passate:[{S:6,p:4,fresa:6}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Calcola la passata massima della fresa da 6. Imposta S 6 e quel valore di p, poi avanza."],
      ["guarda","Quanto vale? La fresa ha tenuto?"],
      ["cambia","Rimetti com’era. Prova con 1 mm in più."],
      ["guarda","Che cosa succede?"],
      ["concludi","Una fresa piccola quante passate chiede rispetto a una doppia?"]
    ],
    concl: "Il doppio: la sua passata massima è la metà." },
  { n: 84, tema: "Passate", t: "La seconda passata troppo profonda", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:12,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, mete: [{rompe:1,passate:[{S:28,p:5,fresa:12},{S:28,p:12,fresa:12}],R:[[0,1],[1,1],[2,1]]},{passate:[{S:28,p:6,fresa:12},{S:28,p:12,fresa:12}],R:[[0,1],[1,1],[2,1]]}], 
    tappe: [
      ["fai","Imposta S 28 e p 5. Fai la passata, poi porta p a 12 e avanza."],
      ["guarda","Quanto materiale c’era davanti alla fresa nella seconda passata?"],
      ["cambia","Rimetti com’era. Falle da 6 e da 12."],
      ["guarda","Questa volta tiene? Perché?"],
      ["concludi","Come dividi una profondità in passate senza rischi?"]
    ],
    concl: "In passate uguali, ognuna entro metà del diametro." },
  { n: 85, tema: "Sicurezza", t: "Una condizione alla volta", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, 
    tappe: [
      ["fai","Tutto è pronto. Premi «Riparo chiuso» per aprirlo, poi prova ad avviare."],
      ["guarda","Che cosa dice la macchina?"],
      ["cambia","Chiudi il riparo. Ripeti con gli occhiali, poi con i guanti, poi con la chiave."],
      ["guarda","In quale caso la fresa è partita?"],
      ["concludi","Per ogni condizione, scrivi quale incidente evita."]
    ],
    concl: "Riparo e occhiali: trucioli e schegge. Guanti: la mano trascinata dalla fresa. Chiave: può essere urtata o lanciata." },
  { n: 86, tema: "Sicurezza", t: "Arresto a metà passata", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, 
    tappe: [
      ["fai","Imposta S 28 e p 6, avvia e avanza fino a circa metà. Poi premi l’arresto di emergenza."],
      ["guarda","Che cosa fa la fresa? A che punto è la passata?"],
      ["cambia","Riavvia e finisci la passata."],
      ["guarda","La cava è riuscita?"],
      ["concludi","Quando si usa l’arresto di emergenza? Che cosa controlli prima di ripartire?"]
    ],
    concl: "Subito, quando c’è un pericolo. Prima di ripartire si toglie la causa e si controllano pezzo, fresa e protezioni." },
  { n: 87, tema: "Sicurezza", t: "La morsa lenta", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora"], avvio: {giro:0}, 
    tappe: [
      ["fai","Premi «Stringi la morsa» e premi subito di nuovo, per fermarla."],
      ["guarda","La morsa è serrata? Puoi montare la fresa?"],
      ["cambia","Premi ancora «Stringi la morsa» e aspetta che sia serrata."],
      ["guarda","Che cosa ti chiede ora la macchina, prima di partire?"],
      ["concludi","Che cosa può succedere a un pezzo fissato male?"]
    ],
    concl: "Può spostarsi o essere lanciato dalla fresa." },
  { n: 88, tema: "Sicurezza", t: "Con la fresa che gira", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "lavora", schede: ["lavora","controlla"], avvio: {giro:0,serrata:1,sicura:1,fresa:12,zero:1}, 
    tappe: [
      ["fai","Avvia la fresa. Poi prova ad aprire Controlla."],
      ["guarda","Ci riesci?"],
      ["cambia","Premi «Ferma la fresa», libera il pezzo e riprova."],
      ["guarda","E adesso?"],
      ["concludi","Perché non si misura mai un pezzo con la fresa in moto?"]
    ],
    concl: "La mano e lo strumento finirebbero vicino alla fresa. E la misura sarebbe sbagliata." },
  { n: 89, tema: "Controllo", t: "Poco profonda", liv: 3, min: 18, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:28,fresa:12,p:6}]}, 
    tappe: [
      ["fai","Qualcuno ha già fatto la cava. Misurala e confrontala con il disegno."],
      ["guarda","Che cosa non va? Manca materiale o ce n’è troppo?"],
      ["cambia","Vai in Lavora. Rimetti il pezzo in morsa e porta la cava alla profondità giusta."],
      ["guarda","Controlla di nuovo. È buono?"],
      ["concludi","Quando un pezzo si può riprendere?"]
    ],
    concl: "Quando resta materiale da togliere." },
  { n: 90, tema: "Controllo", t: "Troppo profonda", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:28,fresa:12,p:6},{S:28,fresa:12,p:9}]}, 
    tappe: [
      ["fai","Misura la cava e confrontala con il disegno."],
      ["guarda","Di quanto è sbagliata? È dentro la tolleranza di 0,1 mm?"],
      ["cambia","Dai il tuo giudizio e guarda il confronto con il disegno."],
      ["guarda","Dove compare il rosso?"],
      ["concludi","Perché questo pezzo non si può riprendere?"]
    ],
    concl: "Manca materiale: la fresa toglie, non aggiunge." },
  { n: 91, tema: "Controllo", t: "Misure giuste, lato sbagliato", liv: 2, min: 12, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:28,b:12,p:6,lato:1},{faccia:0,tipo:"gradino",a:0,b:10,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,fatte:[1],mezzo:1,tagli:[{S:40,fresa:12,p:6}]}, 
    tappe: [
      ["fai","Misura la cava e il gradino. Confronta larghezze e profondità con il disegno."],
      ["guarda","Le misure sono giuste?"],
      ["cambia","Gira il pezzo come in P.V. Guarda quanto dista la cava dal gradino."],
      ["guarda","È come sul disegno?"],
      ["concludi","Che cosa bisogna controllare oltre alle misure?"]
    ],
    concl: "La posizione, partendo dal riferimento giusto." },
  { n: 92, tema: "Controllo", t: "Dodici o quasi", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:28,fresa:12,p:6},{S:28,fresa:12,p:8}]}, 
    tappe: [
      ["fai","Misura la cava e scrivi i valori con i decimali."],
      ["guarda","Sono proprio 12 e 8?"],
      ["cambia","La tolleranza è ± 0,1 mm. Scrivi il minimo e il massimo ammessi per 12 e per 8, poi giudica."],
      ["guarda","Il pezzo è buono?"],
      ["concludi","Perché sul disegno si ammette sempre un piccolo errore?"]
    ],
    concl: "Nessuna macchina è perfetta. Conta stare entro i limiti." },
  { n: 93, tema: "Controllo", t: "Rosso e verde", liv: 2, min: 12, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:28,b:12,p:6,lato:1},{faccia:0,tipo:"gradino",a:0,b:10,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:40,fresa:12,p:6}]}, 
    tappe: [
      ["fai","Misura il pezzo e giudicalo, poi guarda il confronto con il disegno."],
      ["guarda","Che cosa indica il verde a punti? Che cosa manca?"],
      ["cambia","Rimetti com’era. Rifai la cava? No: pensa quale lavorazione serve per finire."],
      ["guarda","Quale faccia va in alto? Quanto valgono S e p?"],
      ["concludi","Come usi il confronto per decidere la lavorazione successiva?"]
    ],
    concl: "Il verde dice che cosa resta da togliere. Il rosso dice dove il pezzo è diverso dal disegno." },
  { n: 94, tema: "Controllo", t: "La somma torna", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:28,fresa:12,p:6},{S:28,fresa:12,p:8}]}, 
    tappe: [
      ["fai","Misura la cava. Scrivi le due distanze dai bordi e la larghezza."],
      ["guarda","Quanto fa la somma dei tre numeri?"],
      ["cambia","Confronta la somma con la larghezza del blocco sul disegno."],
      ["guarda","Torna esattamente? Di quanto si discosta?"],
      ["concludi","A che cosa serve questo controllo?"]
    ],
    concl: "A scoprire subito una misura letta male." },
  { n: 95, tema: "Controllo", t: "Buttato per errore", liv: 1, min: 8, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:28,fresa:12,p:6},{S:28,fresa:12,p:8}]}, 
    tappe: [
      ["fai","Misura il pezzo. Poi, anche se non sei d’accordo, premi «Da scartare»."],
      ["guarda","Che cosa ti dice l’officina?"],
      ["cambia","Rimetti com’era, misura e dai il giudizio giusto."],
      ["guarda","Che cosa cambia?"],
      ["concludi","Quanto costa buttare un pezzo buono? E consegnarne uno sbagliato?"]
    ],
    concl: "Nel primo caso si perdono materiale e tempo. Nel secondo il pezzo non si monta, o causa un guasto." },
  { n: 96, tema: "Controllo", t: "Un gradino stretto", liv: 3, min: 15, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"gradino",a:0,b:10,p:5,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:8,fresa:12,p:5}]}, 
    tappe: [
      ["fai","Misura il gradino e confrontalo con il disegno."],
      ["guarda","Quanto è largo? Si può riprendere?"],
      ["cambia","Dai il giudizio e guarda il confronto con il disegno."],
      ["guarda","Quale S servirebbe per finirlo?"],
      ["concludi","Perché conviene sbagliare per difetto e non per eccesso?"]
    ],
    concl: "Se resta materiale si può riprendere. Se manca, il pezzo è da scartare." },
  { n: 97, tema: "Controllo", t: "Un millimetro di troppo", liv: 2, min: 10, luogo: "classe", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:28,fresa:12,p:6},{S:29,fresa:12,p:6}]}, 
    tappe: [
      ["fai","Misura la larghezza della cava."],
      ["guarda","Quanto misura? È dentro la tolleranza?"],
      ["cambia","Dai il giudizio, poi guarda il rosso sul disegno."],
      ["guarda","Quale bordo della cava è sbagliato?"],
      ["concludi","Come può nascere un errore così?"]
    ],
    concl: "Una seconda passata con S aumentato di 1: basta una divisione sbagliata sul volantino." },
  { n: 98, tema: "Controllo", t: "Due lavorazioni, tutte da misurare", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:28,b:12,p:6,lato:1},{faccia:0,tipo:"gradino",a:0,b:10,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,fatte:[1,0]}, 
    tappe: [
      ["fai","Misura la cava e il gradino. Scrivi tutti i valori."],
      ["guarda","Quante misure hai preso? Quali quote del disegno controllano?"],
      ["cambia","Confrontale una per una con il disegno, poi giudica."],
      ["guarda","Il pezzo è buono?"],
      ["concludi","Perché non basta controllare una sola quota?"]
    ],
    concl: "Ogni quota può essere sbagliata per conto suo." },
  { n: 99, tema: "Controllo", t: "Tutto giusto tranne il posto", liv: 2, min: 10, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:6,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:30,fresa:12,p:6}]}, 
    tappe: [
      ["fai","Misura la cava. Guarda prima larghezza e profondità."],
      ["guarda","Sono giuste?"],
      ["cambia","Ora guarda le distanze dai bordi e giudica."],
      ["guarda","Quale S è stato usato? Quale serviva?"],
      ["concludi","Quale quota si dimentica più facilmente di controllare?"]
    ],
    concl: "La posizione: larghezza e profondità giuste non bastano." },
  { n: 100, tema: "Controllo", t: "Gira e rimisura", liv: 1, min: 8, luogo: "casa", pezzo: {dim:[60,30,40],lav:[{faccia:0,tipo:"cava",a:16,b:12,p:8,lato:1}]}, da: "controlla", schede: ["lavora","controlla"], avvio: {giro:0,tagli:[{S:28,fresa:12,p:6},{S:28,fresa:12,p:8}]}, 
    tappe: [
      ["fai","Misura la cava e scrivi i valori."],
      ["guarda","Quanto è larga? Quanto è profonda?"],
      ["cambia","Gira il pezzo come vuoi e premi di nuovo «Misura»."],
      ["guarda","I valori sono cambiati?"],
      ["concludi","Che cosa cambia quando giri un pezzo e che cosa resta uguale?"]
    ],
    concl: "Cambia il punto di vista. Le misure del pezzo restano le stesse." }
];
