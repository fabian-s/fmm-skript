#!/usr/bin/env node
/**
 * FIG/d — statische Abbildungen der Zeichengruppe D (Kap. 9 Tensoren,
 * Kap. 11 Konvexität): jede Zahl im Bild, die nicht wörtlich im Text steht,
 * und die Behauptungen der Bildunterschriften.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const figDir = (kap) => join(repo, "src/chapters", kap, "figures");
const read = (kap, name) => readFileSync(join(figDir(kap), name), "utf8");
const load = (kap, name) => import(pathToFileURL(join(figDir(kap), name)).href);
const near = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);

const { kron, eye } = await load("09-tensoren", "_matrix.mjs");

/* aeusseres-produkt: v wᵀ, Spalten Vielfache von v (Rang 1) */
{
  const v = [1, 2];
  const w = [-2, 3, -11];
  const M = v.map((vi) => w.map((wj) => vi * wj));
  assert.deepEqual(M, [
    [-2, 3, -11],
    [-4, 6, -22],
  ]);
  for (let j = 0; j < 3; j++) assert.equal(M[0][j] * v[1] - M[1][j] * v[0], 0, "Spalte j liegt auf der Geraden durch v");
  const src = read("09-tensoren", "aeusseres-produkt.fig.mjs");
  assert.match(src, /\["\(-2,-4\)", "\(3,6\)", "\(-11,-22\)"\]/);
}

/* kronecker-bloecke: Matrix des Beispiels, Eintrag −5 an (6, 4), leerer Block */
{
  const { A, B } = await load("09-tensoren", "kronecker-bloecke.fig.mjs");
  const D = kron(A, B);
  assert.deepEqual(D, [
    [3, 0, 0, 0, 0, 0],
    [0, 2, 0, 0, 0, 0],
    [-1, 0, -1, 0, 0, 0],
    [6, 0, 0, 15, 0, 0],
    [0, 4, 0, 0, 10, 0],
    [-2, 0, -2, -5, 0, -5],
  ]);
  const [p, q] = [3, 3];
  const row = (2 - 1) * p + 3;
  const col = (2 - 1) * q + 1;
  assert.equal(row, 6);
  assert.equal(col, 4);
  assert.equal(D[row - 1][col - 1], A[1][1] * B[2][0]);
  assert.equal(D[row - 1][col - 1], -5);
  for (let i = 0; i < 3; i++) for (let j = 3; j < 6; j++) assert.equal(D[i][j], 0, "Block (1,2) = 0·B");
  // Indexbeschriftung links/oben: Zeile r ↔ (i1, j1) = (⌊r/p⌋+1, r mod p + 1)
  for (let r = 0; r < 6; r++) {
    const [i1, j1] = [Math.floor(r / p) + 1, (r % p) + 1];
    assert.equal((i1 - 1) * p + j1, r + 1);
  }
}

/* kronecker-muster: S ⊗_K I_2 aus dem Text, I_2 ⊗_K S (nicht ausgeschrieben im Text) */
{
  const { S } = await load("09-tensoren", "kronecker-muster.fig.mjs");
  assert.deepEqual(kron(S, eye(2)), [
    [1, 0, 2, 0],
    [0, 1, 0, 2],
    [3, 0, 4, 0],
    [0, 3, 0, 4],
  ]);
  assert.deepEqual(kron(eye(2), S), [
    [1, 2, 0, 0],
    [3, 4, 0, 0],
    [0, 0, 1, 2],
    [0, 0, 3, 4],
  ]);
  // orange markiert: die Zellen von s12. S ⊗ I_n: eine Diagonale im Block (1,2);
  // I_n ⊗ S: die Stelle (1,2) in jeder Kopie. Gleich viele (n) Zellen.
  for (const n of [2, 3]) {
    const Sx = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => 10 * (i + 1) + (j + 1))); // s_ij = „ij"
    const cells = (M) => M.flatMap((r, i) => r.map((v, j) => (v === 12 ? [i, j] : null))).filter(Boolean);
    const a = cells(kron(Sx, eye(n)));
    const b = cells(kron(eye(n), Sx));
    assert.equal(a.length, n);
    assert.equal(b.length, n);
    assert.deepEqual(a, Array.from({ length: n }, (_, t) => [t, n + t]));
    assert.deepEqual(b, Array.from({ length: n }, (_, t) => [t * n, t * n + 1]));
  }
}

