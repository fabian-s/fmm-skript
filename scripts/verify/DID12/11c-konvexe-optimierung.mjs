// Didaktik-Durchgang 2026-12-15, Scherbe 11c (S115): Nachweis der neu in den Text
// aufgenommenen Zahlen und Aussagen (Bericht: reviews/didaktik-2026-12-15/11c.md).
// Aufruf: node scripts/verify/DID12/11c-konvexe-optimierung.mjs
// Die glm()-Aussage der Vertiefung „Perfekt trennbare Daten" prüft
// scripts/verify/DID12/11c-trennbar.R (Rscript, nicht Teil von verify:numbers).
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);
const rund = (v, d) => Number(v.toFixed(d));

// --- Kleinste Quadrate: Normalengleichungen und Lösungsgerade -----------------
// A aus Beispiel „Kleinste Quadrate und Ridge" (zwei gleiche Spalten), y = (1,2,3).
const A = [[1, 1], [2, 2], [3, 3]];
const y = [1, 2, 3];
const Aw = (w) => A.map((z) => z[0] * w[0] + z[1] * w[1]);
const verlust = (w) => Aw(w).reduce((s, v, i) => s + (v - y[i]) ** 2, 0);
// Gradient als Zeile: 2 (Aw - y)^T A
const grad = (w) => {
  const r = Aw(w).map((v, i) => v - y[i]);
  return [0, 1].map((j) => 2 * r.reduce((s, ri, i) => s + ri * A[i][j], 0));
};
// A w = (w1 + w2) y
for (const w of [[1, 0], [0, 1], [0.3, -2], [4, 7]]) {
  Aw(w).forEach((v, i) => nah(v, (w[0] + w[1]) * y[i]));
}
// Verlust null genau auf w1 + w2 = 1: (1,0), (0,1) und die Punkte dazwischen
for (const t of [0, 0.25, 0.5, 0.75, 1]) {
  const w = [t, 1 - t];
  nah(verlust(w), 0);
  grad(w).forEach((g) => nah(g, 0));
}
// abseits der Geraden ist der Verlust positiv: 14 (w1 + w2 - 1)^2
nah(verlust([0, 0]), 14);
nah(verlust([1, 1]), 14);
assert.ok(verlust([0.6, 0.6]) > 0);
// Gradient null <=> Normalengleichungen A^T A w = A^T y (hier: 14 (w1 + w2) = 14)
{
  const AtA = [[14, 14], [14, 14]];
  const Aty = [14, 14];
  for (const w of [[1, 0], [0.5, 0.5], [2, 3], [-1, 0.5]]) {
    const g = grad(w);
    [0, 1].forEach((j) => nah(g[j], 2 * (AtA[j][0] * w[0] + AtA[j][1] * w[1] - Aty[j])));
  }
}

// --- Strikte Konvexität: x^2 ja, |x| nein -------------------------------------
{
  const mitte = (f, a, b) => 0.5 * f(a) + 0.5 * f(b) - f(0.5 * (a + b));
  assert.ok(mitte((x) => x * x, 1, 3) > 0); // echte Ungleichung
  nah(mitte(Math.abs, 1, 3), 0); // Gleichheit rechts von null
  assert.ok(mitte(Math.abs, -1, 3) > 0); // über den Knick hinweg echt
}

