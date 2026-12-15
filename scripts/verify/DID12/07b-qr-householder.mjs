// Didaktik-Durchgang 2026-12-15, Scherbe 07b (Abschnitte 7.4–7.6).
// Prüft die Zahlen der neu eingefügten Stellen:
//   S74.mdx  Beispiel „Regressionsgerade über QR" (Gram-Schmidt auf A = (1 1; 1 2; 1 3),
//            b = (2,3,5)): Q, R, c1, c2, x̂, Residuumsnorm; R = Lᵀ und c1 = y aus dem
//            Cholesky-Beispiel in S73.mdx.
//   S74.mdx  Selbsttest (Gram-Schmidt-Widget): ‖q̃₂‖ = 2,2·sin 8° = 0,306.
//   S75.mdx  Selbsttest: Householder-Vektor zu a = (3, 4).
//   S76.mdx  Selbsttest: Aufwandsverhältnis QR/NE bei m = 10n; Verstärkung 1/σ.
import assert from "node:assert/strict";

const close = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);
const dot = (u, v) => u.reduce((s, ui, i) => s + ui * v[i], 0);
const norm = (u) => Math.sqrt(dot(u, u));

// ---- S74: Gram-Schmidt auf dem Regressionsbeispiel
const a1 = [1, 1, 1], a2 = [1, 2, 3], b = [2, 3, 5];
const R11 = norm(a1);
const q1 = a1.map((x) => x / R11);
const R12 = dot(q1, a2);
const qt2 = a2.map((x, i) => x - R12 * q1[i]);
const R22 = norm(qt2);
const q2 = qt2.map((x) => x / R22);
const q3 = [1, -2, 1].map((x) => x / Math.sqrt(6));

close(R11, Math.sqrt(3));
close(R12, 2 * Math.sqrt(3));
qt2.forEach((x, i) => close(x, [-1, 0, 1][i]));
close(R22, Math.sqrt(2));
// q3 ergänzt zu einer Orthonormalbasis
close(dot(q1, q2), 0); close(dot(q1, q3), 0); close(dot(q2, q3), 0); close(norm(q3), 1);

const c1 = [dot(q1, b), dot(q2, b)];
const c2 = dot(q3, b);
close(c1[0], 10 / Math.sqrt(3));
close(c1[1], 3 / Math.sqrt(2));
close(c2, 1 / Math.sqrt(6));

// Rückwärtseinsetzen R x = c1
const x2 = c1[1] / R22;
const x1 = (c1[0] - R12 * x2) / R11;
close(x2, 3 / 2);
close(x1, 1 / 3);

// Residuumsnorm direkt gegen |c2|
const res = b.map((bi, i) => bi - (x1 * a1[i] + x2 * a2[i]));
close(norm(res), Math.abs(c2));
close(norm(res), 1 / Math.sqrt(6));
assert.equal((1 / Math.sqrt(6)).toFixed(2), "0.41");
res.forEach((r, i) => close(r, [1 / 6, -1 / 3, 1 / 6][i]));

// R = Lᵀ mit L aus dem Cholesky-Beispiel (S73): L = (√3 0; 2√3 √2), y = (10/√3, 3/√2)
const L = [[Math.sqrt(3), 0], [2 * Math.sqrt(3), Math.sqrt(2)]];
close(R11, L[0][0]); close(R12, L[1][0]); close(R22, L[1][1]);
// RᵀR = AᵀA = (3 6; 6 14)
close(R11 * R11, 3); close(R11 * R12, 6); close(R12 * R12 + R22 * R22, 14);
// c1 = y aus der Vorwärtssubstitution L y = Aᵀb = (10, 23) in S73, d. h. Aᵀb = Rᵀc1
{
  const y1 = 10 / L[0][0];
  const y2 = (23 - L[1][0] * y1) / L[1][1];
  close(c1[0], y1); close(c1[1], y2);
  close(dot(a1, b), R11 * c1[0]); close(dot(a2, b), R12 * c1[0] + R22 * c1[1]);
}

// ---- S74: Selbsttest Gram-Schmidt-Widget
close(2.2 * Math.sin((8 * Math.PI) / 180), 0.306, 5e-4);

// ---- S74: Selbsttest Residuumsnorm aus Qᵀb = (7,1,3,4), n = 2: ‖c2‖ = ‖(3,4)‖ = 5
assert.equal(norm([7, 1, 3, 4].slice(2)), 5);

// ---- S75: Householder zu a = (3, 4): α = −sign(a1)‖a‖ = −5, v = a − α e1 = (8, 4)
{
  const a = [3, 4];
  const alpha = -Math.sign(a[0]) * norm(a);
  assert.equal(alpha, -5);
  const v = [a[0] - alpha, a[1]];
  assert.deepEqual(v, [8, 4]);
  const f = (2 * dot(v, a)) / dot(v, v);
  const Ha = a.map((ai, i) => ai - f * v[i]);
  close(Ha[0], -5); close(Ha[1], 0);
  // die ungünstige Wahl α = +5 gäbe v1 = 3 − 5 = −2 (Differenz)
  assert.equal(a[0] - 5, -2);
}

// ---- S76: Aufwand QR/NE bei m = 10 n (unabhängig von n)
for (const n of [5, 50, 200]) {
  const m = 10 * n;
  const ne = (m * n * n) / 2 + n ** 3 / 6;
  const qr = m * n * n - n ** 3 / 3;
  close(qr / ne, 1.871, 5e-4);
}
// ---- S76: Pseudoinverse verstärkt um 1/σ
close(1 / 1e-10, 1e10, 1e-3);

console.log("DID12/07b-qr-householder: alle Prüfungen bestanden.");
