// Didaktik-Durchgang 2026-12-15, Scherbe 11a (S111, S112): Nachweis der neu in den Text
// aufgenommenen Rechnungen und der dabei geprüften Widget-Angaben
// (Bericht: reviews/didaktik-2026-12-15/11a.md).
// Aufruf: node scripts/verify/DID12/11a-konvexe-mengen.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const lies = (f) => readFileSync(join(root, "src/chapters/11-konvexitaet", f), "utf8");
const nah = (a, b, tol, was = "") => assert.ok(Math.abs(a - b) <= tol, `${was}: ${a} != ${b} (tol ${tol})`);
const s111 = lies("S111.mdx");
const s112 = lies("S112.mdx");

const kreuz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
function huelle(pts) {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const halb = (q) => {
    const h = [];
    for (const z of q) {
      while (h.length > 1 && kreuz(h.at(-2), h.at(-1), z) <= 0) h.pop();
      h.push(z);
    }
    return h.slice(0, -1);
  };
  return [...halb(p), ...halb([...p].reverse())];
}
const imDreieck = (z, [a, b, c]) => {
  const d = [kreuz(a, b, z), kreuz(b, c, z), kreuz(c, a, z)];
  return d.every((v) => v >= -1e-12) || d.every((v) => v <= 1e-12);
};
const kombi = (w, pts) => [0, 1].map((j) => w.reduce((s, wi, i) => s + wi * pts[i][j], 0));

// --- S111: Konvexkombination am Dreieck, zwei Gegenbeispiele --------------------------
{
  const D = [[0, 0], [2, 0], [1, 2]];
  assert.deepEqual(kombi([0.5, 0.25, 0.25], D), [0.75, 0.5]);
  assert.ok(imDreieck([0.75, 0.5], D), "(0,75; 0,5) liegt im Dreieck");
  assert.deepEqual(kombi([1, 1, -1], D), [1, -2]);
  assert.ok(!imDreieck([1, -2], D) && -2 < 0, "(1,-2) liegt unter dem Dreieck");
  assert.deepEqual(kombi([0, 1, 1], D), [3, 2]);
  assert.ok(!imDreieck([3, 2], D) && 3 > 2, "(3,2) liegt rechts neben dem Dreieck");
  assert.ok(s111.includes("(0{,}75;\\ 0{,}5)^\\top") && s111.includes("(1, -2)^\\top") && s111.includes("(3, 2)^\\top"));
}

// --- S111: Extrempunkte von {0,1,2}; Zahlfrage mit sechs Punkten ----------------------
{
  nah(0.5 * 0 + 0.5 * 2, 1, 0, "1 als Mittelpunkt von 0 und 2");
  const sechs = [[0, 0], [2, 0], [1, 2], [1, 1], [1, 0], [3, 1]];
  const h = huelle(sechs);
  assert.equal(h.length, 4, "vier Extrempunkte");
  for (const e of [[0, 0], [2, 0], [1, 2], [3, 1]])
    assert.ok(h.some((q) => q[0] === e[0] && q[1] === e[1]), `Ecke ${e}`);
  assert.ok(imDreieck([1, 1], sechs.slice(0, 3)) && !imDreieck([3, 1], sechs.slice(0, 3)));
  assert.ok(s111.includes(":::zahlfrage{loesung=4 toleranz=0}"));
}

// --- S111: Text zum Hüllen-Widget (k = 5: (1,5; 1,4) fällt, (2,6; 1,5) rückt nach) ----
{
  const src = lies("widgets/S111Huelle.tsx");
  const block = src.match(/const PUNKTE: P2\[\] = \[([\s\S]*?)\n\];/)[1];
  const P = [...block.matchAll(/\[(-?[\d.]+),\s*(-?[\d.]+)\]/g)].map((m) => [+m[1], +m[2]]);
  assert.equal(P.length, 14);
  const hat = (h, q) => h.some((z) => z[0] === q[0] && z[1] === q[1]);
  assert.ok(hat(huelle(P.slice(0, 4)), [1.5, 1.4]) && !hat(huelle(P.slice(0, 5)), [1.5, 1.4]));
  assert.deepEqual(P[4], [2.6, 1.5]);
  // in dieser Folge fällt je Schritt höchstens eine Ecke heraus; die Anzahl sinkt nie
  let vor = huelle(P.slice(0, 3));
  for (let k = 4; k <= 14; k++) {
    const h = huelle(P.slice(0, k));
    assert.ok(vor.filter((q) => !hat(h, q)).length <= 1, `k=${k}: höchstens eine Ecke fällt`);
    assert.ok(h.length >= vor.length, `k=${k}: Anzahl sinkt nicht`);
    vor = h;
  }
}