// --- Doppelmulde f(x) = x^4 - 3x^2 - x + 3 ------------------------------------
const f = (x) => x ** 4 - 3 * x * x - x + 3;
const fp = (x) => 4 * x ** 3 - 6 * x - 1;
const fpp = (x) => 12 * x * x - 6;
function nullstelle(lo, hi) {
  for (let i = 0; i < 200; i++) {
    const m = 0.5 * (lo + hi);
    if (Math.sign(fp(m)) === Math.sign(fp(lo))) lo = m; else hi = m;
  }
  return 0.5 * (lo + hi);
}
const xl = nullstelle(-2, -0.5), xh = nullstelle(-0.5, 0.5), xr = nullstelle(0.5, 2);
assert.equal(rund(xl, 2), -1.13);
assert.equal(rund(xh, 4), -0.1699);
assert.equal(rund(xr, 2), 1.3);
assert.equal(rund(f(xl), 2), 1.93);
assert.equal(rund(f(xr), 2), -0.51);
assert.ok(fpp(xl) > 0 && fpp(xr) > 0 && fpp(xh) < 0);
// Selbsttest: Vorzeichen der Ableitung links und rechts des Höckers
assert.equal(rund(fp(-0.16), 3), -0.056);
assert.ok(fp(-0.17) > 0 && fp(-0.17) < 1e-3);
assert.equal(rund(fp(-0.17), 4), 0.0003);
// Abstieg mit eta = 0,02 und 300 Schritten wie im Widget
const abstieg = (x) => { for (let i = 0; i < 300; i++) x -= 0.02 * fp(x); return x; };
assert.equal(rund(abstieg(-0.16), 5), 1.30084);
assert.equal(rund(abstieg(-0.17), 5), -1.1309);
assert.equal(rund(f(xl) - f(xr), 2), 2.44);
// Abstieg auf dem Plateau 2 max(0, |x| - 0,8)^2: Start links/rechts endet an
// verschiedenen Stellen mit demselben Wert 0
{
  const p = (x) => 2 * Math.max(0, Math.abs(x) - 0.8) ** 2;
  const pp = (x) => 4 * Math.max(0, Math.abs(x) - 0.8) * Math.sign(x);
  const lauf = (x) => { for (let i = 0; i < 2000; i++) x -= 0.02 * pp(x); return x; };
  const a = lauf(-2), b = lauf(2);
  nah(a, -0.8, 1e-6); nah(b, 0.8, 1e-6);
  nah(p(a), 0, 1e-10); nah(p(b), 0, 1e-10);
  // Schüssel 0,8 x^2: beide Läufe an derselben Stelle
  const s = (x) => { for (let i = 0; i < 2000; i++) x -= 0.02 * 1.6 * x; return x; };
  nah(s(-2), 0, 1e-9); nah(s(2), 0, 1e-9);
}

// --- Neuronales Netz: Mittelpunkt zweier vertauschter Lösungen ist nicht optimal
// Netz g(x) = v1 tanh(w1 x) + v2 tanh(w2 x); Daten exakt vom Netz mit
// (w1, w2, v1, v2) = (1, 3, 1, -1) erzeugt. Vertauschen der Neuronen gibt
// (3, 1, -1, 1) mit demselben Verlust 0. Der Mittelpunkt (2, 2, 0, 0) gibt g = 0.
{
  const netz = ([w1, w2, v1, v2]) => (x) => v1 * Math.tanh(w1 * x) + v2 * Math.tanh(w2 * x);
  const xs = [-2, -1, -0.5, 0.5, 1, 2];
  const p1 = [1, 3, 1, -1], p2 = [3, 1, -1, 1];
  const ys = xs.map(netz(p1));
  const L = (p) => xs.reduce((s, x, i) => s + (netz(p)(x) - ys[i]) ** 2, 0);
  nah(L(p1), 0); nah(L(p2), 0);
  const mitte = p1.map((v, i) => 0.5 * (v + p2[i]));
  assert.deepEqual(mitte, [2, 2, 0, 0]);
  assert.ok(L(mitte) > 0.1, `Verlust im Mittelpunkt ${L(mitte)}`);
  // bei konvexem L wäre L(mitte) <= 0,5 L(p1) + 0,5 L(p2) = 0
  assert.ok(L(mitte) > 0.5 * L(p1) + 0.5 * L(p2));
}

// --- Perfekt trennbare Daten (vorhandene Zahlen der Vertiefung, nachgerechnet) --
{
  const l = (b) => Math.log(1 + Math.exp(b)) - b + Math.log(1 + Math.exp(-b));
  assert.equal(rund(l(0), 3), 1.386);
  assert.equal(rund(l(10) * 1e5, 1), 9.1);
  assert.ok(l(23.57) > 0);
  // Ridge: 2 log(1 + e^-b) + 0,2 b^2 minimal bei 1,18
  const d = (b) => -2 / (1 + Math.exp(b)) + 0.4 * b;
  let lo = 0, hi = 5;
  for (let i = 0; i < 100; i++) { const m = 0.5 * (lo + hi); if (d(m) < 0) lo = m; else hi = m; }
  assert.equal(rund(lo, 2), 1.18);
}

console.log("11c-konvexe-optimierung: alle Prüfungen bestanden.");
