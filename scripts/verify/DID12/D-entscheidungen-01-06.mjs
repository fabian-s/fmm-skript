// Didaktik-Durchgang 2026-12-15, Phase D: Entscheidungen des Dozenten vom 16.12.
// (ZUSAMMENFASSUNG §6) in den Kapiteln 01–06. Prüft die neuen Zahlen und die
// Stellen im Text.
//   Nr. 1 c:  Matrixmultiplikation zurück auf ω < 2,3714 (S11-Tabelle und Satz, S51).
//             Nachtrag 18.12.: Die Tabelle bleibt bei 2,3714; die unbegutachteten
//             2,25-Preprints (Herbst 2026) stehen als Hinweis darunter bzw. in S51.
//   Nr. 13 a: „rund n³ statt n³/3 … wenn wir die Nullen in den e_j ausnutzen" (S52)
//   Nr. 16 a: SGD-Beispiel S43 in einer Vertiefung, Label unverändert
//   Nr. 47 a: Kehrwert-Beispiel S42 mit x = 0,01 und Messfehler ±0,01
//   Nr. 48 a: erste Wahr/Falsch-Frage in S41 umgedreht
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

// --- Nr. 1 c: Exponent 2,3714 (Alman et al. 2024: ω < 2,371339) -------------
const OMEGA = 2.3714;
assert.ok(2.371339 < OMEGA, "Schranke 2,3714 liegt über dem Rekordwert 2,371339");
// Tabelle in S11: Operationen für n = 1000, ohne Konstanten
nah(1000 ** 3, 1e9, 1e-12, "naiv n = 1000");
nah(1000 ** Math.log2(7), 2.6e8, 0.02, "Strassen n = 1000"); // 2,64·10⁸
nah(1000 ** OMEGA, 1.3e7, 0.01, "schnellste n = 1000"); // 1,302·10⁷
// Satz darunter: n = 10 000
nah(10000 ** 3, 1e12, 1e-12, "naiv n = 10 000");
const schnell = 10000 ** OMEGA; // 3,06·10⁹
nah(schnell, 3e9, 0.03, "schnellste n = 10 000");
const faktor = 1e12 / schnell; // 327
assert.ok(faktor > 250 && faktor < 400, `Faktor ${faktor} ist nicht „300"`);
const s11 = lies("src/chapters/01-intro/S11.mdx");
steht(s11, "| Asymptotisch schnellere Verfahren | $\\approx 1{,}3 \\cdot 10^7$ | $O(n^{2{,}3714})$ |", "S11-Tabelle");
steht(s11, "etwa $3 \\cdot 10^{9}$ der schnellsten Verfahren gegenüber, ohne Konstanten gerechnet ein Faktor 300.", "S11-Satz");
steht(s11, "Die Tabelle nennt den begutachteten Stand. Noch nicht begutachtete Preprints", "S11-Preprint-Hinweis");
fehlt(s11, "| $O(n^{2{,}25", "S11-Tabelle (2,25 gehört nicht in die Tabelle)");
const s51 = lies("src/chapters/05-lgs/S51.mdx");
steht(s51, "$O(n^{2{,}3714})$ (Alman et al., 2024)", "S51");
steht(s51, "Noch nicht begutachtete\nPreprints (OpenAI, Oktober 2026; darauf aufbauend u. a. Pass, arXiv 2610.28627)", "S51-Preprints");
fehlt(s51, "unabhängigen Beweisen", "S51");

// --- Nr. 13 a: Inverse über n Systeme, Multiplikationen gezählt --------------
// LU: Σ_k (n−k)(n−k+1) ≈ n³/3. Vorwärtseinsetzen für e_j beginnt erst in Zeile j
// (davor nur Nullen): Σ_j (n−j)²/2 ≈ n³/6; Rückwärtseinsetzen n·n²/2.
function mults(n, nullenNutzen) {
  let lu = 0;
  for (let k = 1; k < n; k++) lu += (n - k) * (n - k + 1);
  let vor = 0, rueck = 0;
  for (let j = 1; j <= n; j++) {
    const start = nullenNutzen ? j : 1;
    for (let i = start; i <= n; i++) vor += i - start; // L hat Einsen auf der Diagonale
    for (let i = 1; i <= n; i++) rueck += n - i + 1;
  }
  return lu + vor + rueck;
}
const n = 400;
nah(mults(n, true) / n ** 3, 1, 0.01, "mit Ausnutzen der Nullen ≈ n³");
nah(mults(n, false) / n ** 3, 4 / 3, 0.01, "naiv ≈ 4n³/3");
steht(lies("src/chapters/05-lgs/S52.mdx"), "das Dreifache, wenn wir die Nullen in den $\\be_j$ ausnutzen.", "S52");

