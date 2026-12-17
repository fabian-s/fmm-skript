/**
 * Hilfen für die Ellipsenbilder in Kap. 3: Bild des Einheitskreises unter einer
 * 2×2-Matrix und ihre Halbachsen (Singulärwerte, linke Singulärvektoren).
 */

/** Bild des Einheitskreises unter A = [[a, b], [c, d]] als Datenpunkte */
export function circleImage(A, n = 160) {
  const [[a, b], [c, d]] = A;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n;
    const x = Math.cos(t);
    const y = Math.sin(t);
    pts.push([a * x + b * y, c * x + d * y]);
  }
  return pts;
}

/**
 * Halbachsen der Bildellipse: Eigenzerlegung von A Aᵀ (symmetrisch 2×2).
 * Rückgabe [{ s, u }, { s, u }] mit s1 ≥ s2 und Einheitsrichtung u.
 */
export function semiAxes(A) {
  const [[a, b], [c, d]] = A;
  const p = a * a + b * b;
  const q = a * c + b * d;
  const r = c * c + d * d;
  const m = (p + r) / 2;
  const disc = Math.sqrt(((p - r) / 2) ** 2 + q * q);
  const l1 = m + disc;
  const l2 = m - disc;
  const vec = (l) => {
    const v = Math.abs(q) > 1e-14 ? [q, l - p] : p >= r ? (l === l1 ? [1, 0] : [0, 1]) : l === l1 ? [0, 1] : [1, 0];
    const nv = Math.hypot(...v);
    return [v[0] / nv, v[1] / nv];
  };
  return [
    { s: Math.sqrt(l1), u: vec(l1) },
    { s: Math.sqrt(Math.max(0, l2)), u: vec(l2) },
  ];
}
