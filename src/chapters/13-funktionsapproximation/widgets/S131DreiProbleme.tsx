/**
 * F1 — DIE EINE EINSICHT: Approximation, Interpolation und Glättung stellen
 * verschiedene Forderungen an dieselben Funktionswerte.
 * FARBROLLEN: Daten blau, Schätzer/Interpolant grün, Residuen rot, wahre
 * Funktion neutral grau.
 * PROVENIENZ: Eigenbau als Ersatz der drei Folienbilder; fester, deterministischer
 * Rauschvektor.
 * VERIFIZIERTE ZAHLEN: f liegt auf [0,1] in [0,220; 0,780]; g verschwindet an
 * 0;0,2;…;1; bei sigma ≤ 0,12 liegen die 12 Beobachtungen in [0,180;0,957]
 * und ihr RMS-Abstand ist sigma.
 * Geprüft mit verify-hdr.mjs, 2026-08-20.
 */
import { useState, type ReactNode } from "react";
import { Aufgabe, FMM_COLORS, M, Slider, Verdikt, W_BUTTON, W_BUTTON_AKTIV, fmtDe } from "../../../lib";

/**
 * Die drei Problemvarianten aus §13.1 als drei Tafeln nebeneinander
 * (Ersatz fuer die Folienbilder resources/problems-approx, problems-interp,
 * problems-smooth).
 *
 * Alles ist deterministisch: die Kurven kommen aus geschlossenen Formeln,
 * die Rauschwerte z_i stammen aus einem EINMAL in node gezogenen, hier fest
 * eingebetteten Vektor (kein Math.random im Render). z_i ist auf Mittelwert
 * 0 und Streuung 1 normiert, das Rausch-Niveau sigma skaliert es.
 *
 * Nachgerechnet (node, scripts/verify/HDR/verify-hdr.mjs, 2026-08-20):
 *  - f(x) = 0,5 + 0,28 sin(2 pi x - 0,9) laeuft auf [0,1] zwischen 0,220
 *    und 0,780, mit sigma <= 0,12 bleiben alle y_i in [0,180; 0,957] und
 *    damit im Bildausschnitt.
 *  - g(x) = 0,06 sin(5 pi x) verschwindet an allen Knoten 0; 0,2; ...; 1
 *    (numerisch < 1e-16), die gruene Kurve der mittleren Tafel interpoliert
 *    also exakt.
 *  - RMS-Abstand der Punkte zur wahren Funktion ist exakt sigma (weil die
 *    z_i auf RMS 1 normiert sind).
 *
 * Glaettungstafel (Phase B, 2026-12-16): wahlweise ohne Kurve, mit dem
 * Polygonzug durch alle zwoelf Punkte oder mit einer KQ-Anpassung durch ein
 * Polynom vom Grad 4 (fuenf Koeffizienten). Nachgerechnet (node,
 * scripts/verify/DID12/13-phaseB-widgets.mjs, 2026-12-16; Wortlaut in
 * reviews/didaktik-2026-12-15/B-13.md), groesster Abstand zu f auf
 * [x_1, x_12] = [0,042; 0,958]:
 *   sigma = 0:    Polygonzug 0,009, Grad-4-KQ 0,019
 *   sigma = 0,07: Polygonzug 0,153, Grad-4-KQ 0,072
 *   sigma = 0,12: Polygonzug 0,262, Grad-4-KQ 0,113
 * Die geglaettete Kurve liegt fuer alle sigma in [0,19; 0,79], also im Bild.
 *
 * Farbcode Kapitel 13: Daten blau, Schaetzer/Interpolant gruen,
 * Problemzone (hier die Residuen) rot; die unbekannte wahre Funktion f
 * bleibt neutral grau.
 * R5-Nachprüfung: scripts/verify/R5/verify-r5-claims.mjs, 2026-08-20.
 */

const { blau: DATEN, gruen: SCHAETZER, rot: FEHLER, grau: WAHR, hellgrau: RAHMEN } = FMM_COLORS;

const W = 210;
const H = 150;
const PL = 24;
const PR = 8;
const PT = 10;
const PB = 18;

const sx = (x: number) => PL + x * (W - PL - PR);
const sy = (y: number) => H - PB - y * (H - PB - PT);

/** Die (unbekannte) datenerzeugende Funktion aller drei Tafeln. */
const AMPLITUDE = 0.28;
const f = (x: number) => 0.5 + AMPLITUDE * Math.sin(2 * Math.PI * x - 0.9);

