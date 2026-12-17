#!/usr/bin/env node
/**
 * FIG/f — Randbilder Kap. 12 (Optimierung), erste Welle 2026-12-16:
 * Behauptungen in Bild und Bildunterschrift nachrechnen.
 *   newton-tangente, ridge-lasso-ecke, lokal-global, nelder-mead-zuege,
 *   zickzack-tal, newton-tal (gemeinsam _tal.mjs), box-schranke, golden-section
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const dir = join(repo, "src/chapters/12-optim/figures");
const src = (n) => readFileSync(join(dir, n), "utf8");
const mod = (n) => import(pathToFileURL(join(dir, n)).href);
const near = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const mdx = (s) => readFileSync(join(repo, "src/chapters/12-optim", `${s}.mdx`), "utf8");

/* newton-tangente: x² − 2 von x0 = 2, Text: x1 = 1,5, x2 = 1,4167; x2 ≈ √2 */
{
  const { f, df, newtonIterierte } = await mod("newton-tangente.fig.mjs");
  const xs = newtonIterierte();
  near(xs[1], 1.5);
  near(xs[2], 1.4167, 5e-5);
  near(xs[2], 1.5 - 0.25 / 3);
  // jede Iterierte ist die Nullstelle der Tangente im vorigen Punkt
  for (let i = 0; i < 2; i++) near(f(xs[i]) + df(xs[i]) * (xs[i + 1] - xs[i]), 0);
  // Beschriftung „x^(2) ≈ x*": Abstand 0,0025 (im Bild ≈ 0,3 px)
  assert.ok(xs[2] - Math.SQRT2 > 0 && xs[2] - Math.SQRT2 < 0.0025);
  assert.match(mdx("S121"), /x\^\{\(2\)\}\} = 1\{,\}5 - 0\{,\}25\/3 = 1\{,\}4167/);
}

/* ridge-lasso-ecke: Zahlen aus dem S125-Widget (die Vertiefung „Eckenschwelle" ist gestrichen), Radius c = 1 */
{
  const { A, BHAT, RADIUS, verlust, ridgePunkt, lassoPunkt } = await mod("ridge-lasso-ecke.fig.mjs");
  assert.deepEqual(A, [[2, 0.6], [0.6, 1]]);
  assert.deepEqual(BHAT, [1.6, 0.9]);
  assert.match(readFileSync(join(repo, "src/chapters/12-optim/widgets/S125RidgeLasso.tsx"), "utf8"), /const MITTE = \[1\.6, 0\.9\];/);
  // KQ-Punkt liegt außerhalb beider Mengen (Text: Schwellen 1,8358 und 2,5)
  near(Math.hypot(...BHAT), 1.8358, 5e-5);
  near(Math.abs(BHAT[0]) + Math.abs(BHAT[1]), 2.5);
  assert.ok(RADIUS < Math.hypot(...BHAT));
  // r = 1 liegt unter der Eckenschwelle 3,76/2,8 = 1,3429
  assert.ok(RADIUS <= 3.76 / 2.8 && 3.72 - 1.2 * RADIUS <= 7.48 - 4 * RADIUS);
  // Ridge: Berührpunkt auf dem Kreis, beide Koordinaten ≠ 0, Minimum über der Scheibe
  const r = ridgePunkt();
  near(Math.hypot(...r), 1, 1e-10);
  assert.ok(Math.abs(r[0]) > 0.3 && Math.abs(r[1]) > 0.3);
  let best = Infinity;
  for (let i = 0; i < 200000; i++) {
    const t = (2 * Math.PI * i) / 200000;
    best = Math.min(best, verlust(Math.cos(t), Math.sin(t)));
  }
  near(verlust(...r), best, 1e-8);
  // Lasso: die Ecke (1; 0) ist das Minimum über der Raute
  const l = lassoPunkt();
  assert.deepEqual(l, [1, 0]);
  let bestL = Infinity;
  for (let i = 0; i <= 200000; i++) {
    const t = -1 + (2 * i) / 200000;
    for (const s of [1, -1]) bestL = Math.min(bestL, verlust(t, s * (1 - Math.abs(t))));
  }
  near(verlust(...l), bestL, 1e-12);
  // die Raute ist ganz zulässig: Minimum über der Raute = Minimum über ihrem Rand (f konvex, β̂ draußen)
  near(verlust(1, 0), 2.178, 1e-12);
}

