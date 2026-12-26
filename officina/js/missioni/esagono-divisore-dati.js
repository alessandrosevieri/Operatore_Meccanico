// DATI E TESTI DELLA MISSIONE «L'ESAGONO CON IL DIVISORE». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, rapporto: 40, passataMax: 4, tolS: .2, materiali: ['C45', '11SMnPb37', 'S355JR'],      // rapporto: giri di manovella per un giro del pezzo. passataMax: valore tipico con fresa a candela Ø20
  barre: { 4: [[24, 18], [30, 22], [36, 30], [40, 32]], 6: [[24, 21], [30, 26], [36, 32], [40, 35]], 8: [[30, 28], [40, 37], [36, 34]] }, nomi: { 4: ['Quadro di manovra', 'Attacco quadro'], 6: ['Testa esagonale', 'Tappo filettato', 'Dado speciale'], 8: ['Pomolo a otto facce', 'Bussola ottagonale'] } };
export const VARIANTE = ['Divisione', 'Giri interi', 'Con i fori del disco: più difficile'];
export const SCOPO = { breve: 'Scopo: ricavare facce piane uguali su un tondo, usando il divisore.', saprai: ['leggere la misura di chiave su un disegno;', 'calcolare i giri della manovella;', 'usare i fori del disco per una parte di giro;', 'calcolare la profondità di ogni faccia;', 'controllare chiave e angoli.'], argomenti: 'Divisore a vite senza fine, divisione semplice, dischi forati, fresatura di poligoni.', prima: 'Frazioni, angolo giro, diametro e raggio.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Le facce sono tutte, uguali e alla distanza giusta: la chiave entra bene.' }, riprendere: { t: 'Pezzo da riprendere', d: 'Manca una faccia o c’è ancora materiale: si può continuare.' }, scarto: { t: 'Pezzo da scartare', d: 'Una faccia è nel posto sbagliato o è troppo profonda. Il materiale non si rimette.' } },
  aiuti: {
    inizio: ['Un giro di manovella non fa fare un giro al pezzo.', 'Conta quanti giri servono per un giro intero del pezzo.', 'Il rapporto è 40: quaranta giri per uno.'],
    leggi: ['La chiave è la distanza fra due facce opposte.', 'Un esagono ha sei facce uguali.', 'Il tondo di partenza è il cerchio più grande.'],
    calcola: ['Quaranta giri di manovella fanno un giro del pezzo.', 'La parte di giro si trasforma in fori del disco.', 'La profondità si toglie da una faccia sola: è metà della differenza.'],
    lavora: ['Prima sfiora il tondo, poi imposta la profondità.', 'Dopo ogni faccia gira la manovella sempre dello stesso numero di giri.', 'Blocca il divisore prima di fresare.'],
    controlla: ['Chiave troppo grande: si può scendere ancora.', 'Chiave troppo piccola: la chiave balla, il pezzo è da scartare.', 'Se un angolo è diverso dagli altri, i giri erano sbagliati.']
  }
};
export const SCHEDE = [
  { t: 'Il divisore', d: 'Dentro c’è una vite che muove una ruota con 40 denti. Un giro di manovella sposta la ruota di un dente: il pezzo fa un quarantesimo di giro, cioè 9°.', f: '' },
  { t: 'Giri per ogni divisione', d: 'Si divide il rapporto per il numero di parti.', f: 'n = 40 / N' },
  { t: 'I dischi forati', d: 'Quando i giri non sono interi si usa un cerchio di fori. La parte che avanza si moltiplica per i fori del cerchio.', f: 'f = parte di giro · fori del cerchio' },
  { t: 'Le alette', d: 'Sono due bracci sul disco. Si aprono sul numero di fori da spostare, così non si riconta ogni volta. Il foro di partenza non si conta.', f: '' },
  { t: 'Misura di chiave', d: 'È la distanza fra due facce opposte. È anche il numero scritto sulla chiave che serve.', f: 'p = (D − S) / 2' },
  { t: 'Le norme', d: 'Misure di chiave: ISO 272. Quote: UNI ISO 129-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il gioco della vite non c’è: nella realtà si gira sempre nello stesso verso per annullarlo. Giri e avanzamento della fresa sono già impostati. Non sostituisce l’addestramento con il docente.', f: '' }
];
