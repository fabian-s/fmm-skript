// Didaktik-Durchgang 2026-12-15, Scherbe 12b (S123): Nachweis der neu in den
// Text aufgenommenen Zahlen (Bericht: reviews/didaktik-2026-12-15/12b.md).
// Aufruf: node scripts/verify/DID12/12b-abstiegsverfahren.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);
const rund = (v, d) => Number((Math.round(Math.abs(v) * 10 ** d + 1e-9) / 10 ** d * Math.sign(v)).toFixed(d));

// --- Bemerkung „Zu klein, zu groß, gerade richtig": Zahlen am Beispiel -------
// f(x) = (x-2)^2 + 1, f'(x) = 2x - 4, Start 4,5; echte Iteration, nicht die Formel
function gd1(gamma, k) {
  const xs = [4.5];
  for (let i = 0; i < k; i++) xs.push(xs[i] - gamma * (2 * xs[i] - 4));
  return xs;
}
{
  const a = gd1(0.1, 3); // Faktor 0,8
  nah(a[1], 4, 1e-12); nah(a[2], 3.6, 1e-12); nah(a[3], 3.28, 1e-12);
  const b = gd1(0.5, 1); // Treffer
  nah(b[1], 2);
  const c = gd1(1, 2); // Pendeln
  nah(c[1], -0.5); nah(c[2], 4.5);
  const d = gd1(1.1, 3); // Faktor -1,2
  nah(d[1], -1, 1e-12); nah(d[2], 5.6, 1e-12); nah(d[3], -2.32, 1e-12);
  // Fehlerfaktoren
  for (const [g, q] of [[0.1, 0.8], [0.5, 0], [0.6, -0.2], [1, -1], [1.1, -1.2]]) nah(1 - 2 * g, q, 1e-12);
}

// --- Beispiel „Zwei Krümmungen, eine Schrittweite" ---------------------------
// f(x) = (x1^2 + 10 x2^2)/2, Gradient (x1, 10 x2), Start (5, 1)
const f2 = ([a, b]) => 0.5 * (a * a + 10 * b * b);
function gd2(gamma, k) {
  const xs = [[5, 1]];
  for (let i = 0; i < k; i++) {
    const [a, b] = xs[i];
    xs.push([a - gamma * a, b - gamma * 10 * b]);
  }
  return xs;
}
{
  const z = gd2(0.18, 3);
  nah(z[1][0], 4.1, 1e-12); nah(z[1][1], -0.8, 1e-12);
  nah(z[2][0], 3.362, 1e-12); nah(z[2][1], 0.64, 1e-12);
  nah(z[3][0], 2.75684, 1e-12); nah(z[3][1], -0.512, 1e-12);
  assert.equal(rund(z[2][0], 2), 3.36); assert.equal(rund(z[3][0], 2), 2.76); assert.equal(rund(z[3][1], 2), -0.51);
  // f sinkt in jedem Schritt
  assert.ok(f2(z[1]) < f2(z[0]) && f2(z[2]) < f2(z[1]) && f2(z[3]) < f2(z[2]));
  // x2 wechselt jedes Mal das Vorzeichen, x1 kommt um 18 % voran
  assert.ok(z[1][1] < 0 && z[2][1] > 0 && z[3][1] < 0);
  nah(1 - z[1][0] / z[0][0], 0.18, 1e-12);

  const d = gd2(0.25, 3);
  nah(d[1][0], 3.75); nah(d[1][1], -1.5);
  nah(d[2][0], 2.8125); nah(d[2][1], 2.25);
  nah(d[3][0], 2.109375); nah(d[3][1], -3.375);
  assert.equal(rund(d[2][0], 2), 2.81); assert.equal(rund(d[3][0], 2), 2.11); assert.equal(rund(d[3][1], 2), -3.38);
  assert.ok(f2(d[1]) > f2(d[0]) && f2(d[2]) > f2(d[1])); // f wächst von Anfang an

  // Stabilitätsgrenze 2/L = 0,2; darunter bleibt der flache Faktor über 1 - 2/kappa
  for (let g = 0.001; g < 0.2; g += 0.001) {
    assert.ok(Math.abs(1 - 10 * g) < 1);
    assert.ok(1 - g > 1 - 2 / 10);
  }
  assert.ok(Math.abs(1 - 10 * 0.2001) > 1);
  nah(1 - 2 / 10, 0.8); nah(1 - 2 / 100, 0.98);
  // dieselbe Voreinstellung wie im Widget „Zickzack im schmalen Tal": Anteil 0,9 von 2/L
  nah(0.9 * 2 / 10, 0.18, 1e-15);
}

// --- Starke Konvexität: Beispiel und Gegenbeispiel ---------------------------
{
  // Hesse-Matrix diag(1, 10): kleinster Eigenwert 1
  assert.equal(Math.min(1, 10), 1);
  // f(x) = x^4: f''(x) = 12 x^2, Infimum 0 (kein mu > 0)
  const fpp = (x) => 12 * x * x;
  assert.equal(fpp(0), 0);
  for (const mu of [1, 1e-3, 1e-9]) assert.ok(fpp(Math.sqrt(mu / 24)) < mu);
  // und trotzdem strikt konvex: Sehne liegt strikt über dem Graphen
  for (const [a, b] of [[-1, 1], [0, 0.1], [-2, 0.5]]) assert.ok(((a + b) / 2) ** 4 < (a ** 4 + b ** 4) / 2);
}

