/**
 * Didaktik-Durchgang 2026-12-15, Kapitel 8 (src/chapters/08-la-misc/S83.mdx, S84.mdx).
 * Prüft die neuen bzw. umgestellten Zahlen:
 *  1. S83 Richardson-Beispiel A = (4 1; 1 3), b = (1, 2), γ = 0,25: Iterierte,
 *     Fehler, Quotienten 0,33 / 0,39 / 0,40 / 0,40, Rate ρ = 0,405 und die
 *     Schrittzahlen 8 / 15 / 23.
 *  2. S83 Interaktiv-Kasten: Kippgrenze γ* = 2/λ_max ≈ 0,433; beste Schrittweite
 *     γ = 2/(λ_min + λ_max) = 2/7 ≈ 0,286 mit ρ = √5/7 ≈ 0,319.
 *  3. S83 Selbsttest: γ = 0,125 gibt ρ ≈ 0,70 (langsamer als γ = 0,25).
 *  4. S84: acos(0,01) weicht um rund 0,6° von 90° ab; E[(s^T x)^2] = ‖x‖²/m
 *     (Monte Carlo); Subsampling trifft e_1 bei n = 10 000, m = 50 mit rund 0,5 %;
 *     m = 6000 hängt nicht von n ab, n = 10^6 gibt Faktor 167; Zahlfrage m = 200;
 *     Faustregel 1/√(2m) aus Var(χ²_m/m) = 2/m.
 */
import assert from "node:assert/strict";

