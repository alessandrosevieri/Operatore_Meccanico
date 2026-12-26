# Operatore meccanico

Simulazioni di officina per Operatore meccanico: si parte dal disegno, si costruisce il pezzo, lo si misura.

Primo anno:
- [Il blocco in tre viste](officina/tre-viste.html): proiezioni ortogonali, linee, quote, fresatura di cave e gradini
- [Il perno da misurare](officina/misura-perno.html): quote e scostamenti, calibro, micrometro, errori di misura, decisione sul pezzo
- [La boccola in sezione](officina/boccola-sezione.html): sezioni, tratteggio, quote interne, barenatura al tornio
- [La piastra da tracciare e forare](officina/piastra-forata.html): riferimenti, quote in parallelo e in catena, tracciatura, foratura
- [Il foro filettato](officina/foro-filettato.html): filettature metriche, passo, preforo, maschiatura a mano
- [L’albero e il suo foro](officina/accoppiamento.html): tolleranze ISO, gioco e interferenza, calibri passa e non passa
- [La superficie finita](officina/superficie-finita.html): rugosità Ra, velocità di taglio, avanzamento, rugosimetro
- [Il materiale giusto](officina/materiale-giusto.html): sigle dei materiali, densità, massa, magnete, durezza
- [La barra da tagliare a misura](officina/barra-taglio.html): unità di misura, sovrametallo, numero di pezzi, segatrice
- [Dal pezzo al disegno](officina/rilievo-pezzo.html): rilievo, tre viste, linee nascoste, scala, quote necessarie

Secondo anno:
- [Il cono al tornio](officina/cono-tornio.html): conicità, inclinazione del carrino, tangente, goniometro
- [L’esagono con il divisore](officina/esagono-divisore.html): misura di chiave, giri e fori del divisore, fresatura delle facce
- [La lamiera da piegare](officina/lamiera-piegata.html): sviluppo, fibra neutra, riscontro, ritorno elastico
- [Il cordone d’angolo](officina/cordone-angolo.html): simbolo di saldatura, gola e lato, velocità della torcia, difetti
- [L’albero che oscilla](officina/albero-oscillante.html): tolleranza di oscillazione, comparatore, eccentricità, raddrizzatura
- [Dal disegno al ciclo](officina/ciclo-lavoro.html): ordine delle fasi, giri, passate, tempi, lotto

Terzo anno:
- [La vite al tornio](officina/vite-tornio.html): sigla, profondità, avanzamento, due principi, anelli di controllo
- [I fori sulla flangia](officina/flangia-forata.html): fori in cerchio, seno e coseno, coordinate con il segno, visualizzatore
- [Il programma del tornio](officina/cnc-tornio.html): linguaggio ISO, G00 e G01, coordinate assolute, prova grafica
- [Lo zero del pezzo](officina/zero-pezzo.html): zero macchina e zero pezzo, G54, tastatore, blocchetto
- [La piastra rettificata](officina/rettifica-piana.html): millesimi, passate, velocità della mola, passate a zero
- [Il gruppo da montare](officina/gruppo-montato.html): disegno d’insieme, catena di quote, rasamento, montaggio a caldo
- [Il controllo della serie](officina/carta-controllo.html): campione, media, carta di controllo, correttore

- [320 lezioni guidate](lezioni.html), cento sul blocco in tre viste e dieci per ogni altra missione: lo studente imposta i valori, guarda, risponde, cambia una cosa sola e conclude

## Come è fatta ogni lezione
Vale per le missioni e per le lezioni guidate.
- **Prima di cominciare**: che cosa si vede, che cosa si vuole capire, che cosa si deve fare in quel livello, a che cosa serve, come si usano i comandi, dove si segnala un problema.
- **Che tipo di azione serve**: il riquadro in alto dice se bisogna fare, scegliere, modificare, calcolare o misurare. Ogni fase dice il suo numero e il suo scopo.
- **Comandi**: si premono una volta e vanno avanti da soli, con la percentuale. Si ripremono per fermarli. L’arresto di emergenza agisce appena si tocca.
- **Torna indietro**: riporta a prima dell’ultima scelta, anche a lavorazione avviata. Gli errori restano contati. Tornare a prima di una lavorazione toglie 3 punti dalla seconda volta, tranne in Osservazione. In verifica non si può.
- **Che cosa è successo**: alla fine spiega ogni passaggio, il perché e che cosa può andare storto.
- **La mia scheda**: si compila da sola con scelte, errori, ripensamenti e tempi. Resta nel browser dello studente, si stampa o si copia. Il nome si scrive a penna.

