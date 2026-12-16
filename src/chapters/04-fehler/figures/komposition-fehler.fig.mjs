/**
 * Breites Bild zu S43 (Fehlerfortpflanzung in einer Komposition f = h ∘ g):
 * oben die exakte Kette x → y → h(y) = f(x), darunter die berechnete:
 * x → ỹ = g̃(x), von dort exakt h(ỹ) bzw. berechnet h̃(ỹ) = f̃(x).
 * η_g (Zwischenfehler, orange) wird von h um κ_rel(h, y) verstärkt;
 * η_h (Fehler des zweiten Schritts, rot) kommt erst am Ende dazu.
 * Farben wie in der Fehlerzerlegung @eq:eq-4-1-1 (Folgefehler orange,
 * Algorithmusfehler rot). Keine Zahlen.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 600,
    h: 200,
    alt: "Kettendiagramm. Oben: x, Pfeil g nach y, Pfeil h nach h(y) gleich f(x). Darunter: von x Pfeil g-Schlange nach y-Schlange, von dort Pfeil h nach h(y-Schlange) und Pfeil h-Schlange nach h-Schlange(y-Schlange) gleich f-Schlange(x). Senkrechte Fehlerklammern: eta_g zwischen y und y-Schlange, verstärkt um kappa_rel(h, y) zwischen h(y) und h(y-Schlange), und eta_h zwischen h(y-Schlange) und h-Schlange(y-Schlange).",
  });
  const { C } = k;
  const X = [40, 215, 400];
  const Y = [30, 100, 165];
  const node = (s, x, y, opt = {}) => k.tex(s, x, y, { anchor: "c", size: 16, ...opt });

  // Knoten
  node("\\bx", X[0], (Y[0] + Y[1]) / 2);
  node("\\by", X[1], Y[0]);
  node("\\wt{\\by}", X[1], Y[1]);
  node("h(\\by) = f(\\bx)", X[2] + 22, Y[0]);
  node("h(\\wt{\\by})", X[2], Y[1]);
  node("\\wt{h}(\\wt{\\by}) = \\wt{f}(\\bx)", X[2] + 22, Y[2]);

  // Pfeile
  const mid = (Y[0] + Y[1]) / 2;
  k.arrow(X[0] + 14, mid - 6, X[1] - 16, Y[0] + 3, { color: C.gruen, width: 1.6 });
  k.tex("g", (X[0] + X[1]) / 2, (mid + Y[0]) / 2 - 6, { anchor: "b", color: C.gruen, size: 15 });
  k.arrow(X[0] + 14, mid + 6, X[1] - 16, Y[1] - 3, { color: C.blau, width: 1.6 });
  k.tex("\\wt{g}", (X[0] + X[1]) / 2, (mid + Y[1]) / 2 + 6, { anchor: "t", color: C.blau, size: 15 });
  k.arrow(X[1] + 16, Y[0], X[2] - 34, Y[0], { color: C.gruen, width: 1.6 });
  k.tex("h", (X[1] + X[2]) / 2 - 8, Y[0] - 5, { anchor: "b", color: C.gruen, size: 15 });
  k.arrow(X[1] + 16, Y[1], X[2] - 34, Y[1], { color: C.gruen, width: 1.6 });
  k.tex("h", (X[1] + X[2]) / 2 - 8, Y[1] - 5, { anchor: "b", color: C.gruen, size: 15 });
  k.arrow(X[1] + 14, Y[1] + 10, X[2] - 46, Y[2] - 4, { color: C.blau, width: 1.6 });
  k.tex("\\wt{h}", (X[1] + X[2]) / 2 - 18, (Y[1] + Y[2]) / 2 + 8, { anchor: "t", color: C.blau, size: 15 });

  // Fehlerklammern (senkrecht)
  const brace = (x, y0, y1, color, lab, side = "r") => {
    const t = 5;
    const d = side === "r" ? 1 : -1;
    k.poly(
      [
        [x - d * t, y0],
        [x, y0],
        [x, y1],
        [x - d * t, y1],
      ],
      { color, width: 1.8 }
    );
    k.tex(lab, x + d * 7, (y0 + y1) / 2, { anchor: side === "r" ? "l" : "r", color, size: 15 });
  };
  brace(X[1] + 2, Y[0] + 12, Y[1] - 13, C.orange, "\\eta_g", "l");
  // verstärkter Zwischenfehler zwischen h(y) und h(ỹ)
  brace(X[2] + 46, Y[0] + 12, Y[1] - 12, C.orange, "\\lesssim \\kappa_{rel}(h, \\by)\\, \\eta_g");
  brace(X[2] + 46, Y[1] + 12, Y[2] - 12, C.rot, "\\eta_h");
  return k.svg();
}
