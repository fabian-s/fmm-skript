#!/usr/bin/env node
/**
 * DID12 — Didaktik-Durchgang 2026-12-15, Kapitel 2 (S21, S23, S24, S25):
 * Zahlen und Behauptungen der neu geschriebenen Sätze.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const lies = (f) => readFileSync(join(repo, "src/chapters/02-algos", f), "utf8");

/* S21: „etwa 16 signifikante Dezimalstellen", Abstände bei 10^18 und 10^30 */
const stellen = 53 * Math.log10(2);
assert.ok(stellen > 15.9 && stellen < 16, `53 Bit = ${stellen} Dezimalstellen`);
const ulp = (v) => 2 ** (Math.floor(Math.log2(Math.abs(v))) - 52);
assert.equal(ulp(1e18), 128);
assert.equal(String(10n ** 18n).length, 19);
assert.ok(ulp(1e30) > 1e14 && ulp(1e30) < 2e14);
// beide Terme der Verschiebungsformel landen exakt gerundet auf derselben Maschinenzahl
const c = 10n ** 18n + 2n * 10n ** 10n;
assert.equal(BigInt(Number(c) + 0) , c); // c liegt auf dem 128er-Raster
assert.equal(Number(c + 100n), Number(c + 128n));
assert.equal(Number(c + 122n), Number(c + 128n)); // 122,5 rundet wie 122 und 123 auf +128
assert.equal(Number(c + 123n), Number(c + 128n));
assert.equal(BigInt(Number(c + 128n)), 1000000020000000128n);

/* S23: Speicher des Matrix-Matrix-Produkts wächst auf das Vierfache, Zeit auf das Achtfache */
const sp = (n, d, m) => n * d + d * m + n * m;
const zeit = (n, d, m) => n * m * (2 * d - 1);
for (const [n, d, m] of [[100, 100, 100], [3, 7, 5], [40, 10, 200]]) {
  assert.equal(sp(2 * n, 2 * d, 2 * m), 4 * sp(n, d, m));
  const f = zeit(2 * n, 2 * d, 2 * m) / zeit(n, d, m);
  assert.ok(f > 8 && f < 8.7, `Zeitfaktor ${f}`);
}
// kubisch: n = d = m verdoppeln verachtfacht den führenden Aufwand 2n^3
assert.equal((2 * 200 ** 3) / (2 * 100 ** 3), 8);

/* S23: Zahlfrage 1010, jetzt richtig herum (ab dort ist der LINEARE Algorithmus schneller) */
const lin = (n) => 1000 * n + 10000;
const quad = (n) => n * n;
let erstesLinearSchneller = null;
for (let n = 1; n <= 5000; n++) {
  if (lin(n) < quad(n)) { erstesLinearSchneller ??= n; }
  else assert.equal(erstesLinearSchneller, null, "Reihenfolge kippt ein zweites Mal");
}
assert.equal(erstesLinearSchneller, 1010);
assert.ok(quad(1009) < lin(1009));
const s23 = lies("S23.mdx");
assert.ok(/:::zahlfrage\{loesung=1010 toleranz=5\}\nAb welchem \$n\$ ist der \$O\(n\)\$-Algorithmus/.test(s23),
  "S23: Zahlfrage 1010 fragt nicht (mehr) nach dem linearen Algorithmus");

/* S24: a_n = (2 + (-1)^n) n — Quotient springt zwischen 1 und 3, C = 3 */
const q = Array.from({ length: 200 }, (_, i) => i + 1).map((n) => ((2 + (-1) ** n) * n) / n);
assert.deepEqual([...new Set(q)].sort(), [1, 3]);
assert.ok(q.every((v) => v <= 3));

/* S25: 1 + 2 + ... + 2^n = 2^(n+1) - 1 */
for (let n = 0; n <= 40; n++) {
  let s = 0n;
  for (let j = 0; j <= n; j++) s += 2n ** BigInt(j);
  assert.equal(s, 2n ** BigInt(n + 1) - 1n);
}

/* S25: Memoisierung — O(n) Aufrufe (genau 2n − 1 für n ≥ 1), naiv T(n) = 2F(n+1) − 1 */
function memoAufrufe(n) {
  const tab = new Map();
  let aufrufe = 0;
  const fib = (k) => {
    aufrufe += 1;
    if (k <= 1) return BigInt(k);
    if (tab.has(k)) return tab.get(k);
    const v = fib(k - 1) + fib(k - 2);
    tab.set(k, v);
    return v;
  };
  const wert = fib(n);
  return { aufrufe, wert };
}
for (const n of [1, 5, 20, 80]) {
  const { aufrufe } = memoAufrufe(n);
  assert.equal(aufrufe, 2 * n - 1, `memo-Aufrufe bei n=${n}`);
}
assert.equal(memoAufrufe(30).wert, 832040n);

/* S25: Zahlfrage n = 80 — 2,40 Jahre liegen in loesung 2 ± 0,5 */
let a = 1n, b = 1n; // T(0), T(1)
for (let n = 2; n <= 80; n++) [a, b] = [b, 1n + a + b];
const jahre = Number(b) / 1e9 / (365.25 * 24 * 3600);
assert.ok(Math.abs(jahre - 2.4) < 0.01, `${jahre} Jahre`);
assert.ok(/:::zahlfrage\{loesung=2 toleranz=0\.5\}/.test(lies("S25.mdx")));
assert.ok(Math.abs(jahre - 2) <= 0.5);

console.log("DID12 02-algos-didaktik: ok");
