# Operatore meccanico

Simulazioni di officina per Operatore meccanico: si parte dal disegno, si costruisce il pezzo, lo si misura.

- [Il blocco in tre viste](officina/tre-viste.html): proiezioni ortogonali, linee, quote, fresatura di cave e gradini
- [Il perno da misurare](officina/misura-perno.html): quote e scostamenti, calibro, micrometro, errori di misura, decisione sul pezzo

- [Cento lezioni guidate](lezioni.html): lo studente imposta i valori, guarda, risponde, cambia una cosa sola e conclude

## Lezioni guidate
Nove argomenti e tre livelli. `officina/tre-viste.html?lezione=41` apre subito la lezione 41. `lezioni.html?n=3.7.12` mostra solo quelle tre. La spunta compare quando i valori sono giusti. La conclusione si legge solo dopo avere scritto la propria. Le risposte restano nel browser solo finché la scheda è aperta: si stampano o si copiano.

Testi e valori sono in `officina/js/lezioni/tre-viste-lezioni.js`. Dopo una modifica: `node officina/test/lezioni.test.mjs`.

## Segnalare un problema
In ogni pagina c’è il pulsante «Segnala un problema», per studenti e docente, anche durante la verifica: non toglie punti e non ferma il lavoro. Il sito aggiunge da solo incarico, passo, valori scritti e macchina. Le cartelle sono due e la scelta è automatica:
- **Lezioni**: tutto quello che arriva fuori da una verifica
- **Compiti**: solo quello che arriva da un link di tipo «Verifica»

Non c’è un server: lo studente manda il testo al docente, che lo raccoglie e lo divide nelle due cartelle. I file delle cartelle non vanno mai messi nel repository, che è pubblico.

Codice in `officina/js/segnala.js`, controlli con `node officina/test/segnala.test.mjs`. Ogni pagina nuova deve chiamare `pulsante()`.

## Che cosa vedono gli studenti
Chi apre il sito vede tutte le lezioni, comprese quelle guidate. Una lezione nuova compare da sola quando si aggiunge a `LEZIONI` in `officina/js/accesso.js`. Chi apre un link con una scelta vede solo le lezioni scritte in quel link, anche con la data di apertura. La scelta vale per quel link: il browser non la ricorda.

Per pubblicare: *Settings → Pages → Deploy from a branch*, ramo `main`, cartella `/ (root)`. Aprire i file con un doppio clic non basta: i moduli JavaScript funzionano solo da un indirizzo web.

## Regola: la vista studente non mostra mai l’area docente
Vale per tutte le modifiche, presenti e future. Nelle pagine degli studenti non ci sono pulsanti, collegamenti o testi che portano all’area docente. I link e i QR per gli studenti (lezioni, prove, verifiche, sfide, segnalazioni) non la indicano mai. In questo file non si scrive come aprirla.

## Correggere testi e valori
Testi, aiuti, schede, frese e limiti sono in `officina/js/missioni/`: `tre-viste-dati.js` e `misura-perno-dati.js`. I pesi del punteggio sono in `officina/js/punteggio.js`. Dopo una modifica: `node officina/test/tre-viste.test.mjs` e `node officina/test/misura-perno.test.mjs`.

| File in `officina/js` | Contenuto |
|---|---|
| `missioni/` | testi e dati correggibili |
| `fisica/` | solidi, taglio della fresa, generatore degli incarichi, senza grafica |
| `disegno/` | dal solido alle viste, quote e tavola in SVG |
| `grafica/` | scene 3D |
| `base.js` | motore comune: schede, calcoli, guida, verifica, sfida |
| `accesso.js`, `programma.js` | elenco delle lezioni e divisione per anno |

## Semplificazioni dichiarate
**Il blocco in tre viste.** Giri e avanzamento sono già impostati. Il grezzo è già a misura. Cave e gradini attraversano tutto il pezzo e hanno il fondo a spigolo vivo. Le parallele sono già giuste e la morsa ben stretta tiene sempre. La profondità massima di una passata, metà del diametro, è un valore tipico: si confronta con il manuale. Le misure hanno piccoli scarti simulati, entro 0,03 mm. 

**Il perno da misurare.** Si misura in un punto solo. Il pezzo è già sbavato e a 20 °C. L’errore di chi stringe troppo (0,1 mm con il calibro, 0,03 mm con il micrometro) e quello di un truciolo sotto il contatto (0,1 e 0,04 mm) sono valori tipici.

La simulazione prepara al laboratorio, non sostituisce l’addestramento con il docente.

## Dati e privacy
Nessun server e nessun account. Sul dispositivo restano solo livello, lavori fatti, soprannome facoltativo e segnalazioni scritte. Il punteggio nel link di una sfida si può falsificare: va bene per giocare, non per i voti.

Grafica: [Three.js](https://threejs.org), licenza MIT, in `officina/js/vendor`.
