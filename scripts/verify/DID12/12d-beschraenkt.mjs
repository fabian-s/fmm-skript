// Didaktik-Durchgang 2026-12-15, Scherbe 12d (S125–S126): Nachweis der neu in den
// Text aufgenommenen Zahlen (Bericht: reviews/didaktik-2026-12-15/12d.md).
// Aufruf: node scripts/verify/DID12/12d-beschraenkt.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);
const rund = (v, d) => Number(v.toFixed(d));

// --- S125, Beispiel „Minimieren auf einer Geraden": Einsetzprobe --------------
{
  // f(x, 1-x) = x^2 + (1-x)^2 = 2x^2 - 2x + 1, Scheitel bei x = 1/2, nach oben offen
  for (const x of [-1, 0, 0.3, 0.5, 2]) nah(x * x + (1 - x) * (1 - x), 2 * x * x - 2 * x + 1);
  const scheitel = 2 / (2 * 2); // -b/(2a) mit a = 2, b = -2
  assert.equal(scheitel, 0.5);
  assert.ok(2 > 0);
  // Stationaritaet: 2x + lambda = 0, 2y + lambda = 0, x + y = 1
  const lambda = -1, x = -lambda / 2, y = -lambda / 2;
  assert.equal(x + y, 1); assert.equal(x * x + y * y, 0.5);
}

// --- S125, Vertiefung Schattenpreis -------------------------------------------
{
  // Box: min (x-3)^2 unter 0 <= x <= u, u < 3: x* = u, f* = (u-3)^2, mu2 = -2(u-3)
  const fstern = (u) => (u - 3) ** 2;
  const mu2 = (u) => -2 * (u - 3);
  assert.equal(fstern(2), 1); assert.equal(mu2(2), 2);
  assert.equal(rund(fstern(2.1), 2), 0.81); assert.equal(rund(0.9 ** 2, 2), 0.81);
  assert.equal(rund(fstern(2) - fstern(2.1), 2), 0.19);
  assert.equal(rund(mu2(2) * 0.1, 2), 0.2); // 0,19 ≈ mu2 * 0,1
  // Ableitung von f* nach u ist -mu2 (zentrale Differenz)
  for (const u of [1, 2, 2.5]) nah((fstern(u + 1e-6) - fstern(u - 1e-6)) / 2e-6, -mu2(u), 1e-6);
  // KKT-Stationaritaet des Beispiels mit h1' = -1, h2' = 1: 2(x-3) - mu1 + mu2 = 0
  assert.equal(2 * (2 - 3) - 0 + mu2(2), 0);

  // Gleichung x + y = b: x* = y* = b/2, lambda* = -b, f* = b^2/2, df*/db = b = -lambda*
  for (const b of [0.5, 1, 2]) {
    const x = b / 2, lam = -b;
    nah(2 * x + lam, 0); nah(x + x, b); nah(2 * x * x, (b * b) / 2);
    nah((((b + 1e-6) ** 2) / 2 - ((b - 1e-6) ** 2) / 2) / 2e-6, -lam, 1e-6);
  }

  // Ridge: d/dc min{RSS : ||beta||^2 <= c} = -mu mit mu = lambda (2x2-Beispiel)
  const X = [[1, 0.5], [0, 1], [1, 1]], yv = [1, 2, 2.5];
  const G = [[0, 0], [0, 0]], b = [0, 0];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    b[j] += X[i][j] * yv[i];
    for (let k = 0; k < 2; k++) G[j][k] += X[i][j] * X[i][k];
  }
  const ridge = (lam) => {
    const a = G[0][0] + lam, d = G[1][1] + lam, o = G[0][1], det = a * d - o * o;
    const be = [(d * b[0] - o * b[1]) / det, (a * b[1] - o * b[0]) / det];
    let rss = 0;
    for (let i = 0; i < 3; i++) rss += (yv[i] - X[i][0] * be[0] - X[i][1] * be[1]) ** 2;
    return { c: be[0] ** 2 + be[1] ** 2, rss };
  };
  const lam = 1.5, e = 1e-5, p = ridge(lam + e), m = ridge(lam - e);
  nah((p.rss - m.rss) / (p.c - m.c), -lam, 1e-6);
  // „Je groesser lambda, desto kleiner das Budget"
  let vorher = Infinity;
  for (const l of [0.01, 0.1, 1, 1.5, 10, 100]) { const c = ridge(l).c; assert.ok(c < vorher); vorher = c; }
}

