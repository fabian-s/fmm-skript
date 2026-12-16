import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Aufgabe, FMM_COLORS, MatrixInput, Stepper, Verdikt } from "../../../lib";
import { backSub, fmtNum, MatTable, sub, WidgetLabel } from "./shared";
import { ref } from "../../numbers.generated";

/**
 * Schritt-für-Schritt-Widget zur LU-Zerlegung für §5.3: In der Arbeitsmatrix
 * wachsen die Nullen unter der Diagonalen, die Multiplikatoren wandern in L,
 * und aus b wird nebenbei y. Am Ende löst Rückwärtssubstitution Ux = y.
 *
 * Einsicht: Jeder eliminierte Eintrag wird als Multiplikator in L gespeichert.
 * Farbrollen: Pivot rot, aktuelle Zeile/Multiplikator blau, U-Nullen und L grün.
 * Provenienz: Ablauf-/Trace-Code aus heath-ch2 (nur Code), sichtbare Texte neu.
 * Zahlen: Standardbeispiel L·U=A in scripts/verify/REV29/05-lgs-Stepper.mjs, 2026-08-29.
 *
 * Phase B (2026-12-16): Schalter „partielle Pivotierung". Vor jeder Spalte k
 * wird dann die Zeile mit dem betragsgrößten Eintrag ab Zeile k nach oben
 * getauscht (eigene Phase „Zeilen tauschen"); die schon bekannten
 * Multiplikatoren in L tauschen mit, P führt die Vertauschungen, und die Probe
 * lautet P·A = L·U. Nachgerechnet in node (2026-12-16) am Standardbeispiel:
 * Tausch 1↔2 (Pivot 4); in Spalte 2 stehen danach 4 und 4, bei Gleichstand
 * wird nicht getauscht. U = (4 −6 0; 0 4 −1; 0 0 3),
 * L = (1 0 0; 0,5 1 0; −0,5 1 1), P vertauscht Zeile 1 und 2, Lösung
 * x = (2; 5/3; 2/3) wie ohne Tausch, max |PA − LU| = 0.
 */

const { rot: RED, blau: BLUE, gruen: GREEN } = FMM_COLORS;

/** Der Stepper zählt selbst „Schritt k von n"; die Narration benennt die Phase. */
const PHASENNAME: Record<Phase, string> = {
  init: "Startzustand",
  mult: "Multiplikatoren bestimmen",
  apply: "Zeilen abziehen",
  swap: "Zeilen tauschen",
  fail: "Abbruch: kein brauchbares Pivot",
  done: "Zerlegung fertig",
};

/** Residuen als Mantisse · 10^Exponent: eine Probe, die auf „0,000" rundet, kann nicht scheitern. */
function fmtExp(v: number): string {
  if (v === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(v)));
  return `${fmtNum(v / 10 ** e)} · 10^${e}`;
}

type Phase = "init" | "swap" | "mult" | "apply" | "fail" | "done";

interface Step {
  phase: Phase;
  k: number; // aktuelle Spalte, 0-basiert (-1 bei init/done)
  W: number[][]; // Momentaufnahme der Arbeitsmatrix
  bw: number[]; // Momentaufnahme der rechten Seite
  L: (number | null)[][]; // bereits bekannter Teil von L
  Lk: number[][] | null; // Eliminationsmatrix dieser Stufe
  perm: number[]; // Zeile i der Arbeitsmatrix stammt aus Zeile perm[i] von A
  lines: string[]; // Mono-Protokollzeilen
}

function clone2(m: (number | null)[][]) {
  return m.map((r) => [...r]);
}

