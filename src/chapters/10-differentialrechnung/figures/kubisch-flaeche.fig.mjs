/**
 * Randbild zu S107, Beispiel „Gradient und Hesse-Matrix einer kubischen
 * Funktion": Graph von f(x) = x1³/3 − x1 + x2² als Fläche. Hervorgehoben die
 * beiden Schnitte durch den Sattel (−1, 0): entlang x1 (x2 = 0, läuft weiter
 * durch das Minimum (1, 0)) und entlang x2 (x1 = −1); darunter der Boden mit
 * den Höhenlinien (Konventionen der Erklärvideos: Boden, Lote, keine Kästen).
 * Zahlen: scripts/verify/FIG/pilot-randbilder.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 225,
    alt: "Graph von f über dem Rechteck −2 ≤ x1 ≤ 2, −0,8 ≤ x2 ≤ 0,8 als schattierte Fläche über einem grauen Boden mit Höhenlinien, die sich unter dem Sattel kreuzen und das Minimum umringen. Entlang x2 = 0 eine Kurve mit Hochpunkt bei x1 = −1 und Tiefpunkt bei x1 = 1; bei x1 = −1 eine Parabel quer dazu mit Tiefpunkt am selben Punkt, dem Sattel.",
  });
  const { C } = k;
  const f = (a, b) => a ** 3 / 3 - a + b * b;
  const xr = [-2, 2];
  const yr = [-0.8, 0.8];
  const line = (n, g) => Array.from({ length: n + 1 }, (_, i) => g(i / n));
  const proj = k.surface({
    f,
    xr,
    yr,
    zScale: 1.0,
    nx: 26,
    ny: 11,
    // Boden mit Höhenlinien (Sattelhöhe 2/3: die Linien kreuzen sich unter dem Sattel),
    // dieselben Höhenlinien auf der Fläche, Lote von Sattel und Minimum
    grid: 0,
    floor: { z: -1.1 },
    levels: { values: [-0.6, -0.3, 0, 0.3, 2 / 3, 1, 1.3] },
    az: -22,
    el: 45,
    rect: { x: 6, y: 4, w: k.w - 12, h: k.h - 20 },
    curves: [
      { pts: line(80, (t) => [-1.55 + 3.1 * t, 0]), color: C.rot, width: 2.2 },
      { pts: line(40, (t) => [-1, -0.8 + 1.6 * t]), color: C.gruen, width: 2.2 },
    ],
    points: [
      { x: -1, y: 0, hollow: true, color: C.text, drop: true },
      { x: 1, y: 0, color: C.text, drop: true },
    ],
  });

  const [sx, sy] = proj(-1, 0, f(-1, 0));
  k.tex("\\text{Sattel}", sx - 6, sy - 8, { anchor: "br", size: 14 });
  const [mx, my] = proj(1, 0, f(1, 0));
  k.tex("\\text{Min.}", mx + 4, my + 8, { anchor: "tl", size: 14 });
  // kleines Achsenkreuz unten links: Richtungen von x1 und x2 in der Projektion
  const o = proj(0, 0, 0);
  const dir = (p) => {
    const d = [p[0] - o[0], p[1] - o[1]];
    const n = Math.hypot(...d);
    return [(d[0] / n) * 24, (d[1] / n) * 24];
  };
  const [c0, c1] = [18, k.h - 16];
  for (const [p, lab] of [
    [proj(1, 0, 0), "x_1"],
    [proj(0, 1, 0), "x_2"],
  ]) {
    const [dx, dy] = dir(p);
    k.arrow(c0, c1, c0 + dx, c1 + dy, { color: C.achse, width: 1.2, head: 5 });
    k.tex(lab, c0 + dx * 1.3, c1 + dy * 1.3, { anchor: "c", color: C.achse, size: 13 });
  }
  return k.svg();
}
