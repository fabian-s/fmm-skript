#!/usr/bin/env node
/**
 * FIG/e — Randbilder Kap. 10 (Differentialrechnung), erste Welle 2026-12-16:
 * Behauptungen in Bild und Bildunterschrift nachrechnen.
 *   ableitungsformate, partielle-ableitungen, gradientenkette,
 *   produktregel-rechteck, norm-kegel, hesse-faelle, semidefinit-faelle,
 *   taylor-konvergenzradius, newton-parabel
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const dir = join(repo, "src/chapters/10-differentialrechnung/figures");
const src = (n) => readFileSync(join(dir, `${n}.fig.mjs`), "utf8");
const mod = (n) => import(pathToFileURL(join(dir, `${n}.fig.mjs`)).href);
const near = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const d1 = (g, t, h = 1e-5) => (g(t + h) - g(t - h)) / (2 * h);
const d2 = (g, t, h = 1e-4) => (g(t + h) - 2 * g(t) + g(t - h)) / (h * h);

/* ableitungsformate: Gestalten mit m = 2 Ausgaben, n = 3 Eingaben, Y 2×3, X 3×2 */
{
  const { FORMATE } = await mod("ableitungsformate");
  const m = 2, n = 3, Y = [2, 3], X = [3, 2];
  assert.deepEqual(FORMATE["x,y"], [1, 1]); // Zahl
  assert.deepEqual(FORMATE["x,vy"], [m, 1]); // Spalte m×1 (Kurve)
  assert.deepEqual(FORMATE["x,mY"], Y); // wie Y
  assert.deepEqual(FORMATE["vx,y"], [1, n]); // Gradient: Zeile 1×n
  assert.deepEqual(FORMATE["vx,vy"], [m, n]); // Jacobimatrix m×n
  assert.deepEqual(FORMATE["mX,y"], X); // wie X
  assert.equal(Object.keys(FORMATE).length, 6); // drei Zellen leer (Tensor)
  for (const k of ["vx,mY", "mX,vy", "mX,mY"]) assert.ok(!(k in FORMATE));
}

