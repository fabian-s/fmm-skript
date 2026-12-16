/**
 * Breites Bild zu S123 (vor @algorithmus:nelder-mead-simplexverfahren): die vier
 * Züge des Simplex im R². Dreieck frei gewählt (absichtlich NICHT das Dreieck
 * des Selbsttests, dessen Reflexionspunkt dort gefragt ist):
 *   x(1) = (1,1; −0,8) beste, x(2) = (0,9; 1), x(3) = (0; 0) schlechteste.
 * Formeln aus dem Algorithmus: c = Schwerpunkt der zwei besten Ecken,
 * x_r = c + (c − x(3)), x_e = c + 2(c − x(3)), Kontraktion auf halbem Weg
 * zwischen c und x_r bzw. x(3), Schrumpfen auf halbem Weg zur besten Ecke.
 */
export const X1 = [1.1, -0.8];
export const X2 = [0.9, 1.0];
export const X3 = [0, 0];
const add = (p, q, s = 1) => [p[0] + s * q[0], p[1] + s * q[1]];
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const mitte = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
export const ZUEGE = (() => {
  const c = mitte(X1, X2);
  const d = sub(c, X3);
  const xr = add(c, d);
  const xe = add(c, d, 2);
  return {
    c,
    xr,
    xe,
    kontraktionAussen: mitte(c, xr),
    kontraktionInnen: mitte(c, X3),
    schrumpfen: [X1, mitte(X1, X2), mitte(X1, X3)],
  };
})();

export default async function ({ figure }) {
  const k = await figure({
    w: 640,
    h: 114,
    alt: "Vier Bilder desselben Dreiecks mit bester, mittlerer und schlechtester Ecke. Reflexion: die schlechteste Ecke wird am Schwerpunkt der beiden besseren gespiegelt. Expansion: derselbe Weg doppelt so weit. Kontraktion: Versuchspunkte auf halbem Weg zwischen Schwerpunkt und Spiegelpunkt bzw. schlechtester Ecke. Schrumpfen: alle Ecken rücken auf halbem Weg zur besten Ecke.",
  });
  const { C } = k;
  const pw = 148;
  const gap = (k.w - 4 * pw) / 3;
  const bx = [-0.75, 3.3];
  const by = [-1.0, 1.2];
  const ppu = pw / (bx[1] - bx[0]);
  const top = 24;
  const { c, xr, xe, kontraktionAussen, kontraktionInnen, schrumpfen } = ZUEGE;

  const titel = ["\\text{Reflexion}", "\\text{Expansion}", "\\text{Kontraktion}", "\\text{Schrumpfen}"];
  for (let i = 0; i < 4; i++) {
    const x0 = i * (pw + gap);
    const P = ([a, b]) => [x0 + (a - bx[0]) * ppu, top + (by[1] - b) * ppu];
    k.tex(titel[i], x0 + pw / 2, 2, { anchor: "t", size: 14 });

    // altes Dreieck
    const tri = [X1, X2, X3].map(P);
    k.raw(`<path d="M${tri.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z" fill="${C.blau}" opacity="0.12"/>`);
    k.poly(tri, { color: C.blau, width: 1.4, close: true });

    const strahl = (bis) => k.line(...P(X3), ...P(bis), { color: C.blass, width: 1, dash: "3 3" });
    if (i === 0) {
      strahl(xr);
      k.poly([X1, xr, X2].map(P), { color: C.orange, width: 1.2, dash: "4 3", close: false });
      k.dot(...P(xr), { r: 3.6, color: C.orange });
      k.tex("\\corange{\\bx_r}", P(xr)[0] + 5, P(xr)[1], { anchor: "l", size: 14 });
    } else if (i === 1) {
      strahl(xe);
      k.poly([X1, xe, X2].map(P), { color: C.orange, width: 1.2, dash: "4 3", close: false });
      k.dot(...P(xr), { r: 2.6, color: C.blass });
      k.dot(...P(xe), { r: 3.6, color: C.orange });
      k.tex("\\corange{\\bx_e}", P(xe)[0] - 2, P(xe)[1] - 5, { anchor: "br", size: 14 });
    } else if (i === 2) {
      strahl(xr);
      k.dot(...P(xr), { r: 2.6, color: C.blass });
      k.tex("\\bx_r", P(xr)[0] + 5, P(xr)[1], { anchor: "l", color: C.blass, size: 14 });
      k.dot(...P(kontraktionAussen), { r: 3.6, color: C.orange });
      k.dot(...P(kontraktionInnen), { r: 3.6, color: C.orange });
    } else {
      const neu = schrumpfen.map(P);
      k.raw(`<path d="M${neu.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z" fill="${C.orange}" opacity="0.35"/>`);
      k.poly(neu, { color: C.orange, width: 1.8, close: true });
      for (const q of neu.slice(1)) k.dot(...q, { r: 3.2, color: C.orange });
    }
    // Ecken und Schwerpunkt
    for (const p of [X1, X2, X3]) k.dot(...P(p), { r: 3.2, color: C.blau });
    if (i < 3) k.dot(...P(c), { r: 2.6, color: C.blau });
    if (i === 0) {
      k.tex("\\cblue{\\bx_{(1)}}", P(X1)[0] + 5, P(X1)[1] + 2, { anchor: "l", size: 14 });
      k.tex("\\bx_{(2)}", P(X2)[0] + 5, P(X2)[1] - 2, { anchor: "l", size: 14 });
      k.tex("\\cblue{\\bx_{(3)}}", P(X3)[0] - 4, P(X3)[1] + 4, { anchor: "tr", size: 14 });
      k.tex("\\cblue{\\bc}", P(c)[0] - 5, P(c)[1], { anchor: "r", size: 14 });
    }
  }
  return k.svg();
}
