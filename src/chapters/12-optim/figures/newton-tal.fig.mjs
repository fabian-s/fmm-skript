/**
 * Randbild zu S124 (@bemerkung:warum-newton-die-kondition-nicht-spuert): dasselbe
 * Tal wie zickzack-tal (S123); zusätzlich der Newton-Schritt d = (−5, −1) vom
 * Start (5; 1) direkt ins Minimum. Zeichnung gemeinsam, siehe _tal.mjs.
 */
import { W, H, START, tal, zeichneGd, zeichneMinimum, newtonSchritt, startLabel } from "./_tal.mjs";

export default async function ({ figure }) {
  const k = await figure({
    w: W,
    h: H,
    alt: "Dasselbe schmale Tal mit elliptischen Höhenlinien wie beim Zickzack-Bild. Vom Startpunkt (5, 1) führt ein einziger Pfeil, der Newton-Schritt, geradewegs ins Minimum im Nullpunkt; daneben der pendelnde Weg des Gradientenabstiegs.",
  });
  const { C } = k;
  const s = tal(k);
  // Gradientenabstieg zurückgenommen, der Newton-Schritt liegt obenauf
  k.raw('<g opacity="0.55">');
  zeichneGd(k, s, { label: false });
  k.raw("</g>");
  startLabel(k, s.P);
  const d = newtonSchritt(START);
  const a = s.P(START);
  const b = s.P([START[0] + d[0], START[1] + d[1]]);
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const stop = 4.5 / len; // Spitze endet am Rand des grünen Punkts
  k.arrow(...a, b[0] + (a[0] - b[0]) * stop, b[1] + (a[1] - b[1]) * stop, { color: C.orange, width: 2.2, head: 8 });
  k.tex("\\bd", (a[0] + b[0]) / 2 - 2, (a[1] + b[1]) / 2 - 4, { anchor: "br", color: C.orange, size: 15 });
  zeichneMinimum(k, s);
  return k.svg();
}
