/**
 * Breites Bild zu S113, Beispiel „Eine Quadrik ausgerechnet":
 * f(x) = 2x₁² + x₂² + x₁ − 2x₂ + 3 als Fläche, die Graphpunkte über x = (1,2)ᵀ
 * (f = 6) und y = 0 (f = 3), die Sehne zwischen ihnen (orange) mit dem Wert 4,5
 * in der Mitte, darunter f(0,5; 1) = 3: die Lücke 1,5.
 * Zahlen aus dem Text; Prüfung: scripts/verify/FIG/d.mjs.
 */
export const f = (a, b) => 2 * a * a + b * b + a - 2 * b + 3;
export const X = [1, 2];
export const Y = [0, 0];

export default async function ({ figure }) {
  const k = await figure({
    w: 380,
    h: 232,
    alt: "Schüsselförmige Fläche über der x1-x2-Ebene. Auf ihr zwei Punkte: über x = (1, 2) in Höhe 6 und über y = 0 in Höhe 3, dazwischen die Kurve der Funktion entlang der Strecke. Eine orange Sehne verbindet die beiden Graphpunkte; in ihrer Mitte hat sie die Höhe 4,5, senkrecht darunter liegt die Fläche in Höhe 3. Die Lücke von 1,5 ist markiert.",
  });
  const { C } = k;
  const M = [(X[0] + Y[0]) / 2, (X[1] + Y[1]) / 2];
  const seg = Array.from({ length: 41 }, (_, i) => [Y[0] + ((X[0] - Y[0]) * i) / 40, Y[1] + ((X[1] - Y[1]) * i) / 40]);
  const proj = k.surface({
    f,
    xr: [-0.7, 1.5],
    yr: [-0.6, 2.6],
    zScale: 0.16,
    nx: 16,
    ny: 22,
    grid: 4,
    az: -30,
    el: 34,
    rect: { x: 10, y: 0, w: k.w - 70, h: k.h - 8 },
    curves: [{ pts: seg, color: C.text, width: 1.6 }],
    points: [
      { x: X[0], y: X[1], color: C.text },
      { x: Y[0], y: Y[1], color: C.text },
      { x: M[0], y: M[1], color: C.blau, r: 4 },
    ],
  });
  const fx = f(...X);
  const fy = f(...Y);
  const cm = (fx + fy) / 2;
  const A = proj(...X, fx);
  const B = proj(...Y, fy);
  const Mc = proj(...M, cm);
  const Mf = proj(...M, f(...M));
  k.line(...A, ...B, { color: C.orange, width: 2.6 });
  k.line(Mc[0], Mc[1] + 4, Mf[0], Mf[1] - 4, { color: C.text, width: 1.4, dash: "3 2" });
  k.dot(...Mc, { color: C.orange, r: 4 });
  k.tex("f(\\bx) = 6", A[0] + 8, A[1] - 2, { anchor: "bl", size: 14, bg: true });
  k.tex("f(\\by) = 3", B[0] + 8, B[1] + 2, { anchor: "tl", size: 14, bg: true });
  k.tex("\\corange{4{,}5}", Mc[0] - 7, Mc[1] - 4, { anchor: "br", size: 15, bg: true });
  k.tex("\\cblue{f(0{,}5;\\ 1) = 3}", Mf[0] + 6, Mf[1] + 6, { anchor: "tl", size: 14, bg: true });
  k.tex("1{,}5", Mf[0] - 6, (Mc[1] + Mf[1]) / 2, { anchor: "r", size: 15, bg: true });
  // Achsenkreuz unten links
  const o = proj(0, 0, 0);
  const dir = (p) => {
    const d = [p[0] - o[0], p[1] - o[1]];
    const n = Math.hypot(...d);
    return [(d[0] / n) * 24, (d[1] / n) * 24];
  };
  const [c0, c1] = [k.w - 60, k.h - 24];
  for (const [p, lab] of [
    [proj(1, 0, 0), "x_1"],
    [proj(0, 1, 0), "x_2"],
  ]) {
    const [dx, dy] = dir(p);
    k.arrow(c0, c1, c0 + dx, c1 + dy, { color: C.achse, width: 1.2, head: 5 });
    k.tex(lab, c0 + dx * 1.35, c1 + dy * 1.35, { anchor: "c", color: C.achse, size: 13 });
  }
  return k.svg();
}
