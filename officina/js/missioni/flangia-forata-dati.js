// DATI E TESTI DELLA MISSIONE «I FORI SULLA FLANGIA». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, tol: .1, dritti: [[3, 0], [5, 0], [6, 0], [6, 0], [8, 0]], girati: [[4, 45], [4, 30], [3, 30]], materiali: ['S235JR', 'C45', 'X5CrNi18-10', 'EN AW-6082'], nomi: ['Flangia cieca', 'Flangia di accoppiamento', 'Coperchio', 'Disco portacorona'] };      // [numero di fori, angolo del primo]
export const VARIANTE = ['Posizione dei fori', 'Primo foro sull’asse', 'Primo foro girato: più difficile'];
export const SCOPO = { breve: 'Scopo: trovare la posizione dei fori su una circonferenza e forare la flangia.', saprai: ['leggere la quota di fori disposti in cerchio;', 'dividere il giro in parti uguali;', 'passare da angolo e raggio a X e Y;', 'usare i segni nei quattro quarti;', 'controllare la distanza fra due fori.'], argomenti: 'Coordinate polari e cartesiane, seno e coseno, visualizzatore di quote, foratura.', prima: 'Angoli, calcolatrice scientifica, numeri con il segno.' };
export const TESTI = {
  giudizi: { buono: 'È buona', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Flangia buona', d: 'I fori sono tutti e alla distanza giusta: si monta sulla sua compagna.' }, riprendere: { t: 'Flangia da riprendere', d: 'Manca almeno un foro: si può ancora fare.' }, scarto: { t: 'Flangia da scartare', d: 'Un foro è nel posto sbagliato e non si può spostare.' } },
  aiuti: {
    inizio: ['Le due flange si avvitano solo se i fori combaciano.', 'Basta un foro fuori posto e una vite non entra.', 'I fori stanno tutti alla stessa distanza dal centro.'],
    leggi: ['La circonferenza dei fori è disegnata a tratto e punto.', '«6 fori» vuol dire che la quota vale per tutti.', 'Gli angoli si contano dall’asse orizzontale, verso l’alto.'],
    calcola: ['Il coseno dà lo spostamento di lato, il seno quello in alto.', 'La calcolatrice deve essere in gradi.', 'A sinistra del centro X è negativo. Sotto, Y è negativo.'],
    lavora: ['Lo zero sta nel centro della flangia.', 'Gli altri fori hanno gli stessi numeri: cambiano i segni.', 'Prima di forare guarda se la punta è sul cerchio.'],
    controlla: ['Conta i fori, poi misura fra due vicini.', 'Se una distanza è diversa, un foro è fuori posto.', 'Un foro che manca si può fare. Uno sbagliato resta.']
  }
};
export const SCHEDE = [
  { t: 'Fori in cerchio', d: 'I centri stanno su una circonferenza, disegnata a tratto e punto. La quota è il suo diametro.', f: 'R = C / 2' },
  { t: 'Dividere il giro', d: 'Fra due fori vicini c’è sempre lo stesso angolo.', f: 'α = 360 / N' },
  { t: 'Da angolo a X e Y', d: 'La macchina si muove in due direzioni. Coseno e seno trasformano l’angolo in due spostamenti.', f: 'x = R · cos α     y = R · sen α' },
  { t: 'I segni', d: 'A destra del centro X è positivo, a sinistra negativo. Sopra Y è positivo, sotto negativo.', f: '' },
  { t: 'Il controllo', d: 'Due fori vicini distano sempre uguale. La distanza si calcola e si misura con il calibro.', f: 'c = C · sen(180 / N)' },
  { t: 'Il visualizzatore', d: 'Mostra dove si trova la tavola rispetto allo zero. Lo zero si prende al centro del foro grande, con il comparatore.', f: '' },
  { t: 'Le norme', d: 'Quote di elementi ripetuti: UNI EN ISO 129-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il foro da centro e la punta si fanno in un colpo solo. La tavola arriva da sola alla posizione scelta. Non sostituisce l’addestramento con il docente.', f: '' }
];
