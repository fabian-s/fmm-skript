// Didaktik-Durchgang 2026-12-15, Scherbe 12c (S124): Nachweis der neu in den
// Text aufgenommenen Zahlen (Bericht: reviews/didaktik-2026-12-15/12c.md).
// Aufruf: node scripts/verify/DID12/12c-newton-quasi-momentum.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12, msg = "") => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} != ${b} (tol ${tol})`);

// --- Bemerkung „Kondition und Kosten": Newton auf dem Tal aus 12.3 -----------
// f(x) = (x1^2 + 10 x2^2)/2, Start (5, 1): Gradient (5, 10), H = diag(1, 10).
{
  const x = [5, 1];
  const g = [x[0], 10 * x[1]];
  assert.deepEqual(g, [5, 10]);
  // H d = -g, Gauß für die Diagonalmatrix: jede Komponente durch ihre Krümmung
  const d = [-g[0] / 1, -g[1] / 10];
  assert.deepEqual(d, [-5, -1]);
  assert.deepEqual([x[0] + d[0], x[1] + d[1]], [0, 0]);
  // Gradientenabstieg mit gamma = 0,18 steht nach drei Schritten bei (2,76; -0,51)
  let y = [5, 1];
  for (let k = 0; k < 3; k++) y = [y[0] - 0.18 * y[0], y[1] - 0.18 * 10 * y[1]];
  nah(y[0], 2.76, 5e-3, "x1 nach drei GD-Schritten");
  nah(y[1], -0.51, 5e-3, "x2 nach drei GD-Schritten");
}

// --- Kosten: Cholesky n^3/6 (Kapitel 5, Abschnitt Cholesky) bei n = 10 000 ----
{
  const n = 1e4;
  const ops = n ** 3 / 6;
  assert.equal(Number((ops / 1e11).toFixed(1)), 1.7, "n^3/6 ist rund 1,7·10^11");
  assert.equal(n * n, 1e8);
}

// --- BFGS in einer Dimension ist der Kehrwert des Differenzenquotienten ------
// B+ = (1 - rho s y) B (1 - rho y s) + rho s^2 mit rho = 1/(y s)
{
  for (const [s, y, B] of [[0.5, 0.25, 1], [-2, -7, 3.3], [1.5, 4, -0.2]]) {
    const rho = 1 / (y * s);
    nah(1 - rho * s * y, 0, 1e-15, "Klammer verschwindet");
    const Bneu = (1 - rho * s * y) * B * (1 - rho * y * s) + rho * s * s;
    nah(Bneu, s / y, 1e-12, "B+ = s/y unabhängig von B");
  }
}

// --- Momentum: gleichgerichtete und wechselnde Gradienten --------------------
// v+ = alpha v - gamma g_k; konstantes g: |v| -> gamma g/(1-alpha);
// g_k = (-1)^k g: |v| -> gamma g/(1+alpha).
{
  const alpha = 0.9, gamma = 1, g = 1;
  let v = 0, w = 0;
  for (let k = 0; k < 2000; k++) {
    v = alpha * v - gamma * g;
    w = alpha * w - gamma * (k % 2 === 0 ? g : -g);
  }
  nah(Math.abs(v), 10, 1e-9, "konstanter Gradient: Faktor 1/(1-alpha) = 10");
  nah(Math.abs(w), 1 / 1.9, 1e-9, "wechselnder Gradient: Faktor 1/(1+alpha)");
  nah(1 / 1.9, 0.53, 5e-3, "1/1,9 ist rund 0,53");
  // Partialsumme: v^(k) = -gamma g (1 + alpha + ... + alpha^(k-1))
  let u = 0, summe = 0;
  for (let k = 0; k < 7; k++) { u = alpha * u - gamma * g; summe += alpha ** k; }
  nah(u, -gamma * g * summe, 1e-12, "geometrische Partialsumme");
}

// --- Zahlfrage: Gradientenabstieg auf f = (x1^2 + 5 x2^2)/2, gamma = 1/L -----
// Start (5; 1): x2 ist nach einem Schritt null, x1 schrumpft je Schritt um 0,8.
{
  const f = ([a, b]) => 0.5 * (a * a + 5 * b * b);
  let x = [5, 1];
  const f0 = f(x);
  nah(f0, 15, 0, "f(x0)");
  let k = 0;
  while (f(x) > 1e-6 * f0) {
    x = [x[0] - (1 / 5) * x[0], x[1] - (1 / 5) * 5 * x[1]];
    k++;
    if (k === 1) { nah(x[1], 0, 1e-15, "x2 nach einem Schritt"); nah(x[0], 4, 1e-12, "x1 nach einem Schritt"); }
    nah(f(x), 12.5 * 0.64 ** k, 1e-12, "f(x^(k)) = 12,5 · 0,64^k");
  }
  assert.equal(k, 31, "31 Schritte bis f <= 1e-6 f0");
  // Handrechnung: 0,64^k <= 1,2e-6  <=>  k >= ln(1,2e-6)/ln(0,64)
  nah(1e-6 * 15 / 12.5, 1.2e-6, 1e-18, "Schwelle");
  const grenze = Math.log(1.2e-6) / Math.log(0.64);
  nah(grenze, 30.5, 0.06, "k >= 30,5");
  assert.equal(Math.ceil(grenze), 31);
}

// --- Vertiefung affine Invarianz: Newton-Schritt in neuen Koordinaten --------
// x = A y: Gradient g A, Hesse A^T H A; Schritt in y ist A^{-1} mal Schritt in x.
{
  const A = [[2, 1], [0, 0.5]], H = [[4, 2], [2, 6]], g = [3, -1];
  const inv = ([[a, b], [c, d]]) => { const D = a * d - b * c; return [[d / D, -b / D], [-c / D, a / D]]; };
  const mul = (P, Q) => P.map((r) => Q[0].map((_, j) => r[0] * Q[0][j] + r[1] * Q[1][j]));
  const mv = (P, v) => P.map((r) => r[0] * v[0] + r[1] * v[1]);
  const T = ([[a, b], [c, d]]) => [[a, c], [b, d]];
  const dx = mv(inv(H), g).map((t) => -t);
  const gy = mv(T(A), g); // (g A)^T = A^T g^T
  const Hy = mul(mul(T(A), H), A);
  const dy = mv(inv(Hy), gy).map((t) => -t);
  const soll = mv(inv(A), dx);
  nah(dy[0], soll[0], 1e-12, "Newton-Schritt, Komponente 1");
  nah(dy[1], soll[1], 1e-12, "Newton-Schritt, Komponente 2");
  // Gradientenschritt transformiert sich NICHT so: -gy != A^{-1}(-g^T)
  const gdSoll = mv(inv(A), g.map((t) => -t));
  assert.ok(Math.abs(-gy[0] - gdSoll[0]) > 0.1 || Math.abs(-gy[1] - gdSoll[1]) > 0.1);
}

console.log("12c-newton-quasi-momentum: alle Prüfungen bestanden");
