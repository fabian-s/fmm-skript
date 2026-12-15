/**
 * Didaktik-Durchgang 2026-12-15, Kapitel 9 (src/chapters/09-tensoren/S91–S93.mdx).
 * Prüft die neuen bzw. geänderten Zahlen:
 *  1. S91: Selbsttest „Addition ist nicht bilinear": f(2·1, 1) = 3 ≠ 2·f(1, 1) = 4;
 *     bilineare Entwicklung T(x, y) = Σ x_i y_j T(e_i, e_j) am Beispiel aus 9.2.
 *  2. S91: Var(cX) = c² Var(X) als Bilinearität der (empirischen) Kovarianz.
 *  3. S92: Titanic-Kontingenztafel: Format 4×2×2×2 hat 32 Einträge. (dim(Titanic)
 *     und Titanic[1, 1, 2, 1] = 118 mit Rscript am 2026-12-15 geprüft; hier nur
 *     die Arithmetik, weil der Datensatz in node nicht vorliegt.)
 *  3. S93: Zahlenprobe zum Satz über v ⊗ w mit v = (1, 2), w = (−2, 3, −11):
 *     x = (1, 1, 0) ↦ v, x = (3, 2, 0) ↦ 0.
 *  4. S93: A Bᵀ = Σ_l a_l ⊗ b_l und XᵀX = Σ_i x_i ⊗ x_i (Zeilen x_iᵀ von X).
 *  5. S93: Indexformel des Kroneckerprodukts am Beispiel: a_22 b_31 = −5 steht
 *     in Zeile 6, Spalte 4; (B ⊗_K A)_{2,1} = 6.
 *  6. S93: S ⊗_K I_n und I_n ⊗_K S sind dieselbe Kovarianz in zwei Sortierungen
 *     (nach Messung bzw. nach Person).
 */
import assert from "node:assert/strict";

const matmul = (A, B) =>
  A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const outer = (v, w) => v.map((vi) => w.map((wj) => vi * wj));
const add = (A, B) => A.map((r, i) => r.map((v, j) => v + B[i][j]));
const kron = (A, B) =>
  A.flatMap((aRow) => B.map((bRow) => aRow.flatMap((a) => bRow.map((b) => a * b))));
const eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));

// 1. Addition ist nicht bilinear; Entwicklung nach Einheitsvektoren.
const plus = (x, y) => x + y;
assert.equal(plus(2 * 1, 1), 3);
assert.equal(2 * plus(1, 1), 4);
assert.notEqual(plus(2 * 1, 1), 2 * plus(1, 1));
const A92 = [[2, 3], [-1, 4]];
const bil = (x, y) => 2 * x[0] * y[0] + 3 * x[0] * y[1] - x[1] * y[0] + 4 * x[1] * y[1];
const e = [[1, 0], [0, 1]];
for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) assert.equal(bil(e[i], e[j]), A92[i][j]);
{
  const x = [1, 2], y = [3, 4];
  let s = 0;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) s += x[i] * y[j] * bil(e[i], e[j]);
  assert.equal(s, 44);
  assert.equal(bil(x, y), 44);
}

// 2. Var(cX) = c² Var(X), Cov(aX + bY, Z) = a Cov(X, Z) + b Cov(Y, Z).
const mean = (v) => v.reduce((s, t) => s + t, 0) / v.length;
const cov = (u, v) => {
  const mu = mean(u), mv = mean(v);
  return u.reduce((s, t, i) => s + (t - mu) * (v[i] - mv), 0) / (u.length - 1);
};
const X = [1, 4, 2, 7, 5], Y = [3, -1, 0, 2, 6], Z = [2, 2, 5, 1, 0];
assert.ok(Math.abs(cov(X.map((t) => 2 * t), X.map((t) => 2 * t)) - 4 * cov(X, X)) < 1e-12);
const aXbY = X.map((t, i) => 3 * t - 2 * Y[i]);
assert.ok(Math.abs(cov(aXbY, Z) - (3 * cov(X, Z) - 2 * cov(Y, Z))) < 1e-12);

// 3. Format 4×2×2×2.
assert.equal(4 * 2 * 2 * 2, 32);

// 3b. Zahlenprobe Rang-1-Matrix.
const v = [1, 2], w = [-2, 3, -11];
const M = outer(v, w);
assert.deepEqual(M, [[-2, 3, -11], [-4, 6, -22]]);
const apply = (A, x) => A.map((r) => r.reduce((s, t, k) => s + t * x[k], 0));
assert.equal(w[0] * 1 + w[1] * 1 + w[2] * 0, 1);
assert.deepEqual(apply(M, [1, 1, 0]), [1, 2]);
assert.equal(w[0] * 3 + w[1] * 2 + w[2] * 0, 0);
assert.deepEqual(apply(M, [3, 2, 0]), [0, 0]);

// 4. A Bᵀ als Summe äußerer Produkte der Spalten; XᵀX als Summe über die Zeilen.
{
  const A = [[1, 2, 0], [3, -1, 4]], B = [[2, 0, 1], [1, 5, -2], [0, 3, 3]];
  let S = [[0, 0, 0], [0, 0, 0]];
  for (let l = 0; l < 3; l++) S = add(S, outer(A.map((r) => r[l]), B.map((r) => r[l])));
  assert.deepEqual(S, matmul(A, T(B)));
  const Xd = [[1, 2], [1, 3], [1, 5], [1, 7]];
  let G = [[0, 0], [0, 0]];
  for (const row of Xd) G = add(G, outer(row, row));
  assert.deepEqual(G, matmul(T(Xd), Xd));
}

// 5. Indexformel am Beispiel.
const A = [[1, 0], [2, 5]];
const B = [[3, 0, 0], [0, 2, 0], [-1, 0, -1]];
const D = kron(A, B);
const p = 3, q = 3;
assert.equal(A[1][1] * B[2][0], -5);
assert.equal((2 - 1) * p + 3, 6);
assert.equal((2 - 1) * q + 1, 4);
assert.equal(D[6 - 1][4 - 1], -5);
for (let i1 = 1; i1 <= 2; i1++) for (let i2 = 1; i2 <= 2; i2++)
  for (let j1 = 1; j1 <= 3; j1++) for (let j2 = 1; j2 <= 3; j2++)
    assert.equal(D[(i1 - 1) * p + j1 - 1][(i2 - 1) * q + j2 - 1], A[i1 - 1][i2 - 1] * B[j1 - 1][j2 - 1]);
assert.equal(D[1][0], 0);
assert.equal(kron(B, A)[1][0], 6);

// 6. Zwei Sortierungen derselben Kovarianz: n Personen, p Messungen, Cov = S je Person.
{
  const S = [[2, 0.5, 0.1], [0.5, 1, 0.3], [0.1, 0.3, 4]]; // p = 3
  const n = 2, pp = 3;
  const nachMessung = kron(S, eye(n)); // Index (Messung i langsam, Person a schnell)
  const nachPerson = kron(eye(n), S); // Index (Person a langsam, Messung i schnell)
  for (let i = 0; i < pp; i++) for (let a = 0; a < n; a++)
    for (let j = 0; j < pp; j++) for (let b = 0; b < n; b++) {
      const soll = a === b ? S[i][j] : 0;
      assert.equal(nachMessung[i * n + a][j * n + b], soll);
      assert.equal(nachPerson[a * pp + i][b * pp + j], soll);
    }
  assert.notDeepEqual(nachMessung, nachPerson);
}

console.log("DID12/09a-tensoren-s91-s93: alle Prüfungen bestanden.");
