/**
 * Gemeinsame Zeichnung für die Talbilder zickzack-tal (S123) und newton-tal
 * (S124): f(x) = ½(x1² + 10 x2²), Start (5; 1), Gradientenabstieg mit γ = 0,18
 * (@beispiel:zwei-kruemmungen-eine-schrittweite). Gleiche Achsen (x1 und x2 im
 * selben Maßstab), gleiche Höhenlinien, gleiche Farben.
 */
export const f = (x1, x2) => 0.5 * (x1 * x1 + 10 * x2 * x2);
export const START = [5, 1];
export const GAMMA = 0.18;
/** Niveaus der Höhenlinien: f(5; 1) = 17,5 ist das Niveau des Startpunkts */
export const NIVEAUS = [0.5, 2, 4.5, 8, 12.5, 17.5];

/** Iterierte des Gradientenabstiegs, exakt: x ← x − γ ∇f(x), ∇f = (x1, 10 x2) */
export function gdWeg(n = 3, gamma = GAMMA, start = START) {
  const pts = [start];
  for (let i = 0; i < n; i++) {
    const [a, b] = pts[pts.length - 1];
    pts.push([a - gamma * a, b - gamma * 10 * b]);
  }
  return pts;
}

/** Newton-Schritt d = −H⁻¹ ∇f mit H = diag(1, 10) */
export const newtonSchritt = ([a, b]) => [-a / 1, -(10 * b) / 10];

export const W = 240;
export const H = 132;

/** Zeichnet Rahmen, Höhenlinien und Achsen; liefert die Skalen. */
export function tal(k) {
  const { C } = k;
  // gleicher Maßstab in x1 und x2: 240 px für 6,2 Einheiten
  const sx = k.scale([-0.7, 5.5], [0, k.w]);
  const ppu = k.w / 6.2;
  const y0 = 64; // Pixelzeile von x2 = 0
  const sy = (v) => y0 - v * ppu;
  sy.inv = (p) => (y0 - p) / ppu;
  for (const { d } of k.contourPaths(f, sx, sy, NIVEAUS, { n: 100 }))
    k.path(d, { color: C.gitter, width: 1.1 });
  k.line(0, sy(0), k.w, sy(0), { color: C.blass, width: 0.8 });
  k.line(sx(0), 0, sx(0), k.h - 20, { color: C.blass, width: 0.8 });
  k.tex("x_1", k.w - 3, sy(0) + 3, { anchor: "tr", color: C.achse, size: 13 });
  k.tex("x_2", sx(0) + 4, 2, { anchor: "tl", color: C.achse, size: 13 });
  return { sx, sy, P: ([a, b]) => [sx(a), sy(b)] };
}

/** Blauer Weg des Gradientenabstiegs mit Punkten, Start und Minimum beschriftet */
export function zeichneGd(k, { P }, { label = true } = {}) {
  const { C } = k;
  const weg = gdWeg();
  k.poly(weg.map(P), { color: C.blau, width: 1.8 });
  for (const p of weg) k.dot(...P(p), { r: 3, color: C.blau });
  if (label) startLabel(k, P);
  return weg;
}

export function startLabel(k, P) {
  k.tex("\\bx^{(0)}", P(START)[0] - 4, P(START)[1] - 5, { anchor: "br", color: k.C.blau, size: 14 });
}

export function zeichneMinimum(k, { P }) {
  const { C } = k;
  k.dot(...P([0, 0]), { r: 3.6, color: C.gruen });
  k.tex("\\bnull", P([0, 0])[0] - 4, P([0, 0])[1] + 4, { anchor: "tr", color: C.gruen, size: 14 });
}