/* partielle-ableitungen: f = x1² + 3x1x2 + 2x2², Punkt (1,1,6), Steigungen 5 und 7 */
{
  const f = (a, b) => a * a + 3 * a * b + 2 * b * b;
  near(f(1, 1), 6);
  near(d1((t) => f(t, 1), 1), 5, 1e-6);
  near(d1((t) => f(1, t), 1), 7, 1e-6);
  const s = src("partielle-ableitungen");
  assert.match(s, /\[-1 \+ 3 \* t, 1\]/); // roter Schnitt x2 = 1
  assert.match(s, /\[1, -1 \+ 3 \* t\]/); // grüner Schnitt x1 = 1
  assert.match(s, /tan\(1, 0, 5,/); // Tangente rot: Steigung 5
  assert.match(s, /tan\(0, 1, 7,/); // Tangente grün: Steigung 7
  assert.match(s, /6 - s \* dz/); // durch (1, 1, 6)
}

/* gradientenkette: K = 4, k = 2 – Faktoren J_{f_j} genau für j = k+1..K */
{
  const K = 4, k = 2;
  const js = Array.from({ length: K - k }, (_, i) => K - i);
  assert.deepEqual(js, [4, 3]);
  const s = src("gradientenkette");
  for (const j of js) assert.ok(s.includes(`\\\\bJ_{f_${j}}`), `J_f${j}`);
  assert.ok(s.includes("\\\\partial f_2}{\\\\partial \\\\btheta_2"));
  assert.ok(s.includes('"\\\\bJ_{f_2}", X(3), 20, { size: 15, color: C.rot }')); // gestrichen
}

/* produktregel-rechteck: (f+a)(g+b) = fg + a g + f b + a b; Ecke ab = O(h²) */
{
  const [f, g, fp, gp] = [3, 2, 0.7, -1.3];
  for (const h of [1e-1, 1e-2, 1e-3]) {
    const zuwachs = (f + fp * h) * (g + gp * h) - f * g;
    near(zuwachs - (fp * h * g + f * gp * h), fp * gp * h * h, 1e-12);
  }
}

/* norm-kegel: ‖(3,4)‖ = 5, Gradient (0,6; 0,8), Länge 1, Mantellinie Steigung 1 */
{
  const h = (a, b) => Math.hypot(a, b);
  near(h(3, 4), 5);
  const g = [d1((t) => h(t, 4), 3, 1e-6), d1((t) => h(3, t), 4, 1e-6)];
  near(g[0], 0.6, 1e-8);
  near(g[1], 0.8, 1e-8);
  near(Math.hypot(...g), 1, 1e-8);
  near(d1((r) => h(0.6 * r, 0.8 * r), 5, 1e-6), 1, 1e-8); // Steigung der Mantellinie
  // Mantellinie im Bild durch (3, 4): Richtung (0,6; 0,8), r = 5 liegt auf ihr
  const s = src("norm-kegel");
  assert.match(s, /\[0\.6 \* 7\.4 \* t, 0\.8 \* 7\.4 \* t\]/);
  assert.match(s, /proj\(3 \+ 0\.6 \* 2\.2, 4 \+ 0\.8 \* 2\.2, 5 \+ 2\.2\)/); // Pfeil auf der Mantellinie
  // im Nullpunkt: einseitige Steigungen ±1 längs jeder Geraden
  near(h(1e-6, 0) / 1e-6, 1);
  near(h(-1e-6, 0) / -1e-6, -1);
}

/* hesse-faelle: Eigenwerte und Krümmung der Schnitte (Farbe = Vorzeichen) */
{
  const { FAELLE } = await mod("hesse-faelle");
  assert.deepEqual(FAELLE.map((c) => [c.l1, c.l2, c.name]), [
    [2, 2, "Minimum"],
    [-2, -2, "Maximum"],
    [-2, 2, "Sattel"],
  ]);
  for (const { l1, l2, name } of FAELLE) {
    const f = (a, b) => 0.5 * (l1 * a * a + l2 * b * b);
    near(d2((t) => f(t, 0), 0), l1, 1e-4);
    near(d2((t) => f(0, t), 0), l2, 1e-4);
    const vals = [[0.1, 0], [0, 0.1], [-0.1, 0], [0, -0.1]].map(([a, b]) => f(a, b) - f(0, 0));
    if (name === "Minimum") assert.ok(vals.every((v) => v > 0));
    if (name === "Maximum") assert.ok(vals.every((v) => v < 0));
    if (name === "Sattel") assert.ok(vals.some((v) => v > 0) && vals.some((v) => v < 0));
  }
  assert.match(src("hesse-faelle"), /const col = \(l\) => \(l > 0 \? C\.gruen : C\.rot\)/);
}

/* semidefinit-faelle: f'(0) = f''(0) = 0 und die drei Ausgänge */
{
  const { FUNKTIONEN } = await mod("semidefinit-faelle");
  assert.deepEqual(FUNKTIONEN.map((c) => c.name), ["Minimum", "Maximum", "weder noch"]);
  for (const { f, name } of FUNKTIONEN) {
    near(d1(f, 0, 1e-3), 0, 1e-5);
    near(d2(f, 0, 1e-3), 0, 1e-5);
    const [l, r] = [f(-0.3), f(0.3)];
    if (name === "Minimum") assert.ok(l > 0 && r > 0);
    if (name === "Maximum") assert.ok(l < 0 && r < 0);
    if (name === "weder noch") assert.ok(l < 0 && r > 0);
  }
}

/* taylor-konvergenzradius: Fehlerzahlen aus dem Text und Verhalten innen/außen */
{
  const { taylor, ORDNUNGEN } = await mod("taylor-konvergenzradius");
  assert.deepEqual(ORDNUNGEN, [2, 4, 8]);
  const f = (x) => 1 / (1 + x * x);
  // Anschmiegen: T_k hat in 0 dieselben Ableitungen (Probe: Werte nahe 0)
  for (const k of [2, 4, 8, 16]) near(taylor(k, 1e-3), f(1e-3), 1e-11);
  const err = (k, x) => Math.abs(taylor(k, x) - f(x));
  // Textwerte auf zwei Stellen (0,0125 exakt → „1,3·10⁻²“, kaufmännisch gerundet)
  [5.0e-2, 1.3e-2, 7.8e-4, 3.1e-6].forEach((v, i) => {
    const e = err([2, 4, 8, 16][i], 0.5);
    assert.ok(Math.abs(e - v) <= 0.05 * 10 ** Math.floor(Math.log10(v)) + 1e-15, `${e} vs ${v}`);
  });
  assert.deepEqual([2, 4, 8].map((k) => Number(err(k, 1.5).toFixed(1))), [1.6, 3.5, 17.7]);
  assert.equal(Math.round(err(16, 1.5)), 455);
  // Bildunterschrift: innen fällt der Fehler mit der Ordnung, außen wächst er
  for (const x of [0.2, 0.5, 0.9, -0.7]) assert.ok(err(2, x) > err(4, x) && err(4, x) > err(8, x));
  for (const x of [1.05, 1.5, 2, -1.3]) assert.ok(err(2, x) < err(4, x) && err(4, x) < err(8, x));
}

/* newton-parabel: f = x³/3 − x, T2 in 2, Scheitel 1,25, dann 1,025; x* = 1 */
{
  const { f, d1: fp, d2: fpp, T2, scheitel } = await mod("newton-parabel");
  near(f(2), 2 / 3);
  near(fp(2), 3);
  near(fpp(2), 4);
  near(fp(1), 0);
  assert.ok(fpp(1) > 0);
  near(scheitel(2), 1.25);
  near(scheitel(1.25), 1.025);
  assert.equal(Number(scheitel(1.025).toFixed(4)), 1.0003);
  // T2 schmiegt sich an: Wert, Steigung, Krümmung in 2 wie f
  const t = T2(2);
  near(t(2), f(2));
  near(d1(t, 2), fp(2), 1e-6);
  near(d2(t, 2), fpp(2), 1e-4);
  near(d1(t, 1.25), 0, 1e-9); // Scheitel
}

/* erzeugte SVGs vorhanden, ohne ids und mit Alternativtext */
for (const n of [
  "ableitungsformate",
  "partielle-ableitungen",
  "gradientenkette",
  "produktregel-rechteck",
  "norm-kegel",
  "hesse-faelle",
  "semidefinit-faelle",
  "taylor-konvergenzradius",
  "newton-parabel",
]) {
  const svg = readFileSync(join(dir, `${n}.svg`), "utf8");
  assert.ok(svg.startsWith("<svg"), `${n}.svg`);
  assert.ok(!/\sid="/.test(svg), `${n}.svg enthält ids`);
  assert.match(svg, /aria-label="[^"]{20,}"/);
}
console.log("FIG/e: ok");
