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
    ['Hai messo solo le quote necessarie.', 'Devono bastare per rifare il pezzo, senza ripetersi.', 'Due quote che si contraddicono fermano il lavoro.']] }
};
