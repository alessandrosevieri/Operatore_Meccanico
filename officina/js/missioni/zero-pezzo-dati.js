// DATI E TESTI DELLA MISSIONE «LO ZERO DEL PEZZO». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, tastatore: 10, blocchetto: 50, tol: .1, materiali: ['C45', 'S355JR', 'EN AW-6082', 'X5CrNi18-10'], nomi: ['Piastra base', 'Staffa', 'Supporto', 'Blocco guida'] };      // tastatore: diametro in mm. blocchetto: altezza in mm
export const VARIANTE = ['Quote del disegno', 'Dal bordo', 'Dal centro del pezzo: più difficile'];
export const SCOPO = { breve: 'Scopo: dire alla fresatrice CNC dove si trova il pezzo, poi forarlo al posto giusto.', saprai: ['distinguere lo zero della macchina da quello del pezzo;', 'usare tastatore e blocchetto;', 'calcolare l’origine G54;', 'fare conti con quote negative;', 'capire da un foro sbagliato quale zero era sbagliato.'], argomenti: 'Zero macchina, zero pezzo, G54, tastatore, blocchetto pianparallelo.', prima: 'Numeri negativi, coordinate X, Y e Z.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Il foro è dove dice il disegno: la macchina sapeva dov’era il pezzo.' }, riprendere: { t: 'Pezzo da riprendere', d: 'Il foro manca o è poco profondo: si corregge lo zero e si rilancia.' }, scarto: { t: 'Pezzo da scartare', d: 'Il foro è nel posto sbagliato. Lo zero era sbagliato.' } },
  aiuti: {
    inizio: ['Il programma è giusto, ma il pezzo si è spostato.', 'La macchina non vede il pezzo: conosce solo le sue quote.', 'Lo zero va ripreso ogni volta che si cambia posizione.'],
    leggi: ['Guarda da quale bordo partono le quote del foro.', 'Il tastatore si accende quando tocca.', 'Annota i tre numeri con il loro segno.'],
    calcola: ['Quando il tastatore tocca, il suo centro è fuori dal pezzo di un raggio.', 'Aggiungere 5 a −300 fa −295.', 'La faccia del pezzo sta sotto il blocchetto.'],
    lavora: ['Parti dalla lettura e aggiungi o togli quello che serve.', 'Controlla i tre valori prima di chiudere la porta.', 'Se lo zero di Z è troppo basso, l’utensile sbatte.'],
    controlla: ['Un foro spostato di 5 mm: manca il raggio del tastatore.', 'Nessun foro: lo zero di Z era troppo alto.', 'Un foro spostato non si può chiudere.']
  }
};
export const SCHEDE = [
  { t: 'Due zeri', d: 'Lo zero macchina è fisso e lo sceglie il costruttore. Lo zero pezzo lo scegli tu: è il punto da cui partono le quote del programma.', f: '' },
  { t: 'G54', d: 'È la casella dove si scrive la posizione dello zero pezzo, nelle quote della macchina.', f: 'G54 X… Y… Z…' },
  { t: 'Il tastatore', d: 'È una sfera montata nel mandrino. Quando tocca si accende. La macchina però legge il centro della sfera.', f: 'X₀ = lettura + r' },
  { t: 'Il blocchetto', d: 'Si appoggia sul pezzo e si abbassa l’utensile finché il blocchetto scorre a fatica. Così la punta non tocca il pezzo.', f: 'Z₀ = lettura − h' },
  { t: 'Zero al centro', d: 'Se il disegno quota dal centro, si parte dal bordo e si aggiunge mezza misura.', f: 'X₀ = lettura + r + L / 2' },
  { t: 'Prima di partire', d: 'Si prova il primo avvicinamento a velocità ridotta, con la mano vicino all’arresto. Poi si controlla la distanza sullo schermo.', f: '' },
  { t: 'Le norme', d: 'Assi e movimenti delle macchine: ISO 841. Codici del programma: ISO 6983-1.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il tastatore non ha errori propri. Tutti gli utensili hanno la stessa lunghezza. Il pezzo è già dritto nella morsa. Non sostituisce l’addestramento con il docente.', f: '' }
];
