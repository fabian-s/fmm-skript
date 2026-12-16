#!/usr/bin/env node
/**
 * FIG/g — statische Abbildungen in Kapitel 13 (Funktionsapproximation),
 * Randbilder-Welle 2026-12-16: Zahlen in Bild und Bildunterschrift.
 *
 * Wo die Bilder rechnen (Splines, Fits, Simulation), nutzen sie
 * src/chapters/13-funktionsapproximation/figures/_approx.mjs. Hier wird
 * dagegen geprüft: Formeln aus dem Text direkt, Basiswerte über eine
 * REKURSIVE Cox-de-Boor-Auswertung, Integrale per Gauß-Legendre statt
 * Trapezsumme, und die Fits/Simulationen gegen die Tabellenwerte im Text
 * (die ihrerseits aus den Widgets S137Glaettung/S138BiasVarianz stammen).
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const kap = join(repo, "src/chapters/13-funktionsapproximation");
const figDir = join(kap, "figures");
const src = (n) => readFileSync(join(figDir, n), "utf8");
const mdx = (n) => readFileSync(join(kap, n), "utf8");
const mod = (n) => import(pathToFileURL(join(figDir, n)).href);
const near = (a, b, tol, was = "") => assert.ok(Math.abs(a - b) <= tol, `${was}: ${a} != ${b} (tol ${tol})`);

/* Gauß-Legendre (5 Punkte) auf m Teilintervallen */
const GL = [
  [0, 128 / 225],
  [Math.sqrt(5 - 2 * Math.sqrt(10 / 7)) / 3, (322 + 13 * Math.sqrt(70)) / 900],
  [-Math.sqrt(5 - 2 * Math.sqrt(10 / 7)) / 3, (322 + 13 * Math.sqrt(70)) / 900],
  [Math.sqrt(5 + 2 * Math.sqrt(10 / 7)) / 3, (322 - 13 * Math.sqrt(70)) / 900],
  [-Math.sqrt(5 + 2 * Math.sqrt(10 / 7)) / 3, (322 - 13 * Math.sqrt(70)) / 900],
];
function integral(f, a, b, m = 200) {
  let s = 0;
  const h = (b - a) / m;
  for (let i = 0; i < m; i++) {
    const c = a + (i + 0.5) * h;
    for (const [x, w] of GL) s += (w * h * f(c + (x * h) / 2)) / 2;
  }
  return s;
}
/* rekursive Cox-de-Boor-Auswertung (unabhängig von _approx.bspline) */
function Brek(t, k, q, x) {
  if (q === 0) return t[k] <= x && x < t[k + 1] ? 1 : 0;
  const d1 = t[k + q] - t[k];
  const d2 = t[k + q + 1] - t[k + 1];
  return (d1 > 0 ? ((x - t[k]) / d1) * Brek(t, k, q - 1, x) : 0) + (d2 > 0 ? ((t[k + q + 1] - x) / d2) * Brek(t, k + 1, q - 1, x) : 0);
}

/* ---------- interpolanten-vier ---------- */
{
  const f = [
    (x) => 1 + x * x,
    (x) => (x <= 1 ? x + 1 : 3 * x - 1),
    (x) => x ** 3 - 2 * x * x + 2 * x + 1,
    (x) => 1 + x * x + 0.5 * Math.sin(2 * Math.PI * x),
  ];
  for (const g of f)
    for (const [x, y] of [
      [0, 1],
      [1, 2],
      [2, 5],
    ])
      near(g(x), y, 1e-12, "Interpolant trifft Stützpunkt");
  const s = src("interpolanten-vier.fig.mjs");
  for (const t of ["1 + x * x", "x + 1 : 3 * x - 1", "x ** 3 - 2 * x * x + 2 * x + 1", "0.5 * Math.sin(2 * Math.PI * x)"]) assert.ok(s.includes(t), t);
  // Die Spanne (Lösung der Schätzfrage) steht NICHT im Bild
  assert.ok(!/0\{,\}75|1\.3\b/.test(s), "Spanne verraten");
}

