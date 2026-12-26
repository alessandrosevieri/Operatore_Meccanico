// DATI E TESTI DELLA MISSIONE «LA LAMIERA DA PIEGARE». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, k: .4, tolL: 1, tolA: 1, punzoni: [1, 2, 3, 4, 5],                                     // k: posizione della fibra neutra, in parti dello spessore, dall'interno
  materiali: [['DC01', 2], ['S235JR', 2], ['X5CrNi18-10', 4], ['EN AW-5754', 3]],                                         // ritorno elastico in gradi. Valori tipici: dipendono da spessore, raggio e matrice
  nomi: { L: ['Squadretta', 'Staffa', 'Angolare'], U: ['Canalina', 'Supporto a U', 'Coperchio'] } };
export const VARIANTE = ['Forma', 'A L, una piega', 'A U, due pieghe: più difficile'];
export const SCOPO = { breve: 'Scopo: calcolare quanto tagliare la lamiera e piegarla alla misura giusta.', saprai: ['capire che cosa succede alla lamiera in una piega;', 'calcolare lo sviluppo;', 'regolare il riscontro;', 'tenere conto del ritorno elastico;', 'piegare con le mani al sicuro.'], argomenti: 'Piegatura, fibra neutra, sviluppo, ritorno elastico, pressa piegatrice.', prima: 'Circonferenza, somme e differenze con i decimali.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'I lati, l’angolo e il raggio sono come sul disegno.' }, riprendere: { t: 'Pezzo da riprendere', d: 'Un lato è lungo oppure l’angolo è ancora aperto: si può rifilare o ripiegare.' }, scarto: { t: 'Pezzo da scartare', d: 'Un lato è corto, il raggio è sbagliato o l’angolo è troppo chiuso. Non si torna indietro.' } },
  aiuti: {
    inizio: ['Fuori la lamiera si allunga, dentro si accorcia.', 'In mezzo c’è una linea che resta lunga uguale.', 'Guarda le righe disegnate sullo spessore.'],
    leggi: ['Le quote dei lati sono prese fuori.', 'Il raggio scritto è quello interno.', 'Lo spessore è uguale dappertutto.'],
    calcola: ['Dividi il pezzo in tratti dritti e curve.', 'La curva si misura sulla fibra neutra, non sul raggio interno.', 'Lo sviluppo è sempre più corto della somma dei lati esterni.'],
    lavora: ['Taglia la lamiera alla misura dello sviluppo.', 'Il riscontro è il lato dritto più mezza curva.', 'La lamiera si riapre un po’: piega qualche grado in più.'],
    controlla: ['Angolo maggiore di 90°: la lamiera si è riaperta, si può ripiegare.', 'Angolo minore di 90°: è troppo chiuso.', 'Un lato lungo si rifila, uno corto no.']
  }
};
export const SCHEDE = [
  { t: 'Che cosa succede in una piega', d: 'La parte esterna si allunga, quella interna si accorcia. In mezzo c’è uno strato che non cambia lunghezza: è la fibra neutra.', f: '' },
  { t: 'Sviluppo', d: 'È la lunghezza della lamiera prima di piegarla. Si sommano i tratti dritti e le curve misurate sulla fibra neutra.', f: 'L = a + b + l' },
  { t: 'La curva', d: 'A 90° è un quarto di cerchio. La fibra neutra sta un po’ più vicina all’interno: qui a 0,4 volte lo spessore.', f: 'l = π / 2 · (r + 0,4 · s)' },
  { t: 'Il riscontro', d: 'È l’arresto dietro la matrice. Decide a che distanza dal bordo cade la piega: tratto dritto più mezza curva.', f: 'q = a + l / 2' },
  { t: 'Ritorno elastico', d: 'Quando il punzone si alza, la lamiera si riapre di qualche grado. Si piega di più per avere l’angolo giusto. L’inox torna indietro più dell’acciaio dolce.', f: 'angolo in pressa = 90° − ritorno' },
  { t: 'Sicurezza alla piegatrice', d: 'Le mani restano davanti, lontane dal punzone. La lamiera si tiene con i palmi aperti, da sotto. I guanti antitaglio servono: qui non c’è niente che gira.', f: '' },
  { t: 'Le norme', d: 'Sviluppo e raggi di piega: DIN 6935 è il riferimento più usato. Sicurezza delle presse piegatrici: UNI EN 12622. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La posizione della fibra neutra e il ritorno sono fissi per ogni materiale. La matrice giusta è già montata. La forza non si calcola. Non sostituisce l’addestramento con il docente.', f: '' }
];
