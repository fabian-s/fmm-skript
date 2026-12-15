// Didaktik-Durchgang 2026-12-15, Kapitel 3: Nachweis der neu eingefügten
// Zahlen in src/chapters/03-matrix-spur-norm/S31–S35.mdx.
import assert from "node:assert/strict";

const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));
const T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const tr = (A) => A.reduce((s, r, i) => s + r[i], 0);
const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
/** Singulärwerte einer 2×2-Matrix über die Eigenwerte von AᵀA. */
function sv(A) {
  const G = mul(T(A), A);
  const h = tr(G) / 2, det = G[0][0] * G[1][1] - G[0][1] * G[1][0];
  const d = Math.sqrt(Math.max(0, h * h - det));
  return [Math.sqrt(h + d), Math.sqrt(Math.max(0, h - d))];
}
/** ‖A‖₂ unabhängig per Abtastung des Einheitskreises. */
function spec(A, N = 400000) {
  let m = 0;
  for (let k = 0; k < N; k++) {
    const t = (Math.PI * k) / N, x = [Math.cos(t), Math.sin(t)];
    m = Math.max(m, Math.hypot(A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]));
  }
  return m;
}

// S31: tr(ABC) = 1, tr(ACB) = 0 für A = E12, B = E21, C = E11.
{
  const A = [[0, 1], [0, 0]], B = [[0, 0], [1, 0]], C = [[1, 0], [0, 0]];
  assert.equal(tr(mul(mul(A, B), C)), 1);
  assert.equal(tr(mul(mul(A, C), B)), 0);
  assert.equal(tr(mul(mul(B, C), A)), 1); // zyklisch gedreht: gleich
  assert.equal(tr(mul(mul(C, A), B)), 1);
}
// S31: (2 1; 1 2) hat Eigenwerte 1 und 3, Summe 4 = Spur.
{
  const M = [[2, 1], [1, 2]];
  for (const l of [1, 3]) assert.equal((M[0][0] - l) * (M[1][1] - l) - M[0][1] * M[1][0], 0);
  assert.equal(tr(M), 1 + 3);
}
// S31/S32: durchlaufende Matrix (1 −2; 3 4).
{
  const A = [[1, -2], [3, 4]];
  const G = mul(T(A), A);
  assert.deepEqual(G, [[10, 10], [10, 20]]);
  assert.equal(tr(G), 30);
  const v = A.flat();
  close(Math.hypot(...v), Math.sqrt(30));
  assert.equal(Math.sqrt(30).toFixed(2), "5.48");
  assert.equal(v.reduce((s, x) => s + Math.abs(x), 0), 10);
  assert.equal(Math.max(...v.map(Math.abs)), 4);
  // S33-Selbsttest (unverändert): Spaltensummennorm 6, Zeilensummennorm 7
  assert.equal(Math.max(1 + 3, 2 + 4), 6);
  assert.equal(Math.max(1 + 2, 3 + 4), 7);
}
// S31: rechteckige Faktoren, tr(AB) = tr(BA) (2×3 mal 3×2).
{
  const A = [[1, 2, 3], [4, 5, 6]], B = [[1, 0], [2, -1], [0, 3]];
  assert.equal(tr(mul(A, B)), tr(mul(B, A)));
}
// S32: |tr| verletzt die Definitheit an diag(1, −1).
assert.equal(Math.abs(tr([[1, 0], [0, -1]])), 0);
// S33: diag(3, 1) hat Spektralnorm 3; ‖Dx‖² = 1 + 8·x₁² auf dem Einheitskreis.
{
  const D = [[3, 0], [0, 1]];
  close(spec(D), 3, 1e-9);
  for (const t of [0.3, 1.1, 2.5]) {
    const x = [Math.cos(t), Math.sin(t)];
    close((3 * x[0]) ** 2 + x[1] ** 2, 1 + 8 * x[0] ** 2);
  }
}
// S33: charakteristisches Polynom von (4 2; 2 2): Spur 6, Determinante 4.
assert.equal(4 + 2, 6); assert.equal(4 * 2 - 2 * 2, 4);
// S33: Drehung um 90° ist orthogonal.
{
  const Q = [[0, -1], [1, 0]];
  assert.deepEqual(mul(T(Q), Q), [[1, 0], [0, 1]]);
}
// S34/S35: A = (2 1; 0 1).
{
  const A = [[2, 1], [0, 1]];
  const [s1, s2] = sv(A);
  close(s1 * s1 + s2 * s2, 6);
  close(s1 * s2, 2); // σ₁σ₂ = sqrt(det AᵀA) = sqrt(4)
  close((s1 + s2) ** 2, 6 + 2 * 2);
  close(s1 + s2, Math.sqrt(10));
  close(spec(A), s1, 1e-9);
  assert.equal(s1.toFixed(3), "2.288");
  assert.equal(s2.toFixed(3), "0.874");
  assert.equal(Math.sqrt(6).toFixed(3), "2.449");
  assert.equal((Math.SQRT2 * s1).toFixed(3), "3.236");
  assert.ok(s1 <= Math.sqrt(6) && Math.sqrt(6) <= Math.SQRT2 * s1);
  // κ₂ = σ₁/σ₂ = (3 + √5)/2
  close(s1 / s2, (3 + Math.sqrt(5)) / 2);
  assert.equal((s1 / s2).toFixed(2), "2.62");
  // ‖A⁻¹‖₂ = 1/σ₂
  const Ainv = [[0.5, -0.5], [0, 1]];
  assert.deepEqual(mul(A, Ainv), [[1, 0], [0, 1]]);
  close(spec(Ainv), 1 / s2, 1e-9);
}
// S35: fast singuläre Matrix (1 1; 1 1,01).
{
  const B = [[1, 1], [1, 1.01]];
  const [s1, s2] = sv(B);
  console.log("kappa2((1 1; 1 1,01)) =", s1 / s2);
  assert.ok(Math.abs(s1 / s2 - 402) < 0.5);
}
// S35: Vektornormen, ‖x‖∞ ≤ ‖x‖₂ ≤ √n‖x‖∞, an x = (3, −4): 4 ≤ 5 ≤ 5,66.
{
  const x = [3, -4];
  const inf = Math.max(...x.map(Math.abs)), two = Math.hypot(...x);
  assert.equal(inf, 4); assert.equal(two, 5);
  assert.ok(inf <= two && two <= Math.SQRT2 * inf);
  assert.equal((Math.SQRT2 * inf).toFixed(2), "5.66");
}
console.log("DID12/03-matrix-spur-norm-beispiele: alle Prüfungen bestanden.");
