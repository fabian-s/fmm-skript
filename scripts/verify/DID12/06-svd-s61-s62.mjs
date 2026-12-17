#!/usr/bin/env node
/**
 * DID12 — Kapitel 6, Abschnitte 6.1 und 6.2 (S61.mdx, S62.mdx): Zahlen und
 * Aussagen, die der Didaktik-Durchgang 2026-12-15 neu geschrieben hat.
 *
 * Rechenweg: Eigenwerte symmetrischer 2×2-Matrizen über Spur und Determinante,
 * Eigenvektoren aus der ersten Zeile von (S − λI)v = 0; nichts davon stammt
 * aus den Widgets. Sollwerte sind die im Text gedruckten Zahlen.
 */
import assert from "node:assert/strict";

const nah = (a, b, eps, was) =>
  assert.ok(Math.abs(a - b) <= eps, `${was}: ${a} weicht von ${b} ab (> ${eps})`);
const dot = (x, y) => x.reduce((s, xi, i) => s + xi * y[i], 0);
const mul = (A, x) => A.map((r) => dot(r, x));
const T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const gram = (A) => T(A).map((ci) => T(A).map((cj) => dot(ci, cj)));
/** Eigenpaare einer symmetrischen 2×2-Matrix, absteigend; v normiert. */
function eig2(S) {
  const [[a, b], [, d]] = S;
  const w = Math.sqrt((a + d) ** 2 - 4 * (a * d - b * b));
  return [(a + d + w) / 2, (a + d - w) / 2].map((lam) => {
    const v = Math.abs(b) > 1e-14 ? [b, lam - a] : a >= d === (lam === Math.max(a, d)) ? [1, 0] : [0, 1];
    const n = Math.hypot(...v);
    return { lam, v: v.map((x) => x / n) };
  });
}

/* --- Beispielmatrix A = (1 2; 2 1; 1 0): Normierung von v1 (S62, Beispiel Singulärvektoren) */
const A = [[1, 2], [2, 1], [1, 0]];
const S = gram(A);
assert.deepEqual(S, [[6, 4], [4, 5]]);
const [e1, e2] = eig2(S);
nah(e1.lam, 9.531, 5e-4, "λ1");
nah(e2.lam, 1.469, 5e-4, "λ2");
const verh = (e1.lam - 6) / 4;
nah(verh, 0.883, 5e-4, "v21/v11");
nah(Math.hypot(1, 0.883), 1.334, 5e-4, "Länge von (1; 0,883)");
nah(1 / Math.hypot(1, verh), 0.75, 5e-4, "|v11|");
nah(verh / Math.hypot(1, verh), 0.662, 5e-4, "|v21|");

/* --- Vorzeichen: R (LAPACK, mit Rscript nachgerechnet 2026-12-15) gibt
 *     u[,2] = (0,691; −0,474; −0,546), v[,2] = (−0,662; 0,750); der Text wählt
 *     v2 = (0,662; −0,750). Beide Spalten müssen sich ZUGLEICH umdrehen. */
const v1 = e1.v.map((x) => -Math.abs(x));
const v2 = [Math.abs(e2.v[0]), -Math.abs(e2.v[1])];
nah(dot(v1, v2), 0, 1e-12, "v1 ⟂ v2");
const s1 = Math.sqrt(e1.lam), s2 = Math.sqrt(e2.lam);
const u1 = mul(A, v1).map((x) => x / s1);
const u2 = mul(A, v2).map((x) => x / s2);
[-0.672, -0.7, -0.243].forEach((soll, i) => nah(u1[i], soll, 5e-4, `u1[${i}] wie R, Spalte 1`));
[0.691, -0.474, -0.546].forEach((soll, i) => nah(-u2[i], soll, 5e-4, `−u2[${i}] wie R, Spalte 2`));
[-0.662, 0.75].forEach((soll, i) => nah(-v2[i], soll, 5e-4, `−v2[${i}] wie R, Spalte 2`));

