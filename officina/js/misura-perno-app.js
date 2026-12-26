// Missione «Il perno da misurare»: leggere le quote, calcolare i limiti, misurare, decidere.
import { missione, $, num, Su, avvisa, foglio, sbaglio } from './base.js';
import { DATI as D, TESTI, SCHEDE, SCOPO, PARTI, STRUMENTI } from './missioni/misura-perno-dati.js';
import * as F from './fisica/misura-perno.js';
import { leggi as numero, cerca } from './conti.js';
import { perno, vicina, ORDINE, VISTA } from './disegno/perno.js';
import { calibro, micrometro } from './disegno/scale.js';
import { THREE } from './grafica/utili.js';
import { BancoMisura, K, BANCO, ASSE } from './grafica/officina-misura.js';
const A = TESTI.adesso, V = (x, y, z = 0) => new THREE.Vector3(x, y, z), CAL = ['grandi', 'piccoli', 'asta'], it = x => String(x).replace('.', ',').replace('-', '−'), piccolo = () => $('.scena').clientWidth < 640;
let O, P = null, tav = null, fuoco = -1;
const vuoto = () => ({ k: '', str: '', x: 0, th: 0, tocca: false, forza: 0, scatti: 0, oltre: 0, zero: false, lente: 0, scr: '', msg: '', passo: '' });
const pezzo = C => { const k = [C.inc.numero, C.inc.livello, C.inc.due, C.S.grezzi].join(); if (P?.k !== k) P = { k, v: C.inc.vero || F.pezzo(C.inc, C.S.grezzi) }; return P.v; };
const sporco = (C, k) => C.S.scheda !== 'inizio' && pezzo(C).sporco.includes(k) && !C.S.puliti[k], vero = C => ({ ...pezzo(C), sporco: C.inc.cer.filter(k => sporco(C, k)) });
const sopra = C => piccolo() && attivi(C) && !!C.S.m.str && C.S.m.tocca && (C.S.scheda === 'lavora' || C.S.primo == null) && !C.S.dis;      // sui telefoni la lente sta sulla scena mentre si legge
const attivi = C => C.S.scheda === 'inizio' || C.S.scheda === 'lavora', col = C => C.S.m.str === 'mic' ? D.micrometro : C.inc.ris;
// ---------- Contatto e lettura
const tocco = C => C.S.m.zero ? 0 : F.contatto(vero(C), C.S.m.k, C.S.m.str, C.S.m.th), verso = m => m.str === 'piccoli' || m.str === 'asta' ? 1 : -1;
function segna(C) { const m = C.S.m, mic = m.str === 'mic', x = m.x + (mic ? C.inc.zero : 0) + (m.forza ? verso(m) * (mic ? D.forzaMicrometro : D.forzaCalibro) : 0); return m.tocca ? F.arrotonda(x, col(C)) : x; }
function muovi(C, d, friz) {                                         // d > 0: verso il contatto, in mm
  const m = C.S.m, s = verso(m); if (!m.str) return; if (d < 0) { const era = m.tocca; m.tocca = false; m.forza = m.scatti = m.oltre = 0; m.x = s < 0 ? Math.min(m.str === 'mic' ? 25 : 70, m.x - d) : Math.max(m.str === 'asta' ? 0 : Math.max(3.4, tocco(C) - 2.8), m.x + d); if (era) C.corpo(); aggiorna(C); return; }
  const c = tocco(C), g = s * (c - m.x); if (!m.tocca && d < g) { m.x += s * d; aggiorna(C); return; }
  m.x = c; if (!m.tocca) { m.tocca = true; m.oltre = 0; Su.tocco(.5); C.corpo(); } else if (!friz && !m.forza) { m.oltre += d; if (m.oltre > (m.str === 'mic' ? .25 : 2.2)) { m.forza = 1; Su.no(); if (!C.S.ver && !C.lib()) avvisa(A.forzato); C.corpo(); } } aggiorna(C);
}
function raddrizza(C, d) { const m = C.S.m; m.th = Math.max(-6, Math.min(6, m.th + d)); const c = tocco(C); if (m.tocca || verso(m) * (c - m.x) < 0) { m.x = c; m.tocca = true; } Su.scatto(); C.salva(); C.corpo(); aggiorna(C); }
function prendi(C, str) {
  const S = C.S, m = S.m, k = m.k; if (!F.compatibile(k, str)) { colpa(C, 'nonva' + str); Su.no(); avvisa(TESTI.nonVa[str][k], 5000); C.salva(); C.disegna(); return; }
  const c = F.contatto(vero(C), k, str, 0), th = str === 'grandi' || str === 'piccoli' ? pezzo(C).storto[k] : 0; S.m = { ...vuoto(), k, str, th }; S.m.x = str === 'mic' ? Math.min(25, c + 3) : str === 'asta' ? 2 : str === 'piccoli' ? tocco(C) - 2.8 : c + 14; Su.stacco(); C.vista('strumento'); C.salva(); scena(C); C.disegna();
}
function colpa(C, che) { const S = C.S, v = S.pen.visti; if (S.esp) { v['uso' + che] = 1; return 0; } if (S.ver || v['uso' + che]) { S.cattive++; return 3; } v['uso' + che] = 1; return 0; }
const difetti = C => { const m = C.S.m, o = []; if (C.S.scheda === 'inizio') return m.forza ? ['forza'] : []; if (sporco(C, m.k)) o.push('sporco'); if (m.forza) o.push('forza'); if (m.th) o.push('storto'); if (m.str === 'mic' && !m.forza && m.scatti < D.scatti) o.push('scatti'); if (m.str !== 'mic' && m.k === C.inc.cer[0]) o.push('calibro'); if (m.str === 'mic' && C.inc.zero && !C.S.zero) o.push('zero'); return o; };
function scritto(C, t) {                                             // la misura scritta dallo studente
  const S = C.S, m = S.m, x = numero(t.replace('−', '-')); m.scr = t; const no = (msg, chi) => { const q = chi ? sbaglio(S, 'linea', chi) : 0; m.msg = msg + (q ? ` <b>−${q}</b>` : ''); Su.no(); C.salva(); C.corpo(); };
  if (Number.isNaN(x)) return no(TESTI.lettura.vuoto); if (m.passo === 'corr') { if (Math.abs(x - F.c2(segna(C) - C.inc.zero)) > 1e-6) return no(TESTI.lettura.corretta, 'corr'); return registra(C, x); }
  if (!m.tocca) return no(TESTI.errori.aria); const v = segna(C), e = F.lettura(x, v, m.str, col(C)); if (e !== 'ok') return no(TESTI.lettura[e], S.scheda === 'inizio' ? '' : 'let' + m.str + (m.zero ? 'z' : ''));
  if (S.scheda === 'inizio') { if (m.forza) return no(TESTI.errori.forza); S.primo = x; m.msg = ''; Su.ok(); C.salva(); C.disegna(); return; }
  if (m.zero) { S.zero = true; S.zeroL = x; S.m = { ...vuoto(), k: m.k }; prendi(C, 'mic'); avvisa('Zero letto. Ora misura il pezzo.'); return; }
  const G = difetti(C); if (G.length && !S.ver) { const q = colpa(C, G[0]); return no(TESTI.errori[G[0]] + (q ? ` <b>−${q}</b>` : '')); } if (G.length) { m.dif = G; }
  m.letta = x; m.msg = ''; if (m.str === 'mic' && C.inc.zero) { m.passo = 'corr'; m.scr = ''; Su.ok(); C.salva(); C.corpo(); return; } registra(C, x);
}
function registra(C, x) { const S = C.S, m = S.m; S.mis[m.k] = { v: x, str: m.str, dif: m.dif || [] }; if (m.dif) S.cattive++; Su.ok(); const poi = C.inc.cer.find(k => !S.mis[k]); avvisa(poi ? 'Misura registrata.' : 'Tre misure registrate.', 2200); if (poi) S.m = { ...vuoto(), k: poi }; else S.m = { ...vuoto(), k: m.k }; C.salva(); scena(C); C.vista(vista(C)); C.disegna(); }
function pulisci(C) { const k = C.S.m.k; if (!sporco(C, k)) { avvisa('È già pulito.', 1600); return; } C.S.puliti[k] = 1; const m = C.S.m; if (m.tocca) { m.tocca = false; m.scatti = m.forza = 0; m.x -= verso(m) * .3; } Su.gratta?.(.3); C.salva(); scena(C); C.disegna(); }
// ---------- Disegno
const daTrovare = C => C.inc.cer.findIndex((_, i) => !C.S.let.q[i]), letto = C => daTrovare(C) < 0 && !!C.S.let.gen, TT = (C, k) => F.scritta(F.quota(C.inc, k));
function tocca(C, k) { const i = daTrovare(C); if (i < 0 || !k) return; const g = C.inc.cer[i]; if (k === g) { C.S.let.q[i] = 1; fuoco = -1; Su.ok(); avvisa(`Giusto: ${PARTI[k][0]}.`, 2200); } else { const m = sbaglio(C.S, 'linea', 'q' + i); Su.no(); avvisa(`Questa è ${PARTI[k][0]}.`.replace('è il', 'è il') + ` Cerca la superficie verde.${m ? ` −${m}` : ''}`); } C.salva(); scena(C); C.disegna(); }
function riga(C, j) { if (j === C.inc.gen) { C.S.let.gen = 1; Su.ok(); } else { const m = sbaglio(C.S, 'linea', 'gen'); Su.no(); avvisa(`La riga si sceglie con la misura nominale: qui è ${it(C.inc.v[C.inc.cer[2]])}.${m ? ` −${m}` : ''}`); } C.salva(); C.disegna(); }
function opzioni(C) { const S = C.S, s = S.scheda, i = daTrovare(C), o = {}; if (s === 'leggi') { o.fatte = C.inc.cer.filter((_, n) => S.let.q[n]); if (i >= 0) { o.attive = true; o.fuoco = ORDINE[fuoco]; } else if (!S.let.gen) o.accese = [C.inc.cer[2]]; } if (s === 'calcola' && C.contoAttivo()) { const p = C.contoAttivo(); if (!C.lib()) o.accese = [p.k]; if (C.chiedeDato()) { o.scelte = true; o.prese = C.preseDato(); } } if (s === 'lavora' && !C.lib()) o.accese = [S.m.k]; return o; }
function disegnoScena(C) { const d = $('#disegno'), S = C.S, qui = ['calcola', 'lavora', 'controlla'].includes(S.scheda), pc = piccolo(), si = qui && (!pc || S.scheda === 'calcola' || S.dis); d.hidden = !si; d.classList.toggle('pieno', !!(si && pc)); if (si) d.innerHTML = perno(C.inc, opzioni(C)).svg; }
// ---------- Scena
function chiave(C) { const s = C.S.scheda; return s === 'leggi' ? (daTrovare(C) >= 0 ? C.inc.cer[daTrovare(C)] : C.S.let.gen ? '' : C.inc.cer[2]) : s === 'inizio' ? 'D' : s === 'calcola' ? C.contoAttivo()?.k || '' : s === 'lavora' ? C.S.m.k : ''; }
function scena(C) { if (O.firma !== C.inc.numero + C.inc.livello) { O.firma = C.inc.numero + C.inc.livello; O.costruisci(C.inc); } const k = chiave(C); O.accendi(k, F.interna(k)); O.truciolo(C.S.scheda === 'lavora' && sporco(C, k) ? k : ''); aggiorna(C); }
function aggiorna(C) { const m = C.S.m; O.strumento(attivi(C) ? m.str : '', m.k, Math.max(0, m.x), m.th, m.zero); const l = $('#lente'); if (l && m.str) l.innerHTML = lente(C); C.sc?.sporca(); }
const lente = C => { const m = C.S.m; return m.str === 'mic' ? micrometro(segna(C)) : calibro(segna(C), C.inc.ris, m.lente, C.oss() && !C.S.ver && m.tocca); };
const vista = C => attivi(C) && C.S.m.str ? 'strumento' : 'insieme';
function lenteVai(C, d) { const N = Math.round(1 / C.inc.ris), m = C.S.m; m.lente = Math.max(0, Math.min(N, m.lente + d)); C.salva(); aggiorna(C); }
// ---------- Pannello
const modulo = (C, et) => { const m = C.S.m; return `<form class="conto" data-lett="1"><label for="i_let">${et}</label><input id="i_let" inputmode="${m.zero ? 'text' : 'decimal'}" autocomplete="off" value="${String(m.scr || '').replace(/"/g, '')}"><span>mm</span><button>OK</button></form>${m.msg ? `<div class="resp" role="alert">${m.msg}</div>` : ''}`; };
const lentina = C => C.S.m.str === 'mic' ? '' : `<div class="lentina" role="group" aria-label="Sposta la lente">${[[-5, '⇤'], [-1, '←'], [1, '→'], [5, '⇥']].map(([d, t]) => `<button data-lente="${C.inc.ris === .02 && Math.abs(d) > 1 ? d * 2 : d}" aria-label="Lente ${d < 0 ? 'indietro' : 'avanti'} di ${Math.abs(C.inc.ris === .02 && Math.abs(d) > 1 ? d * 2 : d)}">${t}</button>`).join('')}</div>`;
const leva = (k, t, n = 'premi una volta') => `<button data-tieni="${k}">${t}<small>${n}</small></button>`, NOME = { grandi: 'Chiudi', piccoli: 'Allarga', asta: 'Spingi l’asta' };
const leve = m => m.str === 'mic' ? `<div class="leve tre">${leva('verso', 'Tamburo', 'veloce')}${leva('friz', 'Frizione', 'fine')}${leva('via', 'Apri', 'indietro')}</div>` : `<div class="leve due">${leva('verso', NOME[m.str])}${leva('via', 'Allenta', 'indietro')}</div>`;
const strumento = C => { const m = C.S.m; return `${sopra(C) ? '' : `<div id="lente">${lente(C)}</div>`}${lentina(C)}${leve(m)}`; };
const limiti = (C, k) => { const q = F.quota(C.inc, k); return [F.c2(q.nom + q.ei), F.c2(q.nom + q.es)]; }, z2 = x => num(x, 2);
function giudica(C, g) { const S = C.S, e = F.esito(C.inc, pezzo(C)), ok = g === e; S.giud = g; S.esito = e; if (!ok) sbaglio(S, 'giudizio'); C.fine(ok, ok ? e : 'scarto'); S.scheda = 'capisci'; scena(C); C.vista('insieme'); C.salva(); C.disegna(); $('#corpo').scrollTop = 0; }
const PRIMA = c => ({ ...vuoto(), k: 'D', str: 'grandi', x: c + 12 });
const M = {
  id: 'misura-perno', DATI: D, TESTI, SCHEDE, SCOPO, F, passi: F.passi, gettoni: F.gettoni, dato: () => '', dueTesto: 'micrometro fuori zero', vaiLavora: 'Vai a misurare', migliora: 'Migliora: stesso disegno, micrometro fuori zero', sfidaTesto: 'Stesso disegno, stesso pezzo.',
  nomi: { punti: ['Quote trovate e strumenti letti', 'Calcoli', 'Uso degli strumenti', 'Decisione giusta'], ko: 'La decisione non è giusta: contano solo lettura e calcoli.', toglie: (R, d, ver) => [['Quota o lettura sbagliata' + d, R.linea], ['Risultato sbagliato' + d, R.conto], ['Formula sbagliata' + d, R.formula], ['Aiuto' + (ver ? '' : ', dal secondo'), R.aiuto], ['Strumento sbagliato o usato male' + d, R.piazzamento], ['Decisione sbagliata', R.giudizio], ['Un altro pezzo del lotto', R.grezzo]], righe: S => [['Pezzi usati', S.grezzi + ' su ' + S.max], ['Quote e letture sbagliate', S.pen.linea], ['Strumenti sbagliati o usati male', S.cattive]] },
  schede: [['leggi', 'Leggi'], ['calcola', 'Calcola'], ['lavora', 'Misura'], ['controlla', 'Decidi']],
  nuovo: (inc, S) => ({ scheda: S.ver ? 'leggi' : 'inizio', let: { q: {}, gen: 0 }, m: PRIMA((inc.vero || F.pezzo(inc, 1)).D), mis: {}, puliti: {}, cattive: 0, zero: false, zeroL: null, primo: null, dis: false }),
  prepara() { fuoco = -1; P = null; O.firma = ''; }, riprendi(S) { S.m.oltre = 0; },
  letto, lettura: C => (Object.keys(C.S.let.q).length + (C.S.let.gen ? 1 : 0) + Object.keys(C.S.mis).length) / 7, extra: C => C.S.cattive,
  contesto(C, o) { const S = C.S, m = S.m; if (o.calcoli) for (const [n, k] of C.inc.cer.entries()) if (S.mis[k]) o.calcoli.push(['m' + 'ABC'[n], it(S.mis[k].v) + ' mm, ' + STRUMENTI[S.mis[k].str][0].toLowerCase(), Math.abs(S.mis[k].v - pezzo(C)[k]) < .021 ? 1 : 0]); if (m?.str) o.macchina = `${STRUMENTI[m.str].join(' ')}, quota ${m.k}, ${m.tocca ? 'a contatto' : 'aperto'}, segna ${it(F.c2(segna(C)))}, scritto ${String(m.scr || '-').slice(0, 12)}${m.th ? ', storto ' + m.th + '°' : ''}`; },
  crea(s) { O = new BancoMisura(s); },
  viste: C => { const cx = () => O?.x0 !== undefined ? O.x0 + C.inc.v.L / 2 * K : 0, st = (da, a, l, h) => ({ da: a.map((x, i) => x + da[i]), a, largo: l, alto: h }); return {
    insieme: () => st([.75, .75, 1.35], [cx() + .02, ASSE - .03, 0], .74, .5),
    strumento() { const m = C.S?.m, k = m?.k || 'D', x = O?.i ? O.posto(k) : 0, pc = piccolo(); if (!m?.str) return this.insieme(); return m.str === 'mic' ? st(k === 'd1' && !m.zero ? [.95, 1.15, .45] : [1.35, .42, .5], [x, ASSE + .05 + (m.zero ? .2 : 0), -.1], .78, .4) : m.str === 'asta' ? st([.35, .5, 1.4], [x + (pc ? .22 : .16), ASSE - .02, 0], .8, .46) : m.str === 'piccoli' ? st([.95, .85, .3], [x + .08, ASSE, -.06], .62, .4) : k === 'b' ? st([.35, .4, 1.4], [x + .12, ASSE + .1, 0], .72, .46) : st([1.35, .4, .45], [x, ASSE + .1, -.1], .74, .48); },
    alto() { const k = C.S?.m?.k || 'D', x = O?.i ? O.posto(k) : 0; return st([.001, 1.6, .012], [x, ASSE, k === 'b' ? 0 : -.08], .8, .6); } }; },
  vista, scena, guarda(C, v) { if (v === 'disegno') { C.S.dis = !C.S.dis; C.disegna(); } else C.vista(v); },
  entra(C, id) { const S = C.S; S.dis = false; if (id === 'lavora' && (S.m.k === 'D' && !C.inc.cer.includes('D') || S.primaMisura !== 1)) { S.primaMisura = 1; S.m = { ...vuoto(), k: C.inc.cer.find(k => !S.mis[k]) || C.inc.cer[0] }; } },
  corpi: {
    inizio(C) { const S = C.S; if (S.primo != null) return `<div class="resp bene">Ø del collare: ${it(S.primo)} mm</div><p class="dice">Hai la misura. Ma il pezzo va bene? Lo dice il disegno.</p><button class="primario" data-scheda="leggi">Leggi il disegno</button>`; return `${strumento(C)}${modulo(C, 'Misura')}<button class="secondario" data-scheda="leggi">Vai al disegno</button>`; },
    leggi(C) {
      const i = daTrovare(C), S = C.S; tav = perno(C.inc, opzioni(C)); const dis = `<div class="carta">${tav.svg.replace('<svg ', `<svg ${i >= 0 ? 'tabindex="0" ' : ''}`)}</div>`, zo = '<button class="secondario" data-ingrandisci="1">Ingrandisci il disegno</button>'; if (i >= 0) return `${S.ver ? `<p class="dice">Quota ${i + 1} di 3. Tocca sul disegno la quota della superficie verde.</p>` : ''}${dis}${zo}`;
      if (!S.let.gen) return `<p class="dice">${TT(C, C.inc.cer[2])} non ha tolleranza scritta. Nel cartiglio c’è <b>ISO 2768-m</b>.</p><div class="gen">${D.generali.map(([a, b, t], j) => `<button data-gen="${j}">${a === .5 ? 'da 0,5' : 'oltre ' + a} a ${b}<b>±${it(t)}</b></button>`).join('')}</div>${dis}${zo}`;
      return `<div class="resp bene">${A.lettoTutto}</div>${dis}<button class="primario" data-scheda="${C.oss() ? 'lavora' : 'calcola'}">${C.oss() ? 'Vai a misurare' : 'Calcola i limiti'}</button>${zo}`;
    },
    calcola: C => C.calcoli(),
    lavora(C) {
      const S = C.S, m = S.m, fatta = S.mis[m.k], corto = piccolo() && m.str; let h = corto ? `<div class="riga corta"><span><b>${TT(C, m.k)}</b> ${STRUMENTI[m.str].join(', ').toLowerCase()}</span><button class="picc" data-mk="${m.k}">Cambia</button></div>` : `<div class="quali" role="group" aria-label="Quota da misurare">${C.inc.cer.map(k => `<button data-mk="${k}" aria-pressed="${m.k === k}" class="${S.mis[k] ? 'f' : ''}"><b>${TT(C, k)}</b>${PARTI[k][1].replace(/^Ø /, '')}</button>`).join('')}</div>`;
      if (fatta && !m.str) h += `<div class="resp bene">Registrata: ${it(fatta.v)} mm</div>`; if (!corto) h += `<div class="str" role="group" aria-label="Strumento">${Object.entries(STRUMENTI).map(([k, [a, b]]) => `<button data-str="${k}" aria-pressed="${m.str === k}"><b>${a}</b>${b}</button>`).join('')}</div>`;
      if (m.str) { h += strumento(C); if (m.str === 'grandi' || m.str === 'piccoli') h += `<div class="riga"><span><b>Raddrizza</b>${C.lib() || S.ver ? '' : `<small>${m.th ? 'è storto' : 'è dritto'}</small>`}</span><div class="passo"><button data-gradi="-1" aria-label="Gira in un verso">↺</button><button data-gradi="1" aria-label="Gira nell’altro verso">↻</button></div></div>`; h += modulo(C, m.passo === 'corr' ? 'Misura corretta' : m.zero ? 'Segna a vuoto' : 'Misura'); if (m.passo === 'corr') h += `<p class="tenue">Lettura ${it(m.letta)}${S.zeroL == null ? '' : `, zero ${it(S.zeroL)}`}</p>`; }
      h += `<div class="due"><button class="secondario" data-az="pulisci">Pulisci il pezzo</button><button class="secondario" data-az="zero">Controlla lo zero</button></div>`; if (C.inc.cer.every(k => S.mis[k])) h += '<button class="primario" data-scheda="controlla">Decidi</button>'; return h;
    },
    controlla(C) {
      const S = C.S, man = C.inc.cer.filter(k => !S.mis[k]); if (man.length) return `<p class="dice">Mancano ${man.length === 1 ? 'una misura' : man.length + ' misure'}: ${man.map(k => TT(C, k)).join(', ')}.</p><button class="primario" data-scheda="lavora">Vai a misurare</button>`;
      return `<table class="limiti"><tr><th>Quota</th><th class="n">min</th><th class="n">max</th><th class="n">misura</th></tr>${C.inc.cer.map((k, n) => { const [a, b] = limiti(C, k), q = F.quota(C.inc, k), si = n < 2 ? C.oss() || C.fatto('AB'[n] + 'max') && C.fatto('AB'[n] + 'min') : 0; return `<tr><td><b>${TT(C, k)}</b><small>${PARTI[k][1]}</small></td>${si ? `<td class="n">${z2(a)}</td><td class="n">${z2(b)}</td>` : n === 2 ? `<td class="n" colspan="2">±${it(q.es)}</td>` : '<td class="n" colspan="2">da calcolare</td>'}<td class="n"><b>${z2(S.mis[k].v)}</b></td></tr>`; }).join('')}</table><div class="tit" style="margin-top:12px">Che cosa fai di questo pezzo?</div><div class="prev tre">${Object.entries(TESTI.giudizi).map(([k, t]) => `<button data-giud="${k}">${t}</button>`).join('')}</div>`;
    },
    capisci(C) {
      const S = C.S, e = S.esito, E = TESTI.esiti[e], ok = S.giud === e, vedi = !S.ver || S.chiusa, p = pezzo(C); let h = `<h2 class="esito ${ok ? 'v' : 'r'}">${ok ? 'Decisione giusta' : 'Decisione sbagliata'}</h2><p>${ok ? `${E.t}. ${E.d}` : TESTI.sbagliato[S.giud][e]}</p>`;
      if (vedi) { h += `<table class="limiti"><tr><th>Quota</th><th class="n">limiti</th><th class="n">misura tua</th><th class="n">vera</th></tr>${C.inc.cer.map(k => { const [a, b] = limiti(C, k), q = S.mis[k], d = F.dove(C.inc, k, p[k]); return `<tr><td><b>${TT(C, k)}</b><small>${PARTI[k][1]}</small></td><td class="n">${z2(a)}<br>${z2(b)}</td><td class="n ${Math.abs(q.v - p[k]) > .021 ? 'r' : ''}">${z2(q.v)}</td><td class="n ${d === 'ok' ? 'v' : 'r'}">${z2(p[k])}</td></tr>`; }).join('')}</table>`; const fuori = C.inc.cer.find(k => F.dove(C.inc, k, p[k]) !== 'ok'); if (fuori) h += `<p class="tenue">Fuori limite: ${PARTI[fuori][0]}, ${F.dove(C.inc, fuori, p[fuori]) === 'piu' ? 'troppo grande' : 'troppo piccol' + (['b', 'h'].includes(fuori) ? 'a' : 'o')}.</p>`; const dif = C.inc.cer.flatMap(k => S.mis[k].dif.map(x => `${TT(C, k)}: ${TESTI.errori[x]}`)); if (dif.length) h += `<div class="resp">${dif.join('<br>')}</div>`; }
      h += C.finale(); if (S.esp) return h + '<p class="tenue">Per un’altra prova premi «Rimetti com’era».</p>'; if (S.chiusa || ok) return h; return h + (S.grezzi < S.max ? `<button class="primario" data-az="altroPezzo">Prendi un altro pezzo del lotto</button><p class="tenue">Pezzi rimasti: ${S.max - S.grezzi}.</p>` : '<p>I pezzi sono finiti.</p><button class="primario" data-az="daccapo">Ricomincia l’incarico</button>');
    }
  },
  dopo(C) { const s = C.S.scheda, pc = piccolo(), b = (v, si) => { const e = $(`[data-vista=${v}]`); if (e) e.hidden = !si; }; b('strumento', attivi(C) && !!C.S.m.str); b('alto', attivi(C) && !!C.S.m.str); b('disegno', pc && ['lavora', 'controlla'].includes(s)); $('[data-vista=disegno]').setAttribute('aria-pressed', !!C.S.dis); disegnoScena(C); $('.scena #lente')?.remove(); if (sopra(C)) { const l = document.createElement('div'); l.id = 'lente'; l.className = 'sopra'; l.innerHTML = lente(C); $('.scena').insertBefore(l, $('#avviso')); } },
  prossimo(C) {
    const S = C.S, m = S.m, s = S.scheda, tab = (x, t) => [t, [`[role=tab][data-scheda=${x}]`, `#corpo [data-scheda=${x}]`]], inp = '[data-lett] button', chiudi = () => m.str === 'mic' && Math.abs(m.x - tocco(C)) < 1 ? [A.frizione, ['[data-tieni=friz]']] : [A.verso[m.str], ['[data-tieni=verso]', '[data-presa=manico]']];
    if (s === 'capisci') return null; if (s === 'inizio') return S.primo != null ? [A.apriLeggi, ['#corpo [data-scheda=leggi]']] : m.forza ? [A.forzato, ['[data-tieni=via]']] : m.tocca ? [A.leggiPrimo, [inp]] : [A.chiudiPrimo, ['[data-tieni=verso]', '[data-presa=manico]']];
    if (s === 'leggi') { const i = daTrovare(C); return i >= 0 ? [C.lib() ? `Quota ${i + 1} di 3: tocca la quota della superficie verde.` : `È verde ${PARTI[C.inc.cer[i]][0]}: tocca la sua quota sul disegno.`, ['#corpo .carta']] : !S.let.gen ? [A.generale, ['[data-gen]']] : [A.lettoTutto + (C.oss() ? ' Vai a misurare.' : ' Ora calcola i limiti.'), ['#corpo [data-scheda]']]; }
    if (s === 'calcola') { if (!C.mancanti()) return tab('lavora', 'Hai i limiti. Vai a misurare.'); if (C.lib()) return ['Calcola misura massima e minima di ogni quota con gli scostamenti.', []]; const p = C.contoAttivo(), st = S.calc[p.id] || {}; if (C.fatto(p.id)) return ['Conto giusto. Premi «Prossimo conto».', ['[data-az=avanti]']]; if (!p.formule[st.f]?.ok) return ['Scegli la formula giusta.', ['[data-form]']]; const l = p.slot.find(x => !st.posti?.[x[0]]); return l ? [`Cerca ${cerca(p, S.posto || l[0])}. Tocca il valore sul disegno o qui sotto.`, ['#disegno', '[data-dato]']] : ['Fai il conto e scrivi il risultato.', ['.conto button']]; }
    if (s === 'controlla') return C.inc.cer.every(k => S.mis[k]) ? (C.mancanti() ? tab('calcola', 'Mancano dei limiti: finisci i conti.') : [A.giudica, ['[data-giud]']]) : tab('lavora', 'Prima misura tutte e tre le quote.');
    if (!letto(C)) return tab('leggi', 'Prima trova le quote sul disegno.'); if (C.mancanti()) return tab('calcola', 'Prima calcola i limiti.'); const manca = C.inc.cer.find(k => !S.mis[k]); if (!manca) return tab('controlla', A.decidi); if (S.mis[m.k] && !m.str) return [`Manca ${PARTI[manca][0]}: sceglila.`, [`[data-mk=${manca}]`]];
    if (C.lib()) return [m.str ? 'Accosta senza forzare, leggi e scrivi la misura.' : `Misura ${PARTI[m.k][0]}: scegli lo strumento.`, []]; if (sporco(C, m.k)) return [A.pulisci, ['[data-az=pulisci]', '[data-presa=sporco]']]; if (!m.str) return [A.strumento, C.oss() ? [`[data-str=${F.giusto(C.inc, m.k)}]`] : ['[data-str]']];
    if (m.passo === 'corr') return [A.corretta, [inp]]; if (m.str === 'mic' && C.inc.zero && !S.zero && !m.zero) return [A.zero, ['[data-az=zero]']]; if (m.forza) return [A.forzato, ['[data-tieni=via]']]; if (!m.tocca) return chiudi(); if (m.str === 'mic' && m.scatti < D.scatti) return [A.frizione, ['[data-tieni=friz]']]; if (m.th) return [A.storto[m.str], C.oss() ? [`[data-gradi="${m.th > 0 ? -1 : 1}"]`] : ['[data-gradi]']];
    return [m.zero ? A.zeroLeggi : A.leggi[m.str === 'mic' ? 'mic' : 'cal'], [inp]];
  },
  prese: [
    { id: 'manico', sim: '↔', nome: 'Muovi il corsoio', aria: 'Muovi lo strumento: trascina, oppure usa le frecce', vis: C => !sopra(C) && attivi(C) && !!C.S.m.str && (C.S.scheda === 'lavora' || C.S.primo == null), pos: C => O.manico(C.S.m.str), testo: C => C.S.m.str === 'mic' ? 'Gira la frizione' : C.S.m.str === 'asta' ? 'Muovi l’asta' : 'Muovi il corsoio', muovi: (C, dx) => { const m = C.S.m, mic = m.str === 'mic', d = (m.str === 'piccoli' ? dx : -dx) * (mic ? .04 : .12); if (mic && d > 0) friziona(C, d, d / .3); else muovi(C, d); }, tasti: Object.fromEntries([['ArrowLeft', 1], ['ArrowDown', 1], ['ArrowRight', -1], ['ArrowUp', -1]].map(([k, v]) => [k, C => { const m = C.S.m, d = v * (m.str === 'piccoli' ? -1 : 1), g = Math.abs(tocco(C) - m.x), p = m.tocca && d > 0 ? .5 : g > 3 ? 1.5 : .2; if (m.str === 'mic' && d > 0) friziona(C, p, .4); else muovi(C, d * p); }])), spiega: 'Trascina di lato e fermati appena tocca.' },
    { id: 'sporco', sim: '✕', nome: 'Togli il truciolo', vis: C => C.S.scheda === 'lavora' && sporco(C, C.S.m.k) && !C.S.ver && !C.lib(), pos: () => O.truc.position.clone(), tocca: pulisci }
  ],
  dosa: ['verso', 'friz', 'via'], traguardo: (C, k) => k === 'verso' ? !!C.S.m.tocca : k === 'friz' ? C.S.m.scatti >= D.scatti : false,
  tieni: {
    verso(C, dt) { const m = C.S.m, g = Math.abs(tocco(C) - m.x), mic = m.str === 'mic'; muovi(C, dt * (m.tocca ? (mic ? 1 : 2.5) : mic ? (g > 1 ? 4 : 1) : g > 2 ? 14 : 2.5)); },
    friz: (C, dt) => friziona(C, dt * (Math.abs(tocco(C) - C.S.m.x) > 1 ? 1.6 : .8), dt / .3),
    via(C, dt) { const m = C.S.m; muovi(C, -dt * (m.str === 'mic' ? 2.5 : m.tocca ? 4 : 9)); }
  },
  lascia(C) { C.S.m.oltre = 0; C.corpo(); }, battito: () => false,
  etichette(C, et) { const S = C.S; if (S.scheda === 'lavora' && S.m.k && !S.m.str) et(V(O.posto(S.m.k), ASSE + C.inc.v.D / 2 * K + .07, 0), TT(C, S.m.k)); },
  sottoViste: () => true,
  azioni: {
    pulisci, zero(C) { const S = C.S, m = S.m; if (m.zero) return; if (m.str !== 'mic') { avvisa(m.str ? 'A becchi chiusi questo calibro segna zero.' : 'Prima prendi lo strumento.'); return; } S.m = { ...vuoto(), k: m.k, str: 'mic', x: 2.5, zero: true }; C.vista('strumento'); C.salva(); scena(C); C.disegna(); },
    altroPezzo(C) { const S = C.S; S.grezzi++; Object.assign(S, { mis: {}, puliti: {}, giud: null, esito: null, ultimo: null, m: { ...vuoto(), k: C.inc.cer[0] } }); C.vai('lavora'); }
  },
  clic(C, d) {
    const S = C.S; if (d.mk) { S.m = { ...vuoto(), k: d.mk }; Su.scatto(); C.salva(); scena(C); C.vista('insieme'); C.disegna(); } else if (d.str) prendi(C, d.str); else if (d.gradi) raddrizza(C, +d.gradi); else if (d.lente) lenteVai(C, +d.lente); else if (d.gen) riga(C, +d.gen); else if (d.giud) { if (C.mancanti() && !S.ver) { avvisa('Prima finisci i calcoli dei limiti.'); return; } giudica(C, d.giud); } else if (d.ingrandisci) foglio(perno(C.inc, { fatte: opzioni(C).fatte }).svg, true);
  },
  ascolta(C) {
    const pt = (e, svg) => { const m = svg.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f, m.a]; }, corpo = $('#corpo');
    corpo.addEventListener('click', e => { const svg = e.target.closest('.carta .tav'); if (!svg || C.S.scheda !== 'leggi' || daTrovare(C) < 0) return; const [x, y, k] = pt(e, svg); tocca(C, vicina(tav, x, y, 20 * k)); });
    corpo.addEventListener('keydown', e => { if (!e.target.matches?.('.tav') || C.S.scheda !== 'leggi' || daTrovare(C) < 0) return; const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], n = ORDINE.length; if (d) { e.preventDefault(); fuoco = ((fuoco < 0 ? (d > 0 ? -1 : 0) : fuoco) + d + n) % n; C.corpo(); $('#corpo .tav')?.focus({ preventScroll: true }); } else if ((e.key === 'Enter' || e.key === ' ') && fuoco >= 0) { e.preventDefault(); tocca(C, ORDINE[fuoco]); $('#corpo .tav')?.focus({ preventScroll: true }); } });
    document.addEventListener('submit', e => { if (!e.target.matches('[data-lett]')) return; e.preventDefault(); scritto(C, $('#i_let').value); if (C.S.m.msg) $('#i_let')?.focus({ preventScroll: true }); });
    const muoviLente = e => { const svg = $('#lente svg.scala:not(.mic)'); if (!svg) return; const [x] = pt(e, svg), px = +svg.dataset.px, m = C.S.m, N = Math.round(1 / C.inc.ris); m.lente = Math.max(0, Math.min(N, Math.round((x - svg.dataset.zero) / px / svg.dataset.nonio))); aggiorna(C); }; let tr = null;
    document.addEventListener('pointerdown', e => { const svg = e.target.closest?.('#lente svg.scala:not(.mic)'); if (!svg) return; e.preventDefault(); const [x, y] = pt(e, svg); if (y < 72) { tr = { su: 1 }; muoviLente(e); } else tr = { x, l: C.S.m.lente }; });
    addEventListener('pointermove', e => { if (!tr) return; const svg = $('#lente svg.scala'); if (!svg) { tr = null; return; } if (tr.su) { muoviLente(e); return; } const [x] = pt(e, svg), N = Math.round(1 / C.inc.ris), S = N === 20 ? 60 : 84, l = Math.max(0, Math.min(N, Math.round(tr.l - (x - tr.x) / S / svg.dataset.nonio))); if (l !== C.S.m.lente) { C.S.m.lente = l; aggiorna(C); } }); for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { if (tr) { tr = null; C.salva(); } });
    const sceglie = e => { const g = e.target.closest?.('[data-dato]'); if (g && C.chiedeDato()) C.scegliDato(g.dataset.dato); }; $('#disegno').addEventListener('click', sceglie); $('#disegno').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sceglie(e); } });
    addEventListener('resize', () => C.S && C.disegna());
  }
};
if (new URLSearchParams(location.search).has('lezione')) await (await import('./lezioni/banco.js')).installa(M, perno);
missione(M);
function friziona(C, d, sc) {                                        // la frizione slitta: non può stringere troppo
  const m = C.S.m; if (m.str !== 'mic') return; if (!m.tocca) { muovi(C, d, true); m.sc = 0; return; } if (m.forza || m.scatti >= D.scatti) return; m.sc = (m.sc || 0) + sc; if (m.sc >= 1) { m.sc = 0; m.scatti++; Su.scatto(); if (m.scatti >= D.scatti) { avvisa('Tre scatti: puoi leggere.', 1800); C.salva(); C.corpo(); } }
}
void VISTA; void BANCO; void CAL;