function buildTrace(A0: number[][], b0: number[], pivotieren: boolean): Step[] {
  const n = A0.length;
  const perm = A0.map((_, i) => i);
  const W = A0.map((r) => [...r]);
  const bw = [...b0];
  const L: (number | null)[][] = A0.map((_, i) =>
    A0.map((__, j) => (i === j ? 1 : i < j ? 0 : null))
  );
  const steps: Step[] = [];
  const snap = (phase: Phase, k: number, Lk: number[][] | null, lines: string[]) =>
    steps.push({
      phase,
      k,
      W: W.map((r) => [...r]),
      bw: [...bw],
      L: clone2(L),
      Lk,
      perm: [...perm],
      lines,
    });

  snap("init", -1, null, []);
  for (let k = 0; k < n - 1; k++) {
    if (pivotieren) {
      let p = k;
      for (let i = k + 1; i < n; i++) if (Math.abs(W[i][k]) > Math.abs(W[p][k])) p = i;
      if (p !== k) {
        [W[k], W[p]] = [W[p], W[k]];
        [bw[k], bw[p]] = [bw[p], bw[k]];
        [perm[k], perm[p]] = [perm[p], perm[k]];
        for (let j = 0; j < k; j++) [L[k][j], L[p][j]] = [L[p][j], L[k][j]];
        snap("swap", k, null, [
          `Zeile ${k + 1} ↔ Zeile ${p + 1}: |${fmtNum(W[k][k])}| ist der größte Betrag in Spalte ${k + 1} ab Zeile ${k + 1}`,
        ]);
      }
    }
    const piv = W[k][k];
    if (Math.abs(piv) < 1e-12) {
      snap("fail", k, null, [
        `m${sub(k + 1)}${sub(k + 1)} = 0  ⇒  Abbruch in Spalte ${k + 1}`,
      ]);
      return steps;
    }
    const ms: number[] = [];
    const Lk: number[][] = A0.map((_, i) => A0.map((__, j) => (i === j ? 1 : 0)));
    const multLines: string[] = [];
    for (let i = k + 1; i < n; i++) {
      ms[i] = W[i][k] / piv;
      Lk[i][k] = -ms[i];
      L[i][k] = ms[i];
      multLines.push(
        `l${sub(i + 1)}${sub(k + 1)} = m${sub(i + 1)}${sub(k + 1)}/m${sub(k + 1)}${sub(
          k + 1
        )} = ${fmtNum(W[i][k])}/${fmtNum(piv)} = ${fmtNum(ms[i])}`
      );
    }
    snap("mult", k, Lk, multLines);
    const applyLines: string[] = [];
    for (let i = k + 1; i < n; i++) {
      for (let j = k; j < n; j++) W[i][j] -= ms[i] * W[k][j];
      W[i][k] = 0; // per Konstruktion exakt null
      bw[i] -= ms[i] * bw[k];
      applyLines.push(
        `Zeile ${i + 1} ← Zeile ${i + 1} − (${fmtNum(ms[i])}) · Zeile ${k + 1}   (ebenso b${sub(
          i + 1
        )} ← b${sub(i + 1)} − (${fmtNum(ms[i])}) · b${sub(k + 1)})`
      );
    }
    snap("apply", k, Lk, applyLines);
  }
  const { lines } = backSub(W, bw);
  snap("done", -1, null, lines);
  return steps;
}

/** Der Stepper: Standardbeispiel ist die 3×3-Matrix aus @beispiel:lu-zerlegung-einer-3-3-matrix
 *  und seiner Fortsetzung @beispiel:fortsetzung-loesen-mit-der-zerlegung. */