/* ---------- lagrange-fernwirkung ---------- */
{
  const lag = (xs, j) => (x) => xs.reduce((p, xi, i) => (i === j ? p : (p * (x - xi)) / (xs[j] - xi)), 1);
  const l2 = lag([0, 1, 2], 1);
  near(l2(0.5), 0.75, 1e-12, "ℓ_2(0,5)");
  for (let i = 0; i <= 200; i++) near(l2(i / 100), (i / 100) * (2 - i / 100), 1e-12, "ℓ_2 = x(2−x)");
  // Unterschrift: links höchstens δ (max ℓ_2 = 1 bei x = 1)
  near(Math.max(...Array.from({ length: 2001 }, (_, i) => l2(i / 1000))), 1, 1e-12, "max ℓ_2");
  const xs = Array.from({ length: 10 }, (_, i) => i / 9);
  near(xs[4], 4 / 9, 1e-15, "x_5");
  const g = (x) => 0.1 * lag(xs, 4)(x);
  let xm = 0;
  for (let i = 0; i <= 100000; i++) if (Math.abs(g(i / 1e5)) > Math.abs(g(xm))) xm = i / 1e5;
  near(Math.abs(g(xm)), 0.4, 0.005, "größter Ausschlag 0,40");
  near(xm, 0.035, 0.0005, "bei x ≈ 0,035");
  assert.ok(g(xm) < 0, "Ausschlag nach unten (Alternativtext)");
  assert.ok(g(0.97) > 0.25, "rechter Rand nach oben (Alternativtext)");
  // beide Teilbilder im selben Maßstab
  assert.match(src("lagrange-fernwirkung.fig.mjs"), /const syL = \(v\) => syR\(0\.1 \* v\);/);
}

/* ---------- spline-grade ---------- */
{
  const { p1, p2, p3, STUFEN } = await mod("spline-grade.fig.mjs");
  const d = (f, x, k = 1, h = 1e-4) => (k === 1 ? (f(x + h) - f(x - h)) / (2 * h) : (f(x + h) - 2 * f(x) + f(x - h)) / (h * h));
  near(p1(0), 0, 1e-12);
  near(p1(1), 1, 1e-12);
  near(p2(1), 1, 1e-12);
  near(p2(2), 0, 1e-12);
  near(p3(2), 0, 1e-12);
  near(p3(3), -1, 1e-12);
  near(d(p1, 1), -1 / 15, 1e-7, "p1'(1)");
  near(d(p2, 1), -1 / 15, 1e-7, "p2'(1)");
  near(d(p2, 2), d(p3, 2), 1e-7, "s' stetig in 2");
  near(d(p1, 1, 2), -48 / 15, 1e-4, "p1''(1)");
  near(d(p2, 1, 2), -48 / 15, 1e-4, "p2''(1)");
  near(d(p2, 2, 2), d(p3, 2, 2), 1e-4, "s'' stetig in 2");
  near(d(p1, 0, 2), 0, 1e-4, "natürlich links");
  near(d(p3, 3, 2), 0, 1e-4, "natürlich rechts");
  // Treppe: Sprünge an beiden inneren Knoten
  assert.ok(STUFEN[0] !== STUFEN[1] && STUFEN[1] !== STUFEN[2]);
  assert.match(mdx("S134.mdx"), /\\tfrac\{1\}\{15\}\\left\(23x - 8x\^3\\right\)/);
}