// --- S125, Vertiefung Multinomial-ML ------------------------------------------
{
  const nk = [3, 5, 2], n = nk.reduce((a, c) => a + c, 0);
  assert.equal(n, 10);
  const lam = n, p = nk.map((v) => v / lam);
  assert.deepEqual(p, [0.3, 0.5, 0.2]);
  nah(p.reduce((a, c) => a + c, 0), 1);
  p.forEach((pk, k) => nah(-nk[k] / pk + lam, 0));
  // Minimum auf dem Simplex: zufallsfreie Gitterprobe
  const nll = (q) => -nk.reduce((a, c, k) => a + c * Math.log(q[k]), 0);
  const best = nll(p);
  for (let i = 1; i < 50; i++) for (let j = 1; i + j < 50; j++) {
    const q = [i / 50, j / 50, 1 - (i + j) / 50];
    assert.ok(nll(q) >= best - 1e-12);
  }
  // ohne Nebenbedingung kein Minimum: groesseres p_k senkt den Wert
  assert.ok(nll([0.6, 0.5, 0.2]) < best);
}

// --- S125, Eckenschwelle des Ridge/Lasso-Widgets (Vertiefung gestrichen, 27 b; Zahlen in Widget und Schätzfrage) ---
{
  const A = [[2, 0.6], [0.6, 1]], kq = [1.6, 0.9];
  const f = (q) => {
    const d = [q[0] - kq[0], q[1] - kq[1]];
    return d[0] * (A[0][0] * d[0] + A[0][1] * d[1]) + d[1] * (A[1][0] * d[0] + A[1][1] * d[1]);
  };
  const abstieg = (q) => {
    const d = [kq[0] - q[0], kq[1] - q[1]];
    return [2 * (A[0][0] * d[0] + A[0][1] * d[1]), 2 * (A[1][0] * d[0] + A[1][1] * d[1])];
  };
  for (const r of [0.4, 1, 1.3, 2]) {
    const g = abstieg([r, 0]);
    nah(g[0], 7.48 - 4 * r); nah(g[1], 3.72 - 1.2 * r);
    // gegen zentrale Differenzen
    const h = 1e-6;
    nah(-(f([r + h, 0]) - f([r - h, 0])) / (2 * h), g[0], 1e-6);
    nah(-(f([r, h]) - f([r, -h])) / (2 * h), g[1], 1e-6);
  }
  const schwelle = 3.76 / 2.8;
  nah(7.48 - 3.72, 3.76); nah(4 - 1.2, 2.8);
  assert.equal(rund(schwelle, 4), 1.3429);
  nah(schwelle, 1.342857, 1e-6); // ECKE_BIS in widgets/S125RidgeLasso.tsx
  assert.equal(rund(Math.hypot(...kq), 4), 1.8358);
  nah(kq[0] + kq[1], 2.5);
  // unabhaengig: Minimum von f auf der Kante b1 + b2 = r, 0 <= b2 <= r
  const kante = (r) => {
    let best = [Infinity, 0];
    for (let i = 0; i <= 200000; i++) { const s = (r * i) / 200000; const v = f([r - s, s]); if (v < best[0]) best = [v, s]; }
    return best[1];
  };
  assert.equal(kante(1.3), 0); assert.equal(kante(1.34), 0);
  assert.ok(kante(1.35) > 0.005);
  // Selbsttest: bei r = 1,40 zeigt die Ablesezeile (1,36; 0,04)
  const s14 = kante(1.4);
  assert.equal(rund(1.4 - s14, 2), 1.36); assert.equal(rund(s14, 2), 0.04);
}

// --- S126: 163 Aufrufe = 47 + 29 Gradienten zu je 2n = 4 (zentrale Differenzen) -
assert.equal(47 + 29 * 4, 163);

// --- S126, Golden Section (Gegenprüfung 12): tau = (sqrt5 - 1)/2, tau^2 = 1 - tau,
// der alte innere Punkt a + (1 - tau)L liegt im Restintervall [a, a + tau L] bei a + tau * (tau L)
{
  const tau = (Math.sqrt(5) - 1) / 2;
  assert.equal(rund(tau, 3), 0.618);
  nah(tau * tau, 1 - tau);
  const a = 0, L = 1;
  nah(a + (1 - tau) * L, a + tau * (tau * L));
  // nach drei Schritten: Länge tau^2 L, wie in der Bildunterschrift (0,618^2 L)
  assert.equal(rund(tau ** 2, 3), 0.382);
}

// --- S123, Richardson-Satz (Gegenprüfung 12): Bedingung gilt nur für SPD-A;
// bei nicht-symmetrischem A ist der Gradient von x^T A x / 2 nicht (A x)^T
{
  const A = [[2, 1], [0, 1]], x = [1, 2], h = 1e-6;
  const q = (v) => 0.5 * (v[0] * (A[0][0] * v[0] + A[0][1] * v[1]) + v[1] * (A[1][0] * v[0] + A[1][1] * v[1]));
  const g0 = (q([x[0] + h, x[1]]) - q([x[0] - h, x[1]])) / (2 * h);
  const Ax0 = A[0][0] * x[0] + A[0][1] * x[1];
  assert.ok(Math.abs(g0 - Ax0) > 0.1); // (A + A^T)/2 statt A
}

console.log("12d-beschraenkt: alle Prüfungen bestanden.");
