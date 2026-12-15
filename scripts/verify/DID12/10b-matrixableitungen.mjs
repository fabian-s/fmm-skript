/**
 * Didaktik-Durchgang 2026-12-15, Kapitel 10 (src/chapters/10-differentialrechnung/S104.mdx, S105.mdx).
 * Prüft die neuen bzw. geänderten Zahlen und Formeln:
 *  1. S104: Sigma(rho) = (1 rho; rho 1): det = 1 − rho², d log det / d rho = −2 rho/(1 − rho²)
 *     = tr(Sigma^{-1} dSigma/drho); Sigma^{-1} dSigma/drho = (−rho 1; 1 −rho)/(1 − rho²).
 *  2. S104: Inversenformel am Eintrag (1,1): d[1/(1−rho²)]/drho = 2 rho/(1−rho²)²
 *     = [−Sigma^{-1} dSigma/drho Sigma^{-1}]_{11}; dazu alle vier Einträge gegen zentrale Differenzen.
 *  3. S104: n = 1: Jacobi-Formel f · f^{-1} f' = f', Inversenformel −f'/f².
 *     Gegenprobe zum benannten Irrtum: −F^{-2} F' weicht für nicht vertauschende Matrizen von
 *     −F^{-1} F' F^{-1} ab (Beispiel (x 1; x² 3x) aus dem Widget).
 *  4. S104: F F^{-1} = I abgeleitet: F' F^{-1} + F (F^{-1})' = 0.
 *  5. S104: tr(X A X^T) = sum_i x_i^T A x_i; Zeile i der Ableitung ist x_i^T (A + A^T).
 *  6. S104: Format: für eine Spalte X = x ist dF/dX die Spalte (grad f)^T, tr((dF/dX)^T h) = grad f · h.
 *  7. S104 (Kastenprosa): Spur- und Determinantenzeile weichen über den ganzen Reglerbereich
 *     (Raster 0,01, eps = 1e-5 wie im Widget) um weniger als 1e-9 ab; die Inversentafeln klaffen
 *     bei diag(x, 2x) und x = 0,01 um mehr als 1e-4, bei |x| = 0,1 nicht mehr.
 *  8. S104 (Zahlfrage): Y = (5 3 ?; 4 ? 2) mit Rang 1: y13 = 2,5 (und y22 = 2,4).
 *  9. S105 (Kastenprosa): Abweichung von der Sehne in Vielfachen von w bei x0 = 0:
 *     x²: w; |x|: 1; sqrt|x|: 1/sqrt(w).
 */
import assert from "node:assert/strict";

const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const T = (M) => M[0].map((_, j) => M.map((r) => r[j]));
const add = (A, B) => A.map((r, i) => r.map((x, j) => x + B[i][j]));
const scale = (c, A) => A.map((r) => r.map((x) => c * x));
const det2 = (M) => M[0][0] * M[1][1] - M[0][1] * M[1][0];
const inv2 = (M) => { const d = det2(M); return [[M[1][1] / d, -M[0][1] / d], [-M[1][0] / d, M[0][0] / d]]; };
const tr = (M) => M.reduce((s, r, i) => s + r[i], 0);
const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);
const nearM = (A, B, tol = 1e-9) => A.forEach((r, i) => r.forEach((v, j) => near(v, B[i][j], tol)));
const EPS = 1e-5;
const dS = (f, x) => (f(x + EPS) - f(x - EPS)) / (2 * EPS);
const dM = (F, x) => { const a = F(x + EPS), b = F(x - EPS); return a.map((r, i) => r.map((v, j) => (v - b[i][j]) / (2 * EPS))); };

// 1, 2
const Sigma = (r) => [[1, r], [r, 1]];
const J = [[0, 1], [1, 0]];
for (const r of [-0.8, -0.3, 0, 0.25, 0.5, 0.9]) {
  const q = 1 - r * r;
  near(det2(Sigma(r)), q, 1e-14);
  nearM(inv2(Sigma(r)), scale(1 / q, [[1, -r], [-r, 1]]), 1e-12);
  const P = mul(inv2(Sigma(r)), J);
  nearM(P, scale(1 / q, [[-r, 1], [1, -r]]), 1e-12);
  near(tr(P), -2 * r / q, 1e-12);
  near(dS((t) => Math.log(det2(Sigma(t))), r), -2 * r / q, 1e-7);
  const formel = scale(-1, mul(P, inv2(Sigma(r))));
  near(formel[0][0], 2 * r / (q * q), 1e-12);
  near((-r * 1 + 1 * -r) / (q * q), -2 * r / (q * q), 1e-12);
  near(dS((t) => 1 / (1 - t * t), r), 2 * r / (q * q), 1e-6);
  nearM(dM((t) => inv2(Sigma(t)), r), formel, 1e-6);
}

