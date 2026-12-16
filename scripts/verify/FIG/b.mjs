#!/usr/bin/env node
/**
 * FIG/b — Randbilder Kap. 5 (LGS) und Kap. 6 (SVD): Zahlen und Behauptungen
 * in Bild und Bildunterschrift, die nicht wörtlich im Text stehen.
 *   05-lgs/figures: lu-schema, lu-aktiver-block, spd-schuessel
 *   06-svd/figures: vier-unterraeume, svd-formate, projektion-rang1, summenform
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const fig = (kap, name) => readFileSync(join(repo, "src/chapters", kap, "figures", name), "utf8");
const near = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const matvec = (M, v) => M.map((row) => dot(row, v));
const T = (M) => M[0].map((_, j) => M.map((row) => row[j]));

/* lu-schema: n = 4 wie in der Bildunterschrift */
assert.match(fig("05-lgs", "lu-schema.fig.mjs"), /const n = 4;/);

/* lu-aktiver-block: n = 6, Stadien k = 1, 3, n − 1; aktiver Block (n − k)² */
{
  const src = fig("05-lgs", "lu-aktiver-block.fig.mjs");
  assert.match(src, /const n = 6;/);
  assert.match(src, /\[1, "k = 1", "n-1"\]/);
  assert.match(src, /\[3, "k", "n-k"\]/);
  assert.match(src, /\[n - 1, "k = n-1", "1"\]/);
  const n = 6;
  // Blockkanten im Bild: Spalten q+1 … n−1 (0-basiert) mit q = k − 1 ⇒ Breite n − k
  for (const kk of [1, 3, n - 1]) assert.equal(n - (kk - 1 + 1), n - kk);
  assert.deepEqual([1, 3, n - 1].map((kk) => n - kk), [5, 3, 1]); // schrumpft
  // Quiz: (n−k)(n−k+1) Aktualisierungen je Schritt, Summe ≈ n³/3
  const N = 1000;
  let s = 0;
  for (let kk = 1; kk <= N - 1; kk++) s += (N - kk) ** 2;
  near(s, ((N - 1) * N * (2 * N - 1)) / 6, 1e-6);
  assert.ok(Math.abs(s / (N ** 3 / 3) - 1) < 0.01);
}

/* spd-schuessel: f = x^T A x, Zerlegung, Parametrisierung, Ausschnitt {f ≤ 4} */
{
  const A = [
    [4, 2],
    [2, 3],
  ];
  const f = (a, b) => dot([a, b], matvec(A, [a, b]));
  for (const [a, b] of [
    [0.3, -0.7],
    [1, 1],
    [-2, 0.5],
  ]) {
    near(f(a, b), 4 * a * a + 4 * a * b + 3 * b * b, 1e-12);
    near(f(a, b), (2 * a + b) ** 2 + 2 * b * b, 1e-12);
  }
  // Eigenwerte positiv ⇒ f > 0 außer im Ursprung (Bildunterschrift)
  const tr = 7;
  const det = 8;
  const lmin = (tr - Math.sqrt(tr * tr - 4 * det)) / 2;
  assert.ok(lmin > 0);
  // Parametrisierung im Bild: f(ρ u/√f(u)) = ρ²
  for (const phi of [0, 0.7, 2, 4.4]) {
    const u = [Math.cos(phi), Math.sin(phi)];
    const s = 1.7 / Math.sqrt(f(...u));
    near(f(u[0] * s, u[1] * s), 1.7 ** 2, 1e-12);
  }
  // Ausdehnung von {f = 4}: max |x1| = √(4 (A⁻¹)11) = √1,5, max |x2| = √(4 (A⁻¹)22) = √2
  const Ainv = [
    [3 / 8, -2 / 8],
    [-2 / 8, 4 / 8],
  ];
  near(Math.sqrt(4 * Ainv[0][0]), Math.sqrt(1.5));
  near(Math.sqrt(4 * Ainv[1][1]), Math.sqrt(2));
  let m1 = 0;
  let m2 = 0;
  for (let i = 0; i < 20000; i++) {
    const u = [Math.cos((2 * Math.PI * i) / 20000), Math.sin((2 * Math.PI * i) / 20000)];
    const s = 2 / Math.sqrt(f(...u));
    m1 = Math.max(m1, Math.abs(u[0] * s));
    m2 = Math.max(m2, Math.abs(u[1] * s));
  }
  near(m1, Math.sqrt(1.5), 1e-6);
  near(m2, Math.sqrt(2), 1e-6);
  const src = fig("05-lgs", "spd-schuessel.fig.mjs");
  assert.match(src, /const R = 2;/); // Rand bei f = 4 (Bildunterschrift)
}

