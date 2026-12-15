// Didaktik-Durchgang 2026-12-15, Scherbe 13a: Nachweis der neuen Zahlen und
// Aussagen in src/chapters/13-funktionsapproximation/S132.mdx (Einstieg: drei
// Gleichungen der Parabel durch (0,1),(1,2),(2,5); KQ mit Spalten 1 und x) und
// S133.mdx (kleinstes Lagrange-Grundpolynom l_2(x) = x(2-x); gleiche Anpassung
// in roher und orthogonalisierter Polynombasis; Länge der Spalten von
// cbind(1, poly(x, 3))). Die R-Fassung der lm()-Aussage: 13a-poly-lm.R.
import assert from "node:assert/strict";

const close = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) <= tol, `${a} ≉ ${b}`);

// --- S132-Einstieg: a = (1, 0, 1) löst die drei Gleichungen, und nur dieses a.
const X = [0, 1, 2], Y = [1, 2, 5];
const a = [1, 0, 1];
X.forEach((x, i) => close(a[0] + a[1] * x + a[2] * x * x, Y[i]));
close(a[0], 1); close(a[0] + a[1] + a[2], 2); close(a[0] + 2 * a[1] + 4 * a[2], 5);
// Determinante der 3x3-Vandermonde-Matrix zu 0,1,2 ist (1-0)(2-0)(2-1) = 2 ≠ 0.
const det3 = (m) =>
  m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
  m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
  m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
close(det3(X.map((x) => [1, x, x * x])), 2);

// --- S133: l_2 zu den Stellen 0,1,2 ist x(2-x).
const l2 = (x) => x * (2 - x);
close(l2(0), 0); close(l2(1), 1); close(l2(2), 0);
close(l2(0.5), 0.75);
// Lagrange-Formel als unabhängige Kontrolle
const l2Lagrange = (x) => ((x - 0) * (x - 2)) / ((1 - 0) * (1 - 2));
for (let x = -1; x <= 3; x += 0.01) close(l2(x), l2Lagrange(x), 1e-12);
// „verstärkt wird noch nichts": |l_2| ≤ 1 auf [0,2], Maximum 1 bei x = 1.
let maxAbs = 0;
for (let i = 0; i <= 2000; i++) maxAbs = Math.max(maxAbs, Math.abs(l2(i / 1000)));
close(maxAbs, 1);
// Parabel durch (0,1),(1,2+d),(2,5) minus Parabel durch (0,1),(1,2),(2,5) = d*l_2
const interp = (y) => { const a3 = (y[0] - 2 * y[1] + y[2]) / 2; return [y[0], y[1] - y[0] - a3, a3]; };
const d = 0.1, p0 = interp(Y), p1 = interp([1, 2 + d, 5]);
for (const x of [0.25, 0.5, 1.3, 1.9]) {
  const ev = (c) => c[0] + c[1] * x + c[2] * x * x;
  close(ev(p1) - ev(p0), d * l2(x), 1e-12);
}

// --- KQ: rohe Potenzen gegen orthogonalisierte Spalten (wie poly()).
const n = 12, xs = Array.from({ length: n }, (_, i) => i / (n - 1));
const ys = xs.map((x, i) => Math.sin(2 * Math.PI * x) + 0.1 * Math.cos(7 * i)); // deterministische „Störung"
const dot = (u, v) => u.reduce((s, ui, i) => s + ui * v[i], 0);
const raw = [0, 1, 2, 3].map((k) => xs.map((x) => x ** k));
// Gram-Schmidt (modifiziert) auf den Spalten 1, x, x^2, x^3
const Q = [];
for (const col of raw) {
  let v = [...col];
  for (const q of Q) { const r = dot(q, v); v = v.map((vi, i) => vi - r * q[i]); }
  const nv = Math.sqrt(dot(v, v));
  Q.push(v.map((vi) => vi / nv));
}
// Angepasste Werte über die orthonormale Basis: Projektion Q Q^T y
const fitQ = xs.map((_, i) => Q.reduce((s, q) => s + dot(q, ys) * q[i], 0));
// Angepasste Werte über die rohe Basis: Normalengleichungen per Gauß
const G = raw.map((u) => raw.map((v) => dot(u, v)));
const rhs = raw.map((u) => dot(u, ys));
const M = G.map((row, i) => [...row, rhs[i]]);
for (let c = 0; c < 4; c++) {
  let p = c; for (let r = c + 1; r < 4; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
  [M[c], M[p]] = [M[p], M[c]];
  for (let r = c + 1; r < 4; r++) { const f = M[r][c] / M[c][c]; for (let k = c; k <= 4; k++) M[r][k] -= f * M[c][k]; }
}
const beta = Array(4).fill(0);
for (let r = 3; r >= 0; r--) { let s = M[r][4]; for (let k = r + 1; k < 4; k++) s -= M[r][k] * beta[k]; beta[r] = s / M[r][r]; }
const fitRaw = xs.map((_, i) => raw.reduce((s, col, k) => s + beta[k] * col[i], 0));
fitQ.forEach((v, i) => close(v, fitRaw[i], 1e-8)); // dieselbe Kurve
// … aber andere Koeffizienten:
const gamma = Q.map((q) => dot(q, ys));
assert.ok(gamma.some((g, k) => Math.abs(g - beta[k]) > 1e-3), "Koeffizienten unterscheiden sich");
// Die Anpassung ist keine Interpolation (n > K): Residuen nicht null.
assert.ok(fitRaw.some((v, i) => Math.abs(v - ys[i]) > 1e-3));

// --- KQ mit Spalten 1 und x ist die Regressionsgerade (Steigung = S_xy / S_xx).
const mx = xs.reduce((s, v) => s + v, 0) / n, my = ys.reduce((s, v) => s + v, 0) / n;
const sxy = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0), sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
const b1 = sxy / sxx, b0 = my - b1 * mx;
// Normalengleichungen für B = (1, x)
const s1 = n, sx = n * mx, sx2 = dot(xs, xs), sy = n * my, sxyRaw = dot(xs, ys);
const detN = s1 * sx2 - sx * sx;
close((sx2 * sy - sx * sxyRaw) / detN, b0, 1e-10);
close((s1 * sxyRaw - sx * sy) / detN, b1, 1e-10);

console.log("DID12/13a-interpolation-basis: alle Prüfungen bestanden.");
