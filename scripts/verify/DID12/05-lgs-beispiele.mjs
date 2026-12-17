/**
 * Didaktik-Durchgang 2026-12-15, Kapitel 5 (src/chapters/05-lgs/S52–S54.mdx).
 * Prüft die neuen bzw. geänderten Zahlen:
 *  1. S52: explizite Inverse kostet rund n^3 statt n^3/3 Multiplikationen (Faktor 3).
 *  2. S53: L^{-1} = L_2 L_1 im 3×3-Beispiel hat links unten −1, nicht −l_31 = 1.
 *  3. S53: Zahlfrage J·n² = n³/3 bei n = 300 ⇒ J = 100.
 *  4. S54: quadratisches Ergänzen für A = (4 2; 2 3), Zusammenhang mit L^T x,
 *     Lösung von Ax = (6, 5)^T über Cholesky.
 */
import assert from "node:assert/strict";

const matmul = (A, B) =>
  A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));

// 1. Multiplikationen/Divisionen zählen: LU, dann n rechte Seiten e_j
//    (Vorwärtssubstitution nutzt die führenden Nullen von e_j).
function zaehle(n) {
  let lu = 0;
  for (let k = 1; k <= n - 1; k++) lu += (n - k) * (n - k + 1); // Multiplikator + Zeilenupdate
  let vor = 0;
  for (let j = 1; j <= n; j++) for (let i = j + 1; i <= n; i++) vor += i - j;
  let rueck = 0;
  for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) rueck += n - i + 1;
  const produkt = n * n; // A^{-1} b
  const invers = lu + vor + rueck + produkt;
  const direkt = lu + n * (n - 1) / 2 + n * (n + 1) / 2; // LU + ein Substitutionspaar
  return { lu, invers, direkt };
}
for (const n of [100, 1000]) {
  const z = zaehle(n);
  assert.ok(Math.abs(z.lu / (n ** 3 / 3) - 1) < 0.02, `LU ~ n^3/3 bei n=${n}`);
  assert.ok(Math.abs(z.invers / n ** 3 - 1) < 0.02, `Inverse ~ n^3 bei n=${n}`);
  const f = z.invers / z.direkt;
  assert.ok(f > 2.8 && f < 3.1, `Faktor rund 3, ist ${f}`);
}

// 2. 3×3-Beispiel
const A = [[2, 1, -1], [4, -6, 0], [-2, 7, 2]];
const L1 = [[1, 0, 0], [-2, 1, 0], [1, 0, 1]];
const L2 = [[1, 0, 0], [0, 1, 0], [0, 1, 1]];
const U = matmul(L2, matmul(L1, A));
assert.deepEqual(U, [[2, 1, -1], [0, -8, 2], [0, 0, 3]]);
const L = [[1, 0, 0], [2, 1, 0], [-1, -1, 1]];
assert.deepEqual(matmul(L, U), A);
const Linv = matmul(L2, L1);
assert.deepEqual(matmul(Linv, L), [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
assert.equal(Linv[2][0], -1);
assert.equal(-L[2][0], 1); // −l_31 = 1 wäre das naive Vorzeichen-Umdrehen
assert.notEqual(Linv[2][0], -L[2][0]);

// 3. Zahlfrage
assert.equal(300 ** 3 / 3 / 300 ** 2, 100);

// 4. Cholesky-Beispiel A = (4 2; 2 3)
const S = [[4, 2], [2, 3]];
const C = [[2, 0], [1, Math.SQRT2]];
const CCt = matmul(C, [[2, 1], [0, Math.SQRT2]]);
for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) assert.ok(Math.abs(CCt[i][j] - S[i][j]) < 1e-12);
for (const [x1, x2] of [[1, 0], [0, 1], [1, -1], [-0.3, 2.7], [5, -10]]) {
  const q = 4 * x1 * x1 + 4 * x1 * x2 + 3 * x2 * x2;
  const xAx = x1 * (S[0][0] * x1 + S[0][1] * x2) + x2 * (S[1][0] * x1 + S[1][1] * x2);
  const erg = (2 * x1 + x2) ** 2 + 2 * x2 * x2;
  const Ltx = [2 * x1 + 1 * x2, Math.SQRT2 * x2]; // L^T x
  assert.ok(Math.abs(q - xAx) < 1e-9 && Math.abs(q - erg) < 1e-9);
  assert.ok(Math.abs(q - (Ltx[0] ** 2 + Ltx[1] ** 2)) < 1e-9);
  assert.ok(q > 0);
}
// Lösen von A x = (6, 5): L y = b, L^T x = y
const y1 = 6 / 2;
const y2 = (5 - 1 * y1) / Math.SQRT2;
assert.equal(y1, 3);
assert.ok(Math.abs(y2 - Math.SQRT2) < 1e-12);
const x2 = y2 / Math.SQRT2;
const x1 = (y1 - 1 * x2) / 2;
assert.ok(Math.abs(x1 - 1) < 1e-12 && Math.abs(x2 - 1) < 1e-12);
assert.ok(Math.abs(4 * x1 + 2 * x2 - 6) < 1e-12 && Math.abs(2 * x1 + 3 * x2 - 5) < 1e-12);

// SpdRichtung-Prosa: diag(1,−1) gibt x1² − x2², diag(2,1) gibt 2x1² + x2² > 0
for (let t = 0; t < 360; t++) {
  const c = Math.cos((t * Math.PI) / 180), s = Math.sin((t * Math.PI) / 180);
  const q = c * c - s * s;
  if ((t > 45 && t < 135) || (t > 225 && t < 315)) assert.ok(q < 0);
  assert.ok(2 * c * c + s * s >= 1 - 1e-12);
}
console.log("DID12/05-lgs-beispiele: ok");

// S53, Pivot-Kasten: bei ε = 1e−12 ohne Zeilentausch Fehler ~1,3e−4 (rund vier Stellen),
// ab ε = 1e−16 schluckt fl(1 − 1/ε) die 1 vollständig.
{
  const lauf = (eps) => {
    const m = 1 / eps, u22 = 1 - m, b1 = 1 + eps;
    const x2 = (2 - m * b1) / u22, x1 = (b1 - x2) / eps;
    return { err: Math.abs(x1 - 1) + Math.abs(x2 - 1), geschluckt: u22 === -m };
  };
  const a = lauf(1e-12);
  assert.ok(a.err > 1e-5 && a.err < 1e-3 && !a.geschluckt);
  assert.ok(!lauf(1e-15).geschluckt && lauf(1e-16).geschluckt && lauf(1e-17).geschluckt);
}
