/**
 * Randbild zu S102, „Der Gradient": Graph von f(x) = x1² + 3 x1 x2 + 2 x2²
 * über [−1, 2]² (Fenster frei gewählt) mit den beiden Schnitten durch
 * (1, 1, 6): x2 = 1 (rot, in x1-Richtung, Steigung 5) und x1 = 1 (grün, in
 * x2-Richtung, Steigung 7), je mit kurzem Tangentenstück.
 * Farben und Stil wie kubisch-flaeche: Boden mit Höhenlinien (die Linie 0 als
 * Kreuz der beiden Nullgeraden), dieselben Linien auf der Fläche.
 * Zahlen: scripts/verify/FIG/e.mjs.
 */
// Kamera: beide Tangenten wenig verkürzt (Verhältnis ≈ 0,93), Blickrichtung
// 44° neben den Eigenrichtungen der Hesse-Matrix (scratch-Suche)
const AZ = -10;
const EL = 30;
const RECT = { x: 4, y: 4, w: 232, h: 200 };

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 210,
    alt: "Schattierte Fläche mit hellen Höhenlinien, der Graph von f über dem Quadrat von −1 bis 2 in x1 und x2, darunter ein grauer Boden mit denselben Höhenlinien. Durch den markierten Punkt über (1, 1) laufen zwei Kurven auf der Fläche: rot in x1-Richtung mit einem Tangentenstück der Steigung 5, grün in x2-Richtung mit einem Tangentenstück der Steigung 7.",
  });
  const { C } = k;
  const f = (a, b) => a * a + 3 * a * b + 2 * b * b;
  const line = (n, g) => Array.from({ length: n + 1 }, (_, i) => g(i / n));
  const proj = k.surface({
    f,
    xr: [-1, 2],
    yr: [-1, 2],
    zScale: 0.11,
    nx: 16,
    ny: 16,
    // Konventionen der Erklärvideos (wie kubisch-flaeche): Boden mit Höhenlinien,
    // dieselben Linien auf der Fläche; Höhe 6 ist eine der Linien (ein Lot läge
    // unter der Fläche verdeckt und entfällt)
    grid: 0,
    floor: { z: -4, levels: [0, 3, 6, 9, 12, 15, 18, 21] },
    levels: { values: [3, 6, 9, 12, 15, 18, 21], n: 40 },
    az: AZ,
    el: EL,
    rect: RECT,
    curves: [
      { pts: line(40, (t) => [-1 + 3 * t, 1]), color: C.rot, width: 2.2 },
      { pts: line(40, (t) => [1, -1 + 3 * t]), color: C.gruen, width: 2.2 },
    ],
    points: [{ x: 1, y: 1, color: C.text }],
  });
  // Tangentenstücke durch (1, 1, 6): Richtungen (1, 0, 5) und (0, 1, 7)
  const tan = (dx, dy, dz, s) => {
    const [ax, ay] = proj(1 - s * dx, 1 - s * dy, 6 - s * dz);
    const [bx, by] = proj(1 + s * dx, 1 + s * dy, 6 + s * dz);
    k.line(ax, ay, bx, by, { color: C.text, width: 1.2, dash: "4 2.5" });
  };
  tan(1, 0, 5, 0.9);
  tan(0, 1, 7, 0.7);
  const [px, py] = proj(1, 1, 6);
  k.dot(px, py, { r: 3.5, color: C.text });
  // Beschriftungen an den Kurvenenden, frei von Linien
  const [rx, ry] = proj(-0.4, 1, f(-0.4, 1));
  k.tex("\\text{Steigung } 5", rx, ry + 7, { anchor: "t", size: 13, color: C.rot });
  const [gx, gy] = proj(1, 2, f(1, 2));
  k.tex("\\text{Steigung } 7", gx - 6, gy, { anchor: "r", size: 13, color: C.gruen });

  // Achsenkreuz wie in kubisch-flaeche, hier oben links (dort ist Platz)
  const o = proj(0, 0, 0);
  const dir = (p) => {
    const d = [p[0] - o[0], p[1] - o[1]];
    const n = Math.hypot(...d);
    return [(d[0] / n) * 24, (d[1] / n) * 24];
  };
  const [c0, c1] = [16, 52];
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
