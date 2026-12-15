// Didaktik-Durchgang 2026-12-15, Scherbe 07a (S71–S73): Nachweis der neu in den
// Text aufgenommenen Zahlen. Aufruf: node scripts/verify/DID12/07a-kq-beispiele.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);
const gram = (A) => {
  const n = A[0].length;
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => A.reduce((s, z) => s + z[i] * z[j], 0)));
};
/** Eigenwerte einer symmetrischen 2×2-Matrix, absteigend. */
const eig2 = (M) => {
  const sp = M[0][0] + M[1][1];
  const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const w = Math.sqrt(sp * sp - 4 * det);
  return [(sp + w) / 2, det / ((sp + w) / 2)]; // kleiner Eigenwert ohne Auslöschung
};
const kappa2 = (A) => {
  const [l1, l2] = eig2(gram(A));
  return { s1: Math.sqrt(l1), s2: Math.sqrt(l2), kappa: Math.sqrt(l1 / l2), l1, l2 };
};

// --- S71: drei Messungen 1, 2, 6 derselben Größe; A = (1,1,1)ᵀ -------------
{
  const b = [1, 2, 6];
  const ssr = (x) => b.reduce((s, bi) => s + (x - bi) ** 2, 0);
  const mittel = b.reduce((s, v) => s + v, 0) / b.length;
  assert.equal(mittel, 3);
  assert.equal(ssr(3), 14);
  assert.equal(ssr(2), 17);
  // g'(x) = 2·Σ(x − b_i) = 6x − 18 hat die einzige Nullstelle x = 3
  assert.equal(6 * 3 - 18, 0);
  // kein Gitterpunkt in [0, 7] unterbietet 14
  for (let x = 0; x <= 7; x += 0.01) assert.ok(ssr(x) >= 14 - 1e-12);
  // Normalengleichungen: AᵀA = 3, Aᵀb = 9
  assert.equal(b.length, 3);
  assert.equal(b.reduce((s, v) => s + v, 0), 9);
}

// --- S71: Miniaturbeispiel a = (3,1)ᵀ, b = (1,2)ᵀ ---------------------------
{
  const a = [3, 1], b = [1, 2];
  const ata = a[0] * a[0] + a[1] * a[1];
  const atb = a[0] * b[0] + a[1] * b[1];
  assert.equal(ata, 10);
  assert.equal(atb, 5);
  assert.equal(atb / ata, 0.5);
}

// --- S71: Gegenbeispiel, alle Flächen gleich (x_i = 50) ----------------------
{
  const y = [250, 350, 500];
  const ssr = (b0, b1) => y.reduce((s, yi) => s + (yi - b0 - 50 * b1) ** 2, 0);
  const ym = (250 + 350 + 500) / 3;
  // zwei verschiedene Geraden durch (50, ȳ): gleiche Quadratsumme
  nah(ssr(ym, 0), ssr(ym - 50 * 4, 4), 1e-9);
  nah(ssr(ym, 0), ssr(0, ym / 50), 1e-9);
  // eine Gerade, die nicht durch (50, ȳ) geht, ist schlechter
  assert.ok(ssr(ym + 1, 0) > ssr(ym, 0));
  // Rang 1: Determinante der Gram-Matrix ist 0
  const G = gram([[1, 50], [1, 50], [1, 50]]);
  assert.equal(G[0][0] * G[1][1] - G[0][1] * G[1][0], 0);
}

// --- S72: κ₂ der Designmatrix der drei Wohnungen (50, 75, 100 m²) -----------
{
  const A = [[1, 50], [1, 75], [1, 100]];
  const G = gram(A);
  assert.deepEqual(G, [[3, 225], [225, 18125]]);
  const k = kappa2(A);
  console.log("Wohnungen roh:      σ =", k.s1.toFixed(4), k.s2.toFixed(4), "κ₂ =", k.kappa.toFixed(2));
  nah(k.s1, 134.6, 0.05);
  nah(k.s2, 0.455, 0.0005);
  nah(k.kappa, 296, 0.5);
  const Az = [[1, -25], [1, 0], [1, 25]];
  assert.deepEqual(gram(Az), [[3, 0], [0, 1250]]);
  const kz = kappa2(Az);
  console.log("Wohnungen zentriert: σ =", kz.s1.toFixed(4), kz.s2.toFixed(4), "κ₂ =", kz.kappa.toFixed(2));
  nah(kz.kappa, Math.sqrt(1250 / 3), 1e-12);
  nah(kz.kappa, 20.4, 0.05);
}

// --- S72: Selbsttest, κ + κ² tan θ für κ = 100, θ = 45° ----------------------
{
  const kappa = 100;
  const v = kappa + kappa ** 2 * Math.tan(Math.PI / 4);
  nah(v, 10100, 1e-8);
  nah((kappa ** 2) / v, 0.99, 0.001); // Anteil des quadrierten Terms
}

// --- S73: Beispielmatrix (t = 1, 2, 3) ---------------------------------------
{
  const A = [[1, 1], [1, 2], [1, 3]];
  assert.deepEqual(gram(A), [[3, 6], [6, 14]]);
  const k = kappa2(A);
  console.log("S73-Beispiel: σ =", k.s1.toFixed(4), k.s2.toFixed(4), "κ₂(A) =", k.kappa.toFixed(3), "κ₂(AᵀA) =", (k.l1 / k.l2).toFixed(2));
  nah(k.kappa, 6.79, 0.005);
  nah(k.l1 / k.l2, 46.1, 0.05);
  nah(k.kappa ** 2, k.l1 / k.l2, 1e-9);
  // Lösung (1/3, 3/2) und Residuum (1/6, −1/3, 1/6)
  const x = [1 / 3, 3 / 2], b = [2, 3, 5];
  const r = A.map((z, i) => b[i] - z[0] * x[0] - z[1] * x[1]);
  nah(r[0], 1 / 6, 1e-12); nah(r[1], -1 / 3, 1e-12); nah(r[2], 1 / 6, 1e-12);
}

// --- S73: Stellenverlust bei κ₂(A) = 10⁵ -------------------------------------
{
  const epsMach = 2 ** -52;
  const kappa = 1e5;
  const stellenNG = -Math.log10(kappa ** 2 * epsMach);
  const stellenProblem = -Math.log10(kappa * epsMach);
  console.log("Stellen: Normalengleichungen", stellenNG.toFixed(2), "· Problem", stellenProblem.toFixed(2));
  nah(stellenNG, 6, 0.5);
  nah(stellenProblem, 11, 0.5);
  // Selbsttest: κ₂(A) = 10⁴ ⇒ κ₂(AᵀA) = 10⁸
  assert.equal(Math.round(Math.log10((1e4) ** 2)), 8);
}

console.log("DID12 07a: Zahlen der neuen Beispiele in S71–S73 geprüft.");