// --- Armijo am Widget-Startzustand -------------------------------------------
// f(x) = x1^2/2 + 2,5 x2^2, x = (5, 1), d = -grad^T, c = 0,2, rho = 0,5
{
  const f = ([a, b]) => 0.5 * a * a + 2.5 * b * b;
  const x = [5, 1], g = [5, 5], d = [-5, -5];
  const phi = (t) => f([x[0] + t * d[0], x[1] + t * d[1]]);
  const s = g[0] * d[0] + g[1] * d[1];
  assert.equal(s, -50); assert.equal(phi(0), 15);
  const grenze = (c, t) => phi(0) + c * t * s;
  nah(phi(1), 40); nah(grenze(0.2, 1), 5); assert.ok(phi(1) > grenze(0.2, 1));
  nah(phi(0.5), 8.75); nah(grenze(0.2, 0.5), 10); assert.ok(phi(0.5) <= grenze(0.2, 0.5));
  // exakter Minimierer 1/3 (phi ist eine Parabel in t)
  const e = 1e-6;
  nah((phi(1 / 3 + e) - phi(1 / 3 - e)) / (2 * e), 0, 1e-6);
  // gamma = 0,5 schießt über gamma* hinaus und wird trotzdem angenommen
  assert.ok(0.5 > 1 / 3);
  // c = 0,3: 0,5 verworfen, 0,25 angenommen
  assert.ok(phi(0.5) > grenze(0.3, 0.5)); assert.ok(phi(0.25) <= grenze(0.3, 0.25));
  // mit c = 1e-4 wird ein Schritt genau dann verworfen, wenn f (praktisch) nicht sinkt
  assert.ok(phi(1) > phi(0));
}

// --- Bemerkung „Warum Standardisieren hilft" ---------------------------------
{
  // zentriert, unkorreliert, SD 10 und 1000: X^T X = (n-1) diag(100, 1e6)
  const kappa = 1000 ** 2 / 10 ** 2;
  assert.equal(kappa, 1e4);
  const schritte = Math.log(10) / -Math.log(1 - 1 / kappa);
  assert.equal(Math.round(schritte / 1000), 23); // „rund 23 000"
  // konkrete Daten als Gegenprobe: n = 5, zentriert, orthogonal
  const alter = [-2, -1, 0, 1, 2], eink = [2, -1, -2, -1, 2];
  const dot = (u, v) => u.reduce((t, ui, i) => t + ui * v[i], 0);
  assert.equal(dot(alter, eink), 0);
  const sd = (u) => Math.sqrt(dot(u, u) / (u.length - 1));
  const a = alter.map((v) => (v * 10) / sd(alter)), b = eink.map((v) => (v * 1000) / sd(eink));
  nah(dot(a, a) / 4, 100, 1e-9); nah(dot(b, b) / 4, 1e6, 1e-6); nah(dot(a, b), 0, 1e-9);
  nah(dot(b, b) / dot(a, a), 1e4, 1e-6);
  // nach dem Standardisieren: (n-1) * I
  const za = a.map((v) => v / sd(a)), zb = b.map((v) => v / sd(b));
  nah(dot(za, za), 4, 1e-9); nah(dot(zb, zb), 4, 1e-9);
  // Korrelation r: Eigenwerte von [[1, r], [r, 1]] sind 1 ± r
  const r = 0.9;
  for (const [lam, v] of [[1 + r, [1, 1]], [1 - r, [1, -1]]]) {
    nah(1 * v[0] + r * v[1], lam * v[0], 1e-12); nah(r * v[0] + 1 * v[1], lam * v[1], 1e-12);
  }
  nah((1 + r) / (1 - r), 19, 1e-9);
}

// --- Selbsttest: Reflexion im Dreieck ----------------------------------------
{
  const schlecht = [0, 0], e1 = [2, 0], e2 = [0, 2];
  const c = [(e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2];
  assert.deepEqual(c, [1, 1]);
  const xr = [c[0] + (c[0] - schlecht[0]), c[1] + (c[1] - schlecht[1])];
  assert.deepEqual(xr, [2, 2]);
  // der Schwerpunkt ALLER drei Ecken wäre (2/3, 2/3) und gäbe (4/3, 4/3)
  const s3 = [2 / 3, 2 / 3];
  nah(2 * s3[0], 4 / 3, 1e-12);
}

// --- Richardson = Gradientenabstieg auf der Quadrik --------------------------
{
  // A, b aus dem Richardson-Beispiel in Kapitel 8; f(x) = x^T A x / 2 - b^T x
  const A = [[4, 1], [1, 3]], b = [1, 2], g = 0.25;
  const f = ([p, q]) => 0.5 * (4 * p * p + 2 * p * q + 3 * q * q) - (p + 2 * q);
  const numGrad = (x) => {
    const e = 1e-6;
    return [0, 1].map((i) => {
      const xp = [...x], xm = [...x]; xp[i] += e; xm[i] -= e;
      return (f(xp) - f(xm)) / (2 * e);
    });
  };
  let x = [0, 0];
  for (let k = 0; k < 3; k++) {
    const ng = numGrad(x);
    const res = [b[0] - (A[0][0] * x[0] + A[0][1] * x[1]), b[1] - (A[1][0] * x[0] + A[1][1] * x[1])];
    nah(-ng[0], res[0], 1e-6); nah(-ng[1], res[1], 1e-6); // -grad = Residuum
    x = [x[0] + g * res[0], x[1] + g * res[1]];
    if (k === 0) { nah(x[0], 0.25); nah(x[1], 0.5); } // erster Richardson-Schritt aus Kapitel 8
  }
}

console.log("12b-abstiegsverfahren: alle Prüfungen bestanden");
