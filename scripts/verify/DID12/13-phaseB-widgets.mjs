// Phase B Kap. 13 (2026-12-16): Zahlen der neuen Widget-Anzeigen.
// S131DreiProbleme (Glaettungstafel), S133Monombasis (erste Tafel),
// S132Basisrechner (Spaltensicht), S136Konvergenz (Achse in h).
import assert from "node:assert/strict";

// --- S131DreiProbleme: Polygonzug gegen KQ-Polynom Grad 4 ---------------
const f = (x) => 0.5 + 0.28 * Math.sin(2 * Math.PI * x - 0.9);
const XOBS = [0.042, 0.125, 0.208, 0.292, 0.375, 0.458, 0.542, 0.625, 0.708, 0.792, 0.875, 0.958];
const Z0 = [-0.245, -0.912, -0.221, -2.183, 0.304, 1.66, 0.197, -0.441, 1.272, 1.185, -0.348, -0.267];
const rms = Math.sqrt(Z0.reduce((s, z) => s + z * z, 0) / Z0.length);
const Z = Z0.map((z) => z / rms);
function kq(xs, ys, grad) {
  const k = grad + 1;
  const A = Array.from({ length: k }, () => Array(k).fill(0));
  const b = Array(k).fill(0);
  xs.forEach((x, i) => {
    for (let r = 0; r < k; r++) {
      b[r] += x ** r * ys[i];
      for (let c = 0; c < k; c++) A[r][c] += x ** (r + c);
    }
  });
  for (let i = 0; i < k; i++)
    for (let j = i + 1; j < k; j++) {
      const m = A[j][i] / A[i][i];
      for (let c = i; c < k; c++) A[j][c] -= m * A[i][c];
      b[j] -= m * b[i];
    }
  const c = Array(k);
  for (let i = k - 1; i >= 0; i--) {
    let s = b[i];
    for (let j = i + 1; j < k; j++) s -= A[i][j] * c[j];
    c[i] = s / A[i][i];
  }
  return (x) => c.reduce((s, ci, j) => s + ci * x ** j, 0);
}
const zug = (ys) => (x) => {
  let j = 0;
  while (j < XOBS.length - 2 && x > XOBS[j + 1]) j++;
  const t = (x - XOBS[j]) / (XOBS[j + 1] - XOBS[j]);
  return ys[j] + t * (ys[j + 1] - ys[j]);
};
const maxAbstand = (g) => {
  let m = 0;
  const a = XOBS[0], b = XOBS[XOBS.length - 1];
  for (let i = 0; i <= 1000; i++) {
    const x = a + (i / 1000) * (b - a);
    m = Math.max(m, Math.abs(g(x) - f(x)));
  }
  return m;
};
const erwartet = { 0: [0.009, 0.019], 0.07: [0.153, 0.072], 0.12: [0.262, 0.113] };
for (const [s, [eZug, eKq]] of Object.entries(erwartet)) {
  const ys = XOBS.map((x, i) => f(x) + Number(s) * Z[i]);
  assert.equal(maxAbstand(zug(ys)).toFixed(3), eZug.toFixed(3), `Polygonzug sigma=${s}`);
  assert.equal(maxAbstand(kq(XOBS, ys, 4)).toFixed(3), eKq.toFixed(3), `KQ Grad 4 sigma=${s}`);
}
// Bei sichtbarem Rauschen liegt die geglaettete Kurve naeher an f als der Polygonzug.
for (const s of [0.07, 0.12]) {
  const ys = XOBS.map((x, i) => f(x) + s * Z[i]);
  assert.ok(maxAbstand(kq(XOBS, ys, 4)) < 0.5 * maxAbstand(zug(ys)));
}
// Geglaettete Kurve bleibt im Bildausschnitt [0, 1] fuer alle Reglerstellungen.
for (let k = 0; k <= 24; k++) {
  const s = k * 0.005;
  const g = kq(XOBS, XOBS.map((x, i) => f(x) + s * Z[i]), 4);
  for (let i = 0; i <= 200; i++) {
    const v = g(XOBS[0] + (i / 200) * (XOBS[11] - XOBS[0]));
    assert.ok(v > 0.15 && v < 0.85, `KQ-Kurve im Bild, sigma=${s}`);
  }
}

// --- S133Monombasis: Winkel der Spalten bei n = 10 -----------------------
const xs10 = Array.from({ length: 10 }, (_, i) => i / 9);
const winkel = (j, k) => {
  const u = xs10.map((x) => x ** j), v = xs10.map((x) => x ** k);
  const d = u.reduce((s, a, i) => s + a * v[i], 0);
  return (Math.acos(d / Math.hypot(...u) / Math.hypot(...v)) * 180) / Math.PI;
};
assert.equal(winkel(6, 7).toFixed(1), "3.7"); // b_7, b_8
assert.equal(winkel(0, 1).toFixed(1), "32.5"); // b_1, b_2

// --- S132Basisrechner: Spalten von B an den Knoten 0, 1, 2 ---------------
const K = [0, 1, 2];
assert.deepEqual(K.map((x) => x * x), [0, 1, 4]);
assert.deepEqual(K.map((x) => x * (x - 1) + 0), [0, 0, 2]);

// --- S136Konvergenz: Schranke faellt je Halbierung exakt auf 1/16 --------
const C = 5 / 384, M4 = 12 * 40 * 40;
const hs = [1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 64];
hs.slice(1).forEach((h, i) => {
  const q = (C * hs[i] ** 4 * M4) / (C * h ** 4 * M4);
  assert.ok(Math.abs(q - 16) < 1e-9);
});
assert.ok(Math.abs(Math.log10(16) - 1.204) < 1e-3);

console.log("Phase B Kap. 13: Glaettungstafel, Spaltenwinkel, Spaltensicht, Sechzehntel bestaetigt.");