Testi: `officina/js/missioni/spiegazioni.js` e `officina/js/lezioni/`. Il codice è in `officina/js/percorso.js`.

## Lezioni guidate
Tre livelli, divise per missione e per argomento. `officina/tre-viste.html?lezione=41` apre subito la lezione 41. `lezioni.html?m=foro-filettato&n=3.7` mostra solo quelle due. Senza `m` il link vale per il blocco in tre viste. La spunta compare quando i valori sono giusti. La conclusione si legge solo dopo avere scritto la propria. Le risposte restano nel browser solo finché la scheda è aperta: si stampano o si copiano.

Testi e valori sono in `officina/js/lezioni/tre-viste-lezioni.js`. Dopo una modifica: `node officina/test/lezioni.test.mjs`. Per le altre missioni i testi sono in `officina/js/lezioni/<missione>-lezioni.js`, il pezzo di prova e i suoi comandi in `<missione>-banco.js`: `node officina/test/lezioni-missioni.test.mjs`.

## Il risultato della verifica torna al docente
Alla fine di una verifica lo studente scrive nome e classe e consegna. Il pannello è il modulo comune delle app di scuola, importato da `https://alessandrosevieri.github.io/consegna.js`: non si copia e non si modifica qui. Il collegamento è in `officina/js/ritorno.js`.
- Il link e il QR di una verifica dicono dove tornano i risultati, con il parametro `consegna`. Quelli di lezioni, esercitazioni e sfide no.
- Il pannello compare una volta sola, sotto il punteggio, anche se la verifica va male o si consegna prima dal menu. Non compare altrove.
- Se il link non ha la destinazione, il pannello chiede l’email del docente.
- Se il modulo non si carica, il punteggio resta visibile e si può riprovare.
- Dopo una ricarica la verifica finita resta finita. Se qualcuno la ricomincia cambiando il link, il docente legge quante volte è stata aperta.
- `consegna` e gli indirizzi email non entrano mai nelle segnalazioni.

## Segnalare un problema
In ogni pagina c’è il pulsante «Segnala un problema», per studenti e docente, anche durante la verifica: non toglie punti e non ferma il lavoro. Il sito aggiunge da solo incarico, passo, valori scritti e macchina. Le cartelle sono due e la scelta è automatica:
- **Lezioni**: tutto quello che arriva fuori da una verifica
- **Compiti**: solo quello che arriva da un link di tipo «Verifica»

Ogni segnalazione parte da sola verso un foglio Google di chi cura il sito, che ha una scheda per cartella. Se manca la rete resta sul dispositivo e riparte alla visita dopo. I doppioni vengono scartati.

Il **codice del caso** dice il punto preciso ed è uguale per tutte le segnalazioni nate lì: `FILETTO-0042-GUIDATO-LAVORA` è il foro filettato, incarico 42, calcolo guidato, fase «Lavora»; `TREVISTE-L064-P3` è la lezione guidata 64, passo 3.

L’indirizzo del foglio è nel codice: serve solo ad aggiungere righe, non a leggerle. Una segnalazione non cambia mai il sito da sola: decide chi cura il sito. Il contenuto del foglio non va mai messo nel repository, che è pubblico.

Codice in `officina/js/segnala.js`, controlli con `node officina/test/segnala.test.mjs`. Ogni pagina nuova deve chiamare `pulsante()`.

## Che cosa vedono gli studenti
Chi apre il sito vede tutte le lezioni, comprese quelle guidate. Una lezione nuova compare da sola quando si aggiunge a `LEZIONI` in `officina/js/accesso.js`. Chi apre un link con una scelta vede solo le lezioni scritte in quel link, anche con la data di apertura. La scelta vale per quel link: il browser non la ricorda.

Per pubblicare: *Settings → Pages → Deploy from a branch*, ramo `main`, cartella `/ (root)`. Aprire i file con un doppio clic non basta: i moduli JavaScript funzionano solo da un indirizzo web.

## Regola: la vista studente non mostra mai l’area docente
Vale per tutte le modifiche, presenti e future. Nelle pagine degli studenti non ci sono pulsanti, collegamenti o testi che portano all’area docente. I link e i QR per gli studenti (lezioni, prove, verifiche, sfide, segnalazioni) non la indicano mai. In questo file non si scrive come aprirla.

