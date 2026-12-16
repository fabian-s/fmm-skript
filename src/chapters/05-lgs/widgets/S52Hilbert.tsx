import { useMemo, useState } from "react";
import { Aufgabe, FMM_COLORS, LabeledPlot, Slider, Verdikt } from "../../../lib";

/**
 * Einsicht: Bei Hilbert-Matrizen wächst die Kondition rasch; der Umweg über
 * die explizite Inverse kann den Lösungsfehler zusätzlich stark vergrößern.
 * Farbrollen: direktes Lösen grün, explizite Inverse rot, Kondition neutral.
 * Provenienz: neu für dieses Skript.
 * Zahlen: vollständiger Reglerbereich n = 2, …, 11 in
 * scripts/verify/REV29/05-lgs-S52Hilbert.mjs, 2026-08-29 (unabhängige
 * Elimination ohne Pivotsuche plus exakte rationale Inverse als Gegenprobe);
 * n = 11 ergibt κ∞ = 1,2306 · 10¹⁵, Fehler 9,6588 · 10⁻³ bzw. 3,7311 · 10⁻¹.
 *
 * Phase B (2026-12-16): Die Frage „ab welcher Ordnung" verlangt den Vergleich
 * über n; deshalb zeigt ein kleiner Log-Plot κ∞·ε und beide Fehler für alle
 * n = 2, …, 11 (dieselbe Rechnung wie die Anzeigen), Marke beim eingestellten n.
 * Alle 30 Werte sind positiv (kleinster Fehler 6,7 · 10⁻¹⁶ bei n = 2), log₁₀
 * ist also überall definiert; κ∞·ε überschreitet 10⁻⁴ zwischen n = 8
 * (7,5 · 10⁻⁶) und n = 9 (2,4 · 10⁻⁴), wie im Text.
 */

/** Maschinengenauigkeit doppelter Genauigkeit. */
const EPS = 2.220446049250313e-16;

type Matrix = number[][];

function solve(A0: Matrix, B0: Matrix): Matrix {
  const A = A0.map((row) => row.slice());
  const B = B0.map((row) => row.slice());
  const n = A.length;
  const m = B[0].length;
  for (let k = 0; k < n; k++) {
    let pivot = k;
    for (let i = k + 1; i < n; i++) {
      if (Math.abs(A[i][k]) > Math.abs(A[pivot][k])) pivot = i;
    }
    [A[k], A[pivot]] = [A[pivot], A[k]];
    [B[k], B[pivot]] = [B[pivot], B[k]];
    for (let i = k + 1; i < n; i++) {
      const q = A[i][k] / A[k][k];
      A[i][k] = 0;
      for (let j = k + 1; j < n; j++) A[i][j] -= q * A[k][j];
      for (let j = 0; j < m; j++) B[i][j] -= q * B[k][j];
    }
  }
  const X = Array.from({ length: n }, () => Array(m).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let c = 0; c < m; c++) {
      let s = B[i][c];
      for (let j = i + 1; j < n; j++) s -= A[i][j] * X[j][c];
      X[i][c] = s / A[i][i];
    }
  }
  return X;
}

function hilbertEvidence(n: number) {
  const A = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => 1 / (i + j + 1))
  );
  const b = A.map((row) => [row.reduce((sum, value) => sum + value, 0)]);
  const I = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => Number(i === j))
  );
  const direct = solve(A, b).map((row) => row[0]);
  const inverse = solve(A, I);
  const viaInverse = inverse.map((row) =>
    row.reduce((sum, value, j) => sum + value * b[j][0], 0)
  );
  const error = (x: number[]) => Math.max(...x.map((value) => Math.abs(value - 1)));
  const normInf = (M: Matrix) =>
    Math.max(...M.map((row) => row.reduce((sum, value) => sum + Math.abs(value), 0)));
  return {
    kappa: normInf(A) * normInf(inverse),
    direct: error(direct),
    viaInverse: error(viaInverse),
  };
}

/** Exponent als Unicode-Hochzahl: Widget-Text läuft nicht durch MathJax. */
function hoch(e: number): string {
  const z = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  return (e < 0 ? "⁻" : "") + String(Math.abs(e)).split("").map((d) => z[Number(d)]).join("");
}

/** Mantisse · 10^Exponent wie im übrigen Skript (E5), nicht „2,70e1". */
function sci(value: number): string {
  if (value === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(value)));
  const m = value / 10 ** e;
  return `${m.toFixed(2).replace(".", ",")} · 10${hoch(e)}`;
}

