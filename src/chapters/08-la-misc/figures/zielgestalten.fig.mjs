/**
 * Breites Bild zu S81, @bemerkung:welche-zielgestalt-welches-verfahren:
 * Besetzungsmuster 6 × 6 (Größe frei gewählt). Oben allgemein: voll →
 * Hessenbergform (einmalige Reduktion, @bemerkung:eigenwerte-aufwand) →
 * obere Dreiecksmatrix (Schur, Ziel der QR-Iteration). Unten symmetrisch:
 * voll → tridiagonal (Ziel von Lanczos; zugleich die symmetrische
 * Hessenbergform) → diagonal. Grün: Diagonale, auf der am Ziel die
 * Eigenwerte stehen.
 */
export default async function ({ figure }) {
  const n = 6;
  const c = 12;
  const S = n * c;
  const k = await figure({
    w: 460,
    h: 222,
    alt: "Zwei Reihen aus je drei Rastern mit 6 mal 6 Zellen, verbunden durch Pfeile. Oben: voll besetzt, Hessenbergform mit oberem Dreieck und einer Nebendiagonale darunter, obere Dreiecksmatrix mit grüner Diagonale. Unten: voll besetzt und symmetrisch, Tridiagonalmatrix, Diagonalmatrix mit grüner Diagonale.",
  });
  const { C } = k;

  const raster = (x0, y0, belegt, gruen) => {
    // belegte Zellen als ein Pfad je Farbe (Nullen bleiben leer; spart Bytes)
    let grau = "";
    let gr = "";
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        if (!belegt(i, j)) continue;
        const d = `M${x0 + j * c} ${y0 + i * c}h${c}v${c}h-${c}Z`;
        if (gruen && i === j) gr += d;
        else grau += d;
      }
    if (grau) k.path(grau, { color: C.achse, width: 0.6, fill: C.gitter });
    if (gr) k.path(gr, { color: C.achse, width: 0.6, fill: C.gruen });
    k.rect(x0, y0, S, S, { color: C.text, width: 1.3 });
  };

  const x0 = 30;
  const gap = 84;
  const xs = [x0, x0 + S + gap, x0 + 2 * (S + gap)];
  const pfeil = (y, i, lab) => {
    const a = xs[i] + S + 8;
    const b = xs[i + 1] - 8;
    k.arrow(a, y + S / 2, b, y + S / 2, { color: C.achse, width: 1.3, head: 6 });
    k.tex(lab, (a + b) / 2, y + S / 2 - 5, { anchor: "b", size: 13, color: C.text });
  };
  const reihe = (y, formen, pfeile) => {
    formen.forEach((f, i) => {
      raster(xs[i], y, f.b, f.g);
      k.tex(f.lab, xs[i] + S / 2, y + S + 6, { anchor: "t", size: 13 });
    });
    pfeile.forEach((lab, i) => pfeil(y, i, lab));
  };

  reihe(
    8,
    [
      { b: () => true, lab: "\\text{voll}" },
      { b: (i, j) => i <= j + 1, lab: "\\text{Hessenberg}" },
      { b: (i, j) => i <= j, lab: "\\text{Dreieck (Schur)}", g: true },
    ],
    ["\\text{Reduktion}", "\\text{QR-Iteration}"]
  );
  reihe(
    120,
    [
      { b: () => true, lab: "\\text{voll, symmetrisch}" },
      { b: (i, j) => Math.abs(i - j) <= 1, lab: "\\text{tridiagonal}" },
      { b: (i, j) => i === j, lab: "\\text{diagonal}", g: true },
    ],
    ["\\text{Reduktion}", "\\text{QR-Iteration}"]
  );

  return k.svg();
}