export function LUZerlegungStepper() {
  const [A0, setA0] = useState<number[][]>([
    [2, 1, -1],
    [4, -6, 0],
    [-2, 7, 2],
  ]);
  const [b0, setB0] = useState<number[][]>([[5], [-2], [9]]);
  const [step, setStep] = useState(0);
  const [pivotieren, setPivotieren] = useState(false);
  const trace = useMemo(() => buildTrace(A0, b0.map((r) => r[0]), pivotieren), [A0, b0, pivotieren]);
  const s = trace[Math.min(step, trace.length - 1)];
  const n = A0.length;
  const last = trace.length - 1;

  const aug = s.W.map((r, i) => [...r, s.bw[i]]);
  const augClass = (_i: number, j: number): string =>
    j === n ? "ml-1 border-l border-slate-400 pl-1" : "";
  const augStyle = (i: number, j: number): CSSProperties | undefined => {
    if (s.phase === "mult") {
      if (i === s.k && j === s.k) return { background: RED + "33", fontWeight: 600 };
      if (j === s.k && i > s.k) return { background: BLUE + "26" };
    }
    if (s.phase === "apply") {
      if (j === s.k && i > s.k) return { background: GREEN + "26", fontWeight: 600 };
      if (i > s.k && j >= s.k) return { background: BLUE + "1a" };
    }
    if (s.phase === "swap" && i === s.k && j === s.k) return { background: RED + "33", fontWeight: 600 };
    if (s.phase === "swap" && i === s.k) return { background: BLUE + "1a" };
    if (s.phase === "fail" && i === s.k && j === s.k)
      return { background: RED + "33", fontWeight: 600 };
    return undefined;
  };
  const lStyle = (i: number, j: number): CSSProperties | undefined =>
    s.phase === "mult" && j === s.k && i > s.k
      ? { color: GREEN, fontWeight: 600 }
      : undefined;
  const lkStyle = (i: number, j: number): CSSProperties | undefined =>
    j === s.k && i > s.k ? { color: BLUE, fontWeight: 600 } : undefined;

  const doneX = useMemo(() => (s.phase === "done" ? backSub(s.W, s.bw) : null), [s]);
  const luErr = useMemo(() => {
    if (s.phase !== "done") return null;
    let e = 0;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        let p = 0;
        for (let k = 0; k < n; k++) p += (s.L[i][k] ?? 0) * (k <= j ? s.W[k][j] : 0);
        e = Math.max(e, Math.abs(p - A0[s.perm[i]][j]));
      }
    return e;
  }, [s, A0, n]);

  const phaseText: Record<Phase, ReactNode> = {
    init: (
      <>
        Startzustand. Rechts vom Strich steht die rechte Seite, die jede Zeilenoperation
        mitmacht. Von <span className="font-mono">L</span> kennen wir bisher nur das Gerüst aus
        Einsen und Nullen; auf den Punkten darunter landen gleich die Multiplikatoren, einer
        pro eliminiertem Eintrag.
      </>
    ),
    swap: (
      <>
        Spalte {s.k + 1}, vor dem Eliminieren: Unter den Einträgen ab der Diagonalen hat der
        jetzt oben stehende den größten Betrag. Wir tauschen seine Zeile auf den Pivotplatz
        (<span style={{ color: RED, fontWeight: 600 }}>rot</span>); die rechte Seite, die schon
        bekannten Multiplikatoren in <span className="font-mono">L</span> und die Zeilen von{" "}
        <span className="font-mono">P</span> tauschen mit. So bleibt jeder Multiplikator im
        Betrag höchstens 1.
      </>
    ),
    mult: (
      <>
        Spalte {s.k + 1}, erste Hälfte. Auf der Diagonalen sitzt das Pivot
        (<span style={{ color: RED, fontWeight: 600 }}>rot</span>); darunter stehen die
        Einträge, die weg sollen (<span style={{ color: BLUE, fontWeight: 600 }}>blau</span>).
        Jeder von ihnen geteilt durch das Pivot ergibt seinen Multiplikator, und den notieren
        wir uns an derselben Stelle in <span className="font-mono">L</span>{" "}
        (<span style={{ color: GREEN, fontWeight: 600 }}>grün</span>). In{" "}
        <span className="font-mono">L{sub(s.k + 1)}</span> steht derselbe Wert negativ, denn
        diese Matrix zieht ab, was <span className="font-mono">L</span> aufbewahrt.
      </>
    ),
    apply: (
      <>
        Zweite Hälfte: Von jeder Zeile unterhalb des Pivots ziehen wir die mit ihrem
        Multiplikator skalierte Pivotzeile ab. In Spalte {s.k + 1} liefert das die gewünschte Null
        (<span style={{ color: GREEN, fontWeight: 600 }}>grün</span>), weiter rechts neue Werte
        in der Zeile und in der rechten Seite
        (<span style={{ color: BLUE, fontWeight: 600 }}>blau</span>). Die Zeilen oberhalb des
        Pivots bleiben, wie sie sind.
      </>
    ),
    fail:
      s.phase === "fail" && s.W[s.k][s.k] !== 0 ? (
        <>
          Auf dem Pivotplatz steht mit {fmtNum(s.W[s.k][s.k])} keine Null, aber ein so winziger
          Wert, dass die Multiplikatoren riesig würden und die Elimination hier abbricht. Das ist
          der numerische, nicht der algebraische Fall: Ohne Zeilentausch bläst die Division jeden
          Rundungsfehler auf – die Pivot-Demo unten führt es vor.
        </>
      ) : (
        <>
          Auf dem Pivotplatz steht eine Null. Ein Multiplikator wäre hier nur mit einer Division
          durch null zu haben, also endet die Elimination an dieser Stelle. Invertierbar darf die
          Matrix dabei durchaus sein ({ref("beispiel:invertierbar-aber-keine-lu-zerlegung")}); wer weiterrechnen will, tauscht zuerst
          Zeilen.
        </>
      ),
    done: (
      <>
        Unterhalb der Diagonalen ist nichts mehr übrig: Die Arbeitsmatrix ist das gesuchte{" "}
        <span className="font-mono">U</span>. Dieselben Operationen haben aus{" "}
        <span className="font-mono">b</span> den Vektor <span className="font-mono">y</span>{" "}
        gemacht, den auch die Vorwärtssubstitution mit{" "}
        <span className="font-mono">L</span> geliefert hätte
        {pivotieren && (
          <>
            {" "}(bei vertauschten Zeilen: aus <span className="font-mono">Pb</span>, denn
            zerlegt ist <span className="font-mono">PA = LU</span>)
          </>
        )}
        . Bleibt der letzte Schritt: rückwärts durch <span className="font-mono">Ux = y</span>.
      </>
    ),
  };

  return (
    <div>
      <Aufgabe>Schieben wir durch die Phasen und vergleichen jede neue Null mit dem Eintrag in L.</Aufgabe>
      <div className="my-3 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-sm">
          A =
          <MatrixInput value={A0} onChange={(m) => { setA0(m); setStep(0); }} step={1} />
        </div>
        <div className="flex items-center gap-2 text-sm">
          b =
          <MatrixInput value={b0} onChange={(m) => { setB0(m); setStep(0); }} step={1} />
        </div>
      </div>
      <label className="my-2 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={pivotieren}
          onChange={(e) => { setPivotieren(e.target.checked); setStep(0); }}
        />
        <span>mit Zeilentausch (partielle Pivotierung, siehe unten)</span>
      </label>
      <Stepper step={Math.min(step, last)} setStep={setStep} max={last} narration={PHASENNAME[s.phase]} />
      <div className="my-3 flex flex-wrap items-start gap-5">
        <WidgetLabel label={s.phase === "done" ? "U | y  (fertig)" : "Arbeitsmatrix | b"}>
          <MatTable m={aug} cellClass={augClass} cellStyle={augStyle} />
        </WidgetLabel>
        {s.Lk && s.phase === "mult" && (
          <WidgetLabel label={`L${sub(s.k + 1)} (Eliminationsmatrix)`}>
            <MatTable m={s.Lk} cellStyle={lkStyle} />
          </WidgetLabel>
        )}
        <WidgetLabel label="L (Multiplikatoren)">
          <MatTable m={s.L} cellStyle={lStyle} />
        </WidgetLabel>
        {pivotieren && (
          <WidgetLabel label="P (Zeilentausch)">
            <MatTable m={s.perm.map((q) => s.perm.map((_, j) => (j === q ? 1 : 0)))} />
          </WidgetLabel>
        )}
      </div>
      <Verdikt kind={s.phase === "fail" ? "fail" : s.phase === "done" ? "ok" : "neutral"}>{phaseText[s.phase]}</Verdikt>
      {s.lines.length > 0 && (
        <div className="mt-2 rounded bg-slate-100 p-2 font-mono text-xs leading-5 dark:bg-slate-800">
          {s.lines.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
      )}
      {s.phase === "done" && doneX && (
        <Verdikt kind={doneX.failRow >= 0 ? "fail" : "ok"} className="mt-2">
          {doneX.failRow >= 0 ? (
            doneX.failExakt ? (
              <>
                In Zeile {doneX.failRow + 1} von <span className="font-mono">U</span> steht eine
                exakte Null auf der Diagonalen. Dividieren lässt sich dort nicht, und das liegt
                nicht am Verfahren: Diese Matrix ist singulär.
              </>
            ) : (
              <>
                In Zeile {doneX.failRow + 1} von <span className="font-mono">U</span> steht mit{" "}
                {fmtNum(doneX.failPivot)} zwar keine Null, aber ein winziges Diagonalelement.
                Algebraisch ist die Matrix damit regulär, numerisch aber so nah an der
                Singularität, dass die Rückwärtssubstitution abbricht.
              </>
            )
          ) : (
            <>
              Lösung:{" "}
              <span className="font-mono" style={{ color: GREEN, fontWeight: 600 }}>
                x = ({doneX.x.map((v) => fmtNum(v as number)).join("; ")})
              </span>
              . Probe der Zerlegung: max |{pivotieren ? "P·A" : "A"} − L·U| ={" "}
              <span className="font-mono">{fmtExp(luErr ?? 0)}</span>.
            </>
          )}
        </Verdikt>
      )}
    </div>
  );
}