/* ---------- bspline-huete ---------- */
{
  const { TAU1, TAU2 } = await mod("bspline-huete.fig.mjs");
  const { bspline } = await mod("_approx.mjs");
  const text1 = [(x) => (x < 1 ? 1 - x : 0), (x) => (x < 1 ? x : 2 - x), (x) => (x >= 1 ? x - 1 : 0)];
  const text2 = [
    (x) => (x < 1 ? (1 - x) ** 2 : 0),
    (x) => (x < 1 ? 2 * x - 1.5 * x * x : 0.5 * (2 - x) ** 2),
    (x) => (x < 1 ? 0.5 * x * x : 2 * (2 - x) - 1.5 * (2 - x) ** 2),
    (x) => (x >= 1 ? (x - 1) ** 2 : 0),
  ];
  for (let i = 0; i < 200; i++) {
    const x = i / 100;
    const b1 = bspline(TAU1, 1, x);
    const b2 = bspline(TAU2, 2, x);
    text1.forEach((f, j) => {
      near(b1[j], f(x), 1e-12, `B_${j + 1}^(1)(${x})`);
      near(Brek(TAU1, j, 1, x), f(x), 1e-12, "rekursiv q=1");
    });
    near(b2[1], text2[1](x), 1e-12, `B_2^(2)(${x}) laut Text`);
    text2.forEach((f, j) => near(Brek(TAU2, j, 2, x), f(x), 1e-12, `B_${j + 1}^(2) rekursiv`));
    near(b1.reduce((s, v) => s + v, 0), 1, 1e-12, "Zerlegung der Eins q=1");
    near(b2.reduce((s, v) => s + v, 0), 1, 1e-12, "Zerlegung der Eins q=2");
  }
  near(bspline(TAU2, 2, 1)[1], 0.5, 1e-15, "B_2^(2)(1) = 1/2");
  // Text: Werte bei 0,25 und 1,5
  assert.deepEqual(bspline(TAU1, 1, 0.25), [0.75, 0.25, 0]);
  assert.deepEqual(bspline(TAU1, 1, 1.5), [0, 0.5, 0.5]);
  // Träger höchstens q + 1 Teilintervalle
  for (const [t, q] of [
    [TAU1, 1],
    [TAU2, 2],
  ])
    for (let j = 0; j < t.length - q - 1; j++) assert.ok(t[j + q + 1] - t[j] <= q + 1);
}

/* ---------- bspline-band ---------- */
{
  const { XS, TAU, monome, splines } = await mod("bspline-band.fig.mjs");
  assert.equal(XS.length, 20);
  assert.equal(TAU.length, 20 + 4, "20 kubische B-Splines");
  const S = splines();
  const V = monome();
  for (let i = 0; i < 20; i++) {
    // rechter Rand: rechts geschlossen, dort ist nur der letzte B-Spline 1
    for (let j = 0; j < 20; j++) near(S[i][j], XS[i] < 1 ? Brek(TAU, j, 3, XS[i]) : j === 19 ? 1 : 0, 1e-12, "Basis rekursiv");
    const nz = S[i].map((v, j) => (v !== 0 ? j : -1)).filter((j) => j >= 0);
    assert.ok(nz.length >= 1 && nz.length <= 4, "höchstens q+1 = 4 Einträge je Zeile");
    assert.equal(nz[nz.length - 1] - nz[0] + 1, nz.length, "Einträge nebeneinander");
    const zeros = V[i].filter((v) => v === 0).length;
    assert.equal(zeros, i === 0 ? 19 : 0, "Monome: nur die Zeile zu x = 0 hat Nullen");
  }
  // κ_1 der B-Spline-Kollokationsmatrix: Text sagt 37
  const inv = (A) => {
    const n = A.length;
    const M = A.map((r, i) => [...r, ...A.map((_, j) => (i === j ? 1 : 0))]);
    for (let c = 0; c < n; c++) {
      let p = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      const d = M[c][c];
      for (let j = 0; j < 2 * n; j++) M[c][j] /= d;
      for (let r = 0; r < n; r++)
        if (r !== c) {
          const f = M[r][c];
          for (let j = 0; j < 2 * n; j++) M[r][j] -= f * M[c][j];
        }
    }
    return M.map((r) => r.slice(n));
  };
  const n1 = (A) => Math.max(...A[0].map((_, j) => A.reduce((s, r) => s + Math.abs(r[j]), 0)));
  assert.equal(Math.round(n1(S) * n1(inv(S))), 37, "κ_1 = 37 wie im Text");
  const t = mdx("S134.mdx");
  assert.ok(t.includes("\\kappa(\\bB_{\\text{mono}}) \\approx 10^{16}") && t.includes("10^{1} \\text{ bis } 10^{2}"), "κ-Beschriftung aus der Tabelle");
}

