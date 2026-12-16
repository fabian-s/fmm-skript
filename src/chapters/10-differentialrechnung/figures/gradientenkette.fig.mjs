/**
 * Breites Bild zu S103, Bemerkung „Die Gradientenkette eines Netzes": die
 * Kette x → f1 → z1 → … → f4 → ŷ → L mit K = 4 und k = 2 (frei gewählt).
 * Über jeder Schicht der Faktor, den sie zu ∂L/∂θ2 beiträgt: ∂L/∂ŷ, J_{f4},
 * J_{f3} (orange wie im Text) und ∂f2/∂θ2; J_{f2} gehört NICHT dazu (rot
 * gestrichen), f1 trägt nichts bei. Unten die Richtung der Backpropagation.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 640,
    h: 222,
    alt: "Kette aus Kästen von links nach rechts: x, Schicht f1, z1, Schicht f2, z2, Schicht f3, z3, Schicht f4, y-Dach und die Verlustfunktion L. Von unten führen Pfeile mit den Parametern theta1 bis theta4 in die Schichten, theta2 hervorgehoben. Über L, f4, f3 und f2 stehen die Faktoren der Ableitung von L nach theta2: die Ableitung von L nach y-Dach, die Jacobimatrizen von f4 und f3 und die Ableitung von f2 nach theta2. Über f2 zusätzlich die rot durchgestrichene Jacobimatrix von f2; über f1 kein Faktor. Ein Pfeil unten zeigt von rechts nach links: Backpropagation.",
  });
  const { C } = k;
  const X = (i) => 24 + 64 * i;
  const yc = 118; // Mitte der Kette
  const bw = 40;
  const bh = 30;
  const nodes = ["\\bx", "f_1", "\\bz_1", "f_2", "\\bz_2", "f_3", "\\bz_3", "f_4", "\\wh{\\by}", "L"];
  const isBox = (i) => i % 2 === 1 || i === 9;
  for (let i = 0; i < nodes.length; i++) {
    const x = X(i);
    if (isBox(i)) {
      k.rect(x - bw / 2, yc - bh / 2, bw, bh, { color: C.text, width: 1.4, rx: 4, fill: C.grund });
      k.tex(nodes[i], x, yc, { size: 16 });
    } else k.tex(nodes[i], x, yc, { size: 16 });
    if (i < nodes.length - 1) {
      const x1 = x + (isBox(i) ? bw / 2 : 12) + 2;
      const x2 = X(i + 1) - (isBox(i + 1) ? bw / 2 : 12) - 2;
      k.arrow(x1, yc, x2, yc, { color: C.text, width: 1.3, head: 6 });
    }
  }
  // Parameter von unten
  for (let j = 1; j <= 4; j++) {
    const x = X(2 * j - 1);
    const col = j === 2 ? C.text : C.blass;
    k.arrow(x, yc + 46, x, yc + bh / 2 + 2, { color: col, width: j === 2 ? 1.8 : 1.2, head: 6 });
    k.tex(`\\btheta_${j}`, x, yc + 50, { anchor: "t", size: 15, color: col });
  }
  // Faktoren von ∂L/∂θ2 über den Schichten
  const yf = 62;
  const fac = [
    [9, "\\dfrac{\\partial L}{\\partial \\wh{\\by}}", C.text],
    [7, "\\bJ_{f_4}", C.orange],
    [5, "\\bJ_{f_3}", C.orange],
    [3, "\\dfrac{\\partial f_2}{\\partial \\btheta_2}", C.text],
  ];
  for (const [i, s, col] of fac) {
    const b = k.tex(s, X(i), yf, { size: 15, color: col });
    k.line(X(i), b.top + b.height + 3, X(i), yc - bh / 2 - 3, { color: C.blass, width: 1, dash: "2 3" });
  }
  // J_{f2} gehört nicht dazu
  const b2 = k.tex("\\bJ_{f_2}", X(3), 20, { size: 15, color: C.rot });
  k.line(b2.left - 3, b2.top + b2.height + 2, b2.left + b2.width + 3, b2.top - 2, { color: C.rot, width: 1.6 });
  k.tex("\\text{kein Faktor}", X(1), yf, { size: 13, color: C.blass });
  // Backpropagation: von rechts nach links
  const yb = k.h - 14;
  k.arrow(X(9) + 8, yb, X(3) - 8, yb, { color: C.achse, width: 1.3, head: 7 });
  k.tex("\\text{Backpropagation}", (X(9) + X(3)) / 2, yb - 4, { anchor: "b", size: 13, color: C.achse, bg: true });
  return k.svg();
}
