// Lezioni divise per anno. Ogni missione sta in un anno solo; una dimenticata finisce in «Altre», così non sparisce mai.
export const GRUPPI = [{ t: 'Primo anno', l: ['tre-viste', 'misura-perno'] }, { t: 'Secondo anno', l: [] }, { t: 'Terzo anno', l: [] }];
export function perGruppo(lezioni, vuoti) { const g = GRUPPI.map(x => ({ ...x, lez: x.l.map(id => lezioni.find(l => l.id === id)).filter(Boolean) })), r = lezioni.filter(l => !GRUPPI.some(x => x.l.includes(l.id))); if (r.length) g.push({ t: 'Altre', lez: r }); return vuoti ? g : g.filter(x => x.lez.length); }
