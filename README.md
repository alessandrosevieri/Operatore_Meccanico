# Operatore meccanico

Simulazioni di officina per Operatore meccanico: si parte dal disegno, si costruisce il pezzo, lo si misura.

- [Il blocco in tre viste](officina/tre-viste.html): proiezioni ortogonali, linee, quote, fresatura di cave e gradini

- [Cento lezioni guidate](lezioni.html): lo studente imposta i valori, guarda, risponde, cambia una cosa sola e conclude

## Lezioni guidate
Nove argomenti e tre livelli. `officina/tre-viste.html?lezione=41` apre subito la lezione 41. `lezioni.html?n=3.7.12` mostra solo quelle tre: il link si prepara dalla pagina docente. La spunta compare quando i valori sono giusti. La conclusione si legge solo dopo avere scritto la propria. Le risposte restano nel browser solo finché la scheda è aperta: si stampano o si copiano.

Testi e valori sono in `officina/js/lezioni/tre-viste-lezioni.js`. Dopo una modifica: `node officina/test/lezioni.test.mjs`.

## Segnalare un problema
In ogni pagina c’è il pulsante «Segnala un problema», per studenti e docente, anche durante la verifica: non toglie punti e non ferma il lavoro. Il sito aggiunge da solo incarico, passo, valori scritti e macchina. Le cartelle sono due e la scelta è automatica:
- **Lezioni**: tutto quello che arriva fuori da una verifica
- **Compiti**: solo quello che arriva da un link di tipo «Verifica»

Non c’è un server: lo studente manda il testo al docente, che lo incolla in `docente.html`, sezione «Segnalazioni». Lì si vedono i risultati attesi, si segna l’esito e si scarica `segnalazioni-lezioni.json` o `segnalazioni-compiti.json`. Questi file non vanno mai messi nel repository, che è pubblico.

Codice in `officina/js/segnala.js`, controlli con `node officina/test/segnala.test.mjs`. Ogni pagina nuova deve chiamare `pulsante()`.

## Decidere che cosa vedono gli studenti
Tutto dalla pagina `docente.html`: si accendono le lezioni e si manda il link o il QR. La scelta è scritta nel link, quindi non serve toccare GitHub. Chi apre il sito senza link vede l’elenco di `lezioni-visibili.json`, di solito vuoto.

Per pubblicare: *Settings → Pages → Deploy from a branch*, ramo `main`, cartella `/ (root)`. Aprire i file con un doppio clic non basta: i moduli JavaScript funzionano solo da un indirizzo web.

## Regola: l’area docente non si vede dalle pagine degli studenti
Da mantenere in ogni modifica. La pagina studenti e le missioni non hanno pulsanti o collegamenti verso `docente.html`. I link e i QR per gli studenti (lezioni, prove, verifiche, sfide) non contengono mai `docente`. Il parametro `?docente` apre una missione al docente solo per quella visita: il browser non lo ricorda.

## Correggere testi e valori
Testi, aiuti, schede, frese e limiti sono in `officina/js/missioni/tre-viste-dati.js`. I pesi del punteggio sono in `officina/js/punteggio.js`. Dopo una modifica: `node officina/test/tre-viste.test.mjs`.

| File in `officina/js` | Contenuto |
|---|---|
| `missioni/` | testi e dati correggibili |
| `fisica/` | solidi, taglio della fresa, generatore degli incarichi, senza grafica |
| `disegno/` | dal solido alle viste, quote e tavola in SVG |
| `grafica/` | scene 3D |
| `base.js` | motore comune: schede, calcoli, guida, verifica, sfida |
| `accesso.js`, `programma.js` | elenco delle lezioni e divisione per anno |

## Semplificazioni dichiarate
Giri e avanzamento sono già impostati. Il grezzo è già a misura. Cave e gradini attraversano tutto il pezzo e hanno il fondo a spigolo vivo. Le parallele sono già giuste e la morsa ben stretta tiene sempre. La profondità massima di una passata, metà del diametro, è un valore tipico: si confronta con il manuale. Le misure hanno piccoli scarti simulati, entro 0,03 mm. La simulazione prepara al laboratorio, non sostituisce l’addestramento con il docente.

## Dati e privacy
Nessun server e nessun account. Sul dispositivo restano solo livello, lavori fatti, soprannome facoltativo e segnalazioni scritte. Il punteggio nel link di una sfida si può falsificare: va bene per giocare, non per i voti.

Grafica: [Three.js](https://threejs.org), licenza MIT, in `officina/js/vendor`.
