// DATI E TESTI DELLA MISSIONE «IL MATERIALE GIUSTO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // sigla, che cos'è, densità g/cm³, attratto dal magnete, durezza Brinell minima e massima, colore. Valori tipici
  materiali: [['S235JR', 'acciaio da costruzione', 7.85, 1, 100, 140, 0x8f989c], ['C45', 'acciaio al carbonio', 7.85, 1, 170, 220, 0x8b9498], ['42CrMo4', 'acciaio legato bonificato', 7.85, 1, 270, 330, 0x858e93], ['X5CrNi18-10', 'acciaio inossidabile', 7.9, 0, 150, 200, 0xaab2b5], ['GJL-250', 'ghisa grigia', 7.2, 1, 180, 230, 0x74797b], ['EN AW-6082', 'lega di alluminio', 2.7, 0, 85, 105, 0xc6ccce], ['CuZn39Pb3', 'ottone', 8.47, 0, 100, 140, 0xc9a548], ['CuSn12', 'bronzo', 8.8, 0, 80, 100, 0xa9743f]],
  tollMassa: .01, nomi: ['Perno', 'Rullo', 'Colonnina', 'Distanziale']
};
export const VARIANTE = ['Barre sul banco', 'Di famiglie diverse', 'Simili fra loro: più difficile'];
export const SCOPO = { breve: 'Scopo: leggere il materiale sul disegno e riconoscere la barra giusta.', saprai: ['leggere le sigle più comuni dei materiali;', 'calcolare volume e massa di una barra;', 'usare densità, magnete e durezza per distinguere i metalli;', 'spiegare perché due barre uguali non sono la stessa cosa.'], argomenti: 'Designazione di acciai, ghise e leghe, densità, durezza Brinell, prove di riconoscimento.', prima: 'Area del cerchio, volume, unità di misura.' };
export const TESTI = {
  giudizi: { buono: 'È il materiale giusto', scarto: 'Non è quello giusto' },
  esiti: { buono: { t: 'Materiale giusto', d: 'Massa, magnete e durezza vanno d’accordo con la sigla del disegno.' }, scarto: { t: 'Materiale sbagliato', d: 'Il pezzo avrebbe la forma giusta, ma in esercizio cede, si consuma o arrugginisce.' }, riprendere: { t: '', d: '' } },
  aiuti: {
    inizio: ['Le due barre hanno le stesse misure.', 'A parità di volume, pesa di più il materiale più denso.', 'La bilancia non mente: leggi i grammi.'],
    leggi: ['Il materiale è scritto nel cartiglio.', 'C45: acciaio con circa lo 0,45 % di carbonio.', 'EN AW indica le leghe di alluminio.'],
    calcola: ['Porta le misure in centimetri, oppure dividi i mm³ per 1000.', 'L’area usa il diametro al quadrato, diviso 4.', 'Massa: volume per densità.'],
    lavora: ['Prima la bilancia: scarta subito quello che pesa troppo o troppo poco.', 'Il magnete separa l’acciaio comune dall’inossidabile.', 'Se massa e magnete sono uguali, decide la durezza.'],
    controlla: ['Confronta le tre prove con la riga della tabella.', 'Basta una prova fuori posto per dire no.', 'Acciaio C45 e S235 pesano uguale: cambia la durezza.']
  }
};
export const SCHEDE = [
  { t: 'Le sigle degli acciai', d: 'S235: acciaio da costruzione, il numero è lo snervamento in N/mm². C45: 0,45 % di carbonio. 42CrMo4: 0,42 % di carbonio, con cromo e molibdeno. X5CrNi18-10: inossidabile, 18 % cromo e 10 % nichel.', f: '' },
  { t: 'Ghise e leghe', d: 'GJL-250: ghisa grigia, 250 N/mm² a trazione. EN AW-6082: alluminio con silicio e magnesio. CuZn39: ottone, rame e zinco. CuSn12: bronzo, rame e stagno.', f: '' },
  { t: 'Densità', d: 'Massa di un centimetro cubo. Acciaio 7,85. Ghisa 7,2. Alluminio 2,7. Ottone 8,5. Bronzo 8,8.', f: 'ρ = m / V' },
  { t: 'Volume di una barra tonda', d: 'Con le misure in millimetri il risultato è in mm³. Per avere i cm³ si divide per 1000.', f: 'V = π · d² / 4 · L' },
  { t: 'Il magnete', d: 'Attira acciaio comune e ghisa. Non attira alluminio, rame e sue leghe, e gli inossidabili come X5CrNi18-10.', f: '' },
  { t: 'Durezza Brinell', d: 'Una sfera preme sul metallo e lascia un’impronta. Impronta piccola, materiale duro. Si scrive HBW.', f: '' },
  { t: 'Le barre avanzate', d: 'Si taglia sempre dalla parte senza sigla o colore. Così il pezzo che resta si riconosce ancora.', f: '' },
  { t: 'Le norme', d: 'Designazione degli acciai: UNI EN 10027. Alluminio: UNI EN 573. Rame: UNI EN 1412. Brinell: UNI EN ISO 6506. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Densità e durezze sono valori tipici. In officina decide il certificato della barra: queste prove servono quando la sigla manca. Durometro già tarato. Non sostituisce l’addestramento con il docente.', f: '' }
];
