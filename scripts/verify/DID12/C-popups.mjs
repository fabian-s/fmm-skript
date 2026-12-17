// Didaktik-Durchgang 2026-12-15, Phase C: Nachweis der Zahlen in den sieben
// neuen Konzept-Pop-ups (Bericht: reviews/didaktik-2026-12-15/C-popups.md §3;
// angelegt in Phase D, Teil 1). Jede Zahl wird neu gerechnet und zusätzlich
// im Pop-up-Text gesucht, damit eine spätere Textänderung hier auffällt.
// Aufruf: node scripts/verify/DID12/C-popups.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const pop = (id) => readFileSync(join(repo, "src/concepts", `${id}.mdx`), "utf8");
const steht = (id, s) => assert.ok(pop(id).includes(s), `${id}.mdx: „${s}" fehlt`);
const nah = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} != ${b} (tol ${tol})`);
const deZahl = (x, d) => x.toFixed(d).replace(".", "{,}");

/* diagonalizable: (2 1; 0 3) mit P = [(1,0) (1,1)] gibt P⁻¹AP = diag(2, 3);
   (2 1; 0 2) hat zum doppelten Eigenwert 2 nur den Eigenraum span (1, 0). */
{
  const A = [[2, 1], [0, 3]];
  const P = [[1, 1], [0, 1]]; // Spalten (1,0) und (1,1)
  const Pinv = [[1, -1], [0, 1]];
  const mal = (X, Y) => X.map((r) => Y[0].map((_, j) => r.reduce((s, x, k) => s + x * Y[k][j], 0)));
  assert.deepEqual(mal(P, Pinv), [[1, 0], [0, 1]]);
  assert.deepEqual(mal(mal(Pinv, A), P), [[2, 0], [0, 3]]);
  // J = (2 1; 0 2): J − 2I = (0 1; 0 0) hat Rang 1, Eigenraum also eindimensional.
  const JminusL = [[0, 1], [0, 0]];
  assert.equal(JminusL[0][0] * JminusL[1][1] - JminusL[0][1] * JminusL[1][0], 0);
  steht("diagonalizable", "\\diag(2, 3)");
}

/* rayleigh-quotient: A = (2 1; 1 2), x = (1; 0,9): Winkel zu (1,1) ≈ 3,01°,
   R(x) = 2,99448, Abstand zum Eigenwert 3 rund 0,0055. */
{
  const x = [1, 0.9];
  const Ax = [2 * x[0] + x[1], x[0] + 2 * x[1]];
  const R = (x[0] * Ax[0] + x[1] * Ax[1]) / (x[0] ** 2 + x[1] ** 2);
  nah(R, 2.99448, 5e-6, "R(x)");
  nah(3 - R, 0.0055, 5e-5, "3 − R(x)");
  const winkel = (Math.acos((x[0] + x[1]) / (Math.hypot(...x) * Math.SQRT2)) * 180) / Math.PI;
  nah(winkel, 3.01, 5e-3, "Winkel zu (1, 1) in Grad");
  steht("rayleigh-quotient", "2{,}9945");
  steht("rayleigh-quotient", "0{,}0055");
  steht("rayleigh-quotient", "3^\\circ");
}

/* chebyshev-polynomials: T₂ = 2x² − 1, T₃ = 4x³ − 3x über die Rekursion und
   T_k(cos t) = cos(kt); Knoten für n = 4: ±0,383, ±0,924. */
{
  const T = (k, x) => (k === 0 ? 1 : k === 1 ? x : 2 * x * T(k - 1, x) - T(k - 2, x));
  for (const x of [-0.9, -0.3, 0.2, 0.7]) {
    nah(T(2, x), 2 * x * x - 1, 1e-14, "T₂");
    nah(T(3, x), 4 * x ** 3 - 3 * x, 1e-14, "T₃");
    nah(T(5, x), Math.cos(5 * Math.acos(x)), 1e-12, "T₅ = cos(5 arccos x)");
  }
  const knoten = [1, 2, 3, 4].map((i) => Math.cos(((2 * i - 1) * Math.PI) / 8));
  assert.deepEqual(knoten.map((k) => deZahl(Math.abs(k), 3)).sort(), ["0{,}383", "0{,}383", "0{,}924", "0{,}924"]);
  for (const k of knoten) nah(T(4, k), 0, 1e-14, "Knoten sind Nullstellen von T₄");
  steht("chebyshev-polynomials", "0{,}383");
  steht("chebyshev-polynomials", "0{,}924");
  steht("chebyshev-polynomials", "T_3(x) = 4x^3 - 3x");
}

/* chebyshev-inequality: ε = 2σ gibt die Schranke 1/4; bei der Normalverteilung
   ist P(|X − μ| ≥ 2σ) = 0,0455 ≈ 0,046. */
{
  const erf = (z) => {
    // Reihe, für |z| ≤ 3 auf 1e-12 genau
    let s = 0, t = z, n = 0;
    while (Math.abs(t) > 1e-17) { s += t / (2 * n + 1); n++; t *= (-z * z) / n; }
    return (2 / Math.sqrt(Math.PI)) * s;
  };
  const p2 = 1 - erf(2 / Math.SQRT2);
  nah(p2, 0.0455, 5e-5, "P(|Z| ≥ 2)");
  assert.equal(deZahl(p2, 3), "0{,}046");
  assert.equal(1 / 2 ** 2, 0.25);
  steht("chebyshev-inequality", "0{,}046");
  steht("chebyshev-inequality", "1/4");
}

/* generalized-linear-model: Logit-Link, xᵀβ = 2 ⇒ π = 1/(1 + e⁻²) ≈ 0,88. */
{
  const pi = 1 / (1 + Math.exp(-2));
  nah(pi, 0.8808, 5e-5, "π");
  assert.equal(deZahl(pi, 2), "0{,}88");
  steht("generalized-linear-model", "\\approx 0{,}88");
}

/* design-matrix: Gerade durch (1,1), (2,2), (3,2): X = [1 1; 1 2; 1 3], y = (1,2,2),
   voller Spaltenrang, KQ-Lösung β = (2/3, 1/2). */
{
  const X = [[1, 1], [1, 2], [1, 3]];
  const y = [1, 2, 2];
  const XtX = [[3, 6], [6, 14]];
  const Xty = [5, 11];
  X.forEach((r, i) => assert.deepEqual(r, [1, i + 1]));
  assert.deepEqual([X.reduce((s, r) => s + r[0] * r[0], 0), X.reduce((s, r) => s + r[0] * r[1], 0), X.reduce((s, r) => s + r[1] * r[1], 0)], [3, 6, 14]);
  assert.deepEqual([y.reduce((s, v) => s + v, 0), X.reduce((s, r, i) => s + r[1] * y[i], 0)], Xty);
  const det = XtX[0][0] * XtX[1][1] - XtX[0][1] * XtX[1][0];
  assert.equal(det, 6, "XᵀX invertierbar, also voller Spaltenrang");
  nah((XtX[1][1] * Xty[0] - XtX[0][1] * Xty[1]) / det, 2 / 3, 1e-15, "β₀");
  nah((XtX[0][0] * Xty[1] - XtX[1][0] * Xty[0]) / det, 1 / 2, 1e-15, "β₁");
  steht("design-matrix", "$(1, 1)$, $(2, 2)$, $(3, 2)$");
}

/* b-spline: Hutfunktionen auf 0, 1, 2; 1·B₁ + 3·B₂ + 2·B₃ ist der Streckenzug
   durch (0,1), (1,3), (2,2); Zerlegung der Eins. */
{
  const hut = (k) => (x) => Math.max(0, 1 - Math.abs(x - k));
  const B = [hut(0), hut(1), hut(2)];
  const s = (x) => 1 * B[0](x) + 3 * B[1](x) + 2 * B[2](x);
  assert.deepEqual([s(0), s(1), s(2)], [1, 3, 2]);
  nah(s(0.5), 2, 1e-15, "linear zwischen 0 und 1");
  nah(s(1.5), 2.5, 1e-15, "linear zwischen 1 und 2");
  for (const x of [0, 0.3, 1, 1.7, 2]) nah(B.reduce((t, b) => t + b(x), 0), 1, 1e-15, "Zerlegung der Eins");
  steht("b-spline", "$1 \\cdot B_1 + 3 \\cdot B_2 + 2 \\cdot B_3$");
}

console.log("DID12 C-popups: ok");
