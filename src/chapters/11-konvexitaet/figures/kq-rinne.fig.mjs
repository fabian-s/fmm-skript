/**
 * Randbild zu S115, Absatz „Eindeutig muss die Minimalstelle … nicht sein":
 * Kleinste-Quadrate-Verlust mit zwei gleichen Spalten,
 * A = (1 1; 2 2; 3 3), y = (1, 2, 3)ᵀ: f(w) = ‖Aw − y‖² = 14 (w₁ + w₂ − 1)².
 * Am Boden der Rinne die Gerade w₁ + w₂ = 1 mit Wert 0 (orange); (0,0) und
 * (1,1) gleich hoch (Wert 14). Prüfung: scripts/verify/FIG/d.mjs.
 */
export const A = [
  [1, 1],
  [2, 2],
  [3, 3],
];
export const yv = [1, 2, 3];
export const f = (a, b) => 14 * (a + b - 1) ** 2;

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 200,
    alt: "Fläche über der w1-w2-Ebene in Form einer geraden Rinne. Ihr Boden ist die orange Gerade w1 + w2 = 1 mit Höhe 0. Die Punkte über (0, 0) und (1, 1) liegen beiderseits der Rinne gleich hoch, in Höhe 14.",
  });
  const { C } = k;
  // Koordinaten längs (u) und quer (s) zur Rinne:
  // u = (w1 − w2)/√2, s = (w1 + w2 − 1)/√2, also f = 28 s².
  const r2 = Math.SQRT2;
  const toUS = (w1, w2) => [(w1 - w2) / r2, (w1 + w2 - 1) / r2];
  const g = (u, s_) => 28 * s_ * s_;
  const line = (n, h) => Array.from({ length: n + 1 }, (_, i) => h(i / n));
  const proj = k.surface({
    f: g,
    xr: [-1, 1],
    yr: [-0.85, 0.85],
    zScale: 0.035,
    nx: 16,
    ny: 18,
    grid: 4,
    az: -35,
    el: 40,
    rect: { x: 4, y: 4, w: k.w - 8, h: k.h - 30 },
    curves: [{ pts: line(30, (t) => [-1 + 2 * t, 0]), color: C.orange, width: 2.6 }],
    points: [
      { x: toUS(0, 0)[0], y: toUS(0, 0)[1], color: C.rot, r: 4 },
      { x: toUS(1, 1)[0], y: toUS(1, 1)[1], color: C.rot, r: 4 },
    ],
  });
  const P = (w1, w2, z) => proj(...toUS(w1, w2), z);
  const [ax, ay] = P(0, 0, f(0, 0));
  k.tex("f(0,0) = 14", ax + 6, ay + 4, { anchor: "tl", size: 14, color: C.rot, bg: true });
  const [bx, by] = P(1, 1, f(1, 1));
  k.tex("f(1,1) = 14", bx + 6, by - 2, { anchor: "bl", size: 14, color: C.rot, bg: true });
  const [cx, cy] = proj(-0.5, 0, 0);
  k.tex("w_1 + w_2 = 1", cx + 6, cy - 12, { anchor: "b", size: 14, color: C.orange, bg: true });
  // Achsenkreuz unten links: Richtungen von w1 und w2
  const o = P(0, 0, 0);
  const dir = (p) => {
    const d = [p[0] - o[0], p[1] - o[1]];
    const n = Math.hypot(...d);
    return [(d[0] / n) * 22, (d[1] / n) * 22];
  };
  const [c0, c1] = [30, k.h - 16];
  for (const [p, lab] of [
    [P(1, 0, 0), "w_1"],
    [P(0, 1, 0), "w_2"],
  ]) {
    const [dx, dy] = dir(p);
    k.arrow(c0, c1, c0 + dx, c1 + dy, { color: C.achse, width: 1.2, head: 5 });
    k.tex(lab, c0 + dx * 1.45, c1 + dy * 1.45, { anchor: "c", color: C.achse, size: 13 });
  }
  return k.svg();
}