// --- Nr. 16 a: SGD-Beispiel in der Vertiefung ---------------------------------
const s43 = lies("src/chapters/04-fehler/S43.mdx");
const vt = s43.indexOf("::::vertiefung[Eine verwandte Idee aus dem maschinellen Lernen: SGD]");
const bsp = s43.indexOf(":::beispiel[#stochastic-gradient-descent (Stochastic Gradient Descent)]");
const ende = s43.indexOf("\n::::\n", bsp);
assert.ok(vt >= 0 && bsp > vt && ende > s43.indexOf("<SgdLernratenDemo />"), "SGD-Beispiel und Demo liegen in der Vertiefung");
fehlt(s43, "### Eine verwandte Idee", "S43-Überschrift");

// --- Nr. 47 a: Kehrwert bei x = 0,01, Messfehler ±0,01 ------------------------
const x = 0.01, d = 0.01;
nah(1 / x, 100, 1e-12, "f(x)");
nah(1 / (x + d), 50, 1e-12, "untere Grenze von f(x̃)"); // x̃ ∈ (0; 0,02) ⇒ f(x̃) ∈ (50, ∞)
assert.ok(1 / (x - d + 1e-12) > 1e10, "f(x̃) wächst gegen x̃ → 0 über alle Grenzen");
nah(1 / x ** 2, 1e4, 1e-12, "κ_abs = 1/x²");
nah(((1 / x ** 2) * x) / (1 / x), 1, 1e-12, "κ_rel = 1");
// Verstärkungsfaktor |x|/|x + ε|: 1 bei ε → 0, unbeschränkt für ε → −0,01
nah(x / (x + 1e-9), 1, 1e-6, "Verstärkung bei kleinem ε");
assert.ok(x / (x - 0.00999) > 900, "Verstärkung nahe der Polstelle");
// relativer Inputfehler bis zu 100 %
nah(d / x, 1, 1e-12, "|ε|/|x| < 1");
const s42 = lies("src/chapters/04-fehler/S42.mdx");
for (const t of ["Input $x = 0{,}01$", "\\left(-0{,}01;\\, 0{,}01\\right)", "\\left(0;\\, 0{,}02\\right)",
  "\\left( 50,\\, \\infty \\right)", "$f(x) = 100$", "\\frac{1}{x^2} = 10^{4}", "$\\kappa_{abs} = 10^{4}$"])
  steht(s42, t, "S42");
fehlt(s42, "10^{-17}", "S42");
fehlt(s42, "10^{34}", "S42");
fehlt(lies("src/chapters/04-fehler/widgets/S42Kondition.tsx"), "10^{-17}", "S42Kondition.tsx");

// --- Nr. 48 a: erste Frage in S41 ist jetzt „wahr" ------------------------------
const s41 = lies("src/chapters/04-fehler/S41.mdx");
const quiz = s41.slice(s41.indexOf("::::quiz"));
const fragen = [...quiz.matchAll(/^:::frage\{(wahr|falsch)\}/gm)].map((m) => m[1]);
assert.deepEqual(fragen, ["wahr", "falsch", "falsch"], "S41: Wahr/Falsch-Muster");
steht(quiz, "Ob ein absoluter Fehler von $0{,}36$ klein ist, hängt von der Bezugsgröße ab.", "S41-Frage 1");
nah(0.36 / 5, 0.072, 1e-12, "0,36 an Länge 5 = 7,2 %");
assert.ok(0.36 / 0.5 > 0.7, "0,36 an Länge 0,5 > 70 %");
fehlt(s41, "(Semi-)Norm", "S41 (Nr. 2 a)");

console.log("D-entscheidungen-01-06: Zahlen und Textstellen zu Nr. 1 c, 2 a, 13 a, 16 a, 47 a, 48 a bestätigt.");