/* ---------- spline-parabel ---------- */
{
  const { s, p, s2q } = await mod("spline-parabel.fig.mjs");
  for (const [x, y] of [
    [0, 0],
    [1, 1],
    [2, 0],
  ]) {
    near(s(x), y, 1e-12);
    near(p(x), y, 1e-12);
  }
  // s'' = −3x links: (s'')² = 9x², numerisch gegen s
  for (const x of [0.2, 0.7, 1.3, 1.8]) {
    const h = 1e-4;
    near(((s(x + h) - 2 * s(x) + s(x - h)) / (h * h)) ** 2, s2q(x), 1e-3, "(s'')²");
  }
  near(integral(s2q, 0, 1) + integral(s2q, 1, 2), 6, 1e-10, "J(s) = 6");
  near(integral(() => 4, 0, 2), 8, 1e-12, "J(p) = 8");
  let d = 0;
  for (let i = 0; i <= 200; i++) d = Math.max(d, Math.abs(s(i / 100) - p(i / 100)));
  assert.ok(d < 0.08, `„kaum zu unterscheiden": max |s − p| = ${d}`);
}

/* ---------- sehnenfehler ---------- */
{
  const { f, XA, XB, XT } = await mod("sehnenfehler.fig.mjs");
  const p = (t) => f(XA) + ((f(XB) - f(XA)) / (XB - XA)) * (t - XA);
  const h = XB - XA;
  const f2 = 1.8; // |f''| der Parabel 1,6 − 0,9 (t − 1,2)²
  const hh = 1e-3;
  near(Math.abs((f(1 + hh) - 2 * f(1) + f(1 - hh)) / (hh * hh)), f2, 1e-6, "|f''| = 1,8");
  let m = 0;
  let tm = 0;
  for (let i = 0; i <= 1000; i++) {
    const t = XA + (h * i) / 1000;
    const e = f(t) - p(t);
    assert.ok(e >= -1e-12, "Sehne liegt unter f");
    if (e > m) [m, tm] = [e, t];
  }
  near(m, (h * h * f2) / 8, 1e-9, "Abstand in der Mitte = h²/8 max|f''|");
  near(tm, (XA + XB) / 2, 1e-9, "Maximum in der Mitte");
  near(f(XA) - p(XA), 0, 1e-12);
  near(f(XB) - p(XB), 0, 1e-12);
  assert.ok(XA < XT && XT < XB, "x̃ im Inneren");
}

/* ---------- glaettung-regime ---------- */
{
  const { glaettung, glaettDaten, fGlatt, GLATT_MAX } = await mod("_approx.mjs");
  const { K_WERTE } = await mod("glaettung-regime.fig.mjs");
  assert.deepEqual(K_WERTE, [4, 11, 40]);
  const { xs, eps } = glaettDaten();
  const mu = eps.reduce((a, b) => a + b, 0) / eps.length;
  near(Math.sqrt(eps.reduce((a, b) => a + (b - mu) ** 2, 0) / (eps.length - 1)), 0.266, 5e-4, "empirische Streuung 0,266");
  near(xs[0], 0.05, 5e-4, "erste Stelle 0,050");
  near(xs[49], 6.257, 5e-4, "letzte Stelle 6,257");
  const rms = (K) => {
    const { fhat } = glaettung(K);
    return Math.sqrt(integral((x) => (fhat(x) - fGlatt(x)) ** 2, 0, GLATT_MAX, 400) / GLATT_MAX);
  };
  const tab = { 4: 0.247, 10: 0.086, 11: 0.072, 20: 0.269, 40: 1.908 };
  const r = {};
  for (const [K, v] of Object.entries(tab)) {
    r[K] = rms(Number(K));
    near(r[K], v, 5e-4, `Abstand zu f bei K = ${K}`);
  }
  // K = 11 ist der beste Wert im Reglerbereich 4..40
  for (let K = 4; K <= 40; K++) if (K !== 11) assert.ok(rms(K) > r[11], `K = ${K} besser als 11`);
  // K = 40 verlässt das Fenster (wird abgeschnitten)
  const { FENSTER } = await mod("glaettung-regime.fig.mjs");
  const f40 = glaettung(40).fhat;
  let mx = 0;
  for (let i = 0; i <= 4000; i++) mx = Math.max(mx, Math.abs(f40((i / 4000) * GLATT_MAX)));
  assert.ok(mx > FENSTER[1], "K = 40 schlägt aus dem Fenster");
}

