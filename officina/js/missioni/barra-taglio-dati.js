// DATI E TESTI DELLA MISSIONE «LA BARRA DA TAGLIARE A MISURA». Si può correggere senza toccare il resto.
export const DATI = { grezziMax: 3, sovra: [1, 1.5, 2], lama: [1.5, 2, 2.5], tolL: [1, 0], pollice: 25.4, zona: [.35, .75], rottura: 1, materiali: ['S235JR', 'C45', '11SMnPb37'], nomi: ['Spezzone per perno', 'Spezzone per rullo', 'Spezzone per boccola'] };      // zona: pressione giusta della lama, 1 = si rompe
export const VARIANTE = ['Lunghezza della barra', 'In metri', 'In pollici: più difficile'];
export const SCOPO = { breve: 'Scopo: preparare gli spezzoni per il tornio, della lunghezza giusta e senza sprechi.', saprai: ['passare da metri, centimetri e pollici ai millimetri;', 'aggiungere il sovrametallo alla quota del disegno;', 'calcolare quanti pezzi escono da una barra;', 'tagliare alla segatrice in sicurezza;', 'controllare la lunghezza con il metro.'], argomenti: 'Unità di misura, equivalenze, sovrametallo, taglio della barra, segatrice a nastro.', prima: 'Le quattro operazioni con i decimali.' };
export const TESTI = {
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Spezzone buono', d: 'La lunghezza è giusta: al tornio resta il sovrametallo per finire le due facce.' }, riprendere: { t: 'Spezzone da riprendere', d: 'È troppo lungo, oppure ha una faccia grezza: si può ritagliare.' }, scarto: { t: 'Spezzone da scartare', d: 'È troppo corto: al tornio non basta per arrivare alla quota.' } },
  aiuti: {
    inizio: ['Lo zero del metro va sul bordo della barra.', 'Sul metro i numeri sono centimetri: ogni tacca piccola è un millimetro.', '1 centimetro sono 10 millimetri.'],
    leggi: ['La quota del disegno è quella del pezzo finito.', 'Lo spezzone deve essere più lungo.', 'Il numero dei pezzi è scritto nel cartiglio.'],
    calcola: ['Il sovrametallo va su tutte e due le facce.', 'Anche la lama consuma materiale a ogni taglio.', 'Prima porta tutto in millimetri, poi dividi.'],
    lavora: ['Prima si intesta: la barra arriva con la testa storta.', 'Il fermo si regola sulla lunghezza di taglio, non sulla quota finita.', 'Pressione costante: se sale troppo, la lama si spezza.'],
    controlla: ['Si misura da faccia a faccia, con il metro dritto.', 'Troppo lungo si ritaglia, troppo corto si butta.', 'Confronta con la lunghezza di taglio, non con la quota finita.']
  }
};
export const SCHEDE = [
  { t: 'Le unità', d: 'Sul disegno sono sempre millimetri. Le barre si vendono a metri. Il metro a nastro ha i numeri in centimetri.', f: '1 m = 100 cm = 1000 mm' },
  { t: 'Il pollice', d: 'Si usa ancora per tubi e materiale importato.', f: '1″ = 25,4 mm' },
  { t: 'Il sovrametallo', d: 'È il materiale in più che si toglie dopo, per avere facce pulite e dritte.', f: 'lt = l + 2 · s' },
  { t: 'Quanti pezzi', d: 'Ogni taglio consuma anche lo spessore della lama. Il risultato si arrotonda per difetto: un pezzo a metà non serve.', f: 'n = L / (lt + k), per difetto' },
  { t: 'Intestare', d: 'Il primo taglio serve solo a rendere dritta la testa della barra. Poi si misura da lì.', f: '' },
  { t: 'Sicurezza alla segatrice', d: 'Barra bloccata, carter chiuso, occhiali, niente guanti vicino alla lama. Lo spezzone si prende a lama ferma: è caldo e ha le bave.', f: '' },
  { t: 'Le norme', d: 'Unità di misura: Sistema Internazionale, ISO 80000. Tolleranze generali: ISO 2768. Sicurezza delle segatrici: UNI EN ISO 16093. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La barra è mostrata più corta del vero. Velocità della lama già impostata. La zona verde della pressione è indicativa. Il pezzetto dell’intestatura non conta nel calcolo. Non sostituisce l’addestramento con il docente.', f: '' }
];
