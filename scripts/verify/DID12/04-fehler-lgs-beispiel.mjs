// Didaktik-Durchgang 2026-12-15, Kapitel 4: Nachweis der neuen Zahlen in
// src/chapters/04-fehler/S41.mdx (relativer Fehler Zimmer / München–Hamburg)
// und S42.mdx (Beispiel „Kleine Störung, große Wirkung" vor dem Satz zur
// Kondition der Lösung eines LGS).
import assert from "node:assert/strict";

const close = (actual, expected, tolerance) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} ≉ ${expected}`);

// --- S41: 1 m Fehler auf 5 m bzw. rund 600 km -------------------------------
close(1 / 5, 0.2, 1e-12); // 20 %
const relFern = 1 / 600_000;
assert.ok(100 * relFern < 0.0002, "unter 0,0002 %");
assert.ok(100 * relFern > 0.0001, "die Schranke 0,0002 % ist nicht grob daneben");

// --- S42: A = (1 1; 1 1,05), x = (2; 2,05), gestört x~ = (2; 2,10) ---------
const A = [[1, 1], [1, 1.05]];
const mul = (M, v) => [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]];
const norm = (v) => Math.hypot(v[0], v[1]);
const det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
close(det, 0.05, 1e-12);
const Ainv = [[A[1][1] / det, -A[0][1] / det], [-A[1][0] / det, A[0][0] / det]];

// Lösungen: y = (1; 1) und y~ = (0; 2), per Einsetzen geprüft.
const x = [2, 2.05], xt = [2, 2.1];
const y = mul(Ainv, x), yt = mul(Ainv, xt);
close(y[0], 1, 1e-9); close(y[1], 1, 1e-9);
close(yt[0], 0, 1e-9); close(yt[1], 2, 1e-9);
const probe = mul(A, [0, 2]);
close(probe[0], 2, 1e-12); close(probe[1], 2.1, 1e-12);

// Relative Fehler: Input rund 1,7 %, Output 100 %, Verstärkung rund 57.
const relIn = norm([xt[0] - x[0], xt[1] - x[1]]) / norm(x);
const relOut = norm([yt[0] - y[0], yt[1] - y[1]]) / norm(y);
close(100 * relIn, 1.7, 0.05);
close(relOut, 1, 1e-9);
const faktor = relOut / relIn;
close(faktor, 57, 0.5);

// kappa_2(A) über die Eigenwerte der symmetrischen Matrix: rund 82, und der
// beobachtete Faktor liegt darunter (Satz: kappa_rel <= kappa(A)).
const tr = A[0][0] + A[1][1];
const wurzel = Math.sqrt(tr * tr - 4 * det);
const kappa2 = (tr + wurzel) / (tr - wurzel);
close(kappa2, 82.0, 0.1);
assert.ok(faktor < kappa2);
// kappa_rel(f, x) an der Stelle x = (2; 2,05) schöpft die Schranke fast aus.
const kappaRel = (2 / (tr - wurzel)) * norm(x) / norm(y);
close(kappaRel, 82.0, 0.1);
assert.ok(faktor < kappaRel);

console.log("DID12 Kapitel 4: Zahlen zu relativem Fehler und LGS-Beispiel geprüft.");