/* tensor-p1-basis: φ4 = xy hat geradlinige achsenparallele Schnitte, nur φ4 ist keine Ebene */
{
  const phis = [(x, y) => 1, (x, y) => x, (x, y) => y, (x, y) => x * y];
  const mixed = (g) => g(1, 1) - g(1, 0) - g(0, 1) + g(0, 0); // ∂²/∂x∂y für bilineare g
  assert.deepEqual(phis.map(mixed), [0, 0, 0, 1]);
  for (const g of phis) for (const c of [0, 0.5, 1]) near(g(0.5, c), (g(0, c) + g(1, c)) / 2);
  const src = read("09-tensoren", "tensor-p1-basis.fig.mjs");
  for (const s of ["(x, y) => 1,", "(x, y) => x,", "(x, y) => y,", "(x, y) => x * y,"]) assert.ok(src.includes(s), s);
}

/* konvexe-menge: links bleibt die Strecke drin, rechts läuft sie hinaus */
{
  const { oval, L, R } = await load("11-konvexitaet", "konvexe-menge.fig.mjs");
  const { polar, pieces, bohne } = await load("11-konvexitaet", "_mengen.mjs");
  const pl = pieces(L.x, L.y, polar(oval, [0, 0]));
  assert.equal(pl.length, 1);
  assert.ok(pl[0].inside);
  const pr = pieces(R.x, R.y, bohne());
  assert.deepEqual(
    pr.map((p) => p.inside),
    [true, false, true],
    "rechts: drin, draußen, drin"
  );
  assert.ok(pr[1].t1 - pr[1].t0 > 0.3, "der Ausreißer ist deutlich sichtbar");
}

/* extrempunkte: (1,0) ist Mittelpunkt von (1,−½) und (1,½), beide im Quadrat */
{
  const u = [1, -0.5];
  const w = [1, 0.5];
  assert.deepEqual([(u[0] + w[0]) / 2, (u[1] + w[1]) / 2], [1, 0]);
  for (const p of [u, w]) assert.ok(Math.max(Math.abs(p[0]), Math.abs(p[1])) <= 1);
}

/* dreieck-halbebenen: Ecken = paarweise Schnitte der Randgeraden, a zeigt hinaus */
{
  const H = [
    { a: [1, 1], b: 1 },
    { a: [-1, 0], b: 0 },
    { a: [0, -1], b: 0 },
  ];
  const ok = (z) => H.every(({ a, b }) => a[0] * z[0] + a[1] * z[1] <= b + 1e-12);
  for (const z of [
    [0, 0],
    [1, 0],
    [0, 1],
  ])
    assert.ok(ok(z) && H.filter(({ a, b }) => Math.abs(a[0] * z[0] + a[1] * z[1] - b) < 1e-12).length === 2);
  // a = (−1, 0): ein Schritt in Richtung a von einem Randpunkt verlässt X2
  assert.ok(-1 * (0 - 0.1) + 0 > 0);
}

/* quadrik-sehne: Werte 6, 3, 4,5, 3 und Lücke 1,5 = λ(1−λ) dᵀQd */
{
  const { f, X, Y } = await load("11-konvexitaet", "quadrik-sehne.fig.mjs");
  const Q = [
    [2, 0],
    [0, 1],
  ];
  const b = [1, -2];
  const fq = ([a, c]) => a * (Q[0][0] * a + Q[0][1] * c) + c * (Q[1][0] * a + Q[1][1] * c) + b[0] * a + b[1] * c + 3;
  for (const p of [X, Y, [0.5, 1], [-0.3, 2.1]]) near(f(...p), fq(p));
  near(f(...X), 6);
  near(f(...Y), 3);
  near((f(...X) + f(...Y)) / 2, 4.5);
  near(f(0.5, 1), 3);
  const d = [X[0] - Y[0], X[1] - Y[1]];
  near(4.5 - 3, 0.25 * (2 * d[0] ** 2 + d[1] ** 2));
  near(4.5 - 3, 1.5);
}

