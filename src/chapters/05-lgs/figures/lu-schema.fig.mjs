/**
 * Randbild zu S53, @definition:lu-zerlegung: A = LU als Formenschema für
 * n = 4 (frei gewählt). L: Einsen auf der Diagonalen, darunter die
 * Multiplikatoren l_ik (grün wie in S53), darüber Nullen. U: obere
 * Dreiecksmatrix, Diagonale u_ii rot (Pivots, wie in S53).
 */
import { formen } from "./_formen.mjs";

export default async function ({ figure }) {
  const n = 4;
  const c = 15;
  const k = await figure({
    w: 240,
    h: 106,
    alt: "Formenschema A gleich L mal U für 4 mal 4 Zellen: A ist voll besetzt. L hat Einsen auf der Diagonalen, grüne Einträge l_ik darunter und Nullen darüber. U ist obere Dreiecksmatrix mit roter Diagonale u_ii und Nullen darunter.",
  });
  const { C } = k;
  const top = 26;
  const s = n * c;

  const xA = 6;
  formen(k, xA, top, n, n, c, () => "voll");
  k.tex("\\bA", xA + s / 2, top - 7, { anchor: "b" });
  k.tex("n \\times n", xA + s / 2, top + s + 6, { anchor: "t", color: C.achse, size: 13 });

  k.tex("=", xA + s + 14, top + s / 2, { size: 18 });

  const xL = xA + s + 28;
  const L = formen(k, xL, top, n, n, c, (i, j) => (i === j ? "voll" : i > j ? C.gruen : "leer"));
  for (let i = 0; i < n; i++) k.tex("1", L.cx(i), L.cy(i), { size: 11 });
  k.tex("\\bL", xL + s / 2, top - 7, { anchor: "b" });
  k.tex("l_{ik}", xL + s / 2, top + s + 6, { anchor: "t", color: C.gruen, size: 14 });

  const xU = xL + s + 10;
  formen(k, xU, top, n, n, c, (i, j) => (i === j ? C.rot : i < j ? "voll" : "leer"), { tint: 0.45 });
  k.tex("\\bU", xU + s / 2, top - 7, { anchor: "b" });
  k.tex("u_{ii}", xU + s / 2, top + s + 6, { anchor: "t", color: C.rot, size: 14 });

  return k.svg();
}