/* lokal-global: f = x³ − 3x auf [−3, 3] */
{
  const { f, X } = await mod("lokal-global.fig.mjs");
  assert.deepEqual(X, [-3, 3]);
  near(f(1), -2);
  near(f(-3), -18);
  near(3 * 1 ** 2 - 3, 0); // f'(1) = 0
  assert.ok(6 * 1 > 0); // f''(1) > 0: strikt lokal
  near(3 * (-3) ** 2 - 3, 24); // f'(−3) = 24 ≠ 0 am Rand
  // global: −3 ist das Minimum auf dem ganzen Intervall, 1 nur lokal
  let m = Infinity;
  let arg = null;
  for (let i = 0; i <= 60000; i++) {
    const t = -3 + (6 * i) / 60000;
    if (f(t) < m) [m, arg] = [f(t), t];
  }
  near(arg, -3);
  for (const h of [0.05, 0.2, 0.5]) assert.ok(f(1 + h) > f(1) && f(1 - h) > f(1));
  assert.match(mdx("S122"), /f\(-3\) = -18/);
}

/* nelder-mead-zuege: Formeln aus dem Algorithmus; nicht das Selbsttest-Dreieck */
{
  const { X1, X2, X3, ZUEGE } = await mod("nelder-mead-zuege.fig.mjs");
  const { c, xr, xe, kontraktionAussen, kontraktionInnen, schrumpfen } = ZUEGE;
  near(c[0], (X1[0] + X2[0]) / 2);
  near(c[1], (X1[1] + X2[1]) / 2);
  for (const j of [0, 1]) {
    near(xr[j], c[j] + (c[j] - X3[j]));
    near(xe[j], c[j] + 2 * (c[j] - X3[j]));
    near(kontraktionAussen[j], (c[j] + xr[j]) / 2);
    near(kontraktionInnen[j], (c[j] + X3[j]) / 2);
    near(schrumpfen[1][j], (X1[j] + X2[j]) / 2);
    near(schrumpfen[2][j], (X1[j] + X3[j]) / 2);
  }
  assert.deepEqual(schrumpfen[0], X1);
  // Selbsttest S123 fragt nach x_r für (2,0), (0,2), (0,0): dieses Dreieck ist ein anderes
  const quiz = [[2, 0], [0, 2], [0, 0]].map(String).sort().join();
  assert.notEqual([X1, X2, X3].map(String).sort().join(), quiz);
  assert.notDeepEqual(xr, [2, 2]);
  assert.ok(!/\\tex\([^)]*\d/.test(src("nelder-mead-zuege.fig.mjs").replace(/\\bx_\{\(\d\)\}/g, "")), "keine Koordinaten im Bild");
}