const nah = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} statt ${b}`);

// ---------- 1. Richardson-Beispiel ----------
const A = [[4, 1], [1, 3]];
const b = [1, 2];
const xs = [1 / 11, 7 / 11];
const mul = (x) => [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
const err = (x) => Math.hypot(x[0] - xs[0], x[1] - xs[1]);
nah(mul(xs)[0], 1, 1e-14, "A x = b (1)");
nah(mul(xs)[1], 2, 1e-14, "A x = b (2)");

function richardson(gamma, K) {
  const out = [[0, 0]];
  for (let k = 0; k < K; k++) {
    const x = out[k];
    const Ax = mul(x);
    out.push([x[0] + gamma * (b[0] - Ax[0]), x[1] + gamma * (b[1] - Ax[1])]);
  }
  return out;
}
const it = richardson(0.25, 30);
assert.deepEqual(it[1], [0.25, 0.5]);
assert.deepEqual(it[2], [0.125, 0.5625]);
assert.deepEqual(it[3], [7 / 64, 39 / 64]);
assert.deepEqual(it[4], [25 / 256, 160 / 256]);
const e = it.map(err);
[0.643, 0.210, 0.081, 0.033, 0.013].forEach((v, k) => nah(e[k], v, 6e-4, `Fehler k=${k}`));
[0.33, 0.39, 0.40, 0.40].forEach((v, k) => nah(e[k + 1] / e[k], v, 5.1e-3, `Quotient k=${k + 1}`));

const lmax = (7 + Math.sqrt(5)) / 2;
const lmin = (7 - Math.sqrt(5)) / 2;
// Eigenwerte unabhängig prüfen: Spur 7, Determinante 11
nah(lmax + lmin, 7, 1e-12, "Spur");
nah(lmax * lmin, 11, 1e-12, "Determinante");
const rho = (g) => Math.max(Math.abs(1 - g * lmax), Math.abs(1 - g * lmin));
nah(rho(0.25), 0.405, 5e-4, "rho(0,25)");
nah(1 - 0.25 * lmax, -0.155, 5e-4, "1 - 0,25 lmax");
// Quotienten bleiben unter der Schranke und nähern sich ihr von unten
for (let k = 1; k <= 12; k++) {
  assert.ok(e[k] / e[k - 1] < rho(0.25) + 1e-12, `Quotient ${k} unter rho`);
  assert.ok(e[k] <= rho(0.25) ** k * e[0] + 1e-15, `Schranke des Satzes k=${k}`);
}
const schritte = (eps) => Math.max(0, Math.ceil(Math.log(e[0] / eps) / -Math.log(rho(0.25))));
assert.equal(schritte(1e-3), 8);
assert.equal(schritte(1e-6), 15);
assert.equal(schritte(1e-9), 23);

// ---------- 2. Kippgrenze und beste Schrittweite ----------
const gStern = 2 / lmax;
nah(gStern, 0.433, 5e-4, "Kippgrenze");
nah(rho(gStern), 1, 1e-12, "rho an der Kippgrenze");
assert.ok(rho(gStern + 0.001) > 1 && rho(gStern - 0.001) < 1);
// oberhalb der Grenze wächst der Fehler tatsächlich (symmetrisches B: Norm = Spektralradius)
const div = richardson(0.45, 60).map(err);
assert.ok(div[60] > 10 * div[0], "gamma = 0,45 divergiert");
const gOpt = 2 / (lmin + lmax);
nah(gOpt, 2 / 7, 1e-12, "beste Schrittweite 2/7");
nah(gOpt, 0.286, 5e-4, "2/7 gerundet");
nah(rho(gOpt), Math.sqrt(5) / 7, 1e-12, "rho_opt = sqrt(5)/7");
nah(rho(gOpt), 0.319, 5e-4, "rho_opt gerundet");
for (let g = 0.05; g <= 0.55; g += 0.001) assert.ok(rho(g) >= rho(gOpt) - 1e-12, "2/7 ist optimal");

// ---------- 3. Selbsttest: halbe Schrittweite ----------
nah(rho(0.125), 0.70, 5e-3, "rho(0,125)");
nah(1 - 0.125 * lmin, 0.702, 5e-4, "1 - 0,125 lmin");
assert.ok(rho(0.125) > rho(0.25));
const schritte125 = Math.ceil(Math.log(e[0] / 1e-6) / -Math.log(rho(0.125)));
assert.equal(schritte125, 38);

// ---------- 4. Sketching ----------
const grad = (r) => (r * 180) / Math.PI;
nah(90 - grad(Math.acos(0.01)), 0.573, 1e-3, "Winkelabweichung bei cos = 0,01");

// E[(s^T x)^2] = ||x||^2 / m für s ~ N(0, I/m): Monte Carlo mit festem Seed
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const u = mulberry32(20261215);
const randn = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
{
  const n = 40, m = 8, x = Array.from({ length: n }, (_, j) => Math.sin(j + 1));
  const nx2 = x.reduce((s, v) => s + v * v, 0);
  let s1 = 0, sS = 0;
  const R = 40000;
  for (let r = 0; r < R; r++) {
    let tot = 0;
    for (let i = 0; i < m; i++) {
      let d = 0;
      for (let j = 0; j < n; j++) d += (randn() / Math.sqrt(m)) * x[j];
      if (i === 0) s1 += d * d;
      tot += d * d;
    }
    sS += tot;
  }
  nah(s1 / R / (nx2 / m), 1, 0.03, "E (s^T x)^2 = ||x||^2/m");
  nah(sS / R / nx2, 1, 0.02, "E ||Sx||^2 = ||x||^2");
}

// Subsampling trifft die eine besetzte Koordinate
nah(1 - (1 - 1 / 10000) ** 50, 0.005, 2e-5, "Trefferwahrscheinlichkeit e_1");

// m aus dem Satz hängt nicht von n ab
const mSatz = (K, delta, eps) => K / (delta * eps * eps);
nah(mSatz(3, 0.05, 0.1), 6000, 1e-9, "m = 6000");
nah(1e6 / 6000, 167, 0.5, "Faktor bei n = 10^6");
nah(1e4 / 6000, 1.7, 0.04, "Faktor bei n = 10^4");

// Zahlfrage: Faustregel 1/sqrt(2m) = 5 %  =>  m = 200
nah(1 / Math.sqrt(2 * 50), 0.10, 1e-12, "Faustregel m = 50");
nah(1 / Math.sqrt(2 * 200), 0.05, 1e-12, "Faustregel m = 200");

// Var(chi^2_m / m) = 2/m; Wurzel halbiert die relative Streuung: sqrt(2/m)/2 = 1/sqrt(2m)
{
  const m = 50, R = 60000;
  let s = 0, s2 = 0, l = 0, l2 = 0;
  for (let r = 0; r < R; r++) {
    let q = 0;
    for (let i = 0; i < m; i++) { const z = randn(); q += z * z; }
    q /= m;
    s += q; s2 += q * q;
    const w = Math.sqrt(q); l += w; l2 += w * w;
  }
  const varQ = s2 / R - (s / R) ** 2;
  const sdL = Math.sqrt(l2 / R - (l / R) ** 2);
  nah(varQ, 2 / m, 0.002, "Var(chi2_m/m) = 2/m");
  nah(Math.sqrt(2 / m), 0.2, 1e-12, "sd des Quadrats bei m = 50");
  nah(sdL, 1 / Math.sqrt(2 * m), 0.003, "sd der Länge ~ 1/sqrt(2m)");
}

console.log("DID12 08b (S83/S84): alle Zahlen bestätigt.");
