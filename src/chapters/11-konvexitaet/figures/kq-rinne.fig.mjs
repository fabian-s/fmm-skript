/**
 * Randbild zu S115, Absatz „Eindeutig muss die Minimalstelle … nicht sein":
 * Kleinste-Quadrate-Verlust mit zwei gleichen Spalten,
 * X = (1 1; 2 2; 3 3), y = (1, 2, 3)ᵀ: f(β) = ‖y − Xβ‖₂² = 14 (β₁ + β₂ − 1)².
 * Am Boden der Rinne die Gerade β₁ + β₂ = 1 mit Wert 0 (orange); (0,0) und
 * (1,1) gleich hoch (Wert 14), beide auf der roten Höhenlinie f = 14; darunter
 * der Boden mit den Höhenlinien und das Lot von (0,0) (Konventionen der
 * Erklärvideos, wie kubisch-flaeche). Prüfung: scripts/verify/FIG/d.mjs.
 */
export const A = [
  [1, 1],
  [2, 2],
  [3, 3],
];
export const yv = [1, 2, 3];
export const f = (a, b) => 14 * (a + b - 1) ** 2;

// Kamera 40° neben den Eigenrichtungen (längs/quer zur Rinne), steil genug, um
// in beide Wände hineinzusehen
const AZ = -40;
const EL = 52;
const RECT = { x: 4, y: 4, w: 224, h: 170 };

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 200,
    alt: "Fläche über der β1-β2-Ebene in Form einer geraden Rinne über einem grauen Boden mit parallelen Höhenlinien. Ihr Boden ist die orange Gerade β1 + β2 = 1 mit Höhe 0. Die Punkte über (0, 0) und (1, 1) liegen beiderseits der Rinne gleich hoch, in Höhe 14, jeder auf einer roten Höhenlinie längs der Rinne; vom vorderen Punkt führt ein gestricheltes Lot zum Boden.",
  });
  const { C } = k;
  // Koordinaten längs (u) und quer (s) zur Rinne:
  // u = (w1 − w2)/√2, s = (w1 + w2 − 1)/√2, also f = 28 s².
  const r2 = Math.SQRT2;
  const toUS = (w1, w2) => [(w1 - w2) / r2, (w1 + w2 - 1) / r2];
  const g = (u, s_) => 28 * s_ * s_;
  const line = (n, h) => Array.from({ length: n + 1 }, (_, i) => h(i / n));
  // Höhenlinie f = 14 (s = ±1/√2): liegt durch beide Punkte
  const h14 = (sg) => ({ pts: line(30, (t) => [-1 + 2 * t, sg * Math.SQRT1_2]), color: C.rot, width: 1.2 });
  const proj = k.surface({
    f: g,
    xr: [-1, 1],
    yr: [-0.85, 0.85],
    zScale: 0.025,
    nx: 16,
    ny: 18,
    // Konventionen der Erklärvideos (wie kubisch-flaeche): Boden mit Höhenlinien,
    // dieselben Linien auf der Fläche, Lot vom vorderen Punkt (das hintere liegt
    // hinter der Rinnenwand); beide Punkte auf derselben roten Höhenlinie f = 14
    grid: 0,
    floor: { z: -9, levels: [7, 14] },
    levels: { values: [7], n: 30 },
    az: AZ,
    el: EL,
    rect: RECT,
    curves: [h14(-1), h14(1), { pts: line(30, (t) => [-1 + 2 * t, 0]), color: C.orange, width: 2.6 }],
    points: [
      { x: toUS(0, 0)[0], y: toUS(0, 0)[1], color: C.rot, r: 4, drop: true },
      { x: toUS(1, 1)[0], y: toUS(1, 1)[1], color: C.rot, r: 4 },
    ],
  });
  const P = (w1, w2, z) => proj(...toUS(w1, w2), z);
  const [ax, ay] = P(0, 0, f(0, 0));
  k.tex("f(0,0) = 14", ax - 9, ay + 3, { anchor: "tr", size: 14, color: C.rot });
  const [bx, by] = P(1, 1, f(1, 1));
  k.tex("f(1,1) = 14", bx + 6, by - 2, { anchor: "bl", size: 14, color: C.rot });
  // links über dem hinteren Ende der Nulllinie (dort ist frei)
  const [cx, cy] = proj(-1, 0, 0);
  k.tex("\\beta_1 + \\beta_2 = 1", cx + 14, cy - 8, { anchor: "b", size: 14, color: C.orange });
  // Punkte obenauf (der vordere liegt sonst halb unter dem Rand der Vorderwand)
  k.dot(ax, ay, { r: 4, color: C.rot });
  k.dot(bx, by, { r: 4, color: C.rot });
  // Achsenkreuz unten links: Richtungen von β1 und β2
  const o = P(0, 0, 0);
  const dir = (p) => {
    const d = [p[0] - o[0], p[1] - o[1]];
    const n = Math.hypot(...d);
    return [(d[0] / n) * 22, (d[1] / n) * 22];
  };
  const [c0, c1] = [30, k.h - 16];
  for (const [p, lab] of [
    [P(1, 0, 0), "\\beta_1"],
    [P(0, 1, 0), "\\beta_2"],
  ]) {
    const [dx, dy] = dir(p);
    k.arrow(c0, c1, c0 + dx, c1 + dy, { color: C.achse, width: 1.2, head: 5 });
    k.tex(lab, c0 + dx * 1.45, c1 + dy * 1.45, { anchor: "c", color: C.achse, size: 13 });
  }
  return k.svg();
}
