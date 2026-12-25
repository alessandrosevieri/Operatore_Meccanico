// Le scale degli strumenti viste da vicino: nonio del calibro, bussola e tamburo del micrometro.
const n2 = x => +x.toFixed(2);
// Calibro. v: apertura in mm, r: risoluzione (0,05 o 0,02), lente: divisione del nonio al centro della lente, aiuta: accende la tacca allineata
export function calibro(v, r, lente = 0, aiuta = false) {
  const N = Math.round(1 / r), corsa = N === 20 ? 19 : 49, pn = corsa / N, W = 300, P = [], px = N === 20 ? 14 : 5.7, x0 = v - 1, X = m => (m - x0) * px, ogni = N / 10, lato = 34;
  const tacca = (x, y, h, c = '') => `<line class="${c}" x1="${n2(x)}" y1="${y}" x2="${n2(x)}" y2="${y + h}"/>`;
  P.push(`<rect class="reg" x="0" y="0" width="${W}" height="${lato}"/><rect class="cor" x="${n2(X(v) - 5)}" y="${lato}" width="${W}" height="${lato - 2}"/>`);
  for (let m = Math.max(0, Math.ceil(x0)); X(m) < W; m++) { const h = m % 10 === 0 ? 14 : m % 5 === 0 ? 11 : 7; P.push(tacca(X(m), lato - h, h)); if (m % 10 === 0) P.push(`<text x="${n2(Math.min(W - 9, Math.max(9, X(m))))}" y="14">${m}</text>`); }
  for (let k = 0; k <= N; k++) { const x = X(v + k * pn); if (x > W) break; P.push(tacca(x, lato, k % ogni === 0 ? 11 : 7, 'non')); if (k % (ogni * (N === 20 ? 1 : 2)) === 0) P.push(`<text class="non" x="${n2(x)}" y="${lato + 22}">${k / ogni}</text>`); }
  // lente
  const S = N === 20 ? 60 : 84, c = v + lente * pn, y = 76, h = 78, m1 = y + h / 2, XL = m => W / 2 + (m - c) * S, met = W / 2 / S; P.push(`<rect class="lente" x="${n2(Math.max(0, X(c) - met * px))}" y="1" width="${n2(2 * met * px)}" height="${2 * lato - 4}" rx="4"/><clipPath id="cl"><rect x="1" y="${y}" width="${W - 2}" height="${h}" rx="9"/></clipPath><g clip-path="url(#cl)"><rect class="reg" x="0" y="${y}" width="${W}" height="${h / 2}"/><rect class="cor" x="${n2(Math.max(0, XL(v) - 22))}" y="${m1}" width="${W}" height="${h / 2}"/>`);
  for (let m = Math.max(0, Math.floor(c - met - 1)); m <= c + met + 1; m++) { const l = m % 10 === 0 ? 24 : m % 5 === 0 ? 20 : 15; P.push(tacca(XL(m), m1 - l, l, 'g')); if (XL(m) > 12 && XL(m) < W - 12) P.push(`<text class="gro" x="${n2(XL(m))}" y="${y + 13}">${m}</text>`); }
  const ok = Math.round((v - Math.floor(v + 1e-7)) / r); for (let k = 0; k <= N; k++) { const x = XL(v + k * pn); if (x < -20 || x > W + 20) continue; P.push(tacca(x, m1, k % ogni === 0 ? 21 : 14, 'g non' + (aiuta && k % N === ok ? ' al' : ''))); if (k % ogni === 0) P.push(`<text class="gro non" x="${n2(x)}" y="${m1 + 34}">${k / ogni}</text>`); else if (N === 20) P.push(''); }
  P.push(`</g><rect class="orlo" x="1" y="${y}" width="${W - 2}" height="${h}" rx="9"/>`);
  return `<svg class="scala" viewBox="0 0 ${W} ${y + h + 2}" role="img" aria-label="Scala del calibro e nonio, con la lente sulla divisione ${lente}" data-px="${px}" data-nonio="${pn}" data-zero="${n2(X(v))}">${P.join('')}</svg>`;
}
// Micrometro. v: quello che segna, anche poco sotto zero
export function micrometro(v) {
  const W = 300, H = 128, cy = 64, px = 19, bordo = 150, da = v - 7.4, X = m => bordo + (m - v) * px, P = [`<rect class="reg" x="0" y="${cy - 34}" width="${bordo}" height="68"/>`, `<line class="g" x1="${n2(Math.max(0, X(0) - 6))}" y1="${cy}" x2="${bordo}" y2="${cy}"/>`];
  for (let m = Math.max(0, Math.ceil(da)); m <= v + 1e-6; m++) { const x = Math.min(X(m), bordo - 2.4); P.push(`<line class="g" x1="${n2(x)}" y1="${cy - 15}" x2="${n2(x)}" y2="${cy}"/>`); if ((m % 5 === 0) && x > 8 && x < bordo - 9) P.push(`<text x="${n2(x)}" y="${cy - 20}">${m}</text>`); }
  for (let m = Math.max(0, Math.floor(da)); m + .5 <= v + 1e-6; m++) { const x = Math.min(X(m + .5), bordo - 2.4); if (x > 0) P.push(`<line class="g" x1="${n2(x)}" y1="${cy}" x2="${n2(x)}" y2="${cy + 12}"/>`); }
  const giro = ((Math.round(v * 1e4) / 1e2) % 50 + 50) % 50, d = 11.5; P.push(`<path class="cor" d="M${bordo} 3 L${bordo + 66} 0 H${W} V${H} H${bordo + 66} L${bordo} ${H - 3} Z"/><line class="spi" x1="${bordo}" y1="3" x2="${bordo}" y2="${H - 3}"/>`);
  for (let k = Math.floor(giro) - 6; k <= giro + 6; k++) { const y = cy - (k - giro) * d; if (y < 6 || y > H - 6) continue; const n = (k % 50 + 50) % 50, l = n % 5 === 0; P.push(`<line class="g non" x1="${bordo + 1}" y1="${n2(y)}" x2="${bordo + (l ? 25 : 15)}" y2="${n2(y)}"/>`); if (l && y > 9 && y < H - 9) P.push(`<text class="gro non" x="${bordo + 42}" y="${n2(y + 5)}">${n}</text>`); }
  P.push(`<text class="nota" x="${bordo + 108}" y="16">tamburo</text><text class="nota" x="34" y="20">bussola</text>`); return `<svg class="scala mic" viewBox="0 0 ${W} ${H}" role="img" aria-label="Scala del micrometro: bussola e tamburo">${P.join('')}</svg>`;
}
