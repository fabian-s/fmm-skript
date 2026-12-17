// Didaktik-Durchgang 2026-12-15, Scherbe 11b (S113, S114): Nachweis der neu in den Text
// aufgenommenen Zahlen und Aussagen (Bericht: reviews/didaktik-2026-12-15/11b.md).
// Aufruf: node scripts/verify/DID12/11b-konvexe-funktionen.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol, was = "") => assert.ok(Math.abs(a - b) <= tol, `${was}: ${a} != ${b} (tol ${tol})`);

// --- S113, Projektion auf die Einheitskreisscheibe: x = (1,6; 1,2) -----------------------
{
  const x = [1.6, 1.2];
  const nx = Math.hypot(...x);
  nah(nx, 2, 1e-12, "||x||");
  const xh = x.map((v) => v / nx);
  nah(xh[0], 0.8, 1e-12); nah(xh[1], 0.6, 1e-12);
  const d = Math.hypot(x[0] - xh[0], x[1] - xh[1]);
  nah(d, 1, 1e-12, "Abstand");
  // kein Punkt der Scheibe ist näher (Raster), und das Winkelkriterium gilt
  for (let i = -100; i <= 100; i++) for (let j = -100; j <= 100; j++) {
    const y = [i / 100, j / 100];
    if (Math.hypot(...y) > 1) continue;
    assert.ok(Math.hypot(x[0] - y[0], x[1] - y[1]) >= d - 1e-12);
    assert.ok((x[0] - xh[0]) * (y[0] - xh[0]) + (x[1] - xh[1]) * (y[1] - xh[1]) <= 1e-12);
  }
}

// --- S113, Epigraph-Beispiel und Sehne für f(x) = x², x = -1, y = 3 ----------------------
{
  const f = (x) => x * x;
  const [x, y] = [-1, 3];
  assert.equal(f(x), 1); assert.equal(f(y), 9);
  // Mittelpunkt (1, 5) liegt im Epigraphen: 5 >= f(1) = 1
  const m = [(x + y) / 2, (f(x) + f(y)) / 2];
  assert.deepEqual(m, [1, 5]);
  assert.ok(m[1] >= f(m[0])); assert.equal(f(1), 1);
  // Gegenbeispiel f(x) = -x²: Mittelpunkt (0, -1) von (-1,-1), (1,-1); -1 < f(0) = 0
  // (steht nur noch in der Selbsttest-Erklärung von S113; die Kopie im Haupttext hat die Gegenprüfung gestrichen)
  const g = (t) => -t * t;
  assert.equal(g(-1), -1); assert.equal(g(1), -1);
  assert.ok(-1 < g(0));
  // Zahlfrage: λ = 1/4 -> Stelle 2, Sehne 7, Graph 4, Lücke 3 = λ(1-λ)(x-y)²
  const lam = 0.25;
  const z = lam * x + (1 - lam) * y;
  assert.equal(z, 2);
  const sehne = lam * f(x) + (1 - lam) * f(y);
  assert.equal(sehne, 7); assert.equal(f(z), 4); assert.equal(sehne - f(z), 3);
  for (const l of [0, 0.1, 0.25, 0.5, 0.9, 1]) for (const [a, b] of [[-1, 3], [0.3, -2.2], [5, 5]])
    nah(l * f(a) + (1 - l) * f(b) - f(l * a + (1 - l) * b), l * (1 - l) * (a - b) ** 2, 1e-12, "Lücke x²");
}

// --- S113, Vertiefung „Eine Quadrik ausgerechnet": Sehnenlücke --------------------------
{
  const f = ([x1, x2]) => 2 * x1 * x1 + x2 * x2 + x1 - 2 * x2 + 3;
  assert.equal(f([1, 2]), 6); assert.equal(f([0, 0]), 3);
  assert.equal(f([0.5, 1]), 3);
  const mitte = 0.5 * (6 + 3);
  assert.equal(mitte, 4.5);
  const dQd = 2 * 1 ** 2 + 1 * 2 ** 2; // d = (1, 2)
  assert.equal(mitte - f([0.5, 1]), 1.5);
  assert.equal(0.25 * dQd, 1.5);
}

