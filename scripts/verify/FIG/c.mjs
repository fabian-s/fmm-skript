#!/usr/bin/env node
/**
 * FIG/c — Randbilder Kap. 7 (Kleinste Quadrate) und Kap. 8 (Weitere numerische LA):
 * Zahlen in Bild und Bildunterschrift, die nicht wörtlich im Text stehen.
 *   07-kq/figures: kq-theta-dreieck, kq-ausgleichsgerade, qr-formen,
 *                  gram-schmidt-beispiel, householder-spiegel, kq-rangdefizit
 *   08-la-misc/figures: potenzmethode-kreis, zielgestalten, zufallswinkel
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const figPath = (kap, name) => join(repo, "src/chapters", kap, "figures", name);
const fig = (kap, name) => readFileSync(figPath(kap, name), "utf8");
const near = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const norm = (u) => Math.sqrt(dot(u, u));

/* kq-ausgleichsgerade: KQ-Gerade durch (1,2), (2,3), (3,5) und ihre Residuen */
{
  const t = [1, 2, 3];
  const b = [2, 3, 5];
  // Normalengleichungen [[3,6],[6,14]] x = [10,23]
  const M = [
    [3, 6],
    [6, 14],
  ];
  const c = [dot([1, 1, 1], b), dot(t, b)];
  assert.deepEqual(c, [10, 23]);
  const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const x1 = (c[0] * M[1][1] - M[0][1] * c[1]) / det;
  const x2 = (M[0][0] * c[1] - M[1][0] * c[0]) / det;
  near(x1, 1 / 3);
  near(x2, 3 / 2);
  const r = b.map((bi, i) => bi - (x1 + x2 * t[i]));
  [1 / 6, -1 / 3, 1 / 6].forEach((v, i) => near(r[i], v));
  near(r[0] + r[1] + r[2], 0); // Bildunterschrift: Summe 0
  near(dot(t, r), 0); // und senkrecht auf der t-Spalte
  const src = fig("07-kq", "kq-ausgleichsgerade.fig.mjs");
  assert.match(src, /const x1 = 1 \/ 3;/);
  assert.match(src, /const x2 = 3 \/ 2;/);
}

/* gram-schmidt-beispiel: Vektoren des Beispiels in der x1x3-Ebene */
{
  const a2 = [2, 0, 2];
  const q1 = [1, 0, 0];
  const R12 = dot(q1, a2);
  assert.equal(R12, 2);
  const qt2 = a2.map((v, i) => v - R12 * q1[i]);
  assert.deepEqual(qt2, [0, 0, 2]);
  assert.equal(norm(qt2), 2);
  assert.equal(dot(qt2, q1), 0); // Rest senkrecht auf q1
  // alles liegt in der x1x3-Ebene (zweite Komponente 0), q3 = e2 steht senkrecht darauf
  for (const v of [a2, q1, qt2]) assert.equal(v[1], 0);
}

