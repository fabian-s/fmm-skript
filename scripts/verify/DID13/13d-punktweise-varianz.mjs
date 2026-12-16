#!/usr/bin/env node
// Didaktik-Durchgang 2026-12-15, Scherbe 13d (S138): Nachweis der punktweisen
// Varianzzahlen in @bemerkung:was-die-varianzformel-erzaehlt und in der
// Selbsttestfrage dazu (Bericht: reviews/didaktik-2026-12-15/13d.md).
//
// Simulation wie im Widget S138BiasVarianz (Entwurfsstellen bitgleich, Muster:
// scripts/verify/REV29/13-funktionsapproximation-S138BiasVarianz.mjs), aber die
// Varianz wird hier analytisch aus Var[f^(x)] = sigma^2 phi(x)^T (B^T B)^{-1} phi(x)
// gerechnet, nicht simuliert.
//
// Aufruf: node scripts/verify/DID13/13d-punktweise-varianz.mjs
import assert from "node:assert/strict";

const nahe = (a, b, eps, was) => assert.ok(Math.abs(a - b) <= eps, `${was}: ${a} != ${b} (eps ${eps})`);

function mulberry32(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const A0 = 0;
const B_END = 2 * Math.PI;
const N = 100;
const SIGMA = 0.3;
const Q = 3;
const rngX = mulberry32(20250813);
const xs = Array.from({ length: N }, () => A0 + (B_END - A0) * rngX()).sort((p, q) => p - q);

function knotenVektor(K) {
  const m = K - Q - 1;
  const t = [];
  for (let i = 0; i <= Q; i++) t.push(A0);
  for (let i = 1; i <= m; i++) t.push(A0 + (i * (B_END - A0)) / (m + 1));
  for (let i = 0; i <= Q; i++) t.push(B_END);
  return t;
}
function Brek(t, k, q, x) {
  if (q === 0) return t[k] <= x && x < t[k + 1] ? 1 : 0;
  const d1 = t[k + q] - t[k];
  const d2 = t[k + q + 1] - t[k + 1];
  return (
    (d1 > 0 ? ((x - t[k]) / d1) * Brek(t, k, q - 1, x) : 0) +
    (d2 > 0 ? ((t[k + q + 1] - x) / d2) * Brek(t, k + 1, q - 1, x) : 0)
  );
}
function basis(t, K, x) {
  const y = x >= t[t.length - 1] ? t[t.length - 1] - 1e-12 : x;
  return Array.from({ length: K }, (_, k) => Brek(t, k, Q, y));
}
function inverse(G) {
  const n = G.length;
  const A = G.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    const d = A[c][c];
    for (let j = 0; j < 2 * n; j++) A[c][j] /= d;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const m = A[r][c];
      if (m) for (let j = 0; j < 2 * n; j++) A[r][j] -= m * A[c][j];
    }
  }
  return A.map((r) => r.slice(n));
}

const K = 40;
const t = knotenVektor(K);
const B = xs.map((x) => basis(t, K, x));
const G = Array.from({ length: K }, (_, a) => Array.from({ length: K }, (_, b) => B.reduce((s, r) => s + r[a] * r[b], 0)));
const Gi = inverse(G);
const varianz = (x) => {
  const p = basis(t, K, x);
  let s = 0;
  for (let a = 0; a < K; a++) {
    let u = 0;
    for (let b = 0; b < K; b++) u += Gi[a][b] * p[b];
    s += p[a] * u;
  }
  return SIGMA * SIGMA * s;
};

// An den Entwurfsstellen gemittelt: exakt sigma^2 K / n = 0,036.
const anStellen = xs.reduce((s, x) => s + varianz(x), 0) / N;
nahe(anStellen, (SIGMA * SIGMA * K) / N, 1e-8, "gemittelte Varianz an den Entwurfsstellen");
nahe(anStellen, 0.036, 1e-8, "0,036");

// Am rechten Rand x = 2 pi: 135,7, also mehr als das 3000-Fache von 0,036.
const rand = varianz(B_END);
nahe(rand, 135.7, 0.05, "Varianz am rechten Rand");
assert.ok(rand / anStellen > 3000);
// Die letzte Entwurfsstelle liegt sichtbar vor dem Rand: dort fehlen Daten.
assert.ok(xs[N - 1] < B_END - 0.03, `letzte Stelle ${xs[N - 1]}`);

// Über [0, 2 pi] gemittelt (feines Gitter, Mittelpunktregel; das Integralmittel):
// 3,91 (Selbsttestfrage). Grobe Gitter mit beiden Randpunkten liegen höher,
// weil der Randwert 135,7 dann stark zählt.
const M = 8000;
let s = 0;
for (let i = 0; i < M; i++) s += varianz((B_END * (i + 0.5)) / M);
const gitter = s / M;
nahe(gitter, 3.91, 0.005, "mittlere Varianz über [0, 2 pi]");

console.log(
  `13d-punktweise-varianz: Entwurfsstellen ${anStellen.toFixed(4)}, Rand ${rand.toFixed(2)}, Gitter ${gitter.toFixed(3)} bestätigt.`,
);
