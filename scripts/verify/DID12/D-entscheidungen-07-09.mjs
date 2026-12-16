// Didaktik-Durchgang 2026-12-15, Phase D: Entscheidungen des Dozenten vom 16.12.
// (ZUSAMMENFASSUNG §6) in den Kapiteln 07–09. Prüft die Zahlen und die Stellen im Text.
//   Nr. 3 a:  Tensorprodukt über eine bilineare Abbildung in Z, V ⊗ W = Spann der Bilder (S94)
//   Nr. 6 a:  S81 ohne „direkte Eigenwertverfahren" und ohne Schwelle n > 1000
//   Nr. 9 a:  S76, QR- und SVD-Fehler „beide unter κ₂(A)·ε ≈ 10⁻⁹"
//   Nr. 10 a: S76-Selbsttest, MASS::ginv schneidet unter √ε·σ₁ ≈ 1,5·10⁻⁸ ab
//   Nr. 19 b, 20 a: Erkennungsfragen S71 und Widget-Frage ρ > 1 in S83 gestrichen
//   Nr. 34:   S95, stationäre Kovarianz Σ = AΣAᵀ + Q statt Lyapunov-Satz
//   Nr. 41 a: Kap. 7 einheitlich O(mn²); Nr. 42: Übungsverweis weg, Tikhonov mit Verweis
//   Nr. 50 a: S83, Vierer-Auswahlen mit O(1) und O(1/εᵏ) stehen (wie in 5f4ff9f)
//   Längenbremse: Mittelwert-Beispiel S71 und R-Beispiel S76 in Vertiefungen
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const lies = (rel) => readFileSync(join(root, rel), "utf8");
const steht = (text, teil, was) => assert.ok(text.includes(teil), `${was}: „${teil}" fehlt`);
const fehlt = (text, teil, was) => assert.ok(!text.includes(teil), `${was}: „${teil}" steht noch da`);
const nah = (ist, soll, tolRel, was) =>
  assert.ok(Math.abs(ist - soll) <= tolRel * Math.abs(soll), `${was}: ${ist} ≉ ${soll}`);
// steht `teil` innerhalb eines ::::vertiefung-Blocks?
function inVertiefung(text, teil) {
  let fence = null;
  for (const line of text.split("\n")) {
    if (fence === null) {
      const m = line.match(/^(:{3,})vertiefung\[/);
      if (m) fence = m[1];
    } else if (line.trim() === fence) fence = null;
    if (line.includes(teil)) return fence !== null;
  }
  throw new Error(`„${teil}" nicht gefunden`);
}

const EPS = 2 ** -52;

// --- Nr. 34: stationäre Kovarianz eines VAR(1) über den vec-Trick ------------
// x_t = A x_{t-1} + e_t, Cov(e_t) = Q  ⇒  Σ = AΣAᵀ + Q  ⇔  (I − A⊗A) vec Σ = vec Q
const A = [[0.5, 0.2], [-0.1, 0.3]];
const Q = [[1, 0.4], [0.4, 2]];
const kron = (X, Y) => {
  const out = [];
  for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) {
    const row = [];
    for (let j = 0; j < 2; j++) for (let l = 0; l < 2; l++) row.push(X[i][j] * Y[k][l]);
    out.push(row);
  }
  return out;
};
const vec = (X) => [X[0][0], X[1][0], X[0][1], X[1][1]]; // spaltenweise
function loese(M, b) { // Gauß mit Pivotsuche, 4×4
  const n = b.length, a = M.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
    [a[c], a[p]] = [a[p], a[c]];
    for (let r = c + 1; r < n; r++) {
      const f = a[r][c] / a[c][c];
      for (let k = c; k <= n; k++) a[r][k] -= f * a[c][k];
    }
  }
  const x = Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = a[r][n];
    for (let k = r + 1; k < n; k++) s -= a[r][k] * x[k];
    x[r] = s / a[r][r];
  }
  return x;
}
const AkA = kron(A, A);
const M = AkA.map((r, i) => r.map((v, j) => (i === j ? 1 : 0) - v));
const s = loese(M, vec(Q));
const Sigma = [[s[0], s[2]], [s[1], s[3]]];
const mul = (X, Y) => X.map((r) => Y[0].map((_, j) => r.reduce((t, v, k) => t + v * Y[k][j], 0)));
const At = [[A[0][0], A[1][0]], [A[0][1], A[1][1]]];
const rechts = mul(mul(A, Sigma), At);
for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
  nah(rechts[i][j] + Q[i][j], Sigma[i][j], 1e-12, `Σ = AΣAᵀ + Q (${i},${j})`);
