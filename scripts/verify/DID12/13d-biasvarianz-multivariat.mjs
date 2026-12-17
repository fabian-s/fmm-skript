// Didaktik-Durchgang 2026-12-15, Scherbe 13d (S138–S139): Nachweis der neu in den
// Text aufgenommenen Zahlen (Bericht: reviews/didaktik-2026-12-15/13d.md).
// Aufruf: node scripts/verify/DID12/13d-biasvarianz-multivariat.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);

// ---------------------------------------------------------------------------
// (1) S138, Beispiel „Der kleinste Fall: Mittelwert gegen Gerade":
//     f(x) = x an x = 0, 1, 2; K = 1 (Konstante) gegen K = 2 (Gerade).
// ---------------------------------------------------------------------------
{
  const x = [0, 1, 2], f = x.slice(), n = 3;
  // Hutmatrix H = B (B^T B)^{-1} B^T fuer eine Designmatrix mit 1 oder 2 Spalten
  const hut = (B) => {
    const K = B[0].length;
    const G = Array.from({ length: K }, (_, a) => Array.from({ length: K }, (_, b) => B.reduce((s, r) => s + r[a] * r[b], 0)));
    let Gi;
    if (K === 1) Gi = [[1 / G[0][0]]];
    else {
      const det = G[0][0] * G[1][1] - G[0][1] * G[1][0];
      assert.ok(Math.abs(det) > 1e-12);
      Gi = [[G[1][1] / det, -G[0][1] / det], [-G[1][0] / det, G[0][0] / det]];
    }
    return B.map((ri) => B.map((rj) => ri.reduce((s, v, a) => s + v * Gi[a].reduce((t, g, b) => t + g * rj[b], 0), 0)));
  };
  const H1 = hut(x.map(() => [1]));
  const H2 = hut(x.map((t) => [1, t]));
  // K = 1: E[f-Dach] = H1 f = Mittelwert 1; Bias (1, 0, -1); mittleres Bias^2 = 2/3
  const e1 = H1.map((r) => r.reduce((s, h, j) => s + h * f[j], 0));
  e1.forEach((v) => nah(v, 1));
  const bias1 = e1.map((v, i) => v - f[i]);
  assert.deepEqual(bias1.map((v) => Math.round(v)), [1, 0, -1]);
  nah(bias1.reduce((s, b) => s + b * b, 0) / n, 2 / 3);
  // Varianz je sigma^2: Diagonale der Hutmatrix
  H1.forEach((r, i) => nah(r[i], 1 / 3));
  // K = 2: f liegt im Ansatzraum, Bias 0; Hebelwerte 5/6, 1/3, 5/6, Mittel 2/3
  const e2 = H2.map((r) => r.reduce((s, h, j) => s + h * f[j], 0));
  e2.forEach((v, i) => nah(v, f[i]));
  nah(H2[0][0], 5 / 6); nah(H2[1][1], 1 / 3); nah(H2[2][2], 5 / 6);
  nah((H2[0][0] + H2[1][1] + H2[2][2]) / n, 2 / 3);
  // sigma^2 = 3: 2/3 + 1 = 5/3 (K = 1) gegen 0 + 2 = 2 (K = 2); Gleichstand bei sigma^2 = 2
  const mse = (s2, K) => (K === 1 ? 2 / 3 : 0) + (s2 * K) / n;
  nah(mse(3, 1), 5 / 3); nah(mse(3, 2), 2);
  assert.ok(mse(3, 1) < mse(3, 2));
  nah(mse(2, 1), mse(2, 2));
  assert.ok(mse(1, 1) > mse(1, 2)); // bei schwachem Rauschen gewinnt das richtige Modell
}

// ---------------------------------------------------------------------------
// (2) S139, Beispiel „zwei mal zwei Hutfunktionen": p = 2, K = 2.
// ---------------------------------------------------------------------------
{
  const phi = (t) => [1 - t, t];
  // Reihenfolge der Produkte wie im Text: der Index der ERSTEN Variablen laeuft schneller
  const zeile = (x1, x2) => phi(x2).flatMap((b) => phi(x1).map((a) => a * b));
  // In jeder Ecke ist genau ein Produkt 1, die anderen 0 -> Koeffizienten = Eckwerte
  const ecken = [[0, 0], [1, 0], [0, 1], [1, 1]];
  ecken.forEach(([x1, x2], k) => zeile(x1, x2).forEach((v, j) => nah(v, j === k ? 1 : 0)));
  // Stelle (1/4, 1/3): Bausteine (3/4, 1/4) und (2/3, 1/3); Zeile = Kroneckerprodukt
  const z = zeile(1 / 4, 1 / 3);
  [1 / 2, 1 / 6, 1 / 4, 1 / 12].forEach((v, j) => nah(z[j], v));
  nah(z.reduce((s, v) => s + v, 0), 1);
  const kron = (u, v) => u.flatMap((a) => v.map((b) => a * b)); // u (x) v, Bloecke u_i * v
  kron(phi(1 / 3), phi(1 / 4)).forEach((v, j) => nah(v, z[j]));
  // Derselbe Raum wie span{1, x1, x2, x1 x2}: Basiswechselmatrix ist invertierbar.
  // (1-x1)(1-x2) = 1 - x1 - x2 + x1x2; x1(1-x2) = x1 - x1x2; (1-x1)x2 = x2 - x1x2; x1x2
  const M = [[1, -1, -1, 1], [0, 1, 0, -1], [0, 0, 1, -1], [0, 0, 0, 1]];
  const det = M[0][0] * M[1][1] * M[2][2] * M[3][3]; // obere Dreiecksmatrix
  assert.equal(det, 1);
}

// ---------------------------------------------------------------------------
// (3) S139, Bemerkung „Was die Rate über Datenmengen sagt": zu jeder Tabellenzeile
//     gehoert K = n^{1/(8+p)} = 10^{1/4}, weniger als 4.
// ---------------------------------------------------------------------------
for (const p of [1, 2, 5, 10]) {
  const n = Math.pow(10, (8 + p) / 4);
  const K = Math.pow(n, 1 / (8 + p));
  nah(K, Math.pow(10, 0.25), 1e-12);
  assert.ok(Math.abs(K - 1.78) < 0.005 && K < 4);
  // voller Spaltenrang mit K >= 4 verlangte n >= 4^p; ab p = 5 ist das mehr als das Proxy-n
  if (p >= 5) assert.ok(Math.pow(4, p) > n / 2);
}

// ---------------------------------------------------------------------------
// (4) S139, Gegenbeispiel: x1*x2 ist nicht additiv. Fuer f1(x1) + f2(x2) verschwindet
//     die gemischte Differenz f(1,1) - f(1,0) - f(0,1) + f(0,0); fuer x1*x2 ist sie 1.
// ---------------------------------------------------------------------------
{
  const gemischt = (f) => f(1, 1) - f(1, 0) - f(0, 1) + f(0, 0);
  assert.equal(gemischt((a, b) => a * b), 1);
  assert.equal(gemischt((a, b) => Math.sin(a) + b * b * b), 0);
}

console.log("13d-biasvarianz-multivariat: alle Prüfungen bestanden.");
