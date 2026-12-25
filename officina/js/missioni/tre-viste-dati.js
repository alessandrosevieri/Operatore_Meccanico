// DATI E TESTI DELLA MISSIONE «IL BLOCCO IN TRE VISTE». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,                                    // blocchi grezzi a disposizione
  frese: [6, 8, 10, 12, 16, 20],                   // diametri nel portautensili, mm
  passataMax: .5,                                  // profondità massima di una passata: parte del diametro (valore tipico)
  presa: 10,                                       // altezza stretta fra le ganasce, mm
  tolleranza: .1,                                  // scostamento ammesso sulle quote, mm
  materiali: ['S235JR', 'C45', 'EN AW-6082'],
  nomi: ['Blocchetto di riscontro', 'Tassello di guida', 'Appoggio', 'Cursore'],
  scale: ['1:1', '2:1', '1:2']
};
export const SCOPO = {
  breve: 'Scopo: leggere un disegno in proiezione ortogonale e fresare quel pezzo.',
  saprai: ['passare dal pezzo alle tre viste e dalle viste al pezzo;', 'seguire una lavorazione da una vista all’altra;', 'distinguere linea continua e linea a tratti;', 'usare le quote per regolare la fresatrice;', 'decidere se un pezzo è buono, da riprendere o da scartare.'],
  argomenti: 'Proiezioni ortogonali con il metodo europeo, tipi di linea, quote, scala, fresatura di cave e gradini.',
  prima: 'Millimetri, somma e sottrazione.'
};
export const VISTE = { PV: ['P.V.', 'da davanti'], PO: ['P.O.', 'dall’alto'], PL: ['P.L.', 'da sinistra'] };
export const TESTI = {
  obiettivo: 'Questo pezzo è sbagliato: non corrisponde al disegno. Trova la lavorazione fuori posto.',
  adesso: {
    gira: 'Gira il pezzo e confrontalo con il disegno. La faccia con la F è il davanti.',
    accusa: 'Tocca sul pezzo la lavorazione che nel disegno è altrove.',
    apriLeggi: 'Ora leggi bene il disegno. Premi «Leggi il disegno».',
    piani: 'Trascina il segno o tieni premuto «Apri i piani»: le tre viste vanno sul foglio.',
    lettoTutto: 'Hai letto il disegno.',
    morsa: 'Il pezzo è nel verso giusto. Tieni premuto «Stringi la morsa».',
    chiave: 'Togli la chiave dalla morsa.', sfiora: 'Premi «Sfiora il fianco»: da lì parte la misura dello spostamento.',
    guanti: 'Togli i guanti: vicino alla fresa che gira sono pericolosi.', occhiali: 'Metti gli occhiali.', riparo: 'Chiudi il riparo.',
    avvia: 'Tutto a posto. Avvia la fresa.', avanza: 'Tieni premuto «Avanza» fino in fondo.',
    ferma: 'Lavorazione finita. Ferma la fresa.', libera: 'Libera il pezzo: puoi girarlo per la prossima lavorazione.', verso: 'Il pezzo non è nel verso giusto. Liberalo e giralo.', cambia: 'Ferma la fresa: per la prossima lavorazione serve un altro utensile.',
    scegliFresa: { cava: 'Monta la fresa larga quanto la cava.', gradino: 'Monta una fresa larga almeno quanto il gradino.' },
    S: { cava: 'Sposta la fresa di S: distanza dal bordo più larghezza della cava.', gradino: 'Sposta la fresa di S: quanto è largo il gradino.' }, p: 'Abbassa la fresa: ogni passata scende al massimo di metà diametro.',
    finisci: 'Il pezzo è finito. Libera la morsa e apri Controlla.', controlla: 'Il pezzo è finito. Apri Controlla.', storto: 'Qualcosa non torna. Apri Controlla e misura il pezzo.',
    prevedi: 'Prima di misurare, di’ come è venuto.', misura: 'Tocca sul pezzo ogni lavorazione per misurarla.', giudica: 'Confronta le misure con il disegno e decidi.'
  },
  sicurezza: { chiave: ['Chiave nella morsa', 'Chiave tolta'], guanti: ['Guanti indossati', 'Guanti tolti'], occhiali: ['Occhiali da mettere', 'Occhiali messi'], riparo: ['Riparo aperto', 'Riparo chiuso'] },
  manca: { chiave: 'la chiave è ancora nella morsa', guanti: 'hai ancora i guanti', occhiali: 'mancano gli occhiali', riparo: 'il riparo è aperto' },
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: {
    buono: { t: 'Pezzo buono', d: 'Le lavorazioni sono dove le vuole il disegno.' },
    riprendere: { t: 'Pezzo da riprendere', d: 'C’è ancora materiale da togliere: si può rimettere in macchina.' },
    scarto: { t: 'Pezzo da scartare', d: 'È stato tolto materiale che doveva restare. Non si può rimettere.' }
  },
  giudizioSbagliato: {
    buono: 'Lo hai dato per buono, ma al montaggio non va.', riprendere: 'Volevi riprenderlo, ma non era il caso.', scarto: 'Lo volevi buttare, ma si poteva usare.'
  },
  aiuti: {
    inizio: ['Metti la F davanti a te e guarda la vista P.V.', 'Guarda da sinistra: nella vista P.L. il davanti del pezzo è a destra.', 'Una lavorazione specchiata ha le misure giuste, ma parte dal lato sbagliato.'],
    leggi: ['P.V. e P.O. sono allineate in verticale. P.V. e P.L. in orizzontale.', 'La vista da sinistra sta a destra. La vista dall’alto sta sotto.', 'Linea a tratti: lo spigolo c’è, ma da lì non si vede.'],
    calcola: ['Le quote sono già le misure vere: la scala non si usa nei conti.', 'Dopo lo sfioramento il filo della fresa è sul bordo del pezzo.', 'Spostando la fresa di S, il suo filo arriva a S dal bordo.'],
    lavora: ['La lavorazione va in alto, con il profilo davanti a te.', 'A sinistra va il lato da cui parte la quota.', 'Una passata non deve superare metà del diametro della fresa.'],
    controlla: ['Rimetti il pezzo come nella vista e guarda da che lato è la lavorazione.', 'Materiale in più: si riprende. Materiale in meno: si scarta.', 'Misure giuste ma lato sbagliato: è scarto lo stesso.']
  }
};
export const SCHEDE = [
  { t: 'Le tre viste', d: 'Il pezzo sta fra te e i piani. P.V. è quello che vedi da davanti, P.O. dall’alto, P.L. da sinistra. Aprendo i piani, la vista dall’alto finisce sotto e quella da sinistra finisce a destra. È il metodo europeo, o del primo diedro.', f: '' },
  { t: 'Misure in comune', d: 'P.V. e P.O. hanno la stessa larghezza. P.V. e P.L. hanno la stessa altezza. P.O. e P.L. hanno la stessa profondità.', f: '' },
  { t: 'Tipi di linea', d: 'Continua grossa: spigolo che si vede. A tratti: spigolo nascosto. Continua fine: quote e riferimenti.', f: '' },
  { t: 'Le quote', d: 'Sono in millimetri e danno sempre la misura vera del pezzo, qualunque sia la scala. Non si misura mai sul foglio.', f: '' },
  { t: 'Quote in serie e in parallelo', d: 'In serie ogni quota parte dove finisce l’altra. In parallelo partono tutte dallo stesso bordo.', f: 'serie: S = a + b     parallelo: b = e − a' },
  { t: 'Sfiorare e spostare', d: 'La fresa tocca il fianco del pezzo e si azzera. Spostandola di S, il filo che ha toccato arriva a S dal bordo.', f: 'S = a + b' },
  { t: 'Passate', d: 'Qui una passata può essere profonda al massimo metà del diametro della fresa. È un valore tipico: controlla sul manuale.', f: 'n = p / (Ø / 2), per eccesso' },
  { t: 'Buono, riprendere, scarto', d: 'Se il pezzo ha materiale in più si riprende. Se manca materiale si scarta. Conta anche il lato, non solo la misura.', f: '' },
  { t: 'Le norme', d: 'Viste e linee: serie UNI EN ISO 128 e 5456. Quote: UNI ISO 129-1. Tolleranze generali: ISO 2768. Nei disegni vecchi trovi sigle UNI diverse, ma il metodo è lo stesso.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Giri e avanzamento sono già impostati. Il grezzo è già a misura. Cave e gradini attraversano tutto il pezzo. Il fondo della cava è a spigolo vivo. Le parallele sotto il pezzo sono già giuste e la morsa ben stretta tiene sempre. Non sostituisce l’addestramento con il docente.', f: '' }
];
