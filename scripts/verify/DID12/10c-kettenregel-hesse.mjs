// Didaktik-Durchgang 2026-12-15, Scherbe 10c (S106, S107): Nachweis der neu in den
// Text aufgenommenen Rechnungen und der dabei geprüften Widget-Angaben
// (Bericht: reviews/didaktik-2026-12-15/10c.md).
// Aufruf: node scripts/verify/DID12/10c-kettenregel-hesse.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const nah = (a, b, tol, was = "") => assert.ok(Math.abs(a - b) <= tol, `${was}: ${a} != ${b} (tol ${tol})`);
const dnum = (h, x, eps = 1e-5) => (h(x + eps) - h(x - eps)) / (2 * eps);

// --- S106, Beispiel „Formate und Reihenfolge": f(t) = (t, t²), g(y) = y1·y2 ----------
{
  const f = (t) => [t, t * t];
  const Jf = (t) => [1, 2 * t]; // 2×1
  const g = (y) => y[0] * y[1];
  const Jg = (y) => [y[1], y[0]]; // 1×2
  for (const t of [-1.3, 0.4, 2]) {
    const kette = Jg(f(t))[0] * Jf(t)[0] + Jg(f(t))[1] * Jf(t)[1]; // (1×2)(2×1)
    nah(kette, 3 * t * t, 1e-12, "Kettenregel = 3t²");
    nah(kette, dnum((s) => g(f(s)), t), 1e-7, "Kettenregel gegen Differenzenquotient");
    nah(g(f(t)), t ** 3, 1e-12, "g∘f = t³");
    // Jg(f(t)) = (t², t), Summanden t² und 2t²
    nah(Jg(f(t))[0], t * t, 1e-12);
    nah(Jg(f(t))[1], t, 1e-12);
    // vertauschte Reihenfolge: (2×1)(1×2) ist eine 2×2-Matrix, keine Zahl
    const falsch = Jf(t).map((a) => Jg(f(t)).map((b) => a * b));
    assert.equal(falsch.length, 2);
    assert.equal(falsch[0].length, 2);
  }
}

// --- S106, Produktregel dritte Bauform: (J_f h)ᵀ g = gᵀ J_f h, Gradient gᵀJ_f + fᵀJ_g --
{
  // f(x) = (x1², x1·x2, x2), g(x) = (x2, 1 + x1, x1·x2), n = 2, m = 3
  const f = (x) => [x[0] ** 2, x[0] * x[1], x[1]];
  const g = (x) => [x[1], 1 + x[0], x[0] * x[1]];
  const Jf = (x) => [[2 * x[0], 0], [x[1], x[0]], [0, 1]];
  const Jg = (x) => [[0, 1], [1, 0], [x[1], x[0]]];
  const b = (x) => f(x).reduce((s, v, i) => s + v * g(x)[i], 0);
  const x = [0.7, -1.2];
  const grad = [0, 1].map((j) => [0, 1, 2].reduce((s, i) => s + g(x)[i] * Jf(x)[i][j] + f(x)[i] * Jg(x)[i][j], 0));
  nah(grad[0], dnum((t) => b([t, x[1]]), x[0]), 1e-7, "∂b/∂x1");
  nah(grad[1], dnum((t) => b([x[0], t]), x[1]), 1e-7, "∂b/∂x2");
  const h = [0.3, 0.5];
  const Jfh = Jf(x).map((z) => z[0] * h[0] + z[1] * h[1]);
  const links = Jfh.reduce((s, v, i) => s + v * g(x)[i], 0); // (J_f h)ᵀ g
  const rechts = [0, 1].reduce((s, j) => s + [0, 1, 2].reduce((q, i) => q + g(x)[i] * Jf(x)[i][j], 0) * h[j], 0); // gᵀ J_f h
  nah(links, rechts, 1e-12, "Skalar gleich seiner Transponierten");
}

// --- S107, Hesse-Matrix des durchlaufenden Beispiels f = x1² + 3x1x2 + 2x2² ----------
const H = [[2, 3], [3, 4]];
{
  const grad = (x) => [2 * x[0] + 3 * x[1], 3 * x[0] + 4 * x[1]];
  const x = [0.4, -0.9];
  // Zeile i = Ableitung des Gradienten nach x_i
  const zeile1 = [0, 1].map((j) => dnum((t) => grad([t, x[1]])[j], x[0]));
  const zeile2 = [0, 1].map((j) => dnum((t) => grad([x[0], t])[j], x[1]));
  [zeile1, zeile2].forEach((z, i) => z.forEach((v, j) => nah(v, H[i][j], 1e-8, `H[${i}][${j}]`)));
  const det = H[0][0] * H[1][1] - H[0][1] * H[1][0];
  assert.equal(det, -1);
  const sp = H[0][0] + H[1][1];
  const w = Math.sqrt(sp * sp - 4 * det);
  const lam = [(sp + w) / 2, (sp - w) / 2];
  nah(lam[0], 6.162, 5e-4);
  nah(lam[1], -0.162, 5e-4);
  assert.ok(lam[0] > 0 && lam[1] < 0, "verschiedene Vorzeichen, Sattel");
  // hᵀHh = Σ λ_i c_i² in der Orthonormalbasis der Eigenvektoren, Σ c_i² = ‖h‖²
  const ev = lam.map((l) => {
    const v = [H[0][1], l - H[0][0]];
    const n = Math.hypot(...v);
    return v.map((c) => c / n);
  });
  nah(ev[0][0] * ev[1][0] + ev[0][1] * ev[1][1], 0, 1e-12, "Eigenvektoren orthogonal");
  for (const h of [[1, 0], [3, -2], [-0.7, 1.9]]) {
    const q = h[0] * (H[0][0] * h[0] + H[0][1] * h[1]) + h[1] * (H[1][0] * h[0] + H[1][1] * h[1]);
    const c = ev.map((v) => v[0] * h[0] + v[1] * h[1]);
    nah(q, lam[0] * c[0] ** 2 + lam[1] * c[1] ** 2, 1e-10, "hᵀHh = Σλc²");
    nah(c[0] ** 2 + c[1] ** 2, h[0] ** 2 + h[1] ** 2, 1e-10, "Σc² = ‖h‖²");
  }
}

