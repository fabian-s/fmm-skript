/**
 * Didaktik-Durchgang 2026-12-15, Kapitel 9 (src/chapters/09-tensoren/S94.mdx, S95.mdx).
 * Prüft die neuen bzw. geänderten Zahlen:
 *  1. Nicht im Text (Bericht 09b.md, Befund 6): spaltenweise Zerlegung (1 2; 3 4) = (1,3)^T e_1^T + (2,4)^T e_2^T.
 *  2. S94: f = 2 + 3x − y + 5xy hat die Koeffizientenmatrix (2 −1; 3 5) vom Rang 2;
 *     (1 + 2x)(3 − y) = 3 + 6x − y − 2xy hat (3 −1; 6 −2) = (1,2)^T (3,−1), Rang 1.
 *  3. S94: Steigung in x-Richtung 3 + 5y, also 3 bei y = 0 und 8 bei y = 1.
 *  4. Nicht im Text (Bericht 09b.md, Befund 13): Gitterwerte F = B C B^T auf {0,1}² sind (2 1; 5 9), und
 *     vec(F) = (B kron B) vec(C).
 *  5. S94: R^2 x R^3 hat 5 Koordinaten, R^2 ⊗ R^3 die Dimension 6;
 *     (2v) w^T = v (2w)^T.
 *  6. S95: vec((1 3 5; 2 4 6)) = (1,…,6); vec((1 2; 3 4)) = (1,3,2,4).
 *  7. S95: zeilenweise Stapelung: (A kron B^T) vec_z(X) = vec_z(AXB) = (5,17,2,8);
 *     Zeilen 1 und 3 von (B^T kron A) vec(X) sind 5 und 17.
 *  8. S95: Operatoren I kron A (blockdiagonal) und B^T kron I im Beispiel.
 *  9. Nicht im Text, Vorschlag im Bericht 09b.md §5: vec(A S A^T) = (A kron A) vec(S); (I − A kron A) vec(S) = vec(Q)
 *     löst S = A S A^T + Q.
 */
import assert from "node:assert/strict";

const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const T = (M) => M[0].map((_, j) => M.map((r) => r[j]));
const kron = (A, B) => A.flatMap((ar) => B.map((br) => ar.flatMap((a) => br.map((b) => a * b))));
const vec = (M) => M[0].flatMap((_, j) => M.map((r) => r[j]));
const vecZ = (M) => M.flat();
const col = (v) => v.map((x) => [x]);
const outer = (v, w) => v.map((a) => w.map((b) => a * b));
const add = (A, B) => A.map((r, i) => r.map((x, j) => x + B[i][j]));
const det2 = (M) => M[0][0] * M[1][1] - M[0][1] * M[1][0];
const I2 = [[1, 0], [0, 1]];

// 1
assert.deepEqual(add(outer([1, 3], [1, 0]), outer([2, 4], [0, 1])), [[1, 2], [3, 4]]);

// 2
const C = [[2, -1], [3, 5]]; // c_ij: i zu {1,x}, j zu {1,y}
const f = (x, y) => 2 + 3 * x - y + 5 * x * y;
const fC = (M, x, y) => M[0][0] + M[1][0] * x + M[0][1] * y + M[1][1] * x * y;
for (const [x, y] of [[0.3, 0.7], [1, 1], [0, 1], [-2, 5]]) assert.ok(Math.abs(f(x, y) - fC(C, x, y)) < 1e-12);
assert.equal(det2(C), 13);
const C1 = outer([1, 2], [3, -1]);
assert.deepEqual(C1, [[3, -1], [6, -2]]);
assert.equal(det2(C1), 0);
for (const [x, y] of [[0.3, 0.7], [1, 1], [-2, 5]]) {
  assert.ok(Math.abs((1 + 2 * x) * (3 - y) - fC(C1, x, y)) < 1e-12);
  assert.ok(Math.abs((1 + 2 * x) * (3 - y) - (3 + 6 * x - y - 2 * x * y)) < 1e-12);
}

// 3
assert.equal(f(1, 0) - f(0, 0), 3);
assert.equal(f(1, 1) - f(0, 1), 8);

// 4
const B = [[1, 0], [1, 1]]; // Zeilen: (1, x) bei x = 0 und x = 1
const F = mul(mul(B, C), T(B));
assert.deepEqual(F, [[2, 1], [5, 9]]);
assert.deepEqual(F, [[f(0, 0), f(0, 1)], [f(1, 0), f(1, 1)]]);
assert.deepEqual(mul(kron(B, B), col(vec(C))).flat(), vec(F));

// 5
assert.equal(2 + 3, 5); assert.equal(2 * 3, 6);
assert.deepEqual(outer([2, 4], [3, 1]), outer([1, 2], [6, 2]));

// 6
assert.deepEqual(vec([[1, 3, 5], [2, 4, 6]]), [1, 2, 3, 4, 5, 6]);
assert.deepEqual(vec([[1, 2], [3, 4]]), [1, 3, 2, 4]);

// 7
const A = [[1, 2], [0, 1]], X = [[1, 0], [2, 3]], Bm = [[1, 1], [0, 2]];
const AXB = mul(mul(A, X), Bm);
assert.deepEqual(vec(AXB), [5, 2, 17, 8]);
assert.deepEqual(vecZ(AXB), [5, 17, 2, 8]);
assert.deepEqual(vecZ(X), [1, 0, 2, 3]);
assert.deepEqual(mul(kron(A, T(Bm)), col(vecZ(X))).flat(), [5, 17, 2, 8]);
assert.deepEqual(mul(kron(A, T(Bm)), col(vec(X))).flat(), [1, 17, 0, 6]);
const Op = kron(T(Bm), A);
assert.deepEqual(Op[0], [1, 2, 0, 0]); assert.equal(1 * 1 + 2 * 2 + 0 * 0 + 0 * 3, 5);
assert.deepEqual(Op[2], [1, 2, 2, 4]); assert.equal(1 * 1 + 2 * 2 + 2 * 0 + 4 * 3, 17);

// 8
assert.deepEqual(kron(I2, A), [[1, 2, 0, 0], [0, 1, 0, 0], [0, 0, 1, 2], [0, 0, 0, 1]]);
assert.deepEqual(kron(T(Bm), I2), [[1, 0, 0, 0], [0, 1, 0, 0], [1, 0, 2, 0], [0, 1, 0, 2]]);
assert.deepEqual(mul(kron(I2, A), col(vec(X))).flat(), vec(mul(A, X)));
assert.deepEqual(mul(kron(T(Bm), I2), col(vec(X))).flat(), vec(mul(X, Bm)));

// 9
const Av = [[0.5, 0.2], [0.1, 0.3]], S = [[2, 0.5], [0.5, 1]];
const ASA = mul(mul(Av, S), T(Av));
const lhs = mul(kron(Av, Av), col(vec(S))).flat();
vec(ASA).forEach((v, i) => assert.ok(Math.abs(v - lhs[i]) < 1e-12));
const Q = S.map((r, i) => r.map((x, j) => x - ASA[i][j]));
const M = kron(I2, I2).map((r, i) => r.map((x, j) => x - kron(Av, Av)[i][j]));
const MS = mul(M, col(vec(S))).flat();
vec(Q).forEach((v, i) => assert.ok(Math.abs(v - MS[i]) < 1e-12));

console.log("09b-tensoren-s94-s95: alle Prüfungen bestanden");