nah(Sigma[0][1], Sigma[1][0], 1e-12, "Σ symmetrisch");
// Simulation der Rekursion Σ_k = AΣ_{k-1}Aᵀ + Q konvergiert gegen dasselbe Σ
let S = [[0, 0], [0, 0]];
for (let k = 0; k < 200; k++) {
  const T = mul(mul(A, S), At);
  S = [[T[0][0] + Q[0][0], T[0][1] + Q[0][1]], [T[1][0] + Q[1][0], T[1][1] + Q[1][1]]];
}
for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) nah(S[i][j], Sigma[i][j], 1e-10, "Fixpunkt");
const s95 = lies("src/chapters/09-tensoren/S95.mdx");
steht(s95, "stationäre Kovarianz $\\bSigma = \\bA\\bSigma\\bA^\\top + \\bQ$", "S95");
steht(s95, "$(\\bI - \\bA \\kron \\bA)\\vec(\\bSigma) = \\vec(\\bQ)$", "S95");
fehlt(s95, "Lyapunov", "S95");

// --- Nr. 3 a: Definition Tensorprodukt ----------------------------------------
const s94 = lies("src/chapters/09-tensoren/S94.mdx");
steht(s94, "\\otimes\\colon V \\times W \\to Z,", "S94-Definition");
steht(s94, "eine bilineare Abbildung in einen Vektorraum $Z$.", "S94-Definition");
steht(s94, "ist der Spann ihrer Bilder", "S94-Definition");
fehlt(s94, "\\otimes\\colon V \\times W \\to V \\otimes W", "S94-Definition");
fehlt(s94, "\\to Z$ in einen Vektorraum $Z$ faktorisiert", "S94-Vertiefung (Z ist jetzt U)");

// --- Nr. 6 a, 20 a, 50 a: Kap. 8 ------------------------------------------------
const s81 = lies("src/chapters/08-la-misc/S81.mdx");
fehlt(s81, "direkte Eigenwertverfahren", "S81");
fehlt(s81, "n > 1000", "S81");
steht(s81, "Auch die Standardverfahren für alle Eigenwerte iterieren", "S81");
const s83 = lies("src/chapters/08-la-misc/S83.mdx");
fehlt(s83, "Rate $\\rho>1$", "S83 Widget-Frage");
steht(s83, "Mit $\\bC = \\gamma\\bI_n$ kostet ein Iterationsschritt $O(1)$ Operationen.", "S83 Vierer-Auswahl Aufwand");
steht(s83, "$k = O(1/\\eps^k)$ Schritte.", "S83 Vierer-Auswahl Schrittzahl");
for (const teil of ["$O(1)$ Operationen", "$O(n)$ Operationen", "$O(n^2)$ Operationen", "$O(n^3)$ Operationen",
  "$k = O(1)$ Schritte", "$k = O(\\log(1/\\eps))$ Schritte", "$k = O(1/\\eps)$ Schritte", "$k = O(1/\\eps^k)$ Schritte"])
  steht(s83, teil, "S83 Vierer-Auswahl");

