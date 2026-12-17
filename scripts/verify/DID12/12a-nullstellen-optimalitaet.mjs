// Didaktik-Durchgang 2026-12-15, Scherbe 12a (S121–S122): Nachweis der neu in den
// Text aufgenommenen Zahlen (Bericht: reviews/didaktik-2026-12-15/12a.md).
// Aufruf: node scripts/verify/DID12/12a-nullstellen-optimalitaet.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);
const rund = (v, d) => Number(v.toFixed(d));
const W2 = Math.SQRT2;
const f = (x) => x * x - 2;
const df = (x) => 2 * x;

// --- S121, Bisektion von Hand auf [1, 2] --------------------------------------
{
  let a = 1, b = 2;
  assert.ok(f(a) < 0 && f(b) > 0);
  assert.equal(f(1), -1); assert.equal(f(2), 2);
  const soll = [
    { m: 1.5, fm: 0.25, a: 1, b: 1.5 },
    { m: 1.25, fm: -0.4375, a: 1.25, b: 1.5 },
    { m: 1.375, fm: -0.109375, a: 1.375, b: 1.5 },
  ];
  for (const s of soll) {
    const m = a + (b - a) / 2;
    assert.equal(m, s.m); assert.equal(f(m), s.fm);
    if (f(a) * f(m) > 0) a = m; else b = m;
    assert.equal(a, s.a); assert.equal(b, s.b);
  }
  assert.equal(rund(-0.4375, 2), -0.44); assert.equal(rund(-0.109375, 2), -0.11);
  assert.equal(b - a, 1 / 8);
  const mitte = a + (b - a) / 2;
  assert.equal(mitte, 1.4375);
  assert.equal(rund(Math.abs(mitte - W2), 3), 0.023);
  assert.equal(rund(W2, 4), 1.4142);
}

// --- S121, Newton von Hand: x0 = 2 -> 1,5 -> 1,4167 ---------------------------
const newton = [2];
for (let k = 0; k < 4; k++) { const x = newton[k]; newton.push(x - f(x) / df(x)); }
{
  assert.equal(f(2), 2); assert.equal(df(2), 4); assert.equal(newton[1], 1.5);
  assert.equal(f(1.5), 0.25); assert.equal(df(1.5), 3);
  assert.equal(rund(newton[2], 4), 1.4167);
  const e = newton.map((x) => Math.abs(x - W2));
  assert.equal(rund(e[0], 2), 0.59);
  assert.equal(rund(e[1], 3), 0.086);
  assert.equal(rund(e[2], 4), 0.0025);
  assert.equal(e[3].toExponential(1), "2.1e-6");
  assert.equal(e[4].toExponential(1), "1.6e-12");
  // Bisektion: garantierte Schranke (b-a)/2^(k+1) nach k Halbierungen von [1, 2]
  const schranke = (k) => 1 / 2 ** (k + 1);
  assert.equal(schranke(0), 0.5);
  assert.equal(rund(schranke(4), 3), 0.031);
  // „erst nach acht Halbierungen" unter dem Newton-Fehler nach zwei Schritten
  assert.ok(schranke(7) > e[2] && schranke(8) <= e[2]);
}

// --- S121, doppelte Nullstelle: Newton auf x^2 halbiert nur ------------------
{
  let x = 1;
  for (let k = 0; k < 5; k++) { const neu = x - (x * x) / (2 * x); assert.equal(neu, x / 2); x = neu; }
}

// --- S121, Fixpunktiteration von Hand auf x^2 - 2 ------------------------------
{
  const lauf = (gamma, n) => { const xs = [2]; for (let k = 0; k < n; k++) xs.push(xs[k] - gamma * f(xs[k])); return xs; };
  const xs = lauf(0.25, 30);
  assert.equal(xs[1], 1.5); assert.equal(xs[2], 1.4375);
  assert.equal(rund(xs[3], 4), 1.4209);
  const e = xs.map((x) => Math.abs(x - W2));
  assert.equal(rund(e[0], 3), 0.586); assert.equal(rund(e[1], 4), 0.0858);
  assert.equal(rund(e[2], 4), 0.0233); assert.equal(rund(e[3], 4), 0.0067);
  assert.equal(rund(e[2] / e[1], 2), 0.27); assert.equal(rund(e[3] / e[2], 2), 0.29);
  const rho = Math.abs(1 - 0.25 * df(W2));
  assert.equal(rund(rho, 3), 0.293);
  nah(e[12] / e[11], rho, 1e-5);               // Quotient läuft gegen rho
  assert.equal(rund(df(W2), 2), 2.83);
  assert.equal(rund(Math.abs(1 - 1 * df(W2)), 2), 1.83);
  // gamma = 1: Zweierzyklus 2 -> 0 -> 2
  const z = lauf(1, 6);
  assert.deepEqual(z, [2, 0, 2, 0, 2, 0, 2]);
  // gamma = 1/f'(x*) macht rho zu null
  nah(Math.abs(1 - (1 / df(W2)) * df(W2)), 0);
}

// --- S122, lokales gegen globales Minimum: x^3 - 3x auf [-3, 3] ----------------
{
  const g = (x) => x ** 3 - 3 * x, dg = (x) => 3 * x * x - 3, ddg = (x) => 6 * x;
  assert.equal(g(1), -2); assert.equal(dg(1), 0); assert.ok(ddg(1) > 0);
  assert.equal(g(-3), -18); assert.equal(dg(-3), 24);
  assert.equal(dg(-1), 0); assert.equal(g(-1), 2); assert.equal(g(3), 18);
  // -3 ist globales Minimum auf [-3, 3], 1 nur lokales
  for (let x = -3; x <= 3; x += 1e-3) assert.ok(g(x) >= -18 - 1e-9);
  for (let x = 0.5; x <= 1.5; x += 1e-3) assert.ok(g(x) >= -2 - 1e-12);
}

// --- S122, Lücke zwischen notwendig und hinreichend ---------------------------
{
  // x^3: f'(0) = f''(0) = 0, kein Minimum; x^4: f''(0) = 0, striktes Minimum
  for (const h of [1e-1, 1e-3]) { assert.ok((-h) ** 3 < 0); assert.ok(h ** 4 > 0 && (-h) ** 4 > 0); }
  // Sattel-Widget: GD mit gamma = 0,25 aus (1,5; 0,4), acht Schritte
  let x = 1.5, y = 0.4;
  for (let k = 0; k < 8; k++) { x *= 1 - 2 * 0.25; y *= 1 + 2 * 0.25; }
  assert.equal(rund(x, 4), 0.0059); assert.equal(rund(y, 2), 10.25);
  assert.ok(x * x - y * y < -100);             // f fällt ins Bodenlose
}

console.log("12a-nullstellen-optimalitaet: alle Prüfungen bestanden");
