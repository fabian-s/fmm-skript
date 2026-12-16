/**
 * Breites Bild zu S113, Beispiel „Eine Quadrik ausgerechnet":
 * f(x) = 2x₁² + x₂² + x₁ − 2x₂ + 3 als Fläche, die Graphpunkte über x = (1,2)ᵀ
 * (f = 6) und y = 0 (f = 3), die Sehne zwischen ihnen (orange) mit dem Wert 4,5
 * in der Mitte, darunter f(0,5; 1) = 3: die Lücke 1,5. Boden auf Höhe 0 mit
 * Höhenlinien, Lot von f(y) (Konventionen der Erklärvideos, wie kubisch-flaeche);
 * Fenster [−0,5; 1,3] × [−0,4; 2,4] frei gewählt.
 * Zahlen aus dem Text; Prüfung: scripts/verify/FIG/d.mjs.
 */
export const f = (a, b) => 2 * a * a + b * b + a - 2 * b + 3;
export const X = [1, 2];
export const Y = [0, 0];

export default async function ({ figure }) {
  const k = await figure({
    w: 380,
    h: 232,
    alt: "Schüsselförmige Fläche mit hellen Höhenlinien über einem grauen Boden auf Höhe 0, der dieselben Höhenlinien als Ellipsen trägt; vom Punkt über y führt ein gestricheltes Lot zum Boden. Auf der Fläche zwei Punkte: über x = (1, 2) in Höhe 6 und über y = 0 in Höhe 3, dazwischen die Kurve der Funktion entlang der Strecke. Eine orange Sehne verbindet die beiden Graphpunkte; in ihrer Mitte hat sie die Höhe 4,5, senkrecht darunter liegt die Fläche in Höhe 3. Die Lücke von 1,5 ist markiert.",
  });
  const { C } = k;
  const M = [(X[0] + Y[0]) / 2, (X[1] + Y[1]) / 2];
  const seg = Array.from({ length: 81 }, (_, i) => [Y[0] + ((X[0] - Y[0]) * i) / 80, Y[1] + ((X[1] - Y[1]) * i) / 80]);
  const proj = k.surface({
    f,
    xr: [-0.5, 1.3],
    yr: [-0.4, 2.4],
    zScale: 0.3,
    nx: 14,
    ny: 22,
    // Konventionen der Erklärvideos (wie kubisch-flaeche): Boden auf Höhe 0 mit
    // Höhenlinien, dieselben Linien auf der Fläche, Lote von den Graphpunkten.
    // Die Linie 3 (nur Boden) läuft unter f(y) und f(0,5; 1), die Linie 6 durch f(x).
    grid: 0,
    // Linie 3 nur auf dem Boden: auf der Fläche lief sie wellig dicht an der Kurve entlang
    floor: { z: 0, levels: [3, 4.5, 6, 7.5, 9] },
    levels: { values: [4.5, 6, 7.5, 9], n: 30 },
    // Kamera (Suche im Notizordner): Sehne und Lücke ganz sichtbar, die Sehne
    // unverkürzt, Blickrichtung 40° neben den Eigenrichtungen (Achsen)
    az: -40,
    el: 50,
    rect: { x: 4, y: 2, w: k.w - 50, h: k.h - 6 },
    // größerer Tiefenvorsprung: die Kurve liegt ganz auf der sichtbaren Seite,
    // mit dem Standardwert schnitten Flächenzellen in sie hinein
    curves: [{ pts: seg, color: C.text, width: 1.6, bias: 3 }],
    points: [
      { x: X[0], y: X[1], color: C.text },
      { x: Y[0], y: Y[1], color: C.text, drop: true },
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
  // Punkte obenauf (am vorderen Rand sonst halb unter der Fläche)
  k.dot(...A, { color: C.text, r: 3.5 });
  k.dot(...B, { color: C.text, r: 3.5 });
  k.dot(...Mf, { color: C.blau, r: 4 });
  // Beschriftungen ohne Kästen, neben die Linien gesetzt
  k.tex("f(\\bx) = 6", A[0] + 8, A[1] - 2, { anchor: "bl", size: 14 });
  k.tex("f(\\by) = 3", B[0] - 9, B[1], { anchor: "r", size: 14 });
  k.tex("\\corange{4{,}5}", Mc[0] - 4, Mc[1] - 7, { anchor: "br", size: 15 });
  k.tex("\\cblue{f(0{,}5;\\ 1) = 3}", Mf[0] + 8, Mf[1] + 4, { anchor: "tl", size: 14 });
  k.tex("1{,}5", Mf[0] - 5, (Mc[1] + Mf[1]) / 2 + 4, { anchor: "r", size: 15 });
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