/* tangente-unter-graph: Lücke (y − x)², Tangente nie über dem Graphen */
{
  const { X, Y } = await load("11-konvexitaet", "tangente-unter-graph.fig.mjs");
  const f = (t) => t * t;
  const tan = (t) => f(X) + 2 * X * (t - X);
  near(f(Y) - tan(Y), (Y - X) ** 2);
  for (let t = -2; t <= 4; t += 0.01) assert.ok(tan(t) <= f(t) + 1e-12);
}

/* stuetzgeraden: |y| ≥ v y für alle y genau für v ∈ [−1, 1] */
{
  const { GUT, SCHLECHT } = await load("11-konvexitaet", "stuetzgeraden.fig.mjs");
  const ys = Array.from({ length: 401 }, (_, i) => -2 + i / 100);
  const stuetzt = (v) => ys.every((y) => Math.abs(y) >= v * y - 1e-12);
  for (const v of GUT) assert.ok(stuetzt(v) && Math.abs(v) <= 1, `v = ${v}`);
  for (const v of SCHLECHT) assert.ok(!stuetzt(v) && Math.abs(v) > 1, `v = ${v}`);
}

/* kq-rinne: ‖y − Xβ‖₂² = 14 (β1 + β2 − 1)², null auf β1 + β2 = 1, Wert 14 in (0,0) und (1,1) */
{
  const { A, yv, f } = await load("11-konvexitaet", "kq-rinne.fig.mjs");
  const loss = (w) => A.reduce((s, r, i) => s + (r[0] * w[0] + r[1] * w[1] - yv[i]) ** 2, 0);
  for (const w of [
    [0, 0],
    [1, 1],
    [0.3, -1.2],
    [2, -1],
    [0.4, 0.6],
  ])
    near(loss(w), f(...w), 1e-9);
  near(loss([0, 0]), 14);
  near(loss([1, 1]), 14);
  for (const t of [-1, 0, 0.5, 2]) near(loss([t, 1 - t]), 0);
  // die Figur rechnet in (u, s) = ((w1 − w2)/√2, (w1 + w2 − 1)/√2) mit f = 28 s²
  for (const w of [
    [0, 0],
    [1, 1],
    [0.3, 0.9],
  ]) {
    const s = (w[0] + w[1] - 1) / Math.SQRT2;
    near(28 * s * s, f(...w), 1e-9);
  }
}

/* erzeugte SVGs vorhanden, ohne ids und mit Alternativtext */
for (const [kap, n] of [
  ["09-tensoren", "aeusseres-produkt"],
  ["09-tensoren", "kronecker-bloecke"],
  ["09-tensoren", "kronecker-muster"],
  ["09-tensoren", "tensor-p1-basis"],
  ["11-konvexitaet", "konvexe-menge"],
  ["11-konvexitaet", "extrempunkte"],
  ["11-konvexitaet", "dreieck-halbebenen"],
  ["11-konvexitaet", "quadrik-sehne"],
  ["11-konvexitaet", "tangente-unter-graph"],
  ["11-konvexitaet", "stuetzgeraden"],
  ["11-konvexitaet", "kq-rinne"],
]) {
  const svg = read(kap, `${n}.svg`);
  assert.ok(svg.startsWith("<svg"), `${n}.svg`);
  assert.ok(!/\sid="/.test(svg), `${n}.svg enthält ids`);
  assert.match(svg, /aria-label="[^"]{20,}"/);
}
console.log("FIG/d: ok");
