// Didaktik-Durchgang 2026-12-15, Scherbe 10a (S101–S103): Nachweis der neu in den
// Text aufgenommenen Zahlen (Bericht: reviews/didaktik-2026-12-15/10a.md).
// Aufruf: node scripts/verify/DID12/10a-ableitung-gradient-jacobi.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);

// --- S101: f(x) = x² an x = 1, Rest h² ---------------------------------------
for (const [h, rest] of [[0.1, 0.01], [0.01, 0.0001]]) {
  nah((1 + h) ** 2 - 1 - 2 * h, rest);
}
// g(h) = 3h ist nicht o(h): Quotient bleibt 3; g(h) = h²: Quotient h.
for (const h of [0.1, 0.01, 0.001]) { nah((3 * h) / h, 3); nah((h * h) / h, h); }
// Zahlfrage S101: x = 0,6, h = 0,6
nah(Math.abs((1.2) ** 2 - 0.36 - 1.2 * 0.6) / 0.6, 0.6);
nah(((1.2) ** 2 - 0.36) / 0.6, 1.8);

// --- S102: f(x) = x1² + 3x1x2 + 2x2² ----------------------------------------
const f = (a, b) => a * a + 3 * a * b + 2 * b * b;
// eingefrorene Schnitte durch (1, 1)
for (const t of [-1, 0.3, 2]) {
  nah(f(t, 1), t * t + 3 * t + 2);
  nah(f(1, t), 1 + 3 * t + 2 * t * t);
}
// partielle Ableitungen in (1, 1) per zentraler Differenz: 5 und 7
const e = 1e-6;
nah((f(1 + e, 1) - f(1 - e, 1)) / (2 * e), 5, 1e-8);
nah((f(1, 1 + e) - f(1, 1 - e)) / (2 * e), 7, 1e-8);
// Richtungsableitung längs d* = (5,7)/√74 ist √74 ≈ 8,60 und größer als 5 und 7
const n74 = Math.hypot(5, 7);
nah(n74, Math.sqrt(74));
assert.equal(n74.toFixed(2), "8.60");
nah((5 * 5 + 7 * 7) / n74, n74);
assert.ok(n74 > 7);
// Sattel: f(t,0) = t² > 0, f(3t,−2t) = −t² < 0; det A = −1/4
for (const t of [-2, 0.5, 1, 3]) { nah(f(t, 0), t * t); nah(f(3 * t, -2 * t), -t * t); }
nah(1 * 2 - 1.5 * 1.5, -0.25);
// Abstieg: Schritt θ − αAθ = (I − αA)θ; Eigenvektor wird mit 1 − αλ multipliziert
{
  const A = [[2, 1], [1, 3]];
  const lam = [(5 + Math.sqrt(5)) / 2, (5 - Math.sqrt(5)) / 2];
  const alpha = 0.3;
  for (const l of lam) {
    const v = [1, l - 2]; // (A − lI)v = 0, erste Zeile: (2−l)·1 + 1·(l−2) = 0
    const Av = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
    nah(Av[0], l * v[0], 1e-12); nah(Av[1], l * v[1], 1e-12);
    nah(v[0] - alpha * Av[0], (1 - alpha * l) * v[0], 1e-12);
    nah(v[1] - alpha * Av[1], (1 - alpha * l) * v[1], 1e-12);
  }
  nah(Math.cos(Math.PI / 3), 0.5);
}

// --- S103: f(x) = (x1x2, x1 + x2, x1²) --------------------------------------
{
  const F = (a, b) => [a * b, a + b, a * a];
  const J = (a, b) => [[b, a], [1, 1], [2 * a, 0]];
  // Jacobimatrix gegen zentrale Differenzen an (1, 2)
  const Jx = J(1, 2);
  for (let i = 0; i < 3; i++) {
    nah((F(1 + e, 2)[i] - F(1 - e, 2)[i]) / (2 * e), Jx[i][0], 1e-8);
    nah((F(1, 2 + e)[i] - F(1, 2 - e)[i]) / (2 * e), Jx[i][1], 1e-8);
  }
  const h = [0.1, 0];
  const Jh = Jx.map((z) => z[0] * h[0] + z[1] * h[1]);
  [0.2, 0.1, 0.2].forEach((v, i) => nah(Jh[i], v));
  const d = F(1.1, 2).map((v, i) => v - F(1, 2)[i]);
  [0.2, 0.1, 0.21].forEach((v, i) => nah(d[i], v, 1e-12));
}
// Quadrieren: ‖r(h)‖ = ‖h‖², det J(1; 0,5) = 5, Faktor 4 beim Halbieren
{
  const F = (a, b) => [a * a - b * b, 2 * a * b];
  const x0 = [1, 0.5];
  const r = (h) => {
    const y = F(x0[0] + h[0], x0[1] + h[1]), y0 = F(...x0);
    return Math.hypot(y[0] - y0[0] - (2 * h[0] - 1 * h[1]), y[1] - y0[1] - (1 * h[0] + 2 * h[1]));
  };
  for (const h of [[0.1, 0.1], [0.3, -0.2]]) {
    nah(r(h), h[0] ** 2 + h[1] ** 2, 1e-12);
    nah(r(h) / r(h.map((v) => v / 2)), 4, 1e-9);
  }
  nah(2 * 2 - (-1) * 1, 5);
}
console.log("10a-ableitung-gradient-jacobi: ok");