// --- Kap. 7 --------------------------------------------------------------------
// Nr. 9 a: gemessene Fehler (Buch: 1,19e-11 / 1,55e-10; R 4.x hier: 1,48e-10 / 7,04e-10)
const kappa = 6592188;
const schranke = kappa * EPS; // 1,46e-9 ≈ 10⁻⁹
nah(schranke, 1.46e-9, 0.01, "κ₂(A)·ε");
for (const fehler of [1.19e-11, 1.55e-10, 1.48e-10, 7.04e-10]) assert.ok(fehler < schranke, `${fehler} ≥ κε`);
assert.ok(-Math.log10(schranke) > 8.8, "mindestens neun korrekte Stellen");
// Normalengleichungen: κ²ε ≈ 10⁻² (Buch 8,77e-3, hier 5,96e-3)
nah(kappa ** 2 * EPS, 9.6e-3, 0.02, "κ²ε");
const s76 = lies("src/chapters/07-kq/S76.mdx");
steht(s76, "von QR und SVD liegen beide unter", "S76 (9 a)");
fehlt(s76, "liefern Fehler von rund $10^{-11}$", "S76 (9 a)");
assert.ok(inVertiefung(s76, ":::beispiel[(Ein KQ-Problem, drei Verfahren)]"), "R-Beispiel in Vertiefung");
// Nr. 10 a: MASS::ginv, tol = sqrt(.Machine$double.eps) relativ zu σ₁
const tol = Math.sqrt(EPS);
nah(tol, 1.5e-8, 0.01, "√ε");
assert.ok(1e-10 < tol * 1, "σ₂ = 10⁻¹⁰ liegt unter der ginv-Schwelle");
steht(s76, "`MASS::ginv`", "S76 (10 a)");
steht(s76, "$\\sqrt{\\eps_{\\text{mach}}}\\,\\sigma_1 \\approx 1{,}5 \\cdot 10^{-8}$", "S76 (10 a)");
// Nr. 41 a: O(mn²) für m ≫ n; die SVD (R-SVD, Golub/Van Loan: 4mn² + 22n³) bleibt
// für m/n → ∞ ein konstantes Vielfaches von mn²
for (const r of [10, 100, 1e4]) assert.ok((4 * r + 22) / r < 6.3, "SVD = O(mn²) für m ≫ n");
fehlt(s76, "O(mn^2 + n^3)", "S76 (41 a)");
fehlt(s76, "O(\\min(m^2n", "S76 (41 a)");
fehlt(lies("src/chapters/07-kq/widgets/S76Compare.tsx"), "O(mn^2 + n^3)", "S76Compare (41 a)");
// Nr. 42
steht(s76, "(Ridge-Regression, @beispiel:kkt-stationaritaet-fuer-ridge)", "S76 (42)");
steht(lies("src/chapters/12-optim/S125.mdx"), ":::beispiel[#kkt-stationaritaet-fuer-ridge", "Ziel des Verweises");
fehlt(lies("src/chapters/07-kq/S75.mdx"), "mehr dazu in der Übung", "S75 (42)");
// Nr. 19 b und Mittelwert-Beispiel
const s71 = lies("src/chapters/07-kq/S71.mdx");
fehlt(s71, "$\\bA \\bA\\pinv \\bb = \\proj_{\\col(\\bA)} \\bb$", "S71 (19 b)");
fehlt(s71, "$\\bb = \\proj_{V} \\bb + \\proj_{V^\\perp} \\bb$", "S71 (19 b)");
assert.ok(inVertiefung(s71, ":::beispiel[#mittelwert-als-kq-loesung"), "Mittelwert-Beispiel in Vertiefung");
const g = (x) => (x - 1) ** 2 + (x - 2) ** 2 + (x - 6) ** 2;
assert.equal(g(3), 14);
assert.equal(g(2), 17);
assert.equal(9 / 3, 3); // Normalengleichung 3x = 9

// --- Nr. 36 a / 37 b: Schreibweisen in Kap. 07–09 -------------------------------
for (const rel of ["07-kq/S71.mdx", "07-kq/S76.mdx", "08-la-misc/S84.mdx", "09-tensoren/S94.mdx"]) {
  const t = lies(`src/chapters/${rel}`);
  fehlt(t.replace(/\{#chebyshev-[a-z-]+\}/g, ""), "Chebyshev", rel);
  fehlt(t, "verallgemeinerte", rel);
}

console.log("D-entscheidungen-07-09: alle Prüfungen bestanden");