/* householder-spiegel: a = (1, √3), ‖a‖ = 2, gute Wahl α = −2 */
{
  const a = [1, Math.sqrt(3)];
  near(norm(a), 2);
  // nicht das Quiz-Beispiel (3, 4) (auch kein Vielfaches davon)
  assert.ok(Math.abs(a[0] * 4 - a[1] * 3) > 0.1);
  const H = (v, x) => {
    const f = (2 * dot(v, x)) / dot(v, v);
    return x.map((xi, i) => xi - f * v[i]);
  };
  const deg = (u) => (Math.atan2(u[1], u[0]) * 180) / Math.PI;
  for (const [alpha, spiegel] of [
    [-2, 120], // gute Wahl, schwarz
    [2, 30], // andere Wahl, blass
  ]) {
    const v = [a[0] - alpha, a[1]];
    const Ha = H(v, a);
    near(Ha[0], alpha, 1e-12);
    near(Ha[1], 0, 1e-12);
    // Spiegel span(v)^⊥ im gezeichneten Winkel, und er halbiert den Winkel zwischen a und αe1
    const m = (deg(v) + 90 + 360) % 180;
    near(m, spiegel, 1e-9);
    const ziel = alpha < 0 ? 180 : 0;
    near((deg(a) + ziel) / 2, spiegel, 1e-9);
  }
  // α = −sign(a1)‖a‖ = −2 ist das fernere Ziel
  assert.ok(norm([a[0] + 2, a[1]]) > norm([a[0] - 2, a[1]]));
  const src = fig("07-kq", "householder-spiegel.fig.mjs");
  assert.match(src, /const a = \[1, Math\.sqrt\(3\)\];/);
  assert.match(src, /mirror\(120,/);
  assert.match(src, /mirror\(30,/);
}

/* kq-rangdefizit: x̂ = A⁺b = (1,1), (2,0) auf derselben Geraden, Kreise √2 und 2 */
{
  const xh = [1, 1];
  // A = Einsen (3×2), b = (1,2,3): A^T(b − A x) = 0 für jedes x mit x1 + x2 = 2
  for (const x of [xh, [2, 0]]) {
    const r = [1, 2, 3].map((bi) => bi - (x[0] + x[1]));
    near(r[0] + r[1] + r[2], 0);
  }
  near(norm(xh), Math.SQRT2);
  near(norm([2, 0]), 2);
  const z = [2 - xh[0], 0 - xh[1]];
  near(dot(xh, z), 0); // x̂ ⟂ z (Lot vom Ursprung)
  // Abstand des Ursprungs von x1 + x2 = 2 ist √2: der kleine Kreis berührt die Gerade in x̂
  near(2 / Math.SQRT2, Math.SQRT2);
}

/* potenzmethode-kreis: Iterierte, Eigenvektoren und die Ellipse A(Kreis)/9 */
{
  const A = [
    [5, -2],
    [-2, 8],
  ];
  const mul = (x) => [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
  const unit = (x) => x.map((v) => v / norm(x));
  const { ITERIERTE } = await import(pathToFileURL(figPath("08-la-misc", "potenzmethode-kreis.fig.mjs")).href);
  let x = unit([2, 1.3]);
  for (let kk = 0; kk < ITERIERTE.length; kk++) {
    near(x[0], ITERIERTE[kk][0], 6e-4);
    near(x[1], ITERIERTE[kk][1], 6e-4);
    x = unit(mul(x));
  }
  const s5 = Math.sqrt(5);
  const v1 = [-1 / s5, 2 / s5];
  const v2 = [2 / s5, 1 / s5];
  mul(v1).forEach((v, i) => near(v, 9 * v1[i], 1e-12));
  mul(v2).forEach((v, i) => near(v, 4 * v2[i], 1e-12));
  // A/9 bildet ±v1 auf sich ab (Ellipse berührt den Kreis dort), v2 auf 4/9 v2
  near(norm(mul(v1)) / 9, 1);
  near(norm(mul(v2)) / 9, 4 / 9);
}

/* zufallswinkel: Dichte f_n(θ) ∝ sin^{n−2} θ */
{
  // Simpson-Integral von g über [a, b]
  const simpson = (g, a, b, N = 20000) => {
    const h = (b - a) / N;
    let s = g(a) + g(b);
    for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * g(a + i * h);
    return (s * h) / 3;
  };
  const dichte = (n) => (th) => (n === 2 ? 1 : Math.exp((n - 2) * Math.log(Math.max(Math.sin(th), 1e-300))));
  for (const n of [2, 10, 100, 10000]) {
    const f = dichte(n);
    // für großes n nur um π/2 integrieren (außerhalb ist sin^{n−2} < 1e-300)
    const [a, b] = n === 10000 ? [Math.PI / 2 - 0.2, Math.PI / 2 + 0.2] : [0, Math.PI];
    const Z = simpson(f, a, b);
    const m1 = simpson((t) => Math.cos(t) * f(t), a, b) / Z;
    const m2 = simpson((t) => Math.cos(t) ** 2 * f(t), a, b) / Z;
    // Satz im Text: E[cos θ] = 0, Var[cos θ] = 1/n
    near(m1, 0, 1e-9);
    near(m2, 1 / n, 1e-7);
    if (n === 10000) {
      // Beispiel im Text: P(|cos θ| ≥ 0,05) ≤ 0,04 (Tschebyscheff); exakt viel kleiner
      const innen = simpson(f, Math.acos(0.05), Math.acos(-0.05)) / Z;
      assert.ok(1 - innen <= 0.04);
      // 87,1° … 92,9° entspricht |cos θ| ≤ 0,05
      near((Math.acos(0.05) * 180) / Math.PI, 87.13, 0.01);
    }
  }
  // Monte-Carlo-Probe der Dichte (fester Startwert): n = 10, Anteil θ ≤ 60°
  let seed = 12345;
  const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) + 0.5) / 2 ** 32;
  const gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  const n = 10;
  const R = 40000;
  let treffer = 0;
  for (let i = 0; i < R; i++) {
    const u = Array.from({ length: n }, gauss);
    const v = Array.from({ length: n }, gauss);
    if (dot(u, v) / (norm(u) * norm(v)) >= 0.5) treffer++;
  }
  const f10 = dichte(10);
  const p = simpson(f10, 0, Math.PI / 3) / simpson(f10, 0, Math.PI);
  near(treffer / R, p, 4 * Math.sqrt((p * (1 - p)) / R));
  const src = fig("08-la-misc", "zufallswinkel.fig.mjs");
  assert.match(src, /export const DIMENSIONEN = \[2, 10, 100, 10000\];/);
  assert.match(src, /Math\.exp\(\(n - 2\) \* Math\.log\(Math\.sin/);
}

/* erzeugte SVGs vorhanden, ohne ids und mit Alternativtext */
for (const [kap, n] of [
  ["07-kq", "kq-theta-dreieck"],
  ["07-kq", "kq-ausgleichsgerade"],
  ["07-kq", "qr-formen"],
  ["07-kq", "gram-schmidt-beispiel"],
  ["07-kq", "householder-spiegel"],
  ["07-kq", "kq-rangdefizit"],
  ["08-la-misc", "potenzmethode-kreis"],
  ["08-la-misc", "zielgestalten"],
  ["08-la-misc", "zufallswinkel"],
]) {
  const svg = fig(kap, `${n}.svg`);
  assert.ok(svg.startsWith("<svg"), `${n}.svg`);
  assert.ok(!/\sid="/.test(svg), `${n}.svg enthält ids`);
  assert.match(svg, /aria-label="[^"]{20,}"/);
}
console.log("FIG/c: ok");
