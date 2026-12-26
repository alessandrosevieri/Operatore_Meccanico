// SPIEGAZIONI DELLE MISSIONI: si leggono all'apertura e alla fine. Si possono correggere senza toccare il resto.
// vedi, capire, serve: apertura. passi: [che cosa hai fatto, perché, che cosa può andare storto]. Se in fondo c'è 1, il passo riguarda i conti e in Osservazione non compare.
export const LIVELLO = {
  osservazione: 'Premi dove il pulsante lampeggia e guarda che cosa succede. I conti sono già fatti. Il riquadro grigio in alto ti dice ogni passo.',
  guidato: 'Leggi i dati, scegli la formula e fai i conti. Poi lavori con i tuoi numeri. Il riquadro grigio in alto ti dice il passo, non il risultato.',
  libero: 'Decidi tu dati, conti e ordine del lavoro. Se resti fermo c’è «Aiuto»: il primo è gratis.',
  verifica: 'È una verifica: non ci sono suggerimenti. Leggi con calma e lavora con ordine. Alla fine consegni il risultato. Dal menu puoi consegnare prima.'
};
export const COMANDI = 'I pulsanti con ▶ si premono una volta: vanno da soli fino alla fine. Premi di nuovo per fermarla. Con «Torna indietro» cambi una scelta.';
export const SEGNALA = 'Se qualcosa è sbagliato, si blocca o non si capisce, premi «Segnala» in basso. Il lavoro resta com’è e non perdi punti.';
export const FASI = {
  leggi: 'Osserva il disegno e rispondi. Qui la macchina è ferma.', calcola: 'Ora scegli tu la formula e i dati, e scrivi il risultato.',
  lavora: 'Usa quello che hai trovato: imposta la macchina e lavora.', controlla: 'Il lavoro è finito. Misura il pezzo e decidi se va bene.'
};
export const MISSIONI = {
  'tre-viste': { vedi: 'Un blocco di metallo già lavorato e il suo disegno in tre viste. Il pezzo non corrisponde: qualcuno ha sbagliato lato.', capire: 'Come si passa da un disegno piatto a un pezzo vero, senza scambiare destra e sinistra.', serve: 'Ogni lavoro in fresatrice comincia così: leggi il disegno, metti il pezzo nel verso giusto, poi tagli.', passi: [
    ['Hai cercato la stessa lavorazione in tutte e tre le viste.', 'Ogni vista mostra due misure su tre. Solo insieme dicono forma, posto e profondità.', 'Con una sola vista puoi fare la cava dal lato sbagliato.'],
    ['Hai calcolato lo spostamento e la profondità delle passate.', 'La fresa si misura dal suo filo. Per questo nello spostamento entra anche la larghezza.', 'Se la dimentichi, tutta la cava si sposta.', 1],
    ['Hai messo in alto la faccia da lavorare e hai stretto la morsa.', 'La fresa taglia dall’alto. Il pezzo deve stare fermo mentre spinge.', 'Un pezzo lento viene strappato e lanciato.'],
    ['Hai scelto la fresa, l’hai azzerata sul fianco e hai impostato i valori.', 'Lo zero dice alla macchina dove comincia il pezzo.', 'Zero sbagliato: tutte le misure sbagliate.'],
    ['Hai tolto chiave e guanti, messo occhiali e riparo, poi hai fatto le passate.', 'Ogni passata resta entro metà diametro, altrimenti la fresa si spezza.', 'Guanti e chiave vicino alla fresa sono fra le prime cause di infortunio.'],
    ['Hai fermato la macchina, misurato e dato un giudizio.', 'Conta stare nei limiti, non avere il numero esatto.', 'Controlla anche la posizione: le altre misure possono essere giuste lo stesso.']] },
  'misura-perno': { vedi: 'Un perno sul banco, calibro e micrometro. Accanto c’è il disegno con le quote da controllare.', capire: 'Quale strumento usare per ogni quota e come capire se una misura è dentro i limiti.', serve: 'Prima di montare o consegnare un pezzo bisogna misurarlo. Un errore qui passa a tutti quelli che lo usano dopo.', passi: [
    ['Hai trovato sul disegno le quote da controllare.', 'Ogni quota ha un minimo e un massimo ammessi, scritti accanto o nella tolleranza generale.', 'Se leggi male il segno di uno scostamento, giudichi con limiti sbagliati.'],
    ['Hai scelto lo strumento adatto a ogni quota.', 'Il micrometro legge il centesimo, il calibro arriva anche in fori e profondità.', 'Con uno strumento poco preciso non puoi decidere su una tolleranza stretta.'],
    ['Hai pulito le superfici e controllato lo zero.', 'Un truciolo o uno zero spostato entrano nella misura come se fossero pezzo.', 'Tutto il lotto verrebbe giudicato con lo stesso errore.'],
    ['Hai chiuso lo strumento con la frizione, senza forzare.', 'La frizione dà sempre la stessa forza. Se spingi, lo strumento si flette.', 'Forzando leggi meno del vero e rovini lo strumento.'],
    ['Hai confrontato ogni lettura con i limiti e deciso.', 'Sopra il massimo un perno si può ancora riprendere, sotto il minimo no.', 'Un pezzo sbagliato dato per buono si scopre solo al montaggio.']] },
  'boccola-sezione': { vedi: 'Una boccola, cioè un cilindro forato, e un piano trasparente. Il foro da fuori quasi non si vede.', capire: 'A che cosa serve un disegno in sezione e come si allarga un foro alla misura giusta.', serve: 'Boccole, mozzi e flange hanno le misure importanti dentro. Senza sezione non si possono leggere né lavorare.', passi: [
    ['Hai tagliato il pezzo con un piano che passa per l’asse.', 'Così il foro si vede nella sua misura vera. Fuori dall’asse sembra più stretto.', 'Un taglio nel punto sbagliato fa leggere un diametro falso.'],
    ['Hai letto le quote interne e il tratteggio.', 'Il tratteggio indica dove il piano taglia il materiale. Il foro resta bianco.', 'Scambiare vuoto e pieno porta a lavorare la parte sbagliata.'],
    ['Hai diviso per due la differenza fra i diametri.', 'L’utensile si sposta sul raggio, ma il disegno quota il diametro.', 'Senza dividere per due togli il doppio e la boccola è da buttare.', 1],
    ['Hai fatto passate piccole fino al fermo di profondità.', 'La barra che lavora nel foro è lunga e sottile: si piega facilmente.', 'Una passata troppo grande la spezza. Un fermo sbagliato sfonda la battuta.'],
    ['Hai fermato il tornio, tolto il pezzo e misurato.', 'Un foro piccolo si può riprendere, uno grande no.', 'Non misurare mai con il mandrino in moto.']] },
  'piastra-forata': { vedi: 'Una piastra appoggiata al piano e un truschino, l’attrezzo che incide linee a un’altezza precisa.', capire: 'Come si trova il centro di ogni foro partendo dai bordi giusti.', serve: 'Se i fori non sono al loro posto, le viti non entrano. La posizione si decide prima di forare.', passi: [
    ['Hai trovato i bordi da cui partono le quote.', 'Tutte le misure si prendono dallo stesso riferimento.', 'Se parti dal bordo opposto, i fori vengono specchiati.'],
    ['Hai calcolato le distanze che mancavano.', 'Alcune quote partono dal bordo, altre dal foro prima. Sommare quelle sbagliate sposta il foro.', 'Due errori piccoli in serie diventano uno grande.', 1],
    ['Hai inciso due linee per ogni centro.', 'Il centro sta dove le linee si incrociano. Una sola linea non basta.', 'Una linea sbagliata va cancellata subito, prima di confonderla con quelle buone.'],
    ['Hai bulinato i centri.', 'La piccola tacca guida la punta. Senza, la punta scivola.', 'Un colpo fuori centro sposta tutto il foro.'],
    ['Hai bloccato la piastra e forato con la punta giusta.', 'Quando la punta esce dal pezzo tende a trascinarlo con sé.', 'Una piastra tenuta con le mani gira e taglia. Va sempre bloccata.']] },
  'foro-filettato': { vedi: 'Una vite e un blocchetto tagliato a metà, per vedere che cosa succede dentro il foro.', capire: 'Che cosa dice una sigla come M8 e perché il foro va fatto più piccolo della vite.', serve: 'I filetti tengono insieme quasi tutte le macchine. Un foro sbagliato rompe il maschio o non tiene la vite.', passi: [
    ['Hai visto quanto scende la vite a ogni giro.', 'Quella misura è il passo. Dopo dieci giri la vite è scesa di dieci passi.', 'Vite e foro con passi diversi si bloccano e si rovinano.'],
    ['Hai calcolato il diametro del preforo e la profondità.', 'Il preforo è più piccolo della vite, così resta materiale per i filetti. Il foro è più profondo del filetto.', 'Foro stretto: il maschio si spezza. Foro largo: la vite non tiene.', 1],
    ['Hai forato e poi svasato l’imbocco.', 'La svasatura fa partire dritto il maschio e toglie la bava.', 'Senza svasatura il filetto parte storto.'],
    ['Hai maschiato avanti e indietro, con l’olio.', 'Tornando indietro spezzi il truciolo, che altrimenti riempie le scanalature.', 'Se continui sempre avanti, il maschio si blocca e si spezza dentro il pezzo.'],
    ['Hai provato il filetto e misurato la profondità.', 'Contano sia la filettatura sia quanto entra la vite.', 'Un filetto troppo corto si strappa quando stringi.']] },
  'accoppiamento': { vedi: 'Un pezzo con un foro e alcuni alberi. A occhio sono uguali, ma non entrano tutti allo stesso modo.', capire: 'Che cosa significa una sigla come H7/g6 e come pochi millesimi decidono se un albero scorre o resta bloccato.', serve: 'Cuscinetti, spine e ingranaggi si montano con questi accoppiamenti. Uno sbagliato gira a vuoto o si grippa.', passi: [
    ['Hai provato due alberi che sembravano uguali.', 'Uno è appena più piccolo del foro, l’altro appena più grande. L’occhio non lo vede.', 'Senza misurare, la scelta è un tentativo.'],
    ['Hai letto la sigla e trovato i limiti.', 'La lettera dice dove sta la tolleranza, il numero dice quanto è stretta.', 'Lettera maiuscola è il foro, minuscola è l’albero: scambiarle ribalta tutto.'],
    ['Hai calcolato gioco o interferenza.', 'Se l’albero più grande è più piccolo del foro c’è sempre gioco. Al contrario c’è interferenza.', 'Un segno sbagliato fa scegliere il montaggio sbagliato.', 1],
    ['Hai controllato gli alberi con la forcella.', 'Il lato passa deve scendere, il lato non passa deve fermarsi. Servono tutti e due.', 'Forzare la forcella la rovina e fa passare anche i pezzi cattivi.'],
    ['Hai montato l’albero nel modo adatto.', 'Con gioco basta la mano. Con interferenza serve la pressa.', 'Il martello segna i pezzi e li monta storti.']] },
  'superficie-finita': { vedi: 'Un alberino con una parte ruvida e una liscia, e uno strumento con una punta che ne segue i solchi.', capire: 'Che cosa vuol dire il simbolo Ra sul disegno e come si ottiene al tornio.', serve: 'Dove un pezzo scorre o fa tenuta, la superficie deve essere liscia. Dove non serve, lisciarla è tempo perso.', passi: [
    ['Hai passato il tastatore su due superfici.', 'La punta sale e scende nei solchi. Più sono profondi, più il valore Ra è alto.', 'Con il dito la differenza si sente, ma non si misura.'],
    ['Hai letto quale rugosità serve su ogni superficie.', 'Ogni simbolo vale per la superficie che tocca.', 'Un simbolo letto male fa finire la parte sbagliata.'],
    ['Hai calcolato giri e avanzamento.', 'I giri dipendono dal diametro. L’avanzamento decide la distanza fra i solchi.', 'Avanzamento doppio: solchi circa quattro volte più profondi.', 1],
    ['Hai fatto una passata leggera, senza fermarti a metà.', 'La finitura toglie poco materiale. Se ti fermi, l’utensile lascia un segno.', 'Una passata troppo grande segna la superficie e scalda il pezzo.'],
    ['Hai misurato la rugosità lungo l’asse.', 'La punta deve attraversare i solchi. Se li segue, legge un valore falso e basso.', 'Una superficie ruvida data per buona consuma in fretta le guarnizioni.']] },
  'materiale-giusto': { vedi: 'Due barre uguali per forma e misura, e una bilancia. La sigla del materiale si è persa.', capire: 'Come si riconosce un metallo dalla massa, dal magnete e dalla durezza.', serve: 'Un pezzo con le misure giuste ma il materiale sbagliato può rompersi. Il materiale si controlla prima di lavorare.', passi: [
    ['Hai pesato due barre uguali.', 'Stesso volume e massa diversa: il materiale non è lo stesso.', 'A occhio molti metalli si somigliano.'],
    ['Hai letto la sigla sul disegno.', 'La sigla dice famiglia e caratteristiche del materiale.', 'Sigle simili possono indicare materiali molto diversi.'],
    ['Hai calcolato la massa che dovrebbe avere la barra.', 'Volume per densità. Così hai un numero da confrontare con la bilancia.', 'Se scambi millimetri e centimetri, sbagli di mille volte.', 1],
    ['Hai fatto le prove in ordine: bilancia, magnete, durometro.', 'Ogni prova esclude qualche barra. La durezza separa acciai con la stessa massa.', 'Una prova sola non basta: due acciai pesano quasi uguale.'],
    ['Hai scelto la barra e l’hai controllata.', 'Hai deciso con più prove che dicono la stessa cosa.', 'In officina fa fede il certificato. Dopo il taglio, riporta sempre la sigla sull’avanzo.']] },
  'barra-taglio': { vedi: 'Un avanzo di barra e un metro. Più avanti trovi una segatrice con la morsa e il fermo di misura.', capire: 'Quanto lungo tagliare uno spezzone e quanti se ne ricavano da una barra.', serve: 'Quasi ogni pezzo nasce da un taglio. Corto non si recupera, troppo lungo è materiale e tempo buttato.', passi: [
    ['Hai misurato l’avanzo e hai visto la stessa lunghezza in unità diverse.', 'Cambia il numero, non la barra.', 'In officina si lavora in millimetri: scrivere centimetri fa sbagliare di dieci volte.'],
    ['Hai aggiunto il sovrametallo e contato i pezzi.', 'Le due facce vanno poi spianate. E ogni taglio consuma anche lo spessore della lama.', 'Senza contare la lama, l’ultimo pezzo viene corto.', 1],
    ['Hai intestato la barra.', 'La prima faccia può essere storta. Si parte da una testa dritta.', 'Misurare da una faccia storta dà uno spezzone sbagliato.'],
    ['Hai regolato il fermo, bloccato la barra e tagliato con la pressione giusta.', 'Poca pressione consuma i denti, troppa spezza la lama.', 'Una barra non bloccata gira e rompe la lama.'],
    ['Hai fermato la lama e misurato lo spezzone.', 'Un po’ lungo si riprende, corto no.', 'Lo spezzone appena tagliato scotta e ha bave taglienti: usa i guanti solo a lama ferma.']] },
  'rilievo-pezzo': { fasi: { leggi: 'Osserva il pezzo e misuralo. Il disegno ancora non c’è.', lavora: 'Con le misure prese, disegna le tre viste e scegli le quote.', controlla: 'Il disegno è finito. Confrontalo con il pezzo e decidi se va bene.' }, vedi: 'Un pezzo sul banco, senza disegno. La lettera F segna la faccia davanti.', capire: 'Come si passa da un pezzo vero al suo disegno: è il lavoro contrario di quello solito.', serve: 'Quando si rompe un pezzo e il disegno non c’è, qualcuno deve misurarlo e disegnarlo perché si possa rifare.', passi: [
    ['Hai guardato il pezzo da tutti i lati e l’hai misurato.', 'Prima gli ingombri, poi le lavorazioni. Così non ne dimentichi.', 'Una misura dimenticata si scopre quando il pezzo non è più lì.'],
    ['Hai scelto da dove si vede meglio la forma.', 'Quella vista fa capire subito il pezzo.', 'Una vista scelta male riempie il disegno di linee nascoste.'],
    ['Hai portato le misure in scala.', 'La scala cambia la lunghezza sul foglio. Le quote restano quelle vere.', 'Se scrivi la misura ridotta, il pezzo viene fatto piccolo.', 1],
    ['Hai disegnato gli spigoli in ogni vista.', 'Continua se si vede, a tratti se è coperta dal materiale.', 'Una linea mancante è una lavorazione che nessuno farà.'],
    ['Hai messo solo le quote necessarie.', 'Devono bastare per rifare il pezzo, senza ripetersi.', 'Due quote che si contraddicono fermano il lavoro.']] },
  'cono-tornio': { vedi: 'Un pezzo con la punta conica e la sua sede. Più avanti, un tornio con il carrino che si può girare.', capire: 'Come si passa dai diametri del disegno all’angolo da dare alla macchina.', serve: 'I coni centrano e bloccano i pezzi: codoli, contropunte, pulegge. Se l’angolo è sbagliato, toccano in un punto solo e si staccano.', passi: [
    ['Hai trovato i diametri e la lunghezza del cono.', 'Bastano per conoscere l’angolo. La lunghezza è solo quella della parte conica.', 'Se usi la lunghezza di tutto il pezzo, l’angolo viene troppo piccolo.'],
    ['Hai diviso per due la differenza fra i diametri e hai trovato l’inclinazione.', 'Il pezzo gira: l’utensile segue un lato solo del cono.', 'Senza dividere per due, il cono viene inclinato il doppio.', 1],
    ['Hai girato il carrino e lo hai bloccato.', 'È il carrino che guida l’utensile lungo il lato del cono.', 'Un carrino non bloccato si sposta mentre taglia.'],
    ['Hai tornito in più passate partendo dalla punta.', 'In punta c’è più materiale da togliere. Ogni passata allunga il cono.', 'Una passata troppo grossa spezza la placchetta.'],
    ['Hai misurato diametro e inclinazione.', 'Il diametro da solo non basta: può essere giusto anche con l’angolo sbagliato.', 'Un cono con l’angolo sbagliato si stacca durante il lavoro.']] },
  'esagono-divisore': { vedi: 'Un divisore con la sua manovella e un tondo stretto nel mandrino. Più avanti arriva la fresa.', capire: 'Come si fanno facce tutte uguali senza misurarle una per una.', serve: 'Teste di viti, attacchi quadri e ruote dentate nascono così: una lavorazione, una rotazione precisa, e si ripete.', passi: [
    ['Hai letto diametro, chiave e numero di facce.', 'La chiave dice quanto devono essere vicine due facce opposte.', 'Se confondi chiave e diametro, togli troppo o troppo poco.'],
    ['Hai calcolato i giri della manovella e la profondità.', 'Quaranta giri fanno un giro del pezzo. Il resto della divisione si conta con i fori.', 'Un errore piccolo si somma a ogni faccia: l’ultima finisce fuori posto.', 1],
    ['Hai sfiorato il tondo e impostato la profondità.', 'Vale per tutte le facce: si imposta una volta sola.', 'Se la cambi fra una faccia e l’altra, la chiave non entra dritta.'],
    ['Hai bloccato il divisore, fresato e girato la manovella.', 'Bloccato, il pezzo non può girare mentre la fresa spinge.', 'Un divisore libero lascia una faccia storta e può rompere la fresa.'],
    ['Hai misurato la chiave e contato le facce.', 'Si misura fra facce opposte, in più punti.', 'Anche una sola faccia sbagliata rende il pezzo inutile.']] },
  'lamiera-piegata': { vedi: 'Una striscia con delle righe disegnate sul bordo. Poi una cesoia e una pressa piegatrice.', capire: 'Perché la lamiera da tagliare è più corta della somma dei lati.', serve: 'Staffe, coperchi e canaline sono lamiere piegate. Se il taglio è sbagliato lo scopri solo dopo la piega.', passi: [
    ['Hai visto che cosa succede dentro una piega.', 'Fuori la lamiera si allunga, dentro si accorcia. In mezzo c’è la fibra neutra.', 'Con un raggio troppo piccolo la parte esterna si crepa.'],
    ['Hai letto lati, spessore e raggio interno.', 'I lati sono quotati fuori: comprendono spessore e curva.', 'Scambiare misura interna ed esterna cambia il pezzo di due spessori.'],
    ['Hai sommato i tratti dritti e la curva.', 'La curva si misura sulla fibra neutra, che non cambia lunghezza.', 'Sommando i lati esterni conti l’angolo due volte.', 1],
    ['Hai tagliato, regolato il riscontro e scelto l’angolo.', 'Il riscontro decide dove cade la piega. L’angolo tiene conto del ritorno elastico.', 'Senza contare il ritorno, l’angolo resta aperto.'],
    ['Hai piegato tenendo le mani lontane e misurato il pezzo.', 'Il punzone non si ferma sulle dita.', 'Quando il lato sale, può colpire il viso: non stare chinato sopra.']] },
  'cordone-angolo': { vedi: 'Due lamiere a T e la torcia di una saldatrice a filo. Il metallo esce dal filo e riempie l’angolo.', capire: 'Da che cosa dipende la grossezza di un cordone e come si ottiene quella del disegno.', serve: 'Telai, mensole e supporti stanno insieme grazie a cordoni come questo. Un cordone sbagliato può cedere senza avvisare.', passi: [
    ['Hai letto il simbolo: triangolo, gola e lunghezza.', 'Il simbolo dice tutto senza disegnare il cordone.', 'Se scambi gola e lato, il cordone viene troppo sottile.'],
    ['Hai scelto la riga della tabella con la lamiera più sottile.', 'È quella che si scalda e si buca per prima.', 'Troppa corrente buca la lamiera, troppo poca non la fonde.'],
    ['Hai calcolato la velocità della torcia.', 'Il metallo che esce in un minuto deve riempire il cordone.', 'Andando a occhio la gola cambia da un cordone all’altro.', 1],
    ['Hai pulito, aperto il gas, messo le protezioni e saldato.', 'Il gas tiene lontana l’aria. I bordi puliti non fanno buchi.', 'L’arco brucia gli occhi in un attimo, anche a chi passa vicino.'],
    ['Hai misurato la gola e cercato i difetti.', 'Una gola bassa si riprende. Pori e incollature no.', 'Un cordone incollato da fuori può sembrare bello, ma non tiene.']] },
  'albero-oscillante': { vedi: 'Un albero su due appoggi e un comparatore che lo tocca. Più avanti compare la pressa.', capire: 'Come si misura una piega che a occhio non si vede, e come si toglie senza rovinare l’albero.', serve: 'Un albero storto fa vibrare la macchina e consuma cuscinetti e tenute. Prima di montarlo si controlla.', passi: [
    ['Hai letto il riquadro: oscillazione, valore, riferimento A-B.', 'Il valore da solo non basta: conta rispetto a quale asse si misura.', 'Se appoggi l’albero in altri punti, misuri un’altra cosa.'],
    ['Hai misurato tre sezioni con il comparatore.', 'La piega non è uguale dappertutto: si cerca dove è più grande.', 'La lettura più alta da sola non dice niente: conta la differenza.'],
    ['Hai trovato oscillazione, eccentricità e corsa.', 'L’ago vede lo spostamento due volte. La pressa deve superare la parte elastica.', 'Se usi l’oscillazione al posto dell’eccentricità, pieghi dall’altra parte.', 1],
    ['Hai messo il punto alto in su e hai premuto.', 'La forza va nella direzione opposta alla piega.', 'Troppa corsa fa nascere una crepa. Meglio poco e due volte.'],
    ['Hai fatto di nuovo un giro in ogni sezione.', 'Solo la misura dice se l’albero è dritto.', 'Una crepa piccola non cambia la misura, ma l’albero si romperà.']] },
  'ciclo-lavoro': { vedi: 'Un perno nel tornio. Più avanti lo costruisci dalla barra, una fase alla volta.', capire: 'Perché le fasi hanno un ordine e quanto tempo costa un pezzo.', serve: 'In officina si lavora con un foglio di ciclo. Chi lo sa leggere e preparare lavora sicuro e fa preventivi veri.', passi: [
    ['Hai trovato sul disegno le lavorazioni da fare.', 'Ogni forma e ogni tolleranza chiedono una fase.', 'Una lavorazione dimenticata si scopre alla fine, quando costa di più.'],
    ['Hai messo in ordine le fasi.', 'Ogni fase ha bisogno di qualcosa che è stato fatto prima.', 'Con l’ordine sbagliato una fase cancella l’altra.'],
    ['Hai calcolato giri, passate e tempi.', 'Il tempo dipende da lunghezza, avanzamento, giri e passate.', 'Se conti una passata sola, il preventivo è sbagliato.', 1],
    ['Hai eseguito il ciclo con l’utensile giusto in ogni fase.', 'La placchetta robusta sgrossa, quella affilata finisce.', 'Senza sovrametallo per spianare, il pezzo viene corto.'],
    ['Hai misurato diametro e lunghezze.', 'Se una misura è fuori, il ciclo dice quale fase ripetere.', 'Non si passa al pezzo dopo senza avere controllato il primo.']] },
  'vite-tornio': { vedi: 'Un pezzo nel tornio e un utensile a punta. Il carro si muove insieme al mandrino.', capire: 'Perché un filetto nasce da due movimenti legati e come si arriva alla profondità giusta.', serve: 'Viti di manovra, tiranti e perni filettati si fanno al tornio quando la misura non esiste in commercio.', passi: [
    ['Hai letto la sigla: diametro e passo.', 'Il passo decide tutto: avanzamento e profondità.', 'Se scambi passo e avanzamento, la vite non entra in nessun dado.'],
    ['Hai calcolato profondità, giri e passate.', 'Il filetto è a triangolo: più è fondo, più l’utensile taglia largo.', 'Entrare tutto in una volta spezza la punta.', 1],
    ['Hai scelto avanzamento, utensile e giri.', 'La vite madre lega il carro al mandrino.', 'Con troppi giri l’utensile urta la testa prima che tu lo fermi.'],
    ['Hai filettato entrando poco alla volta.', 'Ogni passata ricade nello stesso solco.', 'Se cambi avanzamento a metà lavoro, il solco si rovina.'],
    ['Hai provato contafiletti e anelli.', 'Il «passa» controlla che entri, il «non passa» che non balli.', 'Una vite che entra troppo facile può strapparsi sotto carico.']] },
  'flangia-forata': { vedi: 'Due flange che devono combaciare. Una ha un foro spostato.', capire: 'Come si passa da «sei fori in cerchio» alle posizioni che servono alla macchina.', serve: 'Flange, coperchi e mozzi si fissano con viti in cerchio. Se un foro è fuori posto il montaggio si ferma.', passi: [
    ['Hai letto diametro della circonferenza e numero di fori.', 'Una quota sola vale per tutti i fori.', 'Se usi il diametro esterno, i fori finiscono sul bordo.'],
    ['Hai trovato l’angolo e poi X e Y.', 'La macchina non conosce gli angoli: si muove in due direzioni.', 'La calcolatrice in radianti dà numeri senza senso.', 1],
    ['Hai preso lo zero al centro.', 'Tutte le posizioni partono da lì.', 'Uno zero spostato sposta tutti i fori insieme.'],
    ['Hai forato cambiando solo i segni.', 'I fori sono simmetrici: i numeri si ripetono.', 'Un segno sbagliato manda il foro dalla parte opposta.'],
    ['Hai contato i fori e misurato le distanze.', 'Se tutte le distanze sono uguali, il cerchio è diviso bene.', 'Un foro sbagliato non si tappa: la flangia è persa.']] },
  'cnc-tornio': { vedi: 'Un tornio CNC con il pezzo già sgrossato. La punta si muove da sola, seguendo un programma.', capire: 'Come si trasforma un disegno in una lista di punti che la macchina può seguire.', serve: 'In officina la maggior parte dei pezzi in serie nasce così. Chi sa leggere un programma sa trovarne gli errori.', passi: [
    ['Hai letto diametri, lunghezze e smusso.', 'Il programma vuole coordinate, non quote qualsiasi.', 'Le quote in catena non si scrivono così come sono.'],
    ['Hai calcolato X, Z, giri e avanzamento.', 'Tutti i punti partono dallo stesso zero, sulla faccia.', 'Un segno meno dimenticato porta la punta dalla parte opposta.', 1],
    ['Hai scritto il profilo riga per riga.', 'Ogni riga dice dove arriva la punta.', 'Un G00 al posto di G01 dentro il pezzo rompe la placchetta.'],
    ['Hai fatto la prova grafica e poi il ciclo.', 'Sullo schermo un errore non costa niente.', 'Avviare senza provare può danneggiare la macchina.'],
    ['Hai misurato il pezzo.', 'Ogni misura corrisponde a una riga del programma.', 'Se il programma è sbagliato, tutti i pezzi della serie sono sbagliati.']] },
  'zero-pezzo': { vedi: 'Una piastra nella morsa di una fresatrice CNC. Il programma è lo stesso di ieri, il pezzo si è spostato.', capire: 'Perché un programma giusto può fare un foro sbagliato e come si dice alla macchina dov’è il pezzo.', serve: 'Ogni volta che si monta un pezzo si prende lo zero. È l’operazione che fa risparmiare o buttare più materiale.', passi: [
    ['Hai trovato sul disegno lo zero e le quote del foro.', 'Lo zero va dove partono le quote.', 'Se scegli un altro punto, tutte le lavorazioni si spostano.'],
    ['Hai toccato i lati e il blocchetto.', 'Il tastatore dà una posizione che la macchina sa leggere.', 'Un truciolo fra tastatore e pezzo falsa la lettura.'],
    ['Hai calcolato X, Y e Z dell’origine.', 'La macchina legge il centro della sfera e la cima del blocchetto.', 'Con le quote negative è facile sbagliare verso.', 1],
    ['Hai scritto G54 e lanciato il ciclo.', 'Il programma ora parte dal punto giusto.', 'Uno zero di Z troppo basso manda l’utensile contro il pezzo.'],
    ['Hai misurato la posizione del foro.', 'Lo spostamento del foro dice quale zero era sbagliato.', 'Il primo pezzo si misura sempre, prima di continuare la serie.']] },
  'rettifica-piana': { vedi: 'Una rettificatrice: la mola gira ferma sul posto, la tavola porta il pezzo avanti e indietro.', capire: 'Come si arriva a una misura di pochi millesimi, quando la macchina stessa si flette.', serve: 'Piani di riscontro, guide e pezzi temprati si finiscono così. L’utensile normale non basta.', passi: [
    ['Hai letto tolleranza e rugosità.', 'Cinque millesimi sono un decimo di un foglio di carta sottile.', 'Se le facce sono due, il materiale si divide.'],
    ['Hai calcolato materiale, passate e velocità della mola.', 'Si scende poco per volta, e l’ultimo centesimo si tiene da parte.', 'Una mola oltre la sua velocità può scoppiare.', 1],
    ['Hai provato la mola, acceso il magnete e aperto l’acqua.', 'Mola sana, pezzo fermo e poco calore: sono le tre condizioni.', 'Una crepa nella mola non sempre si vede: si sente.'],
    ['Hai fatto le passate e poi quelle a zero.', 'La macchina cede e poi torna: le passate a zero tolgono il resto.', 'Se ti fermi prima, il pezzo è più spesso di quanto credi.'],
    ['Hai misurato e guardato la superficie.', 'Contano i millesimi e il colore: una macchia scura è una bruciatura.', 'Un pezzo caldo sembra più spesso. Si misura freddo.']] },
  'gruppo-montato': { vedi: 'Un albero e un cuscinetto con il foro un po’ più piccolo.', capire: 'Come si monta un pezzo che da freddo non entra e come si lascia il gioco giusto.', serve: 'I pezzi lavorati bene vanno anche montati bene. Un cuscinetto montato male dura poche ore.', passi: [
    ['Hai letto il disegno d’insieme.', 'I numeri dicono quali pezzi servono e dove stanno.', 'Un pezzo dimenticato si scopre quando è tutto montato.'],
    ['Hai fatto la catena delle quote e trovato il rasamento.', 'Lo spazio che avanza dipende da tutti i pezzi in fila.', 'Senza gioco, il cuscinetto si blocca appena si scalda.', 1],
    ['Hai calcolato la temperatura e scaldato.', 'Il foro si allarga quanto basta per scivolare.', 'Sopra 110 °C il cuscinetto è da buttare.'],
    ['Hai montato i pezzi in ordine.', 'Ogni pezzo chiude la strada a quello dopo.', 'A martellate sulle sfere si rovinano le piste.'],
    ['Hai controllato gioco e rotazione.', 'Il comparatore dice se il rasamento era giusto.', 'Un gioco sbagliato si corregge subito, non quando la macchina è chiusa.']] },
  'carta-controllo': { vedi: 'Una vaschetta con i pezzi di una serie e una carta con i limiti.', capire: 'Come si capisce, da pochi pezzi, che la macchina sta per sbagliare.', serve: 'Nelle serie non si misura tutto. Chi segue la macchina deve accorgersi della tendenza prima dello scarto.', passi: [
    ['Hai letto quota e tolleranza.', 'La tolleranza giudica i pezzi, i limiti di controllo avvisano te.', 'Se aspetti il primo pezzo fuori, è già tardi.'],
    ['Hai calcolato media, campo e correzione.', 'La media dice dove lavora la macchina, il campo quanto varia.', 'Una correzione con il segno sbagliato raddoppia l’errore.', 1],
    ['Hai preso un campione ogni ora e segnato il punto.', 'Una fila di punti fa vedere la tendenza.', 'Un punto non segnato è un’ora senza controllo.'],
    ['Hai deciso se correggere o no.', 'Si interviene solo quando il punto passa il limite.', 'Ritoccare sempre fa ballare la serie.'],
    ['Hai contato i pezzi fuori e riletto la carta.', 'La carta resta: dimostra come è andata la produzione.', 'Pochi pezzi fuori obbligano a misurarli tutti.']] }
};
