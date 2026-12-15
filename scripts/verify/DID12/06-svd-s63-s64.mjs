// Didaktik-Durchgang 2026-12-15, Kapitel 6 (S63, S64): Nachweis der neuen Zahlen.
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12, label = "") => assert.ok(Math.abs(a - b) <= tol, `${label}: ${a} != ${b}`);
const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const T = (M) => M[0].map((_, j) => M.map((r) => r[j]));
const frob = (M) => Math.hypot(...M.flat());
/** Spektralnorm einer 2-spaltigen Matrix über die Eigenwerte von MᵀM */
const spek2 = (M) => {
  const G = mul(T(M), M);
  const mitte = (G[0][0] + G[1][1]) / 2;
  const h = Math.hypot((G[0][0] - G[1][1]) / 2, G[0][1]);
  return Math.sqrt(mitte + h);
};
const outer = (u, v, s = 1) => u.map((a) => v.map((b) => s * a * b));

// --- S64, Beispiel „Eine Matrix aus zwei Bausteinen": A = (4 0; 3 5) ---
{
  const A = [[4, 0], [3, 5]];
  assert.deepEqual(mul(T(A), A), [[25, 15], [15, 25]], "AᵀA");
  const s1 = Math.sqrt(40), s2 = Math.sqrt(10);
  nah(s1, 6.32, 5e-3, "σ1 ≈ 6,32");
  nah(s2, 3.16, 5e-3, "σ2 ≈ 3,16");
  const v1 = [1, 1].map((x) => x / Math.SQRT2), v2 = [1, -1].map((x) => x / Math.SQRT2);
  const Av = (v) => A.map((r) => r[0] * v[0] + r[1] * v[1]);
  const u1 = Av(v1).map((x) => x / s1), u2 = Av(v2).map((x) => x / s2);
  [[u1, [1, 2]], [u2, [2, -1]]].forEach(([u, z], i) => z.forEach((w, j) => nah(u[j], w / Math.sqrt(5), 1e-12, `u${i + 1}`)));
  // AᵀA v_i = λ_i v_i
  Av(v1).forEach((x, j) => nah(mul(T(A), [[Av(v1)[0]], [Av(v1)[1]]])[j][0], 40 * v1[j], 1e-12, "λ1 = 40"));
  Av(v2).forEach((x, j) => nah(mul(T(A), [[Av(v2)[0]], [Av(v2)[1]]])[j][0], 10 * v2[j], 1e-12, "λ2 = 10"));
  const B1 = outer(u1, v1, s1), B2 = outer(u2, v2, s2);
  [[2, 2], [4, 4]].forEach((r, i) => r.forEach((w, j) => nah(B1[i][j], w, 1e-12, "Baustein 1")));
  [[2, -2], [-1, 1]].forEach((r, i) => r.forEach((w, j) => nah(B2[i][j], w, 1e-12, "Baustein 2")));
  A.forEach((r, i) => r.forEach((w, j) => nah(B1[i][j] + B2[i][j], w, 1e-12, "Summe = A")));
  nah(frob(B1), Math.sqrt(40), 1e-12, "‖Baustein 1‖_F");
  nah(frob(B2), Math.sqrt(10), 1e-12, "‖Baustein 2‖_F");
  nah(frob(B2) / frob(B1), 0.5, 1e-12, "halb so viel");
  // Rest A − A_1 in beiden Normen σ2
  nah(spek2(B2), s2, 1e-12, "‖A − A_1‖_2");
  // Konkurrent: erste Spalte behalten
  const R = [[0, 0], [0, 5]];
  nah(frob(R), 5, 0, "Konkurrent Frobenius");
  nah(spek2(R), 5, 1e-12, "Konkurrent Spektral");
  assert.ok(5 > s2, "A_1 schlägt den Konkurrenten");
  // Kriterien
  nah(40 / 50, 0.8, 1e-15, "Energieanteil 80 %");
  nah(Math.sqrt(10 / 50), 0.45, 5e-3, "rel. Frobeniusfehler ≈ 45 %");
  nah(s2 / s1, 0.5, 1e-12, "rel. Spektralfehler 50 %");
  nah(Math.sqrt(0.1), 0.32, 5e-3, "p = 0,9 → 32 %");
  nah(Math.sqrt(0.01), 0.1, 1e-15, "p = 0,99 → 10 %");
}

// --- S64, Selbsttest: Energieanteil aus den gerundeten Angaben ---
{
  const anteil = (26.475 ** 2 + 6.06 ** 2) / 27.353 ** 2;
  nah(100 * anteil, 98.59, 0.02, "98,59 % aus gerundeten σ und ‖A‖_F (Toleranz der Frage: 0,2)");
}

// --- S64, Selbsttest: Spaltenmittel ohne Adas Bewertung ---
{
  const spalte1 = [5, null, 2, null];
  const mittel = (xs) => { const b = xs.filter((x) => x !== null); return b.reduce((a, x) => a + x, 0) / b.length; };
  assert.equal(mittel(spalte1), 3.5);
  assert.equal(mittel([null, null, 2, null]), 2);
}

// --- S63, Ausblick: A = (1 1; 1 1; 0 0), b = (1, 3, 5) ---
{
  const A = [[1, 1], [1, 1], [0, 0]];
  const Ap = [[0.25, 0.25, 0], [0.25, 0.25, 0]];
  const b = [[1], [3], [5]];
  assert.deepEqual(mul(Ap, b), [[1], [1]], "A⁺b = (1, 1)");
  for (const x of [[1, 1], [2, 0], [0, 2]]) assert.deepEqual(mul(A, [[x[0]], [x[1]]]), [[2], [2], [0]], "alle drei treffen (2, 2, 0)");
  nah(Math.hypot(1, 1), Math.SQRT2, 0, "‖(1,1)‖");
  assert.equal(Math.hypot(2, 0), 2);
  // A⁺b steht senkrecht auf dem Kern span{(1, −1)}
  assert.equal(1 * 1 + 1 * -1, 0);
  // Moore-Penrose-Probe für A⁺
  assert.deepEqual(mul(mul(A, Ap), A), A, "A A⁺ A = A");
}

// --- S63, Bemerkung zum Bau: ein Rundungsrest von 1e-16 liegt unter der ginv-Toleranz ---
{
  const tol = Math.sqrt(Number.EPSILON); // Voreinstellung von MASS::ginv, relativ zu σ1
  assert.ok(1e-16 < tol * 2, "σ2 = 1e-16 wird bei σ1 = 2 als null behandelt");
  nah(1 / 1e-16, 1e16, 1, "Kehrwert");
}

console.log("DID12/06-svd-s63-s64: alle Prüfungen bestanden.");
