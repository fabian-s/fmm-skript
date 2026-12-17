// Didaktik-Durchgang 2026-12-15, Scherbe 13b (S134–S135): Nachweis der neu in den
// Text aufgenommenen oder korrigierten Zahlen (Bericht: reviews/didaktik-2026-12-15/13b.md).
// Aufruf: node scripts/verify/DID12/13b-splines-kruemmung.mjs
import assert from "node:assert/strict";

const nah = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b} (tol ${tol})`);

// Gauss mit Spaltenpivotierung
function loese(Ain, bin) {
  const n = bin.length, A = Ain.map((r) => r.slice()), b = bin.slice();
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(A[i][k]) > Math.abs(A[p][k])) p = i;
    assert.ok(Math.abs(A[p][k]) > 1e-13, "singulär");
    [A[k], A[p]] = [A[p], A[k]]; [b[k], b[p]] = [b[p], b[k]];
    for (let i = k + 1; i < n; i++) {
      const f = A[i][k] / A[k][k];
      for (let j = k; j < n; j++) A[i][j] -= f * A[k][j];
      b[i] -= f * b[k];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i];
    for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j];
    x[i] = s / A[i][i];
  }
  return x;
}

// --- S134, Kasten „Das Zwölf-mal-zwölf-System": wie viele Koeffizienten reagieren? ---
// Unbekannte c_{k1..k4} (konst., x, x^2, x^3) je Stück k = 1, 2, 3; Knoten 0, 1, 2, 3.
{
  const Z = () => new Array(12).fill(0);
  const p0 = (k, x) => { const r = Z(); r[4 * k] = 1; r[4 * k + 1] = x; r[4 * k + 2] = x * x; r[4 * k + 3] = x ** 3; return r; };
  const p1 = (k, x) => { const r = Z(); r[4 * k + 1] = 1; r[4 * k + 2] = 2 * x; r[4 * k + 3] = 3 * x * x; return r; };
  const p2 = (k, x) => { const r = Z(); r[4 * k + 2] = 2; r[4 * k + 3] = 6 * x; return r; };
  const minus = (a, b) => a.map((v, i) => v - b[i]);
  const system = (y) => {
    const A = [p0(0, 0), p0(0, 1), p0(1, 2), p0(2, 3)], b = [...y];
    for (const k of [0, 1]) {
      const x = k + 1;
      A.push(minus(p0(k, x), p0(k + 1, x)), minus(p1(k, x), p1(k + 1, x)), minus(p2(k, x), p2(k + 1, x)));
      b.push(0, 0, 0);
    }
    A.push(p2(0, 0), p2(2, 3)); b.push(0, 0);
    return loese(A, b);
  };
  // Lösung des Beispiels (Fünfzehntel)
  const c = system([0, 1, 0, -1]).map((v) => v * 15);
  const soll = [0, 23, 0, -8, -18, 77, -54, 10, 78, -67, 18, -2];
  soll.forEach((v, i) => nah(c[i], v, 1e-9));
  // Antwort auf eine Einheitsänderung je Messwert: Die Lösung ist linear in y.
  const fest = [];           // Koeffizienten, die auf KEINEN Messwert reagieren
  const reagiert = [0, 0, 0, 0];
  let anAllen = 0;           // Koeffizienten, die an allen vier Messwerten hängen
  const stuecke = new Set();
  for (let i = 0; i < 12; i++) {
    let wieOft = 0;
    for (let j = 0; j < 4; j++) {
      const e = [0, 0, 0, 0]; e[j] = 1;
      const d = system(e)[i];
      if (Math.abs(d) > 1e-10) { wieOft++; reagiert[j]++; stuecke.add(`${j}:${Math.floor(i / 4)}`); }
    }
    if (wieOft === 0) fest.push(i);
    if (wieOft === 4) anAllen++;
  }
  // „die meisten Koeffizienten hängen an allen Daten": 10 von 12
  // (c_11 = p_1(0) hängt nur an y_0, c_13 an keinem Messwert)
  assert.equal(anAllen, 10);
  // jeder Messwert bewegt Koeffizienten in allen drei Stücken
  assert.equal(stuecke.size, 12);
  // Nur c_13 (x^2 im ersten Stück) steht fest: s''(0) = 2 c_13 = 0.
  assert.deepEqual(fest, [2]);
  // Kein Messwert bewegt alle zwölf: y_0 bewegt 11, die anderen je 10 (numerisch
  // festgehalten). Der Text nennt deshalb „zehn oder elf der zwölf".
  assert.deepEqual(reagiert, [11, 10, 10, 10]);
  console.log("12x12: je Messwert reagieren", reagiert.join(", "), "von 12 Koeffizienten; fest bleibt nur c_13");
}

// --- Cox-de-Boor von Hand -----------------------------------------------------------
// k ist hier 1-basiert wie im Text.
function B(tau, k, q, x) {
  const t = (i) => tau[i - 1];
  if (q === 0) return t(k) <= x && x < t(k + 1) ? 1 : 0;
  let v = 0;
  if (t(k + q) > t(k)) v += ((x - t(k)) / (t(k + q) - t(k))) * B(tau, k, q - 1, x);
  if (t(k + q + 1) > t(k + 1)) v += ((t(k + q + 1) - x) / (t(k + q + 1) - t(k + 1))) * B(tau, k + 1, q - 1, x);
  return v;
}
{
  // Grad 1 zu xi = (0, 1, 2): tau = (0, 0, 1, 2, 2), m = 2, q = 1
  const tau = [0, 0, 1, 2, 2], m = 2, q = 1;
  assert.equal(tau.length, m + 2 * q + 1);
  // Grad 0 auf dieser Folge: m + 2q = 4 Funktionen, B_1 und B_4 leer
  for (const x of [0, 0.3, 0.99, 1, 1.5, 1.99]) {
    assert.equal(B(tau, 1, 0, x), 0);
    assert.equal(B(tau, 4, 0, x), 0);
    assert.equal(B(tau, 2, 0, x), x < 1 ? 1 : 0);
    assert.equal(B(tau, 3, 0, x), x >= 1 ? 1 : 0);
    // Hutfunktionen
    nah(B(tau, 1, 1, x), x < 1 ? 1 - x : 0);
    nah(B(tau, 2, 1, x), x < 1 ? x : 2 - x);
    nah(B(tau, 3, 1, x), x < 1 ? 0 : x - 1);
  }
  nah(B(tau, 1, 1, 0.25), 0.75); nah(B(tau, 2, 1, 0.25), 0.25); nah(B(tau, 3, 1, 0.25), 0);
  nah(B(tau, 1, 1, 1.5), 0); nah(B(tau, 2, 1, 1.5), 0.5); nah(B(tau, 3, 1, 1.5), 0.5);
}
{
  // Grad 2 zum selben Gitter: tau = (0, 0, 0, 1, 2, 2, 2), 4 Basisfunktionen
  const tau = [0, 0, 0, 1, 2, 2, 2], m = 2, q = 2;
  assert.equal(tau.length, m + 2 * q + 1);
  for (const x of [0, 0.2, 0.5, 0.9, 1, 1.3, 1.8, 1.999]) {
    // die Hüte sitzen auf dieser Folge einen Index weiter
    nah(B(tau, 1, 1, x), 0);
    nah(B(tau, 2, 1, x), x < 1 ? 1 - x : 0);
    nah(B(tau, 3, 1, x), x < 1 ? x : 2 - x);
    nah(B(tau, 4, 1, x), x < 1 ? 0 : x - 1);
    nah(B(tau, 5, 1, x), 0);
    // Grad 2
    nah(B(tau, 1, 2, x), x < 1 ? (1 - x) ** 2 : 0);
    nah(B(tau, 2, 2, x), x < 1 ? 2 * x - 1.5 * x * x : 0.5 * (2 - x) ** 2);
    nah(B(tau, 4, 2, x), x < 1 ? 0 : (x - 1) ** 2);
    nah(B(tau, 1, 2, x) + B(tau, 2, 2, x) + B(tau, 3, 2, x) + B(tau, 4, 2, x), 1);
  }
  // Naht von B_2^(2) bei x = 1: Wert 1/2 und Steigung -1 von beiden Seiten
  nah(2 * 1 - 1.5, 0.5); nah(0.5 * (2 - 1) ** 2, 0.5);
  nah(2 - 3 * 1, -1); nah(-(2 - 1), -1);
  // Zwischengrade: auf der Folge der Länge m + 2q + 1 gibt es m + 2q - j Funktionen vom Grad j
  for (let j = 0; j <= q; j++) assert.equal(tau.length - j - 1, m + 2 * q - j);
}

// --- Parameterzählung im kleinsten Fall ---------------------------------------------
{
  const zahl = (m, q) => m * (q + 1) - (m - 1) * q;
  assert.equal(zahl(2, 1), 3);   // zwei Geradenstücke, eine Stetigkeitsbedingung
  assert.equal(zahl(5, 3), 8);
  for (let m = 1; m < 9; m++) for (let q = 1; q < 6; q++) assert.equal(zahl(m, q), m + q);
}

// --- S135: J(c x^2) auf [0, 1] ---------------------------------------------------
{
  const J = (c) => { // Simpson für (2c)^2
    const n = 100, h = 1 / n; let s = 0;
    for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * (2 * c) ** 2;
    return (s * h) / 3;
  };
  nah(J(1), 4, 1e-9); nah(J(2), 16, 1e-9); nah(J(2) / J(1), 4, 1e-9);
  for (const c of [0.5, 3, -2]) nah(J(c), 4 * c * c, 1e-9);
}

// --- S135, Schätzfrage: J(g_t) = 6 + 2 t^2, also J(g_{-1}) = J(g_1) = 8 -------------
// g_t = s + t (p - s) mit s'' = -3x bzw. -3(2-x), p'' = -2; Simpson ist für
// quadratische Integranden auf jedem Stück exakt.
{
  const s2 = (x) => (x <= 1 ? -3 * x : -3 * (2 - x));
  const simpson = (f, a, b, n = 200) => {
    const h = (b - a) / n; let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
    return (s * h) / 3;
  };
  const J = (t) => {
    const g2 = (x) => (1 - t) * s2(x) + t * -2;
    return simpson((x) => g2(x) ** 2, 0, 1) + simpson((x) => g2(x) ** 2, 1, 2);
  };
  nah(J(0), 6, 1e-9); nah(J(1), 8, 1e-9); nah(J(-1), 8, 1e-9);
  for (const t of [-1, -0.5, 0.3, 2]) nah(J(t), 6 + 2 * t * t, 1e-9);
  // Kreuzterm (Orthogonalität von s'' und h'' = p'' - s'') ist null
  const kreuz = simpson((x) => s2(x) * (-2 - s2(x)), 0, 1) + simpson((x) => s2(x) * (-2 - s2(x)), 1, 2);
  nah(kreuz, 0, 1e-9);
}

// --- S134, Satz zur Dimension: Basis 1, x, (x - xi_1)_+ für q = 1, m = 2 -------------
// Jeder stetige Streckenzug auf [0, 2] mit Knick bei 1 ist c0 + c1 x + d (x - 1)_+.
{
  const xi1 = 1, werte = [0.4, -1.2, 2.5]; // Werte an 0, 1, 2
  const c0 = werte[0], c1 = werte[1] - werte[0], d = werte[2] - werte[1] - c1;
  const s = (x) => c0 + c1 * x + d * Math.max(x - xi1, 0);
  nah(s(0), werte[0]); nah(s(1), werte[1]); nah(s(2), werte[2]);
}
console.log("13b-splines-kruemmung: alle Prüfungen bestanden.");
