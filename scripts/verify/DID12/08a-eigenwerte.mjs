// Didaktik-Durchgang 2026-12-15, Scherbe 08a (S81, S82): Nachweis der neu in den
// Text aufgenommenen Zahlen sowie der im Bericht (reviews/didaktik-2026-12-15/08a.md)
// aus Budgetgründen nur vorgeschlagenen Beispiele. Aufruf: node scripts/verify/DID12/08a-eigenwerte.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);
const mv = (A, x) => A.map((z) => z.reduce((s, v, j) => s + v * x[j], 0));
const norm = (x) => Math.hypot(...x);
const normiere = (x) => x.map((v) => v / norm(x));
/** Eigenwerte einer reellen 2×2-Matrix mit reellem Spektrum, absteigend. */
const eig2 = (M) => {
  const sp = M[0][0] + M[1][1];
  const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const w = Math.sqrt(sp * sp - 4 * det);
  return [(sp + w) / 2, (sp - w) / 2];
};

const A = [[5, -2], [-2, 8]];
const V1 = [-1 / Math.sqrt(5), 2 / Math.sqrt(5)];
const V2 = [2 / Math.sqrt(5), 1 / Math.sqrt(5)];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const sinRest = (x) => Math.abs(x[0] * V1[1] - x[1] * V1[0]);

// --- S81, Beispiel Potenzmethode: Verhältnis v2- zu v1-Anteil -----------------
{
  const x0 = [2, 1.3];
  const c1 = dot(V1, x0), c2 = dot(V2, x0);
  nah(c2 / c1, 8.83, 0.005);
  const verh = (k) => (c2 / c1) * (4 / 9) ** k;
  nah(verh(2), 1.74, 0.006);
  nah(verh(3), 0.78, 0.005);
  // unabhängig an der gelaufenen Iteration: Anteile der normierten Iterierten
  let x = normiere(x0);
  const anteile = [];
  for (let k = 0; k <= 5; k++) {
    anteile.push([Math.abs(dot(V1, x)), Math.abs(dot(V2, x)), x]);
    x = normiere(mv(A, x));
  }
  for (let k = 0; k <= 5; k++) nah(anteile[k][1] / anteile[k][0], verh(k), 1e-9);
  // bis k = 2 überwiegt v2, ab k = 3 v1
  for (const k of [0, 1, 2]) assert.ok(anteile[k][1] > anteile[k][0]);
  for (const k of [3, 4, 5]) assert.ok(anteile[k][1] < anteile[k][0]);
  // Quadrant von v1 (x < 0, y > 0) erstmals bei k = 4
  for (const k of [0, 1, 2, 3]) assert.ok(anteile[k][2][0] > 0);
  for (const k of [4, 5]) assert.ok(anteile[k][2][0] < 0 && anteile[k][2][1] > 0);
}

// --- S81, Bemerkung „versagt": diag(1, −1) pendelt -----------------------------
{
  const D = [[1, 0], [0, -1]];
  const x1 = mv(D, [1, 1]);
  assert.deepEqual(x1, [1, -1]);
  assert.deepEqual(mv(D, x1), [1, 1]);
}

// --- S81, Kasten Potenzmethode: Start 27° gegen 33° (wie im Widget) ----------
{
  const lauf = (grad) => {
    let x = [Math.cos((grad * Math.PI) / 180), Math.sin((grad * Math.PI) / 180)];
    const c1 = dot(V1, x);
    const reste = [];
    for (let k = 0; k <= 18; k++) { reste.push(sinRest(x)); x = normiere(mv(A, x)); }
    return { c1, erster: reste.findIndex((r) => r < 0.1) };
  };
  const a = lauf(27), b = lauf(33);
  assert.equal(a.c1.toFixed(3), "0.008");
  assert.equal(b.c1.toFixed(3), "0.112");
  assert.equal(a.erster, 9);
  assert.equal(b.erster, 6);
  const faktor = b.c1 / a.c1;
  assert.ok(faktor > 14 && faktor < 16, `Faktor ${faktor}`);
  // v2 liegt bei 26,565°, also ein knappes halbes Grad neben 27°
  nah(27 - (Math.atan2(1, 2) * 180) / Math.PI, 0.435, 0.001);
}

// --- S81, Zahlfrage: Eigenwerte 10, 9, 1 --------------------------------------
{
  const schritte = (rate) => Math.ceil(Math.log(1000) / Math.log(1 / rate));
  assert.equal(schritte(0.9), 66);
  assert.equal(schritte(4 / 9), 9);
  // an einer Diagonalmatrix nachgelaufen: der Winkelrest schrumpft mit 0,9, nicht 0,1
  let x = normiere([1, 1, 1]);
  let vor = NaN, rate = NaN;
  for (let k = 0; k < 200; k++) {
    x = normiere([10 * x[0], 9 * x[1], 1 * x[2]]);
    const rest = Math.hypot(x[1], x[2]);
    rate = rest / vor; vor = rest;
  }
  nah(rate, 0.9, 1e-6);
}

