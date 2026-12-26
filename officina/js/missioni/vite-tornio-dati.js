// DATI E TESTI DELLA MISSIONE «LA VITE AL TORNIO». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, passata: .4, vc: 15, giri: [80, 100, 125, 160, 200, 250, 315], passi: [1, 1.5, 2, 2.5, 3, 3.5, 4], utensili: [55, 60, 80],      // passata: mm sul raggio. vc: m/min, tipica per filettare a mano al tornio parallelo
  serie: [[16, 2], [20, 2.5], [24, 3], [30, 3.5], [20, 1.5], [24, 2], [30, 2]], doppie: [[20, 1.5], [24, 1.5], [24, 2], [30, 2]], materiali: ['C45', 'S355JR', '11SMnPb37'], nomi: ['Vite di manovra', 'Tirante', 'Perno filettato', 'Vite di regolazione'] };
export const VARIANTE = ['Filetto', 'Un principio', 'Due principi: più difficile'];
export const SCOPO = { breve: 'Scopo: leggere la sigla di una vite e filettarla al tornio.', saprai: ['leggere diametro e passo dalla sigla;', 'calcolare la profondità del filetto;', 'scegliere avanzamento, utensile e giri;', 'filettare in più passate;', 'controllare con contafiletti e anelli.'], argomenti: 'Filettatura esterna, passo, principi, profondità, anelli passa e non passa.', prima: 'Sigle dei filetti, giri al minuto.' };
export const TESTI = {
  giudizi: { buono: 'È buona', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Vite buona', d: 'Il passo è giusto, l’anello «passa» si avvita e il «non passa» si ferma.' }, riprendere: { t: 'Vite da riprendere', d: 'Il filetto è ancora poco profondo: si può entrare ancora.' }, scarto: { t: 'Vite da scartare', d: 'Il profilo è sbagliato o troppo scavato. Non si può correggere.' } },
  aiuti: {
    inizio: ['Guarda il carro mentre il pezzo fa un giro.', 'Lo spostamento in un giro è il passo.', 'Mandrino e carro sono legati dalla vite madre.'],
    leggi: ['La lettera M vuol dire filetto metrico, con angolo di 60°.', 'Il primo numero è il diametro, il secondo è il passo.', 'La gola in fondo serve per far uscire l’utensile.'],
    calcola: ['La profondità dipende solo dal passo.', 'La profondità è sul raggio.', 'Le passate si arrotondano sempre per eccesso.'],
    lavora: ['Prima avanzamento, utensile e giri. Poi sfiora il pezzo.', 'Non cambiare l’avanzamento fra una passata e l’altra.', 'Entra al massimo di 0,4 mm ogni volta.'],
    controlla: ['Prima il contafiletti, poi gli anelli.', 'Se il «passa» si blocca, il filetto è poco profondo.', 'Se il «non passa» si avvita, hai tolto troppo.']
  }
};
export const SCHEDE = [
  { t: 'La sigla', d: 'M20×2,5: filetto metrico, diametro 20, passo 2,5 mm. Se il passo manca, è quello grosso della tabella.', f: 'M d × P' },
  { t: 'Passo e principi', d: 'Il passo è la distanza fra due creste vicine. Una vite a due principi ha due filetti affiancati e avanza del doppio a ogni giro.', f: 'Ph = z · P' },
  { t: 'Profondità', d: 'Per il filetto metrico esterno la profondità sul raggio è 0,613 volte il passo.', f: 'h = 0,613 · P' },
  { t: 'Giri bassi', d: 'A ogni giro il carro si sposta di tutto il passo. Con troppi giri non fai in tempo a fermarlo nella gola.', f: 'n = 1000 · v / (π · d)' },
  { t: 'L’utensile', d: 'Ha un angolo di 60° e si monta perpendicolare al pezzo con la sagoma. La punta sta all’altezza dell’asse.', f: '' },
  { t: 'Il controllo', d: 'Il contafiletti dice il passo. L’anello «passa» deve avvitarsi tutto. Il «non passa» deve fermarsi entro due giri.', f: '' },
  { t: 'Le norme', d: 'Profilo e misure: ISO 68-1 e ISO 724. Tolleranze: ISO 965-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Le passate possono essere tutte uguali; in officina le ultime sono più piccole. Il ritorno del carro è automatico. Non sostituisce l’addestramento con il docente.', f: '' }
];
