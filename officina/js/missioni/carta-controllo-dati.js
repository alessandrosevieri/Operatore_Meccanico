// DATI E TESTI DELLA MISSIONE «IL CONTROLLO DELLA SERIE». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, tol: .05, lim: .03, zona: .02, ore: 8, materiali: ['11SMnPb37', 'C45', 'S235JR'], nomi: ['Perno tornito', 'Rullino', 'Spina', 'Boccola piena'] };      // tol: scostamento ammesso. lim: limite di controllo sulla media. zona: sotto questo scostamento non si tocca niente
export const VARIANTE = ['Andamento della macchina', 'Quanto cresce ogni ora', 'Quante ore prima dello scarto: più difficile'];
export const SCOPO = { breve: 'Scopo: seguire una produzione di otto ore e correggere la macchina prima che sbagli.', saprai: ['prendere un campione e farne la media;', 'segnare un punto sulla carta di controllo;', 'distinguere un caso da una tendenza;', 'calcolare la correzione con il segno;', 'decidere quando non toccare niente.'], argomenti: 'Campione, media, campo, carta di controllo, usura dell’utensile, correttore.', prima: 'Tolleranze, medie, numeri con il segno.' };
export const TESTI = {
  giudizi: { buono: 'Serie buona', riprendere: 'Da selezionare', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Serie buona', d: 'Tutti i pezzi sono in tolleranza. La carta di controllo lo dimostra.' }, riprendere: { t: 'Serie da selezionare', d: 'Alcuni pezzi sono fuori: bisogna misurarli tutti, uno per uno.' }, scarto: { t: 'Serie da scartare', d: 'Troppi pezzi sono fuori. Selezionarli costa più che rifarli.' } },
  aiuti: {
    inizio: ['Ogni pallino è un pezzo misurato.', 'I pezzi non sono mai tutti identici.', 'Guarda se i pallini vanno da una parte.'],
    leggi: ['La quota con la tolleranza dà i due limiti del pezzo.', 'I limiti di controllo sono più stretti: avvisano prima.', 'Cinque pezzi ogni ora bastano per vedere la tendenza.'],
    calcola: ['Somma le cinque misure e dividi per cinque.', 'Il campo è la più grande meno la più piccola.', 'Pezzo grosso, correzione negativa.'],
    lavora: ['Prima misura e segna il punto, poi decidi.', 'Se il punto è fra le linee tratteggiate non toccare niente.', 'Correggi della quantità che riporta la media al centro.'],
    controlla: ['Conta i pezzi fuori tolleranza.', 'Guarda se hai corretto senza motivo.', 'Pochi pezzi fuori si possono togliere a mano.']
  }
};
export const SCHEDE = [
  { t: 'Il campione', d: 'Non si misurano tutti i pezzi. Se ne prendono cinque di seguito, a intervalli regolari.', f: '' },
  { t: 'La media', d: 'Dice dove sta lavorando la macchina. Un pezzo solo può ingannare, la media di cinque molto meno.', f: 'm = Σx / 5' },
  { t: 'Il campo', d: 'Dice quanto i pezzi sono diversi fra loro. Se cresce di colpo, qualcosa si è allentato.', f: 'R = max − min' },
  { t: 'La carta di controllo', d: 'È un grafico con un punto per ogni campione. Le linee tratteggiate sono i limiti di controllo: avvisano prima della tolleranza.', f: '' },
  { t: 'La correzione', d: 'La placchetta si consuma e i pezzi crescono. Nel correttore si scrive la differenza che manca, con il segno.', f: 'k = D − m' },
  { t: 'Quando non toccare', d: 'I punti si muovono sempre un po’. Correggere a ogni movimento fa peggiorare la serie.', f: '' },
  { t: 'Le norme', d: 'Carte di controllo: ISO 7870-1 e ISO 7870-2. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'I limiti di controllo sono già dati; in azienda si calcolano dai campioni. L’usura cresce sempre uguale. Non sostituisce l’addestramento con il docente.', f: '' }
];