// --- S112: Zahlfrage Kreisring, Grenzen aus 1,1²(λ² + (1−λ)²) = 0,8² ------------------
{
  const q = (0.8 / 1.1) ** 2; // λ² + (1−λ)² = q  ⇔  2λ² − 2λ + 1 − q = 0
  const w = Math.sqrt(4 - 8 * (1 - q));
  nah((2 - w) / 4, 0.38, 0.0005, "untere Grenze");
  nah((2 + w) / 4, 0.62, 0.0005, "obere Grenze");
  const l = (2 - w) / 4;
  nah(Math.hypot(1.1 * l, 1.1 * (1 - l)), 0.8, 1e-12, "Norm an der Grenze");
}

// --- S112: A_b = (1 b; b 1), quadratische Ergänzung, Gegenbeispiel b = 2 --------------
{
  const form = (b, x) => x[0] ** 2 + 2 * b * x[0] * x[1] + x[1] ** 2;
  for (const b of [-1.5, -1, 0, 0.9, 1, 2])
    for (const x of [[1, 0], [0.3, -0.7], [-2, 1], [1, -1]])
      nah(form(b, x), (x[0] + b * x[1]) ** 2 + (1 - b * b) * x[1] ** 2, 1e-12, "Ergänzung");
  assert.equal(form(2, [-2, 1]), -3);
  // Eigenwerte 1 ± b: für |b| ≤ 1 beide ≥ 0; Voreinstellungen b = 0, 1, 2 → 1, 0, −1
  assert.deepEqual([0, 1, 2].map((b) => 1 - b), [1, 0, -1]);
  const psd = lies("widgets/S112PsdKegel.tsx");
  for (const z of ['name: "Einheitsmatrix", titel: "positiv definit, im Inneren", a: 1, b: 0, c: 1',
    'name: "Rang 1", titel: "semidefinit, auf dem Rand", a: 1, b: 1, c: 1',
    'name: "indefinit", titel: "b zu groß, außerhalb", a: 1, b: 2, c: 1'])
    assert.ok(psd.includes(z), `Voreinstellung gedriftet: ${z}`);
}

// --- S112: Schrumpfung 0,9·(1 1; 1 1) + 0,1·I = A_0,9, positiv definit ----------------
{
  const M = [[0.9 * 1 + 0.1, 0.9], [0.9, 0.9 * 1 + 0.1]];
  nah(M[0][0], 1, 1e-15); nah(M[0][1], 0.9, 1e-15);
  const sp = M[0][0] + M[1][1], det = M[0][0] * M[1][1] - M[0][1] ** 2;
  const d = Math.sqrt(sp * sp / 4 - det);
  nah(sp / 2 - d, 0.1, 1e-12, "kleiner Eigenwert"); nah(sp / 2 + d, 1.9, 1e-12, "großer Eigenwert");
}

// --- S112: Kegel-Gegenbeispiele, Vereinigung ------------------------------------------
{
  // Kreisscheibe: (1,0) drin, 2·(1,0) nicht; Achsenkreuz: Mittelpunkt von e1, e2 liegt auf keiner Achse
  assert.ok(Math.hypot(1, 0) <= 1 && Math.hypot(2, 0) > 1);
  const aufAchse = (z) => z[0] === 0 || z[1] === 0;
  assert.ok(aufAchse([1, 0]) && aufAchse([0, 1]) && !aufAchse([0.5, 0.5]) && aufAchse([3 * 1, 0]));
  const inV = (t) => (t >= 0 && t <= 1) || (t >= 2 && t <= 3);
  assert.ok(inV(1) && inV(2) && !inV(1.5));
}

// --- S112: Budgetbeispiel (unverändert, wegen ℕ₀ nachgezählt) ------------------------
{
  const X = [];
  for (let a = 0; a <= 6; a++) for (let b = 0; b <= 4; b++) if (2 * a + 3 * b <= 12) X.push([a, b]);
  assert.equal(X.length, 19);
  const werte = X.map(([a, b]) => 5 * a + 8 * b).sort((u, v) => v - u);
  assert.deepEqual(werte.slice(0, 2), [32, 31]);
  assert.ok(s112.includes("\\N_0^2"));
}
console.log("11a-konvexe-mengen: alle Prüfungen bestanden");
