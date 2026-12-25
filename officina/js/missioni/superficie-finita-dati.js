// DATI E TESTI DELLA MISSIONE «LA SUPERFICIE FINITA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, passataMax: 1, tolD: [0, -.1], sovra: 2,                                          // sovrametallo sul diametro, mm
  giri: [250, 355, 500, 710, 1000, 1400, 2000], avanzamenti: [.05, .08, .1, .16, .2, .25, .32, .4],
  materiali: [['C45', 120], ['S235JR', 140], ['EN AW-6082', 200]],                                // velocità di taglio in m/min: valori tipici per finitura con inserto in metallo duro
  raggi: [.4, .8, 1.2], ra: [.8, 1.6, 3.2], nomi: ['Alberino', 'Perno lucido', 'Rullo']
};
export const VARIANTE = ['Superfici da finire', 'Una', 'Due con rugosità diversa: più difficile'];
export const SCOPO = { breve: 'Scopo: leggere la rugosità sul disegno e ottenerla al tornio.', saprai: ['leggere il simbolo di rugosità;', 'capire che cosa misura Ra;', 'calcolare giri e avanzamento;', 'usare il rugosimetro nella direzione giusta;', 'decidere se una superficie va ripassata.'], argomenti: 'Rugosità Ra, simboli grafici, velocità di taglio, avanzamento, raggio di punta, rugosimetro.', prima: 'Diametri, formule con la calcolatrice.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Superficie buona', d: 'Diametro e rugosità sono come li vuole il disegno.' }, riprendere: { t: 'Pezzo da riprendere', d: 'C’è ancora sovrametallo: si può dare un’altra passata.' }, scarto: { t: 'Pezzo da scartare', d: 'Il diametro è già al minimo: un’altra passata lo porta fuori misura.' } },
  aiuti: {
    inizio: ['Il tastatore sale e scende seguendo i solchi.', 'Solchi alti e larghi: superficie più ruvida.', 'La superficie finita ha un profilo quasi piatto.'],
    leggi: ['Il simbolo è un segno a V con il numero accanto.', 'Il numero dopo Ra è in micrometri.', 'Il simbolo vicino al cartiglio vale per tutte le altre superfici.'],
    calcola: ['Il diametro si usa in millimetri, la velocità in metri al minuto.', 'Avanzamento più grande, solchi più alti.', 'Raggio di punta più grande, solchi più bassi.'],
    lavora: ['Fra i giri disponibili scegli il più vicino a quello calcolato.', 'Fra gli avanzamenti scegli il più grande che non supera quello calcolato.', 'Lo spostamento è sul raggio: 1 mm toglie 2 mm di diametro.'],
    controlla: ['Si misura attraverso i solchi, quindi lungo l’asse.', 'Ra più bassa di quella chiesta va bene.', 'Se è ruvido ma c’è sovrametallo, si ripassa.']
  }
};
export const SCHEDE = [
  { t: 'Che cos’è Ra', d: 'È la distanza media del profilo dalla linea media, in micrometri. Più è bassa, più la superficie è liscia.', f: '1 µm = 0,001 mm' },
  { t: 'Il simbolo', d: 'Il segno a V con il trattino orizzontale chiuso indica asportazione di materiale. Accanto si scrive il parametro con il valore massimo.', f: 'Ra 1,6' },
  { t: 'Rugosità generale', d: 'Il simbolo vicino al cartiglio vale per tutte le superfici senza simbolo proprio.', f: '' },
  { t: 'Giri', d: 'Dipendono dalla velocità di taglio e dal diametro. Diametro più piccolo, più giri.', f: 'n = 1000 · Vc / (π · D)' },
  { t: 'Avanzamento e rugosità', d: 'La punta lascia un solco a ogni giro. Questa formula è teorica: vibrazioni e usura peggiorano il risultato.', f: 'Ra = 1000 · f² / (32 · r)     f = √(32 · r · Ra / 1000)' },
  { t: 'Valori tipici', d: 'Ra 6,3: sgrossatura. Ra 3,2: lavorazione media. Ra 1,6: finitura. Ra 0,8: finitura fine. Sono indicazioni.', f: '' },
  { t: 'Il rugosimetro', d: 'Una punta sottile scorre sulla superficie. Deve attraversare i solchi: al tornio, quindi, lungo l’asse. Pezzo fermo e pulito.', f: '' },
  { t: 'Giri sbagliati', d: 'Troppo pochi: il truciolo si attacca al tagliente e strappa. Troppi: l’inserto si consuma. In tutti e due i casi la superficie peggiora.', f: '' },
  { t: 'Le norme', d: 'Indicazione sul disegno: UNI EN ISO 1302 e, più recente, ISO 21920. Parametri: ISO 4287, sostituita da ISO 21920-2. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il profilo è disegnato molto ingrandito. L’effetto dei giri sbagliati è un valore tipico. Una sola passata di finitura per superficie. Non sostituisce l’addestramento con il docente.', f: '' }
];
