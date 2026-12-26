// DATI E TESTI DELLA MISSIONE «L'ALBERO CHE OSCILLA». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, tolleranze: [.05, .08, .1], troppo: 1, materiali: ['C45', '42CrMo4', '39NiCrMo3'], nomi: ['Albero di trasmissione', 'Albero di una pompa', 'Albero di un ventilatore', 'Albero porta puleggia'] };      // troppo: mm di piega in più che fanno nascere una crepa. Valore di gioco
export const VARIANTE = ['Letture del comparatore', 'Tutte sopra lo zero', 'Una sotto lo zero, con il segno: più difficile'];
export const SCOPO = { breve: 'Scopo: misurare quanto oscilla un albero e raddrizzarlo entro la tolleranza.', saprai: ['leggere la tolleranza di oscillazione e il suo riferimento;', 'usare il comparatore su tre sezioni;', 'passare dall’oscillazione all’eccentricità;', 'trovare il punto alto;', 'scegliere la corsa della pressa e ricontrollare.'], argomenti: 'Tolleranze geometriche, comparatore, oscillazione, eccentricità, ritorno elastico, raddrizzatura.', prima: 'Lettura del comparatore, numeri con il segno.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Albero dritto', d: 'In tutte le sezioni l’oscillazione è dentro la tolleranza e la superficie è sana.' }, riprendere: { t: 'Albero da riprendere', d: 'Oscilla ancora troppo, ma non è rovinato: si misura e si preme di nuovo.' }, scarto: { t: 'Albero da scartare', d: 'È nata una crepa. Un albero incrinato si rompe mentre lavora.' } },
  aiuti: {
    inizio: ['Guarda l’ago mentre l’albero gira.', 'Un albero dritto lascia l’ago fermo.', 'L’ago sale quando passa la parte sporgente.'],
    leggi: ['Il riquadro ha tre caselle: tipo di tolleranza, valore, riferimento.', 'La freccia inclinata vuol dire oscillazione.', 'Per ogni sezione serve un giro intero.'],
    calcola: ['L’oscillazione è la distanza fra lettura più alta e più bassa.', 'L’eccentricità è metà dell’oscillazione.', 'La corsa comprende una parte che torna indietro da sola.'],
    lavora: ['Premi dove l’albero è più storto.', 'Il punto alto è dove il comparatore segna di più: deve stare sopra.', 'Se non sei sicuro, premi meno: si può ripetere.'],
    controlla: ['Fai un giro intero in ogni sezione.', 'Oscillazione sopra la tolleranza e superficie sana: si riprende.', 'Una crepa non si raddrizza.']
  }
};
export const SCHEDE = [
  { t: 'Il riquadro della tolleranza', d: 'Prima casella: il tipo. Seconda: quanto è ammesso, in millimetri. Terza: rispetto a che cosa. A-B è l’asse che passa per i due appoggi.', f: '↗ | 0,05 | A-B' },
  { t: 'Oscillazione', d: 'Si gira l’albero di un giro e si guarda l’ago. Conta la differenza fra lettura più alta e più bassa.', f: 'f = M − m' },
  { t: 'Eccentricità', d: 'È la distanza fra l’asse vero e il centro della sezione. L’ago la vede due volte in un giro.', f: 'e = f / 2' },
  { t: 'Il ritorno elastico', d: 'Finché premi poco l’albero torna com’era. Oltre un certo punto resta piegato. Per raddrizzare bisogna superarlo.', f: 's = r + e' },
  { t: 'Il comparatore', d: 'Il tastatore sta perpendicolare all’albero e parte già un po’ premuto. Un giro dell’ago grande vale 1 mm, una tacca 0,01 mm.', f: '' },
  { t: 'La pressa', d: 'Mani lontane dal punzone, occhiali, riparo chiuso. L’albero appoggia su prismi e non deve poter saltare via.', f: '' },
  { t: 'Le norme', d: 'Tolleranze geometriche: UNI EN ISO 1101. Riferimenti: UNI EN ISO 5459. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La piega sullo schermo è ingrandita, altrimenti non si vede. Il ritorno elastico è già noto; in officina si prova a piccoli passi. Non sostituisce l’addestramento con il docente.', f: '' }
];
