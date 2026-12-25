// Quali lezioni vedono gli studenti: lo decide il link preparato nella pagina docente.
export const LEZIONI = [
  { id: 'tre-viste', titolo: 'Il blocco in tre viste', sotto: 'Leggi il disegno, metti il pezzo in morsa e fresalo.', temi: 'Proiezioni ortogonali, linee, quote, fresatura', url: 'officina/tre-viste.html' }
];
const Q = new URLSearchParams(location.search), noto = id => LEZIONI.some(l => l.id === id);
// La scelta del docente viaggia nel link: «a.b_20270120» = la lezione a subito, la b dal 20 gennaio 2027.
export const oggi = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
export const scrivi = v => v.map(x => x.dal ? x.id + '_' + x.dal : x.id).join('.');
export const leggi = t => String(t || '').split('.').map(x => { const [id, dal] = x.split('_'); return { id, dal: /^\d{8}$/.test(dal || '') ? +dal : 0 }; }).filter(x => noto(x.id));
export const aperte = t => leggi(t).filter(x => x.dal <= oggi()).map(x => x.id);
const ricorda = { leggi() { try { return localStorage.getItem('om.scelta'); } catch { return null; } }, scrivi(t) { try { localStorage.setItem('om.scelta', t); } catch { /* niente memoria: resta il link */ } } };
// Testo della scelta: dal link, altrimenti dall'ultimo link aperto su questo dispositivo.
export const scelta = () => { if (Q.has('lezioni')) { const t = scrivi(leggi(Q.get('lezioni'))); if (t && !Q.has('anteprima')) ricorda.scrivi(t); return t; } return ricorda.leggi(); };
export async function visibili() {
  const t = scelta(); if (t !== null) return aperte(t);                                          // senza link vale l'elenco di base, di solito vuoto
  try { const r = await fetch(new URL('../../lezioni-visibili.json', import.meta.url).href + '?t=' + Date.now(), { cache: 'no-store' }); return ((await r.json()).visibili || []).filter(noto); } catch { return []; }
}
// Una missione si apre se è fra quelle visibili, oppure da un link del docente o di una sfida.
export async function consenti(id) {
  if (Q.has('incarico') || Q.has('sfida') || Q.has('lezione') || Q.has('docente')) return true; if ((await visibili()).includes(id)) return true;
  document.body.innerHTML = '<main style="max-width:460px;margin:18vh auto;padding:0 20px"><h1 style="font-size:23px;margin:0 0 8px">Questa lezione non è ancora aperta</h1><p style="color:#b3babc">Usa l’ultimo link che ti ha mandato il docente.</p><p><a style="color:#f29a2e" href="../">Vai alle lezioni aperte</a></p></main>'; return false;
}