/** Stuetzstellen der Interpolationstafel: sechs gleichabstaendige Knoten. */
const KNOTEN = [0, 0.2, 0.4, 0.6, 0.8, 1];

/** Verschiebt die Interpolationstafel zwischen den Knoten, an den Knoten null. */
const g = (x: number) => 0.06 * Math.sin(5 * Math.PI * x);

/** Beobachtungsstellen und fester Rauschvektor der Glaettungstafel. */
const XOBS = [0.042, 0.125, 0.208, 0.292, 0.375, 0.458, 0.542, 0.625, 0.708, 0.792, 0.875, 0.958];
const ZOBS_ROH = [-0.245, -0.912, -0.221, -2.183, 0.304, 1.66, 0.197, -0.441, 1.272, 1.185, -0.348, -0.267];
const Z_RMS = Math.sqrt(ZOBS_ROH.reduce((summe, z) => summe + z * z, 0) / ZOBS_ROH.length);
const ZOBS = ZOBS_ROH.map((z) => z / Z_RMS);

const fmt = fmtDe;

/** Kleinste-Quadrate-Polynom vom Grad `grad` durch (xs, ys); Normalengleichungen
 *  mit Gauss-Elimination (5×5, gut genug fuer zwoelf Punkte auf [0, 1]). */
function kqPolynom(xs: number[], ys: number[], grad: number): (x: number) => number {
  const k = grad + 1;
  const A = Array.from({ length: k }, () => new Array<number>(k).fill(0));
  const b = new Array<number>(k).fill(0);
  xs.forEach((x, i) => {
    for (let r = 0; r < k; r++) {
      b[r] += x ** r * ys[i];
      for (let c = 0; c < k; c++) A[r][c] += x ** (r + c);
    }
  });
  for (let i = 0; i < k; i++) {
    for (let j = i + 1; j < k; j++) {
      const m = A[j][i] / A[i][i];
      for (let c = i; c < k; c++) A[j][c] -= m * A[i][c];
      b[j] -= m * b[i];
    }
  }
  const koef = new Array<number>(k).fill(0);
  for (let i = k - 1; i >= 0; i--) {
    let summe = b[i];
    for (let j = i + 1; j < k; j++) summe -= A[i][j] * koef[j];
    koef[i] = summe / A[i][i];
  }
  return (x) => koef.reduce((summe, c, j) => summe + c * x ** j, 0);
}

/** Polygonzug durch (xs, ys), ausserhalb [xs[0], xs[last]] nicht definiert. */
function polygonzug(xs: number[], ys: number[]): (x: number) => number {
  return (x) => {
    if (x < xs[0] || x > xs[xs.length - 1]) return NaN;
    let j = 0;
    while (j < xs.length - 2 && x > xs[j + 1]) j++;
    const t = (x - xs[j]) / (xs[j + 1] - xs[j]);
    return ys[j] + t * (ys[j + 1] - ys[j]);
  };
}

type KurvenModus = "keine" | "alle" | "glatt";
const MODI: [KurvenModus, string][] = [
  ["keine", "ohne Kurve"],
  ["alle", "Kurve durch alle Punkte"],
  ["glatt", "geglättete Kurve"],
];

/** Polylinie einer Funktion ueber [0, 1] als SVG-points-String. */
function kurve(fn: (x: number) => number): string {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = i / 120;
    const y = fn(x);
    if (!Number.isFinite(y)) continue;
    pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
  }
  return pts.join(" ");
}

function Achsen() {
  return (
    <g>
      <line x1={sx(0)} y1={sy(0)} x2={sx(1)} y2={sy(0)} stroke={RAHMEN} strokeWidth={1} />
      <line x1={sx(0)} y1={sy(0)} x2={sx(0)} y2={sy(1)} stroke={RAHMEN} strokeWidth={1} />
      <text x={sx(0)} y={H - 5} fontSize={9} fill={WAHR} textAnchor="middle">
        0
      </text>
      <text x={sx(1)} y={H - 5} fontSize={9} fill={WAHR} textAnchor="middle">
        1
      </text>
      <text x={sx(0.5)} y={H - 5} fontSize={9} fill={WAHR} textAnchor="middle">
        x
      </text>
      <text x={PL - 4} y={sy(0) + 3} fontSize={9} fill={WAHR} textAnchor="end">
        0
      </text>
      <text x={PL - 4} y={sy(1) + 3} fontSize={9} fill={WAHR} textAnchor="end">
        1
      </text>
      <text x={PL - 4} y={sy(0.5) + 3} fontSize={9} fill={WAHR} textAnchor="end">
        y
      </text>
    </g>
  );
}

