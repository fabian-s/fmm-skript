#!/usr/bin/env node
/**
 * FIG/a — Randbilder Kap. 3 (Spur und Matrixnormen) und Kap. 4 (Fehler):
 * Zahlen in Bild und Bildunterschrift, die nicht wörtlich im Text stehen.
 *   03-matrix-spur-norm/figures: einheitskreis-ellipse, operatornormen-parallelogramm,
 *                                norm-aequivalenz, kondition-ellipsen
 *   04-fehler/figures: kondition-mengen, fast-parallele-geraden, komposition-fehler
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const figPath = (kap, name) => join(repo, "src/chapters", kap, "figures", name);
const fig = (kap, name) => readFileSync(figPath(kap, name), "utf8");
const near = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const mul = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
const n1 = (v) => Math.abs(v[0]) + Math.abs(v[1]);
const nInf = (v) => Math.max(Math.abs(v[0]), Math.abs(v[1]));
const n2 = (v) => Math.hypot(v[0], v[1]);

const { semiAxes, circleImage } = await import(pathToFileURL(figPath("03-matrix-spur-norm", "_ellipse.mjs")).href);

/* einheitskreis-ellipse: D = diag(3, 1), Halbachsen 3 und 1 (Text); Kontrolle der Hilfsfunktion */
{
  const ax = semiAxes([
    [3, 0],
    [0, 1],
  ]);
  near(ax[0].s, 3);
  near(ax[1].s, 1);
  // max ‖D x‖ über dem Kreis = 3
  const m = Math.max(...circleImage([[3, 0], [0, 1]], 720).map(n2));
  near(m, 3, 1e-9);
}

/* operatornormen-parallelogramm: A = [[2,1],[0,3]] (Beispiel 3.3.8) */
{
  const A = [
    [2, 1],
    [0, 3],
  ];
  // p = 1: Bilder der Rautenecken sind ±Spalten
  assert.deepEqual(mul(A, [1, 0]), [2, 0]);
  assert.deepEqual(mul(A, [0, 1]), [1, 3]);
  assert.equal(n1([2, 0]), 2);
  assert.equal(n1([1, 3]), 4);
  // Parallelogramm liegt in der 1-Kugel vom Radius 4 und berührt sie nur an ±(1,3)
  const corners1 = [[1, 0], [0, 1], [-1, 0], [0, -1]].map((e) => mul(A, e));
  assert.equal(Math.max(...corners1.map(n1)), 4);
  // p = ∞: Bilder der Quadratecken
  assert.deepEqual(mul(A, [1, 1]), [3, 3]);
  assert.deepEqual(mul(A, [-1, 1]), [-1, 3]);
  assert.deepEqual(mul(A, [1, -1]), [1, -3]);
  assert.deepEqual(mul(A, [-1, -1]), [-3, -3]);
  // alle vier Bildecken haben ∞-Norm 3 = ‖A‖∞; in (3, 3) stehen beide Zeilensummen
  for (const c of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) assert.equal(nInf(mul(A, c)), 3);
  assert.deepEqual([2 + 1, 0 + 3], [3, 3]);
  // Abschätzung über alle Punkte der Kugeln (Ecken genügen, Kontrolle per Abtastung)
  let m1 = 0;
  let mi = 0;
  for (let i = 0; i <= 2000; i++) {
    const a = -1 + (2 * i) / 2000;
    const b = 1 - Math.abs(a);
    m1 = Math.max(m1, n1(mul(A, [a, b])), n1(mul(A, [a, -b])));
    mi = Math.max(mi, nInf(mul(A, [a, 1])), nInf(mul(A, [a, -1])), nInf(mul(A, [1, a])), nInf(mul(A, [-1, a])));
  }
  near(m1, 4);
  near(mi, 3);
}

/* norm-aequivalenz: ‖x‖∞ ≤ ‖x‖₂ ≤ √2 ‖x‖∞ mit Gleichheit an (1,0) bzw. (1,1) */
{
  near(n2([1, 1]), Math.SQRT2);
  near(n2([1, 0]), nInf([1, 0]));
  for (let i = 0; i < 360; i++) {
    const t = (i * Math.PI) / 180;
    const v = [Math.cos(t), Math.sin(t)];
    assert.ok(nInf(v) <= n2(v) + 1e-15 && n2(v) <= Math.SQRT2 * nInf(v) + 1e-15);
  }
}

