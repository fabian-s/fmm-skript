/**
 * Randbild zu S106, Satz „Produktregel" (skalarer Fall): Rechteck mit den
 * Seiten f(x) und g(x); wächst x um h, kommen die Streifen f'(x)h · g(x) und
 * f(x) · g'(x)h (grün) und die Ecke f'(x)h · g'(x)h (rot, Ordnung h²) dazu.
 * Seitenlängen frei gewählt, keine Zahlen im Bild.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 160,
    alt: "Ein großes Rechteck mit der Breite f(x) und der Höhe g(x). Rechts daneben ein schmaler grüner Streifen der Breite f'(x)h, oben ein flacher grüner Streifen der Höhe g'(x)h, oben rechts eine kleine rote Ecke von der Größenordnung h².",
  });
  const { C } = k;
  const x0 = 58; // linke Kante
  const yb = 122; // untere Kante
  const F = 118;
  const G = 92;
  const dF = 28;
  const dG = 22;
  const top = yb - G;
  // Flächen
  k.rect(x0, top, F, G, { color: C.blau, width: 1.4, fill: C.blau, opacity: 0.15 });
  k.rect(x0, top, F, G, { color: C.blau, width: 1.4 });
  k.rect(x0 + F, top, dF, G, { color: "none", width: 0, fill: C.gruen, opacity: 0.25 });
  k.rect(x0 + F, top, dF, G, { color: C.gruen, width: 1.4 });
  k.rect(x0, top - dG, F, dG, { color: "none", width: 0, fill: C.gruen, opacity: 0.25 });
  k.rect(x0, top - dG, F, dG, { color: C.gruen, width: 1.4 });
  k.rect(x0 + F, top - dG, dF, dG, { color: "none", width: 0, fill: C.rot, opacity: 0.3 });
  k.rect(x0 + F, top - dG, dF, dG, { color: C.rot, width: 1.4 });
  k.tex("\\cred{\\sim h^2}", x0 + F + dF + 4, top - dG / 2, { anchor: "l", size: 13 });
  k.tex("\\cblue{f(x)\\,g(x)}", x0 + F / 2, top + G / 2, { size: 15 });

  // Seitenmaße unten und links
  const yl = yb + 6;
  k.line(x0, yl, x0 + F - 1, yl, { color: C.blau, width: 1.2 });
  k.line(x0 + F + 1, yl, x0 + F + dF, yl, { color: C.gruen, width: 1.2 });
  k.tex("\\cblue{f(x)}", x0 + F / 2, yl + 4, { anchor: "t", size: 14 });
  k.tex("\\cgreen{f'(x)h}", x0 + F + dF / 2 + 6, yl + 4, { anchor: "t", size: 14 });
  const xl = x0 - 6;
  k.line(xl, top + 1, xl, yb, { color: C.blau, width: 1.2 });
  k.line(xl, top - dG, xl, top - 1, { color: C.gruen, width: 1.2 });
  k.tex("\\cblue{g(x)}", xl - 4, top + G / 2, { anchor: "r", size: 14 });
  k.tex("\\cgreen{g'(x)h}", xl - 4, top - dG / 2, { anchor: "r", size: 14 });
  return k.svg();
}
