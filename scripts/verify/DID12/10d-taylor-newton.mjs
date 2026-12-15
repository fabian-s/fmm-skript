// Didaktik-Durchgang 2026-12-15, Scherbe 10d (S108–S109): Nachweis der neu in den
// Text aufgenommenen Zahlen (Bericht: reviews/didaktik-2026-12-15/10d.md).
// Aufruf: node scripts/verify/DID12/10d-taylor-newton.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);
const rund = (v, d) => Number(v.toFixed(d));

// --- S108, Beispiel „Taylorpolynom zweiter Ordnung von Hand" ------------------
// f(x) = x1 * exp(x2), Entwicklungspunkt (1, 0)
const f = (a, b) => a * Math.exp(b);
const grad = (a, b) => [Math.exp(b), a * Math.exp(b)];
const hess = (a, b) => [[0, Math.exp(b)], [Math.exp(b), a * Math.exp(b)]];
const x0 = [1, 0];
nah(f(...x0), 1);
assert.deepEqual(grad(...x0), [1, 1]);
assert.deepEqual(hess(...x0), [[0, 1], [1, 1]]);
// Gradient und Hesse-Matrix gegen zentrale Differenzen
{
  const e = 1e-5;
  const g = grad(...x0), H = hess(...x0);
  nah((f(1 + e, 0) - f(1 - e, 0)) / (2 * e), g[0], 1e-8);
  nah((f(1, e) - f(1, -e)) / (2 * e), g[1], 1e-8);
  const gp = (a, b) => grad(a, b);
  nah((gp(1 + e, 0)[0] - gp(1 - e, 0)[0]) / (2 * e), H[0][0], 1e-8);
  nah((gp(1 + e, 0)[1] - gp(1 - e, 0)[1]) / (2 * e), H[0][1], 1e-8);
  nah((gp(1, e)[0] - gp(1, -e)[0]) / (2 * e), H[1][0], 1e-8);
  nah((gp(1, e)[1] - gp(1, -e)[1]) / (2 * e), H[1][1], 1e-8);
}
function taylor(h) {
  const g = grad(...x0), H = hess(...x0);
  const lin = g[0] * h[0] + g[1] * h[1];
  const quad = h[0] * (H[0][0] * h[0] + H[0][1] * h[1]) + h[1] * (H[1][0] * h[0] + H[1][1] * h[1]);
  const wahr = f(x0[0] + h[0], x0[1] + h[1]);
  return { lin, quad, T1: 1 + lin, T2: 1 + lin + quad / 2, wahr,
    e1: Math.abs(wahr - 1 - lin), e2: Math.abs(wahr - 1 - lin - quad / 2) };
}
const A = taylor([0.1, 0.2]);
nah(A.lin, 0.3); nah(A.quad, 0.08); nah(A.T1, 1.3); nah(A.T2, 1.34);
assert.equal(rund(A.wahr, 4), 1.3435);
assert.equal(rund(A.e1, 4), 0.0435);
assert.equal(rund(A.e2, 4), 0.0035);
// halber Zuwachs (Kasten „Tangentialebene und Quadrik")
const B = taylor([0.05, 0.1]);
nah(B.T1, 1.15); nah(B.T2, 1.16);
assert.equal(rund(B.e1, 4), 0.0104);
assert.equal(rund(B.e2, 5), 0.00043);
assert.equal(rund(A.e1 / B.e1, 1), 4.2);
assert.equal(rund(A.e2 / B.e2, 1), 8.2);

// --- S108, Beispiel „Newton-Schritte von Hand" --------------------------------
// eine Variable: f(x) = x³/3 − x, f' = x² − 1, f'' = 2x, Minimum x* = 1
const schritt = (x) => x - (x * x - 1) / (2 * x);
let x = 2;
const weg = [x];
for (let k = 0; k < 5; k++) {
  const neu = schritt(x);
  nah(neu, (x * x + 1) / (2 * x));               // zusammengefasste Form
  nah(neu - 1, (x - 1) ** 2 / (2 * x), 1e-15);   // Fehlerrekursion
  x = neu; weg.push(x);
}
nah(weg[1], 1.25); nah(weg[2], 1.025);
assert.equal(rund(weg[3], 4), 1.0003);
assert.equal(rund(weg[3] - 1, 4), 0.0003);
// Zahlfrage: Fehler nach Schritt 3, 4, 5
assert.equal((weg[3] - 1).toExponential(2), "3.05e-4");
assert.equal((weg[4] - 1).toExponential(2), "4.65e-8");
assert.ok(weg[4] - 1 > 1e-10 && Math.abs(weg[5] - 1) < 1e-10);
assert.ok(Math.abs(weg[5] - 1) < 2e-15 && Math.abs(weg[5] - 1) > 5e-16); // ≈ 1,1e-15
// Quotient e_k / e_{k-1}² = 1/(2 x_{k-1}) -> 1/(2 x*) = 0,5
nah((weg[4] - 1) / (weg[3] - 1) ** 2, 1 / (2 * weg[3]), 1e-6);
assert.equal(rund((weg[4] - 1) / (weg[3] - 1) ** 2, 2), 0.5);

// zwei Variablen: f = 2x1² + 2x1x2 + 3x2² − 4x1 − 6x2, Start (0, 0)
const gq = (a, b) => [4 * a + 2 * b - 4, 2 * a + 6 * b - 6];
const Hq = [[4, 2], [2, 6]];
assert.deepEqual(gq(0, 0), [-4, -6]);
const det = Hq[0][0] * Hq[1][1] - Hq[0][1] * Hq[1][0];
assert.equal(det, 20);
const rhs = [4, 6];
const d = [(Hq[1][1] * rhs[0] - Hq[0][1] * rhs[1]) / det, (-Hq[1][0] * rhs[0] + Hq[0][0] * rhs[1]) / det];
nah(d[0], 0.6); nah(d[1], 0.8);
nah(4 * d[0], 2.4); nah(2 * d[1], 1.6); nah(2 * d[0], 1.2); nah(6 * d[1], 4.8);
const g1 = gq(d[0], d[1]);
nah(g1[0], 0, 1e-14); nah(g1[1], 0, 1e-14);

console.log("10d-taylor-newton: alle Prüfungen bestanden");

// Nachtrag: Teiler 2x^(k) = 4 / 2,5 / 2,05 in den ersten drei Schritten;
// Kasten „Newton Schritt für Schritt": e_2/e_1² = 1/(2·1,25) = 0,4, während die
// erste Zeile der Widget-Tabelle (Start (2; 1,5), e_0 enthält x2) davon abweicht.
{
  const xs = [2, 1.25, 1.025];
  assert.deepEqual(xs.map((v) => 2 * v), [4, 2.5, 2.05]);
  nah(1 / 4, 0.25); nah(0.25 ** 2 / 2.5, 0.025); assert.equal(rund(0.025 ** 2 / 2.05, 4), 0.0003);
  const e0 = Math.hypot(2 - 1, 1.5), e1 = 0.25, e2 = 0.025;
  nah(e2 / e1 ** 2, 1 / (2 * 1.25));
  assert.ok(Math.abs(e1 / e0 ** 2 - 1 / (2 * 2)) > 0.1); // 0,077 statt 0,25
}
console.log("10d-taylor-newton: Nachtrag bestanden");