/* zickzack-tal und newton-tal: gemeinsame Zeichnung, Iterierte exakt aus dem Text */
{
  const T = await mod("_tal.mjs");
  assert.deepEqual(T.START, [5, 1]);
  near(T.GAMMA, 0.18);
  near(T.f(5, 1), 17.5);
  assert.ok(T.NIVEAUS.includes(17.5)); // Start liegt auf einer gezeichneten Höhenlinie
  const w = T.gdWeg();
  assert.equal(w.length, 4);
  // Text: (4,1; −0,8), (3,36; 0,64), (2,76; −0,51)
  near(w[1][0], 4.1, 1e-12);
  near(w[1][1], -0.8, 1e-12);
  near(w[2][0], 3.362, 1e-12);
  near(w[2][1], 0.64, 1e-12);
  near(w[3][0], 2.76, 5e-3);
  near(w[3][1], -0.51, 5e-3);
  // Faktoren 0,82 und −0,8 je Schritt
  for (let i = 1; i < 4; i++) {
    near(w[i][0] / w[i - 1][0], 0.82, 1e-12);
    near(w[i][1] / w[i - 1][1], -0.8, 1e-12);
  }
  // Newton: d = (−5, −1) führt in einem Schritt in 0
  const d = T.newtonSchritt(T.START);
  assert.deepEqual(d.map((v) => v + 0), [-5, -1]);
  assert.deepEqual([T.START[0] + d[0], T.START[1] + d[1]].map((v) => v + 0), [0, 0]);
  assert.match(mdx("S124"), /\(-5, -1\)\^\\top/);
  // beide Bilder zeichnen über dieselben Funktionen (gleiche Achsen, Linien, Farben)
  for (const n of ["zickzack-tal.fig.mjs", "newton-tal.fig.mjs"]) {
    const s = src(n);
    assert.match(s, /from "\.\/_tal\.mjs"/);
    assert.match(s, /tal\(k\)/);
    assert.match(s, /zeichneGd\(k, s/);
    assert.match(s, /zeichneMinimum\(k, s\)/);
    assert.match(s, /w: W,\s*h: H,/);
  }
  const svgZ = src("zickzack-tal.svg");
  const svgN = src("newton-tal.svg");
  // die Höhenlinien (erste Pfade) sind in beiden SVGs identisch
  const linien = (s) => s.match(/<path d="[^"]+" stroke="var\(--w-grid-strong[^>]*>/g).join("");
  assert.equal(linien(svgZ), linien(svgN));
}

/* box-schranke: f = (x − 3)² auf [0, 2] */
{
  const { f, df, BOX } = await mod("box-schranke.fig.mjs");
  assert.deepEqual(BOX, [0, 2]);
  near(f(2), 1);
  near(-df(2), 2); // Text: −f'(2) = 2, zeigt nach rechts
  near(df(3), 0); // unbeschränktes Minimum x = 3, unzulässig
  const mu2 = -df(2); // 2(x* − 3) + μ2 = 0
  near(mu2, 2);
  near(df(0), -6); // am linken Rand verlangte μ1 = −6 < 0
}

/* golden-section: Testpunkte im goldenen Schnitt, ein Punkt wiederverwendet, Längen L, 0,618 L, 0,618² L */
{
  const { f, G, schritte } = await mod("golden-section.fig.mjs");
  near(G, 0.618, 5e-4);
  near(G * G, 1 - G);
  const S = schritte();
  assert.equal(S.length, 3);
  near(S[0].b - S[0].a, 1);
  near(S[1].b - S[1].a, G);
  near(S[2].b - S[2].a, G * G);
  // ab Schritt 2 genau ein neuer Funktionswert, der andere Testpunkt ist alt
  assert.equal(S[0].neu.length, 2);
  for (const i of [1, 2]) {
    assert.equal(S[i].neu.length, 1);
    const alt = [S[i - 1].x1, S[i - 1].x2];
    const reuse = [S[i].x1, S[i].x2].filter((x) => alt.some((y) => Math.abs(x - y) < 1e-12));
    assert.equal(reuse.length, 1);
  }
  // beide Seiten kommen vor (Bild 1 und 3: rechts weg, Bild 2: links weg)
  assert.deepEqual(S.map((s) => s.links), [false, true, false]);
  // f unimodal auf [0, 1] mit Minimum 0,33; das Minimum bleibt in jedem behaltenen Intervall
  const N = 10000;
  let wechsel = 0;
  for (let i = 1; i < N; i++) {
    const s0 = Math.sign(f((i + 1) / N) - f(i / N));
    const s1 = Math.sign(f(i / N) - f((i - 1) / N));
    if (s0 !== s1) wechsel++;
  }
  assert.equal(wechsel, 1);
  for (const s of S) {
    const [ka, kb] = s.links ? [s.x1, s.b] : [s.a, s.x2];
    assert.ok(ka <= 0.33 && 0.33 <= kb);
  }
  // nicht konvex: zweite Ableitung wird negativ (unimodal genügt, Konvexität nicht nötig)
  const d2 = (t, h = 1e-4) => (f(t + h) - 2 * f(t) + f(t - h)) / (h * h);
  assert.ok(d2(0.8) < 0);
}

/* erzeugte SVGs vorhanden, ohne ids, mit Alternativtext, Größe */
for (const n of [
  "newton-tangente",
  "ridge-lasso-ecke",
  "lokal-global",
  "nelder-mead-zuege",
  "zickzack-tal",
  "newton-tal",
  "box-schranke",
  "golden-section",
]) {
  const svg = src(`${n}.svg`);
  assert.ok(svg.startsWith("<svg"), `${n}.svg`);
  assert.ok(!/\sid="/.test(svg), `${n}.svg enthält ids`);
  assert.ok(!/<defs|clipPath/.test(svg), `${n}.svg enthält defs/clipPath`);
  assert.match(svg, /aria-label="[^"]{20,}"/);
  assert.ok(svg.length < 60 * 1024, `${n}.svg zu groß`);
}
console.log("FIG/f: ok");