// --- S114, 1D-Brücke: Tangente an x² liegt unter dem Graphen, Abstand (y - x)² ----------
{
  for (const x of [-2, 0, 1, 3.5]) for (const y of [-3, -0.5, 1, 2, 7]) {
    const tang = x * x + 2 * x * (y - x);
    nah(y * y - tang, (y - x) ** 2, 1e-12, "Tangentenlücke");
    assert.ok(y * y >= tang);
  }
}

// --- S114, Verkettung konvexer Funktionen: (x² - 1)² ist nicht konvex --------------------
{
  const h = (x) => (x * x - 1) ** 2;
  assert.equal(h(-1), 0); assert.equal(h(1), 0); assert.equal(h(0), 1);
  assert.ok(h(0) > 0.5 * h(-1) + 0.5 * h(1)); // Graph über der Sehne
  // äußere u² und innere x² - 1 sind konvex (zweite Ableitungen 2 und 2)
}

// --- S114, x⁴ strikt, aber nicht stark konvex: f'' = 12x² hat Infimum 0 ------------------
// (der Satz dazu in S114 wurde in der Gegenprüfung zurückgenommen; die Aussage steht in 12-optim/S123)
{
  const f2 = (x) => 12 * x * x;
  assert.equal(f2(0), 0);
  for (const mu of [1, 1e-3, 1e-9]) assert.ok(f2(Math.sqrt(mu / 24)) < mu);
  // strikt: Mittelpunktsungleichung echt für x != y
  for (const [a, b] of [[-1, 1], [0, 0.1], [-0.01, 0.02]])
    assert.ok(((a + b) / 2) ** 4 < 0.5 * a ** 4 + 0.5 * b ** 4);
}

// --- S114, E[S] <= sigma (Jensen mit der konkaven Wurzel), exakt an einem kleinen Fall ---
// X1, X2 unabhängig, je gleichverteilt auf {0, 1}: sigma² = 1/4; S² = (X1 - X2)²/2.
{
  let ES2 = 0, ES = 0;
  for (const a of [0, 1]) for (const b of [0, 1]) {
    const s2 = (a - b) ** 2 / 2;
    ES2 += s2 / 4; ES += Math.sqrt(s2) / 4;
  }
  nah(ES2, 0.25, 1e-15, "S² erwartungstreu");
  assert.ok(ES < Math.sqrt(ES2)); // 0,3536 < 0,5
  nah(ES, Math.SQRT1_2 / 2, 1e-15);
}

// --- S114, Zahlfrage Jensen: Stützstellen 0,5; 1,5; 3,5, gleiche Gewichte, f = x² --------
{
  const xs = [0.5, 1.5, 3.5];
  const m = xs.reduce((a, b) => a + b) / 3;
  const m2 = xs.reduce((a, b) => a + b * b, 0) / 3;
  nah(m, 11 / 6, 1e-12); nah(m2, 4.9167, 5e-5); nah(m * m, 3.3611, 5e-5);
  nah(m2 - m * m, 1.5556, 5e-5, "Jensen-Lücke");
}

// --- S114, Hinge: max{0, 1 - u} ist Maximum zweier affiner Funktionen von beta -----------
{
  const hinge = (u) => Math.max(0, 1 - u);
  const x = [1, -2], y = -1;
  const u = (b) => y * (x[0] * b[0] + x[1] * b[1]);
  const b1 = [0.3, 0.4], b2 = [-1, 2];
  for (const l of [0, 0.3, 0.5, 1]) {
    const bm = [l * b1[0] + (1 - l) * b2[0], l * b1[1] + (1 - l) * b2[1]];
    nah(u(bm), l * u(b1) + (1 - l) * u(b2), 1e-12, "u affin in beta");
    assert.ok(hinge(u(bm)) <= l * hinge(u(b1)) + (1 - l) * hinge(u(b2)) + 1e-12);
  }
}

console.log("DID12/11b-konvexe-funktionen: alle Prüfungen bestanden.");