## Correggere testi e valori
Testi, aiuti, schede, frese e limiti sono in `officina/js/missioni/`, un file per missione: `<nome>-dati.js`. I pesi del punteggio sono in `officina/js/punteggio.js`. Dopo una modifica: `node officina/test/tre-viste.test.mjs`, `node officina/test/misura-perno.test.mjs` e `node officina/test/lavorazioni.test.mjs`, che prova le altre otto missioni.

La legenda delle lettere, sopra le formule, nasce dai testi dei dati di ogni conto. Le lettere usate solo in una formula sbagliata vanno aggiunte nel campo `leg` di quel conto. `node officina/test/legenda.test.mjs` controlla che non ne manchi nessuna.

| File in `officina/js` | Contenuto |
|---|---|
| `missioni/` | testi e dati correggibili |
| `fisica/` | solidi, taglio della fresa, generatore degli incarichi, senza grafica |
| `disegno/` | dal solido alle viste, quote e tavola in SVG |
| `grafica/` | scene 3D |
| `base.js` | motore comune: schede, calcoli, guida, verifica, sfida |
| `percorso.js` | spiegazione iniziale, storia delle scelte, ritorno indietro, ripasso, scheda |
| `kit.js` | parti comuni delle missioni dalla terza in poi: lettura del disegno, sicurezza, comandi, controllo |
| `accesso.js`, `programma.js` | elenco delle lezioni e divisione per anno |

## Semplificazioni dichiarate
**Il blocco in tre viste.** Giri e avanzamento sono già impostati. Il grezzo è già a misura. Cave e gradini attraversano tutto il pezzo e hanno il fondo a spigolo vivo. Le parallele sono già giuste e la morsa ben stretta tiene sempre. La profondità massima di una passata, metà del diametro, è un valore tipico: si confronta con il manuale. Le misure hanno piccoli scarti simulati, entro 0,03 mm. 

**Il perno da misurare.** Si misura in un punto solo. Il pezzo è già sbavato e a 20 °C. L’errore di chi stringe troppo (0,1 mm con il calibro, 0,03 mm con il micrometro) e quello di un truciolo sotto il contatto (0,1 e 0,04 mm) sono valori tipici.

**La boccola in sezione.** Durante la lavorazione il pezzo è trasparente. Giri e avanzamento sono già impostati e il foro passante c’è già. Gli scarti di misura sono simulati.

**La piastra da tracciare e forare.** La punta scelta fora in una volta. I giri sono già impostati. La tolleranza di posizione è uguale per tutti i fori.

**Il foro filettato.** Il blocchetto è mostrato tagliato a metà. Un solo maschio al posto della serie di tre. I giri senza scarico che spezzano il maschio sono un valore tipico.

**L’albero e il suo foro.** Il foro è già buono e un solo albero su quattro è giusto. Lo sforzo della pressa è indicativo. Rugosità ed errori di forma non contano.

**La superficie finita.** Il profilo è molto ingrandito. L’effetto dei giri sbagliati è un valore tipico. Una sola passata di finitura per superficie.

**Il materiale giusto.** Densità e durezze sono valori tipici. In officina decide il certificato della barra. Il durometro è già tarato.

**La barra da tagliare a misura.** La barra è mostrata più corta del vero. La velocità della lama è già impostata. La zona buona della pressione è indicativa. Il pezzetto dell’intestatura non conta nel calcolo.

**Dal pezzo al disegno.** Il contorno d’ingombro è già disegnato. I punti da unire nascono dalle misure prese. Si sceglie quali quote servono, non dove metterle.

La simulazione prepara al laboratorio, non sostituisce l’addestramento con il docente.

## Dati e privacy
Nessun account per chi usa il sito. Durante il lavoro l’unica cosa che esce dal dispositivo è una segnalazione, quando qualcuno preme «Invia»: contiene il testo scritto e il punto del lavoro, senza nome. Arriva in un foglio Google. Fa eccezione la fine di una verifica: nome, classe e risultato vanno al docente che l’ha creata, solo quando lo studente consegna. Sul dispositivo restano solo livello, lavori fatti, soprannome facoltativo e segnalazioni scritte. Il punteggio nel link di una sfida si può falsificare: va bene per giocare, non per i voti.

Grafica: [Three.js](https://threejs.org), licenza MIT, in `officina/js/vendor`.