// --- S107, Krümmung längs eines Schnitts: φ(t) = f(x + t h), φ''(0) = hᵀ H_f(x) h -----
{
  // kubisches Beispiel des Abschnitts: f = x1³/3 − x1 + x2², H_f = diag(2x1, 2)
  const f = (x) => x[0] ** 3 / 3 - x[0] + x[1] ** 2;
  const grad = (x) => [x[0] ** 2 - 1, 2 * x[1]];
  const x = [0.6, -0.3], h = [1.5, -0.8];
  const phi = (t) => f([x[0] + t * h[0], x[1] + t * h[1]]);
  const e = 1e-4;
  nah(dnum(phi, 0.2), grad([x[0] + 0.2 * h[0], x[1] + 0.2 * h[1]]).reduce((s, v, i) => s + v * h[i], 0), 1e-8, "φ' = ∇f·h");
  const phi2 = (phi(e) - 2 * phi(0) + phi(-e)) / (e * e);
  nah(phi2, 2 * x[0] * h[0] ** 2 + 2 * h[1] ** 2, 1e-5, "φ''(0) = hᵀHh");
}

// --- Widget-Angaben, auf die der Text sich stützt -----------------------------------
{
  const kette = readFileSync(join(root, "src/chapters/10-differentialrechnung/widgets/S106Kettenregel.tsx"), "utf8");
  const ids = [...kette.matchAll(/^\s{4}id: "(\w+)"/gm)].map((m) => m[1]);
  assert.deepEqual(ids, ["potenz", "wurzel", "logistisch"], "√(x²) ist die ZWEITE Voreinstellung");
  const hesse = readFileSync(join(root, "src/chapters/10-differentialrechnung/widgets/S107Hesse.tsx"), "utf8");
  assert.match(hesse, /name: "Eigenwerte 3 und 0"[^}]*l1: 3, l2: 0,/, "Grenzfall-Knopf setzt λ = (3, 0)");
  assert.match(hesse, /name: "Minimum \(Schale\)"[^}]*l1: 2, l2: 8, grad: 0/);
  // Selbsttest 10.6: h(x) = (2x+1)⁴ bei x = 0,3; Gegenprobe mit ε = 1e-6
  const hf = (x) => (2 * x + 1) ** 4;
  nah(8 * 1.6 ** 3, 32.768, 1e-12);
  const num = (hf(0.3 + 1e-6) - hf(0.3 - 1e-6)) / 2e-6;
  assert.ok(Math.abs(num - 32.768) < 5e-8, `Gegenprobe ${num}`);
}

// --- S107, Konvexität: Hesse-Matrix der Ridge-Zielfunktion (Gegenprüfung) -------------
// ℓ(β) = ‖y − Xβ‖² + λ‖β‖², Gradient 2(XᵀXβ − Xᵀy + λβ)ᵀ, Hesse-Matrix 2(XᵀX + λI)
{
  const X = [[1, 1], [1, 2], [1, 3]], y = [1, 2, 2];
  const XtX = [[3, 6], [6, 14]], Xty = [5, 11];
  for (const lam of [0, 1.5]) {
    const grad = (b) => [0, 1].map((i) => 2 * (XtX[i][0] * b[0] + XtX[i][1] * b[1] - Xty[i] + lam * b[i]));
    const b0 = [0.5, 0.4];
    if (lam === 1.5) { nah(grad(b0)[0], -0.7, 1e-12); nah(grad(b0)[1], -3.6, 1e-12); } // Zahlen aus S106
    const Hl = [[2 * (3 + lam), 12], [12, 2 * (14 + lam)]];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const bp = [...b0], bm = [...b0]; bp[i] += 1e-5; bm[i] -= 1e-5;
      nah((grad(bp)[j] - grad(bm)[j]) / 2e-5, Hl[i][j], 1e-6, `Ridge-Hesse[${i}][${j}]`);
    }
    for (const h of [[1, 0], [2, -1], [-0.3, 0.7], [14, -6]]) {
      const Xh = X.map((z) => z[0] * h[0] + z[1] * h[1]);
      const q = h[0] * (XtX[0][0] * h[0] + XtX[0][1] * h[1]) + h[1] * (XtX[1][0] * h[0] + XtX[1][1] * h[1]);
      nah(q, Xh.reduce((s, v) => s + v * v, 0), 1e-9, "hᵀXᵀXh = ‖Xh‖²");
      const qH = h[0] * (Hl[0][0] * h[0] + Hl[0][1] * h[1]) + h[1] * (Hl[1][0] * h[0] + Hl[1][1] * h[1]);
      assert.ok(qH >= 0, "Ridge-Hesse-Matrix positiv semidefinit");
    }
  }
}

console.log("10c-kettenregel-hesse: alle Prüfungen bestanden");