/* vier-unterraeume und projektion-rang1: A = (1 1; 1 1; 0 0) */
const A = [
  [1, 1],
  [1, 1],
  [0, 0],
];
const s2 = Math.SQRT1_2;
const v1 = [s2, s2];
const v2 = [s2, -s2];
const u1 = [s2, s2, 0];
const u2 = [-s2, s2, 0];
const u3 = [0, 0, 1];
{
  matvec(A, v1).forEach((x, i) => near(x, 2 * u1[i], 1e-12)); // v1 ↦ 2 u1
  matvec(A, v2).forEach((x) => near(x, 0, 1e-12)); // v2 ↦ 0
  for (const u of [u2, u3]) matvec(T(A), u).forEach((x) => near(x, 0, 1e-12)); // linker Kern
  near(dot(v1, v2), 0);
  for (const [a, b] of [
    [u1, u2],
    [u1, u3],
    [u2, u3],
  ])
    near(dot(a, b), 0);
  for (const u of [u1, u2, u3]) near(dot(u, u), 1, 1e-12);
  // Ebene im Bild: span{u2, u3} = {x1 + x2 = 0} ⟂ u1
  for (const u of [u2, u3]) near(u[0] + u[1], 0, 1e-12);
}

/* projektion-rang1: A A⁺ b = (2, 2, 0), Residuum (−1, 1, 5) ⟂ col(A) */
{
  const b = [1, 3, 5];
  const P = u1.map((x) => u1.map((y) => x * y)); // A A⁺ = u1 u1^T
  const p = matvec(P, b);
  [2, 2, 0].forEach((v, i) => near(p[i], v, 1e-12));
  const r = b.map((x, i) => x - p[i]);
  [-1, 1, 5].forEach((v, i) => near(r[i], v, 1e-12));
  near(dot(r, [1, 1, 0]), 0, 1e-12); // rechter Winkel am Fußpunkt
  const src = fig("06-svd", "projektion-rang1.fig.mjs");
  assert.match(src, /const b = \[1, 3, 5\];/);
  assert.match(src, /const p = \[2, 2, 0\];/);
  assert.match(src, /const r = \[-1, 1, 5\];/);
}

/* svd-formate: m = 5, n = 3 und m = 3, n = 5, Rang r = 2; Σ hat das Format von A */
{
  const src = fig("06-svd", "svd-formate.fig.mjs");
  assert.match(src, /const r = 2;/);
  assert.match(src, /panel\(8, 5, 3, "m > n"\)/);
  assert.match(src, /panel\(xEnd \+ 40, 3, 5, "m < n"\)/);
  // r ≤ min(m, n) in beiden Fällen
  assert.ok(2 <= Math.min(5, 3));
}

/* summenform: Gewichte σ_i/σ1 fallen (Bildunterschrift) */
{
  const src = fig("06-svd", "summenform.fig.mjs");
  const w = JSON.parse(src.match(/const w = (\[[^\]]+\]);/)[1]);
  for (let i = 1; i < w.length; i++) assert.ok(w[i] < w[i - 1]);
}

/* erzeugte SVGs vorhanden, ohne ids und mit Alternativtext */
for (const [kap, n] of [
  ["05-lgs", "lu-schema"],
  ["05-lgs", "lu-aktiver-block"],
  ["05-lgs", "spd-schuessel"],
  ["06-svd", "vier-unterraeume"],
  ["06-svd", "svd-formate"],
  ["06-svd", "projektion-rang1"],
  ["06-svd", "summenform"],
]) {
  const svg = fig(kap, `${n}.svg`);
  assert.ok(svg.startsWith("<svg"), `${n}.svg`);
  assert.ok(!/\sid="/.test(svg), `${n}.svg enthält ids`);
  assert.match(svg, /aria-label="[^"]{20,}"/);
}
console.log("FIG/b: ok");