/* --- dritte Spalte von U: svd(A, nu = 3)$u[,3] = (0,267; −0,535; 0,802) = (1; −2; 3)/√14 */
const u3 = [1, -2, 3].map((x) => x / Math.sqrt(14));
[0.267, -0.535, 0.802].forEach((soll, i) => nah(u3[i], soll, 5e-4, `u3[${i}]`));
assert.deepEqual(mul(T(A), [1, -2, 3]), [0, 0]);
nah(dot(u3, u1), 0, 1e-12, "u3 ⟂ u1");
nah(dot(u3, u2), 0, 1e-12, "u3 ⟂ u2");

/* --- Gewichtetes Mittel (eq-gewichtetes-mittel-der-eigenwerte): ‖Ax‖² = λ1 c1² + λ2 c2² */
for (let k = 0; k < 360; k += 7) {
  const t = (k * Math.PI) / 180;
  const x = [Math.cos(t), Math.sin(t)];
  const c = [dot(x, v1), dot(x, v2)];
  nah(c[0] ** 2 + c[1] ** 2, 1, 1e-12, "Σ c_i² = 1");
  const links = dot(mul(A, x), mul(A, x));
  nah(links, e1.lam * c[0] ** 2 + e2.lam * c[1] ** 2, 1e-10, `gewichtetes Mittel bei ${k}°`);
  assert.ok(links <= e1.lam + 1e-12 && links >= e2.lam - 1e-12, "Mittel liegt zwischen λ2 und λ1");
}

/* --- Rückbezug auf Beispiel 6.1: A = (2 1; 0 1), x* ist Eigenvektor von AᵀA, Bilder senkrecht */
const B = [[2, 1], [0, 1]];
const SB = gram(B);
assert.deepEqual(SB, [[4, 2], [2, 2]]);
const [b1, b2] = eig2(SB);
nah(b1.lam, 3 + Math.sqrt(5), 1e-12, "λ1 = 3 + √5");
nah(Math.sqrt(b1.lam), 2.288, 5e-4, "σ1");
nah(Math.sqrt(b2.lam), 0.874, 5e-4, "σ2");
nah(Math.abs(b1.v[0]), 0.851, 5e-4, "x*_1");
nah(Math.abs(b1.v[1]), 0.526, 5e-4, "x*_2");
nah((Math.atan2(Math.abs(b1.v[1]), Math.abs(b1.v[0])) * 180) / Math.PI, 31.7, 0.05, "Winkel von x*");
nah(dot(mul(B, b1.v), mul(B, b2.v)), 0, 1e-12, "(Av1)ᵀ(Av2) = 0");

/* --- Breite Matrix A = (1 1): AᵀA = (1 1; 1 1), Eigenwerte 2 und 0, ein Singulärwert √2 */
const [w1, w2] = eig2(gram([[1, 1]]));
nah(w1.lam, 2, 1e-12, "breit: λ1");
nah(w2.lam, 0, 1e-12, "breit: λ2");
nah(Math.sqrt(w1.lam), Math.hypot(1, 1), 1e-12, "breit: σ1 = √2 = ‖(1,1)‖");

/* --- Zahlfrage S62: A = (1 1; 0 1; 1 0), σ1 = √3 ≈ 1,732, σ2 = 1 */
const Q = [[1, 1], [0, 1], [1, 0]];
assert.deepEqual(gram(Q), [[2, 1], [1, 2]]);
const [q1, q2] = eig2(gram(Q));
nah(q1.lam, 3, 1e-12, "Quiz: λ1");
nah(q2.lam, 1, 1e-12, "Quiz: λ2");
nah(Math.sqrt(q1.lam), 1.732, 5e-4, "Quiz: σ1");
// charakteristisches Polynom λ² − 4λ + 3 an beiden Nullstellen
for (const l of [q1.lam, q2.lam]) nah(l * l - 4 * l + 3, 0, 1e-12, "Quiz: Polynom");

console.log("DID12 06-svd S61/S62: alle Prüfungen bestanden.");
