// Didaktik-Durchgang 2026-12-15, Scherbe 13c (S136, S137): Nachweis der neu in
// den Text aufgenommenen Zahlen (Bericht: reviews/didaktik-2026-12-15/13c.md).
// Aufruf: node scripts/verify/DID12/13c-konvergenz-strafterm.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12, msg = "") =>
  assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} != ${b} (tol ${tol})`);

// Gauß mit Spaltenpivot für kleine dichte Systeme
function loese(A, b) {
  const n = b.length;
  const M = A.map((z, i) => [...z, b[i]]);
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;
    [M[k], M[p]] = [M[p], M[k]];
    for (let i = k + 1; i < n; i++) {
      const l = M[i][k] / M[k][k];
      for (let j = k; j <= n; j++) M[i][j] -= l * M[k][j];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = M[i][n];
    for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j];
    x[i] = s / M[i][i];
  }
  return x;
}
const T = (A) => A[0].map((_, j) => A.map((z) => z[j]));
const mal = (A, B) => A.map((z) => B[0].map((_, j) => z.reduce((s, v, k) => s + v * B[k][j], 0)));
const malV = (A, v) => A.map((z) => z.reduce((s, a, k) => s + a * v[k], 0));

// --- S136: gemessene Ordnung = log2 des Faktors -------------------------------
// Eingespannter kubischer Spline am Buckel exp(-40 (x - 2/5)^2), wie im Widget
// (Momentengleichungen, Thomas-Algorithmus).
{
  const ALPHA = 40, MITTE = 2 / 5;
  const f = (x) => Math.exp(-ALPHA * (x - MITTE) ** 2);
  const fS = (x) => -2 * ALPHA * (x - MITTE) * f(x);
  function fehler(n) {
    const h = 1 / n;
    const xs = Array.from({ length: n + 1 }, (_, i) => i / n);
    const ys = xs.map(f);
    const m = n + 1;
    const A = Array.from({ length: m }, () => new Array(m).fill(0));
    const r = new Array(m).fill(0);
    for (let i = 1; i < n; i++) {
      A[i][i - 1] = h; A[i][i] = 4 * h; A[i][i + 1] = h;
      r[i] = (6 * (ys[i + 1] - 2 * ys[i] + ys[i - 1])) / h;
    }
    A[0][0] = 2 * h; A[0][1] = h; r[0] = 6 * ((ys[1] - ys[0]) / h - fS(0));
    A[n][n - 1] = h; A[n][n] = 2 * h; r[n] = 6 * (fS(1) - (ys[n] - ys[n - 1]) / h);
    // Thomas
    const c = new Array(m), d = new Array(m);
    c[0] = A[0][1] / A[0][0]; d[0] = r[0] / A[0][0];
    for (let k = 1; k < m; k++) {
      const nen = A[k][k] - A[k][k - 1] * c[k - 1];
      c[k] = k < m - 1 ? A[k][k + 1] / nen : 0;
      d[k] = (r[k] - A[k][k - 1] * d[k - 1]) / nen;
    }
    const M = new Array(m);
    M[m - 1] = d[m - 1];
    for (let k = m - 2; k >= 0; k--) M[k] = d[k] - c[k] * M[k + 1];
    let e = 0, hoehe = -Infinity;
    const R = 200000;
    for (let k = 0; k <= R; k++) {
      const x = k / R;
      const i = Math.min(Math.floor(x * n), n - 1);
      const a = xs[i + 1] - x, b = x - xs[i];
      const s = (M[i] * a ** 3) / (6 * h) + (M[i + 1] * b ** 3) / (6 * h) +
        (ys[i] / h - (M[i] * h) / 6) * a + (ys[i + 1] / h - (M[i + 1] * h) / 6) * b;
      e = Math.max(e, Math.abs(f(x) - s));
      hoehe = Math.max(hoehe, s);
    }
    return { e, hoehe };
  }
  const ns = [2, 4, 8, 16, 32, 64, 128];
  const es = ns.map((n) => fehler(n));
  // Tabelle im Text (5 bis 129 Knoten)
  const tabelle = [0.324, 0.0239, 1.11e-3, 5.16e-5, 3.05e-6, 1.87e-7];
  tabelle.forEach((t, i) => nah(es[i + 1].e / t, 1, 5e-3, `Fehler bei n = ${ns[i + 1]}`));
  // Widget: Spline mit drei Knoten erreicht nur 0,67
  assert.equal(es[0].hoehe.toFixed(2), "0.67");
  // Gemessene Ordnung = log2(Faktor); nicht als Spalte im Text (Längenbremse), dort nur
  // die log-log-Lesart im Widget-Kasten: Schranke fällt je Halbierung um log10(16) ≈ 1,2 Zehnerpotenzen
  assert.equal(Math.log10(16).toFixed(1), "1.2");
  const ordnung = [];
  for (let i = 2; i < es.length; i++) ordnung.push(Math.log2(es[i - 1].e / es[i].e));
  assert.deepEqual(ordnung.map((p) => p.toFixed(2)), ["3.76", "4.43", "4.42", "4.08", "4.03"]);
  // „eine Dezimalstelle mehr": Faktor 10 im Fehler kostet 10^(1/4) bzw. 10^(1/2) mal so viele Teilintervalle.
  // Der Satz dazu (S136) ist in der Gegenprüfung (13-pruefung.md) der Längenbremse gewichen; 10^(1/4) ≈ 1,78
  // steht weiter in S139 (Datenbedarf je weiterer Variable).
  assert.equal((10 ** 0.25).toFixed(2), "1.78");
  assert.equal((10 ** 0.5).toFixed(2), "3.16");
}

// --- S137: Beispiel „Vier Punkte, eine Gerade" --------------------------------
const xs = [0, 1, 2, 3];
const y = [1, 3, 2, 4];
const gerade = [1.3, 2.1, 2.9, 3.7];
{
  const B = xs.map((x) => [1, x]);
  const BtB = mal(T(B), B);
  assert.deepEqual(BtB, [[4, 6], [6, 14]]);
  const Bty = malV(T(B), y);
  assert.deepEqual(Bty, [10, 19]);
  const a = loese(BtB, Bty);
  nah(a[0], 1.3, 1e-12, "Achsenabschnitt");
  nah(a[1], 0.8, 1e-12, "Steigung");
  const fit = malV(B, a);
  fit.forEach((v, i) => nah(v, gerade[i], 1e-12, "angepasster Wert"));
  const r = y.map((v, i) => v - fit[i]);
  [-0.3, 0.9, -0.9, 0.3].forEach((v, i) => nah(r[i], v, 1e-12, "Residuum"));
  nah(r.reduce((s, v) => s + v * v, 0), 1.8, 1e-12, "RSS");
  malV(T(B), r).forEach((v) => nah(v, 0, 1e-12, "B^T r = 0"));
}

// --- S137 (Vertiefung): Differenzenstrafe an denselben vier Punkten -----------
{
  const D = [[1, -2, 1, 0], [0, 1, -2, 1]];
  const P = mal(T(D), D);
  assert.deepEqual(P, [[1, -2, 1, 0], [-2, 5, -4, 1], [1, -4, 5, -2], [0, 1, -2, 1]]);
  // Strafe misst die Knicke: D y = (-3, 3), y^T P y = 18; für die Gerade 0
  assert.deepEqual(malV(D, y), [-3, 3]);
  nah(y.reduce((s, v, i) => s + v * malV(P, y)[i], 0), 18, 1e-12, "y^T P y");
  malV(D, gerade).forEach((v) => nah(v, 0, 1e-12, "D * Gerade = 0"));
  // Eigenwerte 0, 0, 2, 10 mit Eigenvektoren (1,1,1,1), (0,1,2,3), (1,-1,-1,1), (1,-3,3,-1)
  for (const [mu, v] of [[0, [1, 1, 1, 1]], [0, [0, 1, 2, 3]], [2, [1, -1, -1, 1]], [10, [1, -3, 3, -1]]]) {
    malV(P, v).forEach((w, i) => nah(w, mu * v[i], 1e-12, `Eigenwert ${mu}`));
  }
  const I = [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => (i === j ? 1 : 0)));
  const system = (lam) => I.map((z, i) => z.map((v, j) => v + lam * P[i][j]));
  const spur = (lam) => {
    // tr((I + lam P)^{-1}) spaltenweise
    let s = 0;
    for (let j = 0; j < 4; j++) s += loese(system(lam), I[j])[j];
    return s;
  };
  // lambda = 0,1: Abweichung von der Geraden halbiert
  const a = loese(system(0.1), y);
  [1.15, 2.55, 2.45, 3.85].forEach((v, i) => nah(a[i], v, 1e-12, "a bei lambda = 0,1"));
  a.forEach((v, i) => nah(v - gerade[i], (y[i] - gerade[i]) / 2, 1e-12, "halbe Abweichung"));
  // Spur: 2 + 1/(1 + 2 lam) + 1/(1 + 10 lam)
  for (const lam of [0, 0.1, 1, 100]) {
    nah(spur(lam), 2 + 1 / (1 + 2 * lam) + 1 / (1 + 10 * lam), 1e-10, `Spur bei lambda = ${lam}`);
  }
  assert.equal(spur(0.1).toFixed(2), "3.33");
  nah(spur(0), 4, 1e-12, "Spur ohne Strafe");
  // Grenzfälle
  loese(system(1e-9), y).forEach((v, i) => nah(v, y[i], 1e-7, "lambda -> 0: Interpolation"));
  loese(system(1e6), y).forEach((v, i) => nah(v, gerade[i], 1e-6, "lambda -> unendlich: KQ-Gerade"));
  assert.ok(Math.abs(spur(1e6) - 2) < 1e-5);
}

console.log("13c-konvergenz-strafterm: alle Prüfungen bestanden.");
