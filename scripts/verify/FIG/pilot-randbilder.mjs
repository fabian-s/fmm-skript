#!/usr/bin/env node
/**
 * FIG — Pilot der statischen Abbildungen (2026-12-16): Behauptungen in Bild und
 * Bildunterschrift.
 *   10-differentialrechnung/figures/kubisch-hoehenlinien
 *   11-konvexitaet/figures/sehne, konvexkombination
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const fig = (kap, name) => readFileSync(join(repo, "src/chapters", kap, "figures", name), "utf8");
const near = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);

/* kubisch: f = x1³/3 − x1 + x2², kritische Punkte, Hesse, Probeschritte */
const f = (a, b) => a ** 3 / 3 - a + b * b;
const grad = (a, b) => [a * a - 1, 2 * b];
for (const p of [[1, 0], [-1, 0]]) assert.deepEqual(grad(...p).map((v) => v + 0), [0, 0]);
near(f(1, 0), -2 / 3);
near(f(-1, 0), 2 / 3); // Niveau der getönten Menge
// Text: f(−0,8; 0) − f(−1; 0) = −0,0373 und f(−1; 0,2) − f(−1; 0) = +0,0400
near(f(-0.8, 0) - f(-1, 0), -0.0373, 5e-5);
near(f(-1, 0.2) - f(-1, 0), 0.04, 1e-12);
// Bildunterschrift: der x1-Schritt endet IN {f < f(−1,0)}, der x2-Schritt außerhalb
assert.ok(f(-0.8, 0) < f(-1, 0));
assert.ok(f(-1, 0.2) > f(-1, 0));
// die getönte Menge ist am Sattel eingeschnürt: entlang x1 beidseitig drin, entlang x2 beidseitig draußen
for (const s of [-1, 1]) {
  assert.ok(f(-1 + 0.1 * s, 0) < f(-1, 0));
  assert.ok(f(-1, 0.1 * s) > f(-1, 0));
}
// 3D-Fassung (kubisch-flaeche): Bildunterschrift „auf dem Schnitt x2 = 0 ist der
// Sattel ein Hochpunkt, auf dem Schnitt x1 = −1 ein Tiefpunkt"
const g1 = (t) => f(t, 0);
const g2 = (t) => f(-1, t);
const d2 = (g, t, h = 1e-4) => (g(t + h) - 2 * g(t) + g(t - h)) / (h * h);
assert.ok(d2(g1, -1) < 0 && Math.abs(d2(g1, -1) + 2) < 1e-4, "x2=0: Hochpunkt, g'' = −2");
assert.ok(d2(g2, 0) > 0 && Math.abs(d2(g2, 0) - 2) < 1e-4, "x1=−1: Tiefpunkt, g'' = 2");
assert.ok(d2(g1, 1) > 0, "Minimum (1,0) auf dem roten Schnitt ein Tiefpunkt");
const flaeche = fig("10-differentialrechnung", "kubisch-flaeche.fig.mjs");
assert.match(flaeche, /\[-1, -0\.8 \+ 1\.6 \* t\]/); // grüner Schnitt x1 = −1
assert.match(flaeche, /\[-1\.55 \+ 3\.1 \* t, 0\]/); // roter Schnitt x2 = 0

/* sehne: f konvex, Sehnenpunkt über dem Graphen */
const g = (t) => 0.28 * (t - 1.2) ** 2 + 0.5;
const [x, y, lam] = [0.35, 2.95, 0.35];
const z = lam * x + (1 - lam) * y;
assert.ok(g(z) < lam * g(x) + (1 - lam) * g(y), "Sehne liegt über dem Graphen");
assert.match(fig("11-konvexitaet", "sehne.fig.mjs"), /const lam = 0\.35;/);

/* konvexkombination: der markierte Punkt liegt auf der Strecke */
const X = [0.7, 2.25];
const Y = [3.1, 0.75];
const Z = [lam * X[0] + (1 - lam) * Y[0], lam * X[1] + (1 - lam) * Y[1]];
const t = (Z[0] - Y[0]) / (X[0] - Y[0]);
near(t, lam);
near((Z[1] - Y[1]) / (X[1] - Y[1]), lam);

/* erzeugte SVGs vorhanden, ohne ids und mit Alternativtext */
for (const [kap, n] of [
  ["10-differentialrechnung", "kubisch-hoehenlinien"],
  ["10-differentialrechnung", "kubisch-flaeche"],
  ["11-konvexitaet", "sehne"],
  ["11-konvexitaet", "konvexkombination"],
]) {
  const svg = fig(kap, `${n}.svg`);
  assert.ok(svg.startsWith("<svg"), `${n}.svg`);
  assert.ok(!/\sid="/.test(svg), `${n}.svg enthält ids`);
  assert.match(svg, /aria-label="[^"]{20,}"/);
}
console.log("FIG/pilot-randbilder: ok");