/* ---------- bias-varianz-faecher ---------- */
{
  const { biasVarianz } = await mod("_approx.mjs");
  const { K_WERTE } = await mod("bias-varianz-faecher.fig.mjs");
  assert.deepEqual(K_WERTE, [5, 15, 40]);
  const tab = {
    5: [0.4103, 0.0044],
    15: [0.0001, 0.0135],
    40: [0.0001, 0.0358],
  };
  for (const K of K_WERTE) {
    const r = biasVarianz(K);
    near(r.bias2, tab[K][0], 5e-5, `Bias² K = ${K}`);
    near(r.varianz, tab[K][1], 5e-5, `Varianz K = ${K}`);
    assert.equal(r.koeff.length, 12, "zwölf Wiederholungen");
  }
  const t = mdx("S138.mdx");
  for (const z of ["$0{,}4103$ | $0{,}0044$", "$0{,}0001$ | $0{,}0135$", "$0{,}0001$ | $0{,}0358$"]) assert.ok(t.includes(z), `Tabelle im Text: ${z}`);
}

/* ---------- tensor-basis ---------- */
{
  const { PRODUKTE, PUNKT } = await mod("tensor-basis.fig.mjs");
  const werte = [1 / 2, 1 / 6, 1 / 4, 1 / 12];
  const tex = ["\\tfrac12", "\\tfrac16", "\\tfrac14", "\\tfrac1{12}"];
  PRODUKTE.forEach(({ f, ecke, wert }, i) => {
    near(f(...PUNKT), werte[i], 1e-15, `Wert ${i + 1} bei (1/4, 1/3)`);
    assert.equal(wert, tex[i]);
    for (const c of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ])
      near(f(...c), c[0] === ecke[0] && c[1] === ecke[1] ? 1 : 0, 0, "Eckwerte");
  });
  // Text: (3/4, 1/4) und (2/3, 1/3), Zeile (1/2, 1/6, 1/4, 1/12)
  assert.match(mdx("S139.mdx"), /\(\\tfrac12, \\tfrac16, \\tfrac14, \\tfrac1\{12\}\)/);
}

/* ---------- tensor-gitter ---------- */
{
  const { K } = await mod("tensor-gitter.fig.mjs");
  assert.deepEqual([1, 2, 3].map((p) => K ** p), [4, 16, 64]);
  assert.equal(10 ** 10, 1e10);
  assert.ok(mdx("S139.mdx").includes("| $10$ | $10^{10}$ |"), "10^10 steht im Text");
}

/* ---------- SVGs, Einbindung ---------- */
const BILDER = {
  "interpolanten-vier": "S131.mdx",
  "lagrange-fernwirkung": "S133.mdx",
  "spline-grade": "S134.mdx",
  "bspline-huete": "S134.mdx",
  "bspline-band": "S134.mdx",
  "spline-parabel": "S135.mdx",
  sehnenfehler: "S136.mdx",
  "glaettung-regime": "S137.mdx",
  "bias-varianz-faecher": "S138.mdx",
  "tensor-basis": "S139.mdx",
  "tensor-gitter": "S139.mdx",
};
for (const [n, datei] of Object.entries(BILDER)) {
  const svg = src(`${n}.svg`);
  assert.ok(svg.startsWith("<svg"), `${n}.svg`);
  assert.ok(!/\sid="/.test(svg), `${n}.svg enthält ids`);
  assert.match(svg, /aria-label="[^"]{20,}"/, `${n}.svg: aria-label`);
  assert.ok(svg.length < 62 * 1024, `${n}.svg zu groß (${svg.length})`);
  const t = mdx(datei);
  assert.ok(t.includes(`:::abbildung{bild="${n}"`), `${n} in ${datei} eingebunden`);
  assert.ok(t.includes(`@abb:${n})`) || t.includes(`@abb:${n};`), `${n}: Verweis im Text`);
}
console.log("FIG/g: ok");