/* kondition-ellipsen: Halbachsen und κ₂ */
{
  const a = semiAxes([
    [2, 1],
    [0, 1],
  ]);
  near(a[0].s, 2.288, 5e-4); // Text
  near(a[1].s, 0.874, 5e-4); // Text
  near(a[0].s, Math.sqrt(3 + Math.sqrt(5)));
  near(a[0].s / a[1].s, 2.62, 5e-3);
  const b = semiAxes([
    [1, 1],
    [1, 1.01],
  ]);
  near(b[0].s, 2.005, 5e-4); // Bild: σ1 ≈ 2,005
  near(b[1].s, 0.005, 5e-4); // Bild: σ2 ≈ 0,005
  near(b[0].s / b[1].s, 402, 0.5); // Text: κ₂ ≈ 402
  // lange Halbachse fast entlang der Diagonale
  assert.ok(Math.abs(Math.atan2(b[0].u[1], b[0].u[0]) - Math.PI / 4) < 0.01);
  const src = fig("03-matrix-spur-norm", "kondition-ellipsen.fig.mjs");
  assert.match(src, /\\\\sigma_1 \\\\approx 2\{,\}005/);
  assert.match(src, /\\\\sigma_2 \\\\approx 0\{,\}005/);
}

/* fast-parallele-geraden: Schnittpunkte und Abstand der parallelen Geraden */
{
  const solve = (r2) => {
    // y1 + y2 = 2, y1 + 1,05 y2 = r2
    const y2 = (r2 - 2) / 0.05;
    return [2 - y2, y2];
  };
  solve(2.05).forEach((v, i) => near(v, [1, 1][i], 1e-9));
  solve(2.1).forEach((v, i) => near(v, [0, 2][i], 1e-9));
  near(0.05 / Math.hypot(1, 1.05), 0.0345, 5e-4);
  // Bild: Geraden, Abstand und Weg des Schnittpunkts aus dem Modul
  const { GERADEN, ABSTAND, WEG, LUPE } = await import(pathToFileURL(figPath("04-fehler", "fast-parallele-geraden.fig.mjs")).href);
  assert.deepEqual(
    GERADEN.map(({ a, c }) => [...a, c]),
    [
      [1, 1, 2],
      [1, 1.05, 2.05],
      [1, 1.05, 2.1],
    ]
  );
  const schnitt = (g, h) => {
    const det = g.a[0] * h.a[1] - g.a[1] * h.a[0];
    return [(g.c * h.a[1] - g.a[1] * h.c) / det, (g.a[0] * h.c - g.c * h.a[0]) / det];
  };
  const y = schnitt(GERADEN[0], GERADEN[1]);
  const yt = schnitt(GERADEN[0], GERADEN[2]);
  y.forEach((v, i) => near(v, [1, 1][i], 1e-9));
  yt.forEach((v, i) => near(v, [0, 2][i], 1e-9));
  // Abstand der parallelen Geraden (gerundet 0,034) und Weg ‖ỹ − y‖₂ = √2 ≈ 1,41
  const abstand = (GERADEN[2].c - GERADEN[1].c) / Math.hypot(...GERADEN[1].a);
  assert.equal(ABSTAND, "0{,}034");
  near(abstand, 0.034, 5e-4);
  near(Math.hypot(yt[0] - y[0], yt[1] - y[1]), Math.SQRT2, 1e-9);
  assert.equal(WEG, "\\sqrt2 \\approx 1{,}41");
  near(Math.SQRT2, 1.41, 5e-3);
  // Lupe zeigt alle drei Geraden: Mitte zwischen der ersten und der verschobenen
  const hoehe = (g) => (g.c - g.a[0] * LUPE.mitte[0]) / g.a[1];
  assert.ok(hoehe(GERADEN[0]) < LUPE.mitte[1] && LUPE.mitte[1] < hoehe(GERADEN[2]));
  // Bildunterschrift nennt dieselben Zahlen
  const s42 = readFileSync(join(repo, "src/chapters/04-fehler/S42.mdx"), "utf8");
  const cap = s42.slice(s42.indexOf(':::abbildung{bild="fast-parallele-geraden"'));
  const capText = cap.slice(0, cap.indexOf("\n:::"));
  for (const z of ["$0{,}034$", "$\\sqrt2 \\approx 1{,}41$", "$\\by = (1;\\ 1)$", "$\\wt{\\by} = (0;\\ 2)$", "$2{,}10$", "achtfach"])
    assert.ok(capText.includes(z), `Bildunterschrift: ${z}`);
  assert.equal(LUPE.faktor, 8);
}

/* erzeugte SVGs vorhanden, ohne ids und mit Alternativtext */
for (const [kap, n] of [
  ["03-matrix-spur-norm", "einheitskreis-ellipse"],
  ["03-matrix-spur-norm", "operatornormen-parallelogramm"],
  ["03-matrix-spur-norm", "norm-aequivalenz"],
  ["03-matrix-spur-norm", "kondition-ellipsen"],
  ["04-fehler", "kondition-mengen"],
  ["04-fehler", "fast-parallele-geraden"],
  ["04-fehler", "komposition-fehler"],
]) {
  const svg = fig(kap, `${n}.svg`);
  assert.ok(svg.startsWith("<svg"), `${n}.svg`);
  assert.ok(!/\sid="/.test(svg), `${n}.svg enthält ids`);
  assert.match(svg, /aria-label="[^"]{20,}"/);
}
console.log("FIG/a: ok");