// 3
{
  const f = (x) => x * x + 1, fp = (x) => 2 * x;
  for (const x of [-1.5, 0.3, 2]) {
    near(f(x) * (1 / f(x)) * fp(x), fp(x), 1e-12);
    near(dS((t) => 1 / f(t), x), -fp(x) / f(x) ** 2, 1e-8);
  }
  const F = (x) => [[x, 1], [x * x, 3 * x]];
  const Fp = (x) => [[1, 0], [2 * x, 3]];
  const x = 1.3, Fi = inv2(F(x));
  const richtig = scale(-1, mul(mul(Fi, Fp(x)), Fi));
  const falsch = scale(-1, mul(mul(Fi, Fi), Fp(x)));
  nearM(dM((t) => inv2(F(t)), x), richtig, 1e-6);
  assert.ok(Math.abs(richtig[0][1] - falsch[0][1]) > 0.05, "−F^{-2}F' müsste abweichen");
  // 4
  const links = add(mul(Fp(x), Fi), mul(F(x), dM((t) => inv2(F(t)), x)));
  nearM(links, [[0, 0], [0, 0]], 1e-6);
}

// 5
{
  const X = [[1, 0, 2], [-1, 2, 1]];
  const A = [[1, 2, 0], [-1, 3, 1], [4, 0, -2]];
  const f = (M) => tr(mul(mul(M, A), T(M)));
  const rows = X.map((x) => mul(mul([x], A), T([x]))[0][0]);
  near(f(X), rows[0] + rows[1], 1e-12);
  const G = mul(X, add(A, T(A)));
  X.forEach((x, i) => nearM([G[i]], mul([x], add(A, T(A))), 1e-12));
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    const h = 1e-5, Xp = X.map((r) => [...r]), Xm = X.map((r) => [...r]);
    Xp[i][j] += h; Xm[i][j] -= h;
    near((f(Xp) - f(Xm)) / (2 * h), G[i][j], 1e-7);
  }
}

// 6
{
  const f = (x) => x[0] * x[0] + 3 * x[0] * x[1] + 2 * x[1] * x[1];
  const x = [1, -2], grad = [2 * x[0] + 3 * x[1], 3 * x[0] + 4 * x[1]]; // Zeile
  const dFdX = grad.map((g) => [g]); // 2x1-Spalte, angeordnet wie X = x
  const h = [[0.3], [-0.7]];
  near(tr(mul(T(dFdX), h)), grad[0] * h[0][0] + grad[1] * h[1][0], 1e-12);
  assert.deepEqual([dFdX.length, dFdX[0].length], [2, 1]);
  void f;
}

// 7
{
  const BSP = [
    { F: (x) => [[x, 0], [0, 2 * x]], Fp: () => [[1, 0], [0, 2]], lo: -2, hi: 2, sing: [0] },
    { F: (x) => [[x, 1], [x * x, 3 * x]], Fp: (x) => [[1, 0], [2 * x, 3]], lo: -2, hi: 2, sing: [0] },
    { F: (x) => [[Math.cos(x), -Math.sin(x)], [Math.sin(x), Math.cos(x)]], Fp: (x) => [[-Math.sin(x), -Math.cos(x)], [Math.cos(x), -Math.sin(x)]], lo: -3, hi: 3, sing: [] },
  ];
  for (const b of BSP) {
    let maxSpur = 0, maxDet = 0;
    for (let k = Math.round(b.lo * 100); k <= Math.round(b.hi * 100); k++) {
      const x = k / 100;
      maxSpur = Math.max(maxSpur, Math.abs(dS((t) => tr(b.F(t)), x) - tr(b.Fp(x))));
      if (b.sing.includes(x)) continue;
      const formel = det2(b.F(x)) * tr(mul(inv2(b.F(x)), b.Fp(x)));
      maxDet = Math.max(maxDet, Math.abs(dS((t) => det2(b.F(t)), x) - formel));
    }
    assert.ok(maxSpur < 1e-9, `Spur ${maxSpur}`);
    assert.ok(maxDet < 1e-9, `det ${maxDet}`);
  }
  const abw = (x) => {
    const b = BSP[0], Fi = inv2(b.F(x));
    const formel = scale(-1, mul(mul(Fi, b.Fp(x)), Fi)), num = dM((t) => inv2(b.F(t)), x);
    return Math.max(...num.flat().map((v, i) => Math.abs(v - formel.flat()[i])));
  };
  assert.ok(abw(0.01) > 1e-4);
  assert.ok(abw(0.1) < 1e-4 && abw(-0.1) < 1e-4);
}

// 8
{
  const y13 = (5 / 4) * 2, y22 = 3 * (4 / 5);
  assert.equal(y13, 2.5);
  near(y22, 2.4, 1e-12);
  const Y = [[5, 3, y13], [4, y22, 2]];
  for (const [a, b] of [[0, 1], [0, 2], [1, 2]]) near(Y[0][a] * Y[1][b] - Y[0][b] * Y[1][a], 0, 1e-12); // alle 2x2-Minoren null
}

// 9
{
  const N = 600;
  const D = (f, w) => {
    const s = (t) => f(-w) + ((f(w) - f(-w)) / (2 * w)) * (t + w);
    let m = 0;
    for (let k = 0; k <= N; k++) { const t = -w + (2 * w * k) / N; m = Math.max(m, Math.abs(f(t) - s(t))); }
    return m / w;
  };
  for (let z = 0; z <= 12; z++) {
    const w = 2 ** -z;
    near(D((x) => x * x, w), w, 1e-12);
    near(D(Math.abs, w), 1, 1e-12);
    near(D((x) => Math.sqrt(Math.abs(x)), w), 1 / Math.sqrt(w), 1e-9);
  }
}

console.log("DID12/10b-matrixableitungen: alle Prüfungen bestanden.");
