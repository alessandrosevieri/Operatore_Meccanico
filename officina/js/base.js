// Base comune delle missioni in cui si costruisce un pezzo: schede, calcoli, «Adesso», aiuti, punteggio, verifica, sfida, ripresa.
// Ogni missione passa un oggetto M con i suoi dati, la sua fisica, la sua scena e i suoi gesti.
import { consenti } from './accesso.js';
import { Palco } from './grafica/palco.js';
import { controlla } from './conti.js';
import { nuove, sbaglio, persi, indice, elenco, regole, esitoVerifica } from './punteggio.js';
import { S as Su, suono, sveglia, motore } from './suono.js';
import { decodifica, linkSfida, pulisci } from './sfida.js';
import { $, esc, num, memoria, dito, avvisa, foglio } from './comune.js';
export { $, esc, num, dito, avvisa, foglio, Su, motore, sbaglio };
const LIVELLI = { osservazione: 'Osservazione', guidato: 'Calcolo guidato', libero: 'Calcolo libero' }, VIVE = 'inizio';
export async function missione(M) {
  if (!await consenti(M.id)) return;
  const { DATI: D, TESTI, SCHEDE, SCOPO, F } = M, Q = new URLSearchParams(location.search), memo = memoria(M.id + '.'), prese = {}, tenuti = {}, prova = Q.has('collaudo') && ['localhost', '127.0.0.1'].includes(location.hostname);
  let S, inc, sc, L, sfida = null, docente = false, veloce = 1;
  const C = { get S() { return S; }, get inc() { return inc; }, get sc() { return sc; }, get passi() { return L; }, D, F, tenuti, oss: () => S.liv === 'osservazione', lib: () => S.liv === 'libero', guida: () => !S.ver };
  // ---------- Stato
  const salva = C.salva = () => memo.scrivi(S.ver ? 'ver.' + S.ver : 'ripresa', { ...S, sfida, docente });
  function nuovo(n, liv, extra = {}) { S = { n, liv, due: false, scheda: 'inizio', calc: {}, passo: 0, aiuti: {}, pen: nuove(), grezzi: 1, max: D.grezziMax, rotture: 0, tempo: 0, ver: null, fatto: null, ...extra }; inc = F.incarico(n, liv, S.due); Object.assign(S, M.nuovo(inc, S)); prepara(true); }
  function prepara(subito) { inc = F.incarico(S.n, S.liv, S.due); L = M.passi(inc); M.prepara?.(C); M.scena(C); sc.vista(M.vista(C), subito); salva(); disegna(); }
  C.vista = (v, s) => sc.vista(v, s);
  // ---------- Calcoli
  const fatto = C.fatto = id => !!S.calc[id]?.ok, mancanti = C.mancanti = () => C.oss() ? 0 : L.filter(p => !fatto(p.id)).length;
  const fissi = () => M.gettoni(inc), testo = k => fatto(k) ? S.calc[k].txt : fissi()[k]?.txt || M.dato(C, k);
  const attivo = C.contoAttivo = () => S.scheda === 'calcola' && !C.oss() ? (C.lib() ? L.find(p => !fatto(p.id)) : L[S.passo]) : null;
  C.chiedeDato = () => { const p = attivo(); return !!p && S.liv === 'guidato' && !fatto(p.id) && !!p.formule[S.calc[p.id]?.f]?.ok && p.slot.some(s => !S.calc[p.id].posti?.[s[0]]); };
  C.preseDato = () => Object.values(S.calc[attivo()?.id]?.posti || {});
  const inserisci = p => `<form class="conto" data-conto="${p.id}"><label for="i_${p.id}">${p.sim} =</label><input id="i_${p.id}" inputmode="decimal" autocomplete="off" value="${esc(S.calc[p.id]?.scr || '')}">${p.un.length > 1 ? `<select aria-label="unità" id="u_${p.id}">${p.un.map(u => `<option ${S.calc[p.id]?.u === u ? 'selected' : ''}>${u}</option>`).join('')}</select>` : `<span id="u_${p.id}">${p.un[0]}</span>`}<button>OK</button></form>`;
  function guidato() {
    const p = L[S.passo], st = S.calc[p.id] || {}, posti = st.posti || {}, fok = p.formule[st.f]?.ok, pronti = fok && p.slot.every(s => posti[s[0]]);
    let h = `<div class="elenco">${L.map((q, i) => `<button data-passo="${i}" class="${fatto(q.id) ? 'f' : ''}" aria-current="${i === S.passo}" aria-label="${q.nome}">${q.sim}</button>`).join('')}</div><p class="dice"><b>${p.nome}.</b> ${p.serve}</p>`;
    if (fatto(p.id)) return h + `<div class="resp bene">${p.sim} = ${st.txt}</div>${mancanti() ? '<button class="primario" data-az="avanti">Prossimo conto</button>' : '<button class="primario" data-scheda="lavora">Vai alla fresatrice</button>'}`;
    h += `<div class="formule">${p.formule.map((f, i) => ({ f, i, k: (i * 7 + S.n + S.passo) % 3 })).sort((a, b) => a.k - b.k).map(({ f, i }) => `<button data-form="${i}" aria-pressed="${st.f === i}" class="${st.f === i && !f.ok ? 'no' : ''}">${f.t}</button>`).join('')}</div>`; if (st.f != null && !fok) h += `<div class="resp">${p.formule[st.f].no}</div>`;
    if (fok) { const gt = { ...Object.fromEntries(L.filter(q => fatto(q.id)).map(q => [q.id, { nome: q.nome, txt: S.calc[q.id].txt }])), ...fissi() }; h += `<div class="posti">${p.slot.map(([s]) => `<button class="posto ${posti[s] ? 'bene' : ''} ${S.posto === s ? 'scelto' : ''}" data-posto="${s}">${s}<b>${posti[s] ? testo(posti[s]) : 'scegli'}</b></button>`).join('')}</div>`; h += pronti ? inserisci(p) : `<div class="tit">Tocca la quota sul disegno${Object.keys(gt).length ? ', oppure un valore qui' : ''}</div><div class="gett">${Object.entries(gt).map(([k, v]) => `<button class="get" data-dato="${k}"><i>${v.nome}</i> ${v.txt}</button>`).join('')}</div>`; }
    return h + (st.msg ? `<div class="resp" role="alert">${st.msg}</div>` : '');
  }
  const libero = () => L.map(p => `<div class="libero"><div><b>${p.nome}</b> <span class="tenue">${p.serve}</span></div>${fatto(p.id) ? `<div class="fatto">${p.sim} = ${S.calc[p.id].txt}</div>` : inserisci(p) + (S.calc[p.id]?.msg ? `<div class="resp" role="alert">${S.calc[p.id].msg}</div>` : '')}</div>`).join('') + (mancanti() ? '' : '<button class="primario" data-scheda="lavora">Vai alla fresatrice</button>');
  C.calcoli = () => C.lib() ? libero() : guidato();
  function conto(id, t, u) { const p = L.find(x => x.id === id), st = S.calc[id] ||= {}, r = controlla(p, t, u, C.lib()); st.scr = t; st.u = u; if (r.tipo === 'ok') { Object.assign(st, { ok: 1, txt: (t.trim().replace('.', ',') + ' ' + u).trim(), msg: '' }); Su.ok(); } else { st.msg = (r.tipo === 'unita' ? 'Unità. ' : r.tipo === 'impostazione' ? 'Impostazione. ' : '') + r.msg; if (r.tipo !== 'vuoto') { const q = sbaglio(S, 'conto', id); if (q) st.msg += ` <b>−${q}</b>`; } Su.no(); } salva(); disegna(); }
  C.scegliDato = k => { if (!C.chiedeDato()) return; const p = attivo(), st = S.calc[p.id], lib = p.slot.map(s => s[0]).filter(s => !st.posti?.[s]), n = lib.includes(S.posto) ? S.posto : lib[0], q = p.slot.find(s => s[0] === n); if (k === q[1]) { (st.posti ||= {})[n] = k; st.msg = ''; S.posto = null; Su.bip(); } else { st.msg = q[2]; Su.no(); } salva(); disegna(); };
  // ---------- Prese nella scena
  function creaPrese() {
    const box = $('#segni'); for (const p of M.prese) {
      const b = document.createElement('button'); b.className = 'presa'; b.dataset.presa = p.id; b.innerHTML = `<span>${p.sim}</span><em>${p.nome}</em>`; b.setAttribute('aria-label', p.aria || p.nome); b.hidden = true; box.append(b); prese[p.id] = b; let d = null;
      if (p.tocca) { b.addEventListener('click', () => { sveglia(); p.tocca(C); }); continue; }
      b.addEventListener('pointerdown', e => { sveglia(); e.preventDefault(); b.focus({ preventScroll: true }); b.setPointerCapture(e.pointerId); d = { x: e.clientX, y: e.clientY, m: 0 }; p.giu?.(C); });
      b.addEventListener('pointermove', e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!dx && !dy) return; d.m += Math.abs(dx) + Math.abs(dy); d.x = e.clientX; d.y = e.clientY; p.muovi(C, dx, dy); segni(); });
      const su = () => { if (!d) return; if (d.m < 3 && p.spiega) avvisa(p.spiega); d = null; p.su?.(C); salva(); segni(); }; b.addEventListener('pointerup', su); b.addEventListener('pointercancel', su);
      b.addEventListener('keydown', e => { const f = p.tasti?.[e.key]; if (f) { e.preventDefault(); e.stopPropagation(); f(C); salva(); segni(); } });
    } sc.etic = document.createElement('div'); box.append(sc.etic);
  }
  function segni() {
    if (!S || !sc?.etic) return; const posti = []; for (const p of M.prese) { const el = prese[p.id], vis = !!p.vis(C) && !$('#disegno').classList.contains('pieno'); el.hidden = !vis; if (!vis) continue; let [x, y] = sc.schermo(p.pos(C)); const t = p.testo?.(C), su = sc.h > 300 ? 100 : 74, st = () => { x = Math.max(26, Math.min(sc.w - 26, x)); y = Math.max(su, Math.min(sc.h - 26, y)); }; st(); for (let k = 0; k < 12; k++) { const o = posti.find(q => Math.hypot(q[0] - x, q[1] - y) < 50); if (!o) break; const dx = x - o[0], dy = y - o[1], L = Math.hypot(dx, dy) || 1, a = L < 2 ? k + 1 : Math.atan2(dy, dx) + (k > 3 ? .6 * k : 0); x = o[0] + Math.cos(a) * 52; y = o[1] + Math.sin(a) * 52; st(); } posti.push([x, y]); if (t && el.lastChild.textContent !== t) { el.lastChild.textContent = t; el.setAttribute('aria-label', t); } el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
    let h = ''; const messi = [], et = (p, t, k = 'f') => { let [x, y] = sc.schermo(p); const w = t.length * 7.9 + 16; x = Math.max(w / 2 + 4, Math.min(sc.w - w / 2 - 4, x)); for (let i = 0; i < 6; i++) { const o = messi.find(m => Math.abs(m[0] - x) < (m[2] + w) / 2 && Math.abs(m[1] - y) < 25); if (!o) break; y = o[1] + 26; } y = Math.max(M.sottoViste?.(C) ? 64 : 16, Math.min(sc.h - 14, y)); messi.push([x, y, w]); h += `<div class="eti ${k}" style="transform:translate(${x.toFixed(0)}px,${y.toFixed(0)}px) translate(-50%,-50%)">${t}</div>`; };
    if (!sc.volo) M.etichette?.(C, et); if (sc.etic.innerHTML !== h) sc.etic.innerHTML = h;
  }
  C.segni = segni;
  // ---------- Pannello
  function disegna() {
    $('#sotto').textContent = `Incarico ${S.n} · ${LIVELLI[S.liv]}${S.due ? ' · due viste' : ''}${S.ver ? ' · verifica' : docente ? ' · prova del docente' : ''}${persi(S) ? ` · penalità −${persi(S)}` : ''}`;
    document.body.dataset.scheda = S.scheda; const n = $('#schede'); n.hidden = ['inizio', 'capisci'].includes(S.scheda); n.innerHTML = M.schede.filter(t => t[0] !== 'calcola' || !C.oss()).map(([id, t]) => `<button role="tab" data-scheda="${id}" aria-selected="${S.scheda === id}">${t}</button>`).join('');
    const f = $('#fascia'); f.hidden = !sfida; if (sfida) f.textContent = `Da battere: ${sfida.nome}, ${sfida.ind} punti`; corpo(); segni(); sc.sporca();
  }
  const corpo = C.corpo = () => { const c = $('#corpo'), foc = document.activeElement?.closest?.('#corpo') && document.activeElement; let q = null; if (foc) for (const a of ['data-mossa', 'data-sposta', 'data-tieni', 'data-az', 'data-sic', 'data-fresa']) if (foc.hasAttribute(a)) q = `[${a}="${foc.getAttribute(a)}"]${foc.dataset.d ? `[data-d="${foc.dataset.d}"]` : ''}`; if (foc?.matches('.tav')) q = '.tav'; c.innerHTML = M.corpi[S.scheda](C); M.dopo?.(C); if (q) c.querySelector(q)?.focus({ preventScroll: true }); adesso(); };
  C.disegna = disegna;
  C.vai = id => { if (id === 'lavora' && S.ver && (!M.letto(C) || mancanti())) { avvisa(M.letto(C) ? `Prima finisci i calcoli: ne mancano ${mancanti()}.` : 'Prima finisci di leggere il disegno.'); return; } if (M.blocca?.(C, id)) return; const era = S.scheda; S.scheda = id; if (id === 'calcola' && S.liv === 'guidato') { const q = L.findIndex(p => !fatto(p.id)); if (q >= 0) S.passo = q; } M.entra?.(C, id, era); M.scena(C); sc.vista(M.vista(C)); salva(); disegna(); $('#corpo').scrollTop = 0; };
  // ---------- «Adesso»: la prossima azione, con il comando che lampeggia. In verifica è spento
  let ult = ''; function adesso() {
    const o = $('#ora'), r = S.ver ? null : M.prossimo(C); for (const e of document.querySelectorAll('.lampeggia')) e.classList.remove('lampeggia'); o.hidden = !r; if (!r) return; o.dataset.sel = r[1].join('|'); const h = `<b>Adesso</b>${esc(r[0])}`; if (o.innerHTML !== h) o.innerHTML = h;
    let primo = null; for (const q of r[1]) document.querySelectorAll(q).forEach(e => { if (!e.disabled) { e.classList.add('lampeggia'); if (!primo && e.closest('#corpo')) primo = e; } }); const k = r[1].join() + r[0]; if (primo && k !== ult) primo.scrollIntoView({ block: 'nearest' }); ult = k;
  }
  C.adesso = adesso;
  // ---------- Fine e fogli
  C.fine = (ok, esito) => {
    const ind = indice(S, { ok, lettura: M.lettura(C), calcoli: C.oss() ? 1 : 1 - mancanti() / L.length, extra: M.extra(C), senzaConti: C.oss() }); S.ultimo = { ok, esito, ind };
    if (ok) { const m = { n: S.n, liv: S.liv, due: S.due, ind: ind.totale, grezzi: S.grezzi, t: Math.round(S.tempo) }; if (!S.fatto || m.ind > S.fatto.ind) S.fatto = m; const r = memo.leggi('registro', []); r.unshift(m); memo.scrivi('registro', r.slice(0, 30)); Su.ok(); if (!docente && !sfida && ind.totale >= 60) { const o = Object.keys(LIVELLI), k = o.indexOf(S.liv); if (k < 2 && o.indexOf(memo.leggi('livello', o[0])) <= k) { memo.scrivi('livello', o[k + 1]); S.salito = o[k + 1]; } } } else Su.no();
    if (S.ver && (ok || S.consegnato || (esito === 'scarto' && S.grezzi >= S.max))) S.chiusa = true;
  };
  C.finale = () => {
    const u = S.ultimo; if (S.chiusa) return esitoVerifica(S, u.ok, u.ind); if (!u.ok) return ''; let h = `<div class="indice"><b>${u.ind.totale}</b><span class="tenue">punti su 100</span></div><p class="tenue">${elenco(u.ind)}</p>`;
    if (sfida) h += `<div class="resp ${u.ind.totale > sfida.ind ? 'bene' : ''}">${u.ind.totale > sfida.ind ? `Hai battuto ${esc(sfida.nome)}: ${u.ind.totale} a ${sfida.ind}.` : u.ind.totale === sfida.ind ? 'Pari esatto.' : `${esc(sfida.nome)} resta davanti: ${sfida.ind} a ${u.ind.totale}.`}</div>`; if (S.salito) h += `<div class="resp bene">Dal prossimo incarico passi a: ${LIVELLI[S.salito]}.</div>`;
    return h + `${S.due || S.ver ? '' : `<button class="primario" data-az="migliora">${M.migliora}</button>`}<button class="secondario" data-az="sfida">Sfida un compagno</button><button class="secondario" data-az="daccapo">Rifai questo pezzo</button>${docente ? '' : '<button class="secondario" data-az="altro">Nuovo incarico</button>'}`;
  };
  function aiuto() { const k = S.scheda === 'capisci' ? 'controlla' : S.scheda, l = S.aiuti[k] = Math.min(3, (S.aiuti[k] || 0) + 1), q = S.chiusa ? 0 : sbaglio(S, 'aiuto'); foglio(`<h2>Aiuto ${l} di 3</h2><p>${TESTI.aiuti[k][l - 1]}</p>${q ? `<p class="r">Costa ${q} punti.</p>` : ''}`); salva(); disegna(); }
  function apriSfida() {
    foglio(`<h2>Sfida un compagno</h2><p>Stesso disegno, stesse quote. Nel link c’è il tuo risultato: ${S.fatto.ind} punti.</p><label>Soprannome (facoltativo, non il tuo nome)<input class="campo" id="sopra" maxlength="14" autocomplete="off" value="${esc(memoria('').leggi('soprannome', ''))}"></label><button class="primario" id="copia">Copia il link</button><input class="campo" id="link" readonly aria-label="link della sfida"><p class="tenue">Il punteggio in un link si può falsificare: va bene per giocare, non per i voti.</p>`); const f = () => { const n = pulisci($('#sopra').value); memoria('').scrivi('soprannome', n); $('#link').value = linkSfida({ ...S.fatto, nome: n }); }; f(); $('#sopra').oninput = f;
    $('#copia').onclick = async () => { f(); const l = $('#link').value; if (dito() && navigator.share) { try { await navigator.share({ title: 'Sfida in officina', text: 'Stesso disegno: fai meglio di me?', url: l }); return; } catch { /* si passa alla copia */ } } try { await navigator.clipboard.writeText(l); $('#copia').textContent = 'Link copiato'; } catch { $('#link').select(); $('#copia').textContent = 'Seleziona e copia qui sotto'; } };
  }
  function menu() {
    const r = memo.leggi('registro', []); foglio(`<h2>Officina</h2>${docente ? '' : '<button class="secondario" data-az="altro">Nuovo incarico</button>'}${S.ver ? '' : '<button class="secondario" data-az="daccapo">Ricomincia questo incarico</button>'}<button class="secondario" data-az="schede">Schede tecniche</button><button class="secondario" data-az="scopo">Scopo dell’esercitazione</button><button class="secondario" data-az="punti">Come si fanno i punti</button><button class="secondario" data-az="casa">Tutte le lezioni aperte</button>${docente ? '' : `<h3>Livello</h3><select class="campo" id="mLiv" aria-label="Livello">${Object.entries(LIVELLI).map(([k, t]) => `<option value="${k}" ${S.liv === k ? 'selected' : ''}>${t}</option>`).join('')}</select>`}<label class="riga"><span>Suoni</span><input type="checkbox" id="mSuono" style="width:26px;height:26px" ${suono.attivo ? 'checked' : ''}></label>${r.length ? `<h3>Pezzi fatti</h3><table>${r.slice(0, 6).map(x => `<tr><td>N. ${x.n}</td><td>${LIVELLI[x.liv]}</td><td class="n">${x.ind}</td></tr>`).join('')}</table>` : ''}`);
    $('#mLiv')?.addEventListener('change', e => { memo.scrivi('livello', e.target.value); sfida = null; $('#foglio').close(); nuovo(S.n, e.target.value); }); $('#mSuono').onchange = e => { suono.attivo = e.target.checked; memoria('').scrivi('suono', suono.attivo); if (!suono.attivo) motore(0, 0); };
  }
  const caso = () => 1 + Math.floor(Math.random() * 9999), chiudi = () => $('#foglio').open && $('#foglio').close();
  const azioni = {
    altro() { chiudi(); sfida = null; docente = false; nuovo(caso(), memo.leggi('livello', 'osservazione')); }, daccapo() { if (S.ver) return; chiudi(); nuovo(S.n, S.liv, { due: S.due, max: S.max }); }, migliora() { nuovo(S.n, S.liv, { due: true, max: S.max }); }, avanti() { const q = L.findIndex(p => !fatto(p.id)); if (q >= 0) S.passo = q; S.posto = null; salva(); disegna(); },
    sfida: apriSfida, punti: () => foglio(regole(S.ver)), scopo: () => foglio(`<h2>A che cosa serve</h2><p>${SCOPO.breve.replace('Scopo: ', '').replace(/^./, c => c.toUpperCase())}</p><h3>Alla fine saprai</h3><ul>${SCOPO.saprai.map(x => `<li>${x}</li>`).join('')}</ul><h3>Argomenti</h3><p>${SCOPO.argomenti}</p><h3>Che cosa serve prima</h3><p>${SCOPO.prima}</p><p class="tenue">Prepara al laboratorio, non sostituisce l’addestramento con il docente.</p>`),
    schede: () => foglio(`<h2>Schede tecniche</h2>${SCHEDE.map(s => `<details><summary>${s.t}</summary><p>${s.d}</p>${s.f ? `<p class="formula">${s.f}</p>` : ''}</details>`).join('')}`), casa: () => { location.href = '../'; }
  };
  function clic(e) {
    const b = e.target.closest('button'); if (!b || b.disabled) return; sveglia(); const d = b.dataset;
    if (d.az) (azioni[d.az] || (() => M.azioni[d.az](C)))(); else if (d.scheda) C.vai(d.scheda); else if (d.vista) M.guarda(C, d.vista); else if (d.passo) { S.passo = +d.passo; S.posto = null; disegna(); }
    else if (d.form) { const p = L[S.passo], st = S.calc[p.id] ||= {}; st.f = +d.form; st.msg = ''; st.posti = {}; if (p.formule[st.f].ok) Su.bip(); else { sbaglio(S, 'formula', p.id); Su.no(); } salva(); disegna(); } else if (d.posto) { const st = S.calc[L[S.passo].id]; if (st.posti) delete st.posti[d.posto]; S.posto = d.posto; disegna(); } else if (d.dato) C.scegliDato(d.dato); else M.clic?.(C, d);
  }
  let rip = 0; function ciclo(t) {
    const dt = Math.min(.1, (t - (ciclo.t || t)) / 1000); ciclo.t = t; if (!document.hidden && S && !S.chiusa && !S.ultimo?.ok) S.tempo += dt; if (document.hidden) motore(0, 0); sc.muove = false;
    for (const k in tenuti) if (tenuti[k] && M.tieni[k]) M.tieni[k](C, dt * veloce); if ((rip += dt) > 2) { rip = 0; if (S.scheda !== 'capisci') salva(); }
    if (M.battito(C, dt, veloce)) { sc.muove = true; sc.sporca(); } if (sc.disegna(dt)) segni(); requestAnimationFrame(ciclo);
  }
  const lascia = () => { let q = false; for (const k in tenuti) { q ||= tenuti[k]; delete tenuti[k]; } if (q) { M.lascia?.(C); salva(); } }, via = () => { lascia(); if (S) salva(); };
  // ---------- Avvio
  addEventListener('pagehide', via); document.addEventListener('visibilitychange', () => { if (document.hidden) via(); });
  try { sc = new Palco($('#tela'), M.viste(C)); } catch (e) { $('#caricamento').textContent = 'Questo dispositivo non riesce ad aprire la grafica 3D. Prova con un browser aggiornato.'; console.warn(e); return; }
  M.crea(sc.s, C); suono.attivo = memoria('').leggi('suono', true); creaPrese(); document.addEventListener('click', clic); M.ascolta?.(C);
  document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-tieni]'); if (b && !b.disabled) { e.preventDefault(); sveglia(); b.focus({ preventScroll: true }); tenuti[b.dataset.tieni] = true; } }); for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, lascia);
  addEventListener('keydown', e => { const b = e.target.closest?.('[data-tieni]'); if (b && !b.disabled && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); sveglia(); tenuti[b.dataset.tieni] = true; } }); addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') lascia(); });
  document.addEventListener('contextmenu', e => { if (e.target.closest('[data-tieni],.presa,.tav')) e.preventDefault(); });
  document.addEventListener('submit', e => { const f = e.target.closest('[data-conto]'); if (!f) return; e.preventDefault(); const id = f.dataset.conto, u = $('#u_' + id); conto(id, $('#i_' + id).value, u.value || u.textContent); });
  $('#bAiuto').onclick = aiuto; $('#bMenu').onclick = menu; $('#bChiudi').onclick = chiudi; $('#ora').onclick = () => { const q = $('#ora').dataset.sel.split('|')[0], e = q && document.querySelector(q); if (e?.matches('[role=tab],[data-scheda]')) e.click(); else e?.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
  // Il lavoro salvato si riprende solo se è proprio lo stesso: stesso link, stesso livello, stesse viste
  const riprendi = (v, msg) => { S = v; delete S.sfida; delete S.docente; M.riprendi?.(S); prepara(true); avvisa(msg); }, sf = Q.get('sfida') && decodifica(Q.get('sfida')), n = parseInt(Q.get('incarico')), liv = LIVELLI[Q.get('livello')] ? Q.get('livello') : 'guidato', due = Q.get('viste') === '2', r = memo.leggi('ripresa', null), viva = r?.n && r.scheda !== VIVE && r.scheda !== 'capisci', tk = String(Q.get('verifica') || '').replace(/\W/g, '').slice(0, 12), max = Math.min(9, Math.max(1, parseInt(Q.get('prove')) || D.grezziMax));
  if (viva && !tk && (sf ? r.sfida && r.sfida.n === sf.n && r.sfida.liv === sf.liv && r.sfida.ind === sf.ind && r.sfida.due === sf.due : n > 0 ? r.docente && !r.sfida && r.n === n && r.liv === liv && r.due === due && r.max === max : !r.sfida && !r.docente)) { sfida = sf || null; docente = !sf && n > 0; riprendi(r, 'Riprendi da dove eri rimasto.'); }
  else if (sf) { sfida = sf; nuovo(sf.n, sf.liv, { due: sf.due }); } else if (Q.get('sfida')) { nuovo(1, 'osservazione'); avvisa('Il link della sfida è incompleto. Fattelo rimandare.', 6000); }
  else if (n > 0 && n < 100000) { docente = true; const chi = tk && [tk, n, liv, due ? 2 : 3, max].join('.'), sal = chi && memo.leggi('ver.' + chi, null); if (sal?.n === n) riprendi(sal, 'Verifica ripresa da dove eri rimasto.'); else nuovo(n, liv, { ver: chi || null, max, due }); } else nuovo(r?.scheda === 'capisci' ? caso() : 1, memo.leggi('livello', 'osservazione'));
  $('#caricamento').remove(); requestAnimationFrame(ciclo); if (prova) window.officina = { C, get S() { return S; }, get inc() { return inc; }, sc, F, M, set veloce(v) { veloce = v; } };
}