// --- S81, QR-Kasten: Grenzwert und Schrittzahlen der beiden Presets -----------
{
  const qr2 = (M) => {
    const a1 = [M[0][0], M[1][0]], a2 = [M[0][1], M[1][1]];
    const r11 = norm(a1), q1 = a1.map((v) => v / r11);
    const r12 = dot(q1, a2);
    const w = [a2[0] - r12 * q1[0], a2[1] - r12 * q1[1]];
    const r22 = norm(w), q2 = w.map((v) => v / r22);
    return { Q: [[q1[0], q2[0]], [q1[1], q2[1]]], R: [[r11, r12], [0, r22]] };
  };
  const mm = (X, Y) => X.map((z) => [0, 1].map((j) => z[0] * Y[0][j] + z[1] * Y[1][j]));
  const lauf = (M0) => {
    let M = M0, erster = -1;
    for (let k = 1; k <= 40; k++) {
      const { Q, R } = qr2(M);
      M = mm(R, Q);
      if (erster < 0 && Math.abs(M[1][0]) < 1e-9) erster = k;
    }
    return { M, erster };
  };
  const u = lauf([[2, 3], [1, 4]]);
  const [l1, l2] = eig2([[2, 3], [1, 4]]);
  assert.deepEqual([l1, l2], [5, 1]);
  nah(u.M[0][0], 5, 1e-9); nah(u.M[1][1], 1, 1e-9); nah(u.M[0][1], 2, 1e-9);
  assert.equal(u.erster, 15);
  assert.equal(lauf(A).erster, 29);
}

// --- S81, Kondition: (1 1000; 0 1) gegen (1 1000; 0,001 1) --------------------
{
  // ungestört: Dreiecksmatrix, doppelter Eigenwert 1
  assert.deepEqual(eig2([[1, 1000], [0, 1]]), [1, 1]);
  const [g1, g2] = eig2([[1, 1000], [0.001, 1]]);
  nah(g1, 2, 1e-12); nah(g2, 0, 1e-12);
}

// --- S82, Vier-Seiten-Netz: Matrix, Fixpunkt, Probe ---------------------------
{
  // Links a→b, a→c, b→c, c→a, c→d, d→a; Spalte j = Seite j verteilt ihren Score
  const T = [[0, 0, 0.5, 1], [0.5, 0, 0, 0], [0.5, 1, 0, 0], [0, 0, 0.5, 0]];
  for (let j = 0; j < 4; j++) nah(T.reduce((s, z) => s + z[j], 0), 1, 1e-15);
  const x = [1 / 3, 1 / 6, 1 / 3, 1 / 6];
  mv(T, x).forEach((v, i) => nah(v, x[i], 1e-15));
  nah(x[2] / 2 + x[3], 1 / 3, 1e-15);            // x_a = x_c/2 + x_d
  nah(x[0] / 2 + x[1], 1 / 3, 1e-15);            // x_c = x_a/2 + x_b
  // Summe bleibt bei jedem Schritt erhalten, auch für beliebiges x
  const y = [0.7, -0.2, 3, 1.5];
  nah(mv(T, y).reduce((s, v) => s + v, 0), y.reduce((s, v) => s + v, 0), 1e-12);
  // b und d haben je einen eingehenden Link, aber von verschieden schweren Seiten:
  // b bekommt x_a/2, d bekommt x_c/2, hier zufällig gleich
  nah(x[0] / 2, x[2] / 2, 1e-15);
}

// --- S82, zwei Seiten, die nur aufeinander zeigen ------------------------------
{
  const P = [[0, 1], [1, 0]];
  assert.deepEqual(eig2(P), [1, -1]);
  assert.deepEqual(mv(P, [0.9, 0.1]), [0.1, 0.9]);
  assert.deepEqual(mv(P, mv(P, [0.9, 0.1])), [0.9, 0.1]);
}

// --- S82, PCA-Zahlfrage: Sigma = (5 2; 2 2) ------------------------------------
{
  const S = [[5, 2], [2, 2]];
  assert.deepEqual(eig2(S), [6, 1]);
  const v = [2 / Math.sqrt(5), 1 / Math.sqrt(5)];
  mv(S, v).forEach((w, i) => nah(w, 6 * v[i], 1e-12));
  nah(6 / 7, 0.857, 0.0005);
  // Maximum von vᵀΣv über den Einheitskreis ist 6, die Achse (1,0) liefert nur 5
  let max = -Infinity;
  for (let t = 0; t < 360; t += 0.001) {
    const u = [Math.cos((t * Math.PI) / 180), Math.sin((t * Math.PI) / 180)];
    max = Math.max(max, dot(u, mv(S, u)));
  }
  nah(max, 6, 1e-8);
  assert.equal(dot([1, 0], mv(S, [1, 0])), 5);
}

console.log("08a-eigenwerte: alle Prüfungen bestanden");