function Tafel({
  titel,
  formula,
  beschreibung,
  children,
}: {
  titel: string;
  formula: string;
  beschreibung: string;
  children: ReactNode;
}) {
  return (
    <div className="w-[210px] max-w-full min-w-0 grow-0">
      <p className="mb-1 text-center text-sm font-medium">{titel}</p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        className="h-auto w-full rounded border border-slate-300 bg-[var(--w-bg)] dark:border-slate-600"
        role="img"
        aria-label={beschreibung}
      >
        <Achsen />
        {children}
      </svg>
      <p className="mt-1 text-center text-sm">
        <M>{formula}</M>
      </p>
    </div>
  );
}

/** Drei Tafeln: Approximation, Interpolation, Glaettung. */
export function DreiProbleme() {
  const [sigma, setSigma] = useState(0.07);
  const [modus, setModus] = useState<KurvenModus>("alle");
  const yObs = XOBS.map((x, i) => f(x) + sigma * ZOBS[i]);
  const fDach =
    modus === "alle" ? polygonzug(XOBS, yObs) : modus === "glatt" ? kqPolynom(XOBS, yObs, 4) : null;
  // groesster Abstand der gruenen Kurve zu f auf [x_1, x_12]
  let abstandKurve = 0;
  if (fDach) {
    const a = XOBS[0];
    const b = XOBS[XOBS.length - 1];
    for (let i = 0; i <= 1000; i++) {
      const x = a + (i / 1000) * (b - a);
      abstandKurve = Math.max(abstandKurve, Math.abs(fDach(x) - f(x)));
    }
  }
  const rms = Math.sqrt(yObs.reduce((s, y, i) => s + (y - f(XOBS[i])) ** 2, 0) / XOBS.length);
  const groesster = yObs.reduce(
    (best, y, i) => (Math.abs(y - f(XOBS[i])) > best.d ? { d: Math.abs(y - f(XOBS[i])), x: XOBS[i] } : best),
    { d: 0, x: 0 },
  );
  // Dritte Zustandsklasse zwischen „rauschfrei" und „deutlich verrauscht":
  // Rauschen unter einem Zehntel der Signalamplitude.
  const klein = sigma > 0 && rms < 0.1 * AMPLITUDE;
  return (
    <div className="my-2">
      <Aufgabe>Schieben wir das Rauschen auf null und vergleichen die drei Aufgaben.</Aufgabe>
      <div className="pb-1">
        <div className="mx-auto flex flex-wrap items-start justify-center gap-4">
          <Tafel
            titel="Approximation"
            formula={"\\left\\|f - \\wh{f}\\right\\| \\text{ möglichst klein}"}
            beschreibung="Approximation: die wahre Funktion grau gestrichelt, der Approximant grün leicht daneben, keine Datenpunkte."
          >
          <polyline points={kurve(f)} fill="none" stroke={WAHR} strokeWidth={1.5} strokeDasharray="5 3" />
          <polyline
            points={kurve((x) => f(x) + 0.045 * Math.sin(4 * Math.PI * x + 1))}
            fill="none"
            stroke={SCHAETZER}
            strokeWidth={2}
          />
          </Tafel>
          <Tafel
            titel="Interpolation"
            formula={"\\wh{f}(x_i) = y_i \\ \\ \\forall i"}
            beschreibung="Interpolation: der grüne Interpolant trifft die sechs blauen Knoten exakt, weicht dazwischen aber sichtbar von der grauen wahren Funktion ab."
          >
          <polyline points={kurve(f)} fill="none" stroke={WAHR} strokeWidth={1.5} strokeDasharray="5 3" />
          <polyline points={kurve((x) => f(x) + g(x))} fill="none" stroke={SCHAETZER} strokeWidth={2} />
          {KNOTEN.map((x) => (
            <circle key={x} cx={sx(x)} cy={sy(f(x))} r={3.5} fill={DATEN} />
          ))}
          </Tafel>
          <Tafel
            titel="Glättung"
            formula={"y_i = f(x_i) + \\eps_i \\ \\ \\forall i"}
            beschreibung={`Glättung: zwölf blaue Beobachtungen streuen mit σ = ${fmt(sigma, 3)} um die graue wahre Funktion; rote Strecken markieren die Abstände${modus === "alle" ? "; grün der Polygonzug durch alle Punkte" : modus === "glatt" ? "; grün eine geglättete Kurve" : ""}.`}
          >
          <polyline points={kurve(f)} fill="none" stroke={WAHR} strokeWidth={1.5} strokeDasharray="5 3" />
          {sigma > 0 && XOBS.map((x, i) => (
            <line
              key={`r${x}`}
              x1={sx(x)}
              y1={sy(f(x))}
              x2={sx(x)}
              y2={sy(yObs[i])}
              stroke={FEHLER}
              strokeWidth={1.5}
            />
          ))}
          {fDach ? (
            <polyline
              points={kurve((x) => (x < XOBS[0] || x > XOBS[XOBS.length - 1] ? NaN : fDach(x)))}
              fill="none"
              stroke={SCHAETZER}
              strokeWidth={2}
            />
          ) : null}
          {XOBS.map((x, i) => (
            <circle key={x} cx={sx(x)} cy={sy(yObs[i])} r={3.5} fill={DATEN} />
          ))}
          </Tafel>
        </div>
      </div>
      <p className="mt-2 text-sm">
        Grau gestrichelt läuft die Funktion <M>{"f"}</M>, die wir treffen
        wollen, grün unser <M>{"\\wh{f}"}</M>, blau die Datenpunkte.
        {sigma > 0 ? (
          <>
            {" "}
            In der Tafel „Glättung“ sind die roten Strecken die Fehler{" "}
            <M>{"\\eps_i"}</M>.
          </>
        ) : (
          <>
            {" "}
            In der Tafel „Glättung“ liegen bei <M>{"\\sigma = 0"}</M> alle
            Beobachtungen auf <M>{"f"}</M>, rote Strecken gibt es keine.
          </>
        )}{" "}
        Die grüne Kurve dort ist entweder der Polygonzug durch alle zwölf
        Punkte oder ein Polynom vom Grad 4, das wir mit kleinsten Quadraten an
        die Punkte anpassen.
      </p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Grüne Kurve in der Tafel Glättung">
        {MODI.map(([id, text]) => (
          <button
            key={id}
            type="button"
            className={modus === id ? W_BUTTON_AKTIV : W_BUTTON}
            aria-pressed={modus === id}
            onClick={() => setModus(id)}
          >
            {text}
          </button>
        ))}
      </div>
      <Slider
        label="σ (Rauschen)"
        value={sigma}
        onChange={setSigma}
        min={0}
        max={0.12}
        step={0.005}
        fmt={(v) => fmt(v, 3)}
      />
      <Verdikt className="mt-1" kind={sigma === 0 ? "ok" : klein ? "neutral" : "warn"}>
        {sigma === 0 ? (
          "Bei σ = 0 liegen alle zwölf Punkte exakt auf der wahren Funktion. Dann sind die Funktionswerte rauschfrei und dürfen interpoliert werden."
        ) : (
          <>
            Mittlerer Abstand der Punkte zur wahren Funktion (quadratisches Mittel):{" "}
            <span className="font-mono">{fmt(rms, 3)}</span>, der größte Einzelabstand{" "}
            <span className="font-mono" style={{ color: FEHLER }}>
              {fmt(groesster.d, 3)}
            </span>{" "}
            bei <span className="font-mono">x = {fmt(groesster.x, 3)}</span>.{" "}
            {klein
              ? `Das Rauschen ist klein gegen die Signalamplitude ${fmt(AMPLITUDE, 2)}: Eine Kurve durch alle Punkte kostet hier wenig, richtig ist sie trotzdem nicht mehr.`
              : "Solange σ groß genug ist, um die Punkte sichtbar von f wegzuziehen, wäre eine Kurve durch alle Punkte die falsche Antwort, denn sie würde das Rauschen mitzeichnen."}
          </>
        )}
        {fDach ? (
          <>
            {" "}
            {modus === "alle" ? "Der Polygonzug durch alle Punkte" : "Die geglättete Kurve"} liegt zwischen
            dem ersten und dem letzten Punkt bis zu{" "}
            <span className="font-mono">{fmt(abstandKurve, 3)}</span> von <M>{"f"}</M> entfernt.
          </>
        ) : null}
      </Verdikt>
    </div>
  );
}