function Readout({ label, value, color }: { label: string; value: number; color?: string }) {
  return <div className="rounded border border-slate-200 p-3 dark:border-slate-700">
    <div className="text-xs" style={{ color: "var(--w-muted)" }}>{label}</div>
    <div className="font-mono text-lg tabular-nums" style={{ color }}>{sci(value)}</div>
  </div>;
}

const N_ALLE = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export function HilbertInverseVergleich() {
  const [n, setN] = useState(11);
  const alle = useMemo(() => N_ALLE.map((k) => ({ n: k, ...hilbertEvidence(k) })), []);
  const result = alle[n - 2];
  const kurve = (wert: (r: (typeof alle)[number]) => number): [number, number][] =>
    alle.map((r) => [r.n, Math.log10(wert(r))]);
  const ratio = result.viaInverse / result.direct;
  // Schwelle mit Grund statt „n ≥ 9": κ∞ · ε misst, wie viel von den 16 Stellen
  // doppelter Genauigkeit die Kondition schon aufgefressen hat.
  const empfindlich = result.kappa * EPS > 1e-4;
  return <div>
    <Aufgabe>Verkleinern wir die Ordnung und beobachten, ab wann Rundungsfehler die beiden Rechenwege sichtbar trennen.</Aufgabe>
    <Slider label="Ordnung n" value={n} onChange={setN} min={2} max={11} step={1} marks={[2, 5, 8, 11]} />
    <div className="my-3 grid gap-2 sm:grid-cols-3">
      <Readout label="κ∞(Hₙ)" value={result.kappa} />
      <Readout label="relativer Fehler, direkt" value={result.direct} color={FMM_COLORS.gruen} />
      <Readout label="relativer Fehler, über Inverse" value={result.viaInverse} color={FMM_COLORS.rot} />
    </div>
    <LabeledPlot
      xLabel="Ordnung n"
      yLabel="log₁₀"
      series={[]}
      xDomain={[1.5, 11.5]}
      yDomain={[-16, 0]}
      width={440}
      height={220}
      hlines={[{ at: -4, color: FMM_COLORS.grau, dash: [2, 4], label: "10⁻⁴" }]}
      vlines={[{ at: n, color: "var(--w-axis)", dash: [3, 3] }]}
      polylines={[
        { pts: kurve((r) => r.kappa * EPS), color: FMM_COLORS.grau, dash: [5, 4], label: "κ∞ · ε" },
        { pts: kurve((r) => r.direct), color: FMM_COLORS.gruen, label: "direkt" },
        { pts: kurve((r) => r.viaInverse), color: FMM_COLORS.rot, label: "über Inverse" },
      ]}
      points={[
        { x: n, y: Math.log10(result.kappa * EPS), color: FMM_COLORS.grau, r: 4 },
        { x: n, y: Math.log10(result.direct), color: FMM_COLORS.gruen, r: 4 },
        { x: n, y: Math.log10(result.viaInverse), color: FMM_COLORS.rot, r: 4 },
      ]}
      ariaLabel="Logarithmischer Verlauf von κ∞ mal ε und der beiden relativen Fehler über die Ordnungen 2 bis 11; alle drei steigen etwa geradlinig, der Fehler über die Inverse liegt über dem direkten."
    />
    <p className="mb-2 text-xs" style={{ color: "var(--w-muted)" }}>
      <span style={{ color: FMM_COLORS.grau }}>gestrichelt</span> κ∞ · ε,{" "}
      <span style={{ color: FMM_COLORS.gruen }}>grün</span> relativer Fehler direkt,{" "}
      <span style={{ color: FMM_COLORS.rot }}>rot</span> über die Inverse; Punkte beim eingestellten n.
    </p>
    <Verdikt kind={empfindlich ? "warn" : "neutral"}>
      {empfindlich
        ? `Ab hier überschreitet κ∞ · ε den Wert 10⁻⁴ (aktuell ${sci(result.kappa * EPS)}): Von den rund 16 Dezimalstellen doppelter Genauigkeit bleiben höchstens vier. Die Matrix ist in dieser Arithmetik stark empfindlich, und der Inversenweg hat hier den ${ratio.toFixed(1).replace(".", ",")}-fachen relativen Fehler des direkten Lösens.`
        : `κ∞ · ε liegt bei ${sci(result.kappa * EPS)}, also weit unter 10⁻⁴: Beide Fehler sind noch klein. Der Inversenweg gewinnt aber keine Genauigkeit; einzelne Rundungseffekte lassen das Fehlerverhältnis nicht monoton wachsen.`}
    </Verdikt>
  </div>;
}
