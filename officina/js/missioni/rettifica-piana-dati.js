// DATI E TESTI DELLA MISSIONE «LA PIASTRA RETTIFICATA». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, tol: .005, incremento: .02, finitura: .01, limite: .03, resa: .6, max: 35, materiali: ['C45 temprato', '100Cr6', '42CrMo4 bonificato', 'X210Cr12'], nomi: ['Piastra di riscontro', 'Spessore calibrato', 'Piastra guida', 'Tassello'] };      // incremento e finitura in mm. limite: oltre questa discesa la mola si danneggia. resa: parte tolta a ogni passata, valore di gioco. max: m/s scritti sulla mola
export const VARIANTE = ['Facce da rettificare', 'Una faccia', 'Tutte e due: più difficile'];
export const SCOPO = { breve: 'Scopo: portare una piastra allo spessore giusto, un centesimo alla volta.', saprai: ['leggere una tolleranza di pochi millesimi;', 'dividere il materiale in passate;', 'controllare la velocità della mola;', 'usare le passate a zero;', 'capire che cosa fa il calore.'], argomenti: 'Rettifica in piano, incremento, passate a zero, piano magnetico, refrigerante, velocità periferica.', prima: 'Micrometro, millesimi, velocità di taglio.' };
export const TESTI = {
  giudizi: { buono: 'È buona', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Piastra buona', d: 'Lo spessore è nei limiti e la superficie è sana.' }, riprendere: { t: 'Piastra da riprendere', d: 'È ancora un po’ spessa: si rimette sul piano magnetico.' }, scarto: { t: 'Piastra da scartare', d: 'È troppo sottile o bruciata. Non si recupera.' } },
  aiuti: {
    inizio: ['La mola preme e la macchina cede un pochino.', 'La stessa passata, ripetuta, toglie ancora.', 'Quando non fa più scintille ha finito.'],
    leggi: ['La tolleranza è di 5 millesimi in più o in meno.', 'Il simbolo con la spunta dice quanto deve essere liscia.', 'Guarda quante facce hanno il simbolo.'],
    calcola: ['Un centesimo è 0,01 mm.', 'Tieni da parte l’ultimo centesimo per finire.', 'La velocità della mola si misura in metri al secondo.'],
    lavora: ['Prima di accendere: mola provata, magnete, riparo, occhiali.', 'Apri il refrigerante prima di toccare il pezzo.', 'Alla fine passa due volte senza scendere.'],
    controlla: ['Il pezzo si misura freddo.', 'Macchie scure vuol dire bruciature.', 'Se manca qualche millesimo si può riprendere.']
  }
};
export const SCHEDE = [
  { t: 'La rettifica', d: 'Una mola gira veloce e toglie pochi centesimi. Serve per pezzi duri, misure strette e superfici lisce.', f: '' },
  { t: 'Le passate', d: 'Si scende di 1 o 2 centesimi per volta. L’ultimo centesimo si toglie da solo.', f: 'i = (z − u) / a' },
  { t: 'Le passate a zero', d: 'Mola e macchina cedono sotto la spinta. Ripassando senza scendere si toglie quello che è rimasto, finché le scintille finiscono.', f: '' },
  { t: 'La velocità della mola', d: 'Sull’etichetta c’è la velocità massima. Superarla può far scoppiare la mola.', f: 'v = π · D · n / 60000' },
  { t: 'La prova del suono', d: 'Prima di montarla si batte piano la mola con un manico di legno. Un suono limpido vuol dire sana, un suono sordo vuol dire crepa.', f: '' },
  { t: 'Il piano magnetico', d: 'Tiene il pezzo di acciaio senza staffe. Prima di avviare si prova a spingere il pezzo con la mano: non deve muoversi.', f: '' },
  { t: 'Le norme', d: 'Rugosità sul disegno: UNI EN ISO 21920-1. Sicurezza delle mole: UNI EN 12413. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La mola è già ravvivata e il suo consumo non si conta. Lo spostamento di lato è automatico. Non sostituisce l’addestramento con il docente.', f: '' }
];
