import { useState } from "react";
import { Aufgabe, FMM_COLORS, Slider, Verdikt, W_BUTTON, W_BUTTON_AKTIV } from "../../../lib";
import { ref } from "../../numbers.generated";

/**
 * Einsicht: Positive Definitheit fordert xᵀAx>0 in jeder Richtung; eine Richtung widerlegt sie.
 * Farbrollen: Testvektor/aktuelle Richtung blau, negativer Befund rot, positive Form grün.
 * Provenienz: neu für dieses Skript.
 * Zahlen: diag(2,1) gibt q∈[1,2], diag(1,−1) q=cos(2θ), Nullrichtungen bei
 * θ = 45°, 135°, 225°, 315° in scripts/verify/REV29/05-lgs-Anwendungen.mjs, 2026-08-29.
 *
 * Phase B (2026-12-16): zwei nichtdiagonale Voreinstellungen und die Kurve
 * θ ↦ xᵀAx über den ganzen Kreis (dann ist „für alle Richtungen" auf einen
 * Blick zu sehen). Nachgerechnet in node, 2026-12-16:
 *   (4 2; 2 3) aus dem Beispiel nach der SPD-Definition in S54: q = 4c² + 4cs + 3s²,
 *     Wertebereich = Eigenwerte 3,5 ∓ √4,25 = [1,4384; 5,5616], also SPD.
 *   (1 2; 2 1) aus dem Selbsttest in S54: q = 1 + 2 sin 2θ ∈ [−1; 3];
 *     q = 0 genau für sin 2θ = −1/2, also θ = 105°, 165°, 285°, 345° (alle
 *     auf dem 1°-Raster, daher exakt erkennbar), q < 0 dazwischen.
 *
 * DREI-ZUSTANDS-REGEL: Die Nullrichtung wird über den KONTROLLIERTEN Parameter
 * erkannt (ganzzahliges θ auf dem 1°-Raster), nicht über eine Toleranz auf q.
 */

const { blau: BLUE, rot: ROT, gruen: GRUEN } = FMM_COLORS;
const W = 320;
const C = 160;
const R = 110;

type Fall = "diag21" | "spd42" | "diag1m1" | "pos12";

const FAELLE: { id: Fall; text: string; A: number[][]; spd: boolean }[] = [
  { id: "diag21", text: "diag(2, 1)", A: [[2, 0], [0, 1]], spd: true },
  { id: "spd42", text: "(4 2; 2 3)", A: [[4, 2], [2, 3]], spd: true },
  { id: "diag1m1", text: "diag(1, −1)", A: [[1, 0], [0, -1]], spd: false },
  { id: "pos12", text: "(1 2; 2 1)", A: [[1, 2], [2, 1]], spd: false },
];

const qVon = (A: number[][], g: number) => {
  const t = (g * Math.PI) / 180;
  const c = Math.cos(t);
  const s = Math.sin(t);
  return A[0][0] * c * c + (A[0][1] + A[1][0]) * c * s + A[1][1] * s * s;
};

const fmt = (v: number) => v.toFixed(3).replace(".", ",").replace("-", "−");

/* Kurventafel θ ↦ xᵀAx */
const KW = 320;
const KH = 120;
const KL = 30;
const KR = 8;
const KT = 8;
const KB = 20;

export function SpdRichtung() {
  const [theta, setTheta] = useState(20);
  const [fall, setFall] = useState<Fall>("diag1m1");
  const F = FAELLE.find((f) => f.id === fall) ?? FAELLE[2];
  const A = F.A;
  const t = (theta * Math.PI) / 180;
  const x: [number, number] = [Math.cos(t), Math.sin(t)];
  const q = qVon(A, theta);
  const px = C + R * x[0];
  const py = C - R * x[1];
  const g = Math.round(theta);
  // Für diag(1, −1) ist q = cos(2θ); exakt null genau für θ ≡ 45° (mod 90°).
  // Für (1 2; 2 1) ist q = 1 + 2 sin 2θ; exakt null für θ ≡ 105° oder 165° (mod 180°).
  const nullRichtung =
    (fall === "diag1m1" && Math.round(theta) % 90 === 45) ||
    (fall === "pos12" && (g % 180 === 105 || g % 180 === 165));
  const hit = !nullRichtung && q < 0;

  // Kurve über den ganzen Kreis
  const werte = Array.from({ length: 361 }, (_, k) => qVon(A, k));
  const qMin = Math.min(...werte);
  const qMax = Math.max(...werte);
  const lo = Math.min(-1, qMin) - 0.3;
  const hi = qMax + 0.3;
  const kx = (gr: number) => KL + ((KW - KL - KR) * gr) / 360;
  const ky = (v: number) => KT + (KH - KT - KB) * (1 - (v - lo) / (hi - lo));
  const pfad = werte.map((v, k) => `${k === 0 ? "M" : "L"}${kx(k).toFixed(1)},${ky(v).toFixed(1)}`).join(" ");
  const negFlaeche = werte
    .map((v, k) => `${k === 0 ? "M" : "L"}${kx(k).toFixed(1)},${ky(Math.min(v, 0)).toFixed(1)}`)
    .join(" ") + ` L${kx(360)},${ky(0)} L${kx(0)},${ky(0)} Z`;

  const verdikt = F.spd
    ? `Die Kurve xᵀAx(θ) bleibt für alle Richtungen über null, ihr Minimum ist ${fmt(qMin)}. Weil (cx)ᵀA(cx) = c²·xᵀAx gilt, genügen die Einheitsvektoren: Die Matrix ist SPD, ${ref("satz:cholesky-zerlegung")} darf angewendet werden.`
    : hit
      ? fall === "pos12"
        ? "Aufgabe geschafft: xᵀAx < 0, obwohl alle Einträge der Matrix positiv sind. Positive Einträge machen eine Matrix nicht positiv definit."
        : "Aufgabe geschafft: Diese Richtung liefert xᵀAx < 0 und widerlegt positive Definitheit."
      : nullRichtung
        ? "Genau auf der Nullrichtung: xᵀAx = 0 bei x ≠ 0. Auch das widerlegt positive Definitheit, denn die Definition verlangt echt größer null. Für eine positiv semidefinite Matrix wäre dieser Grenzfall erlaubt."
        : "Diese Richtung besteht den Test, beweist aber nichts: SPD verlangt die Ungleichung für alle Richtungen. Die Kurve xᵀAx(θ) zeigt, wo sie fällt.";

  return <div>
    <Aufgabe>Wählen wir eine Matrix, die nicht SPD ist, und drehen den Einheitsvektor, bis die quadratische Form nicht mehr positiv ist.</Aufgabe>
    <div className="my-2 flex flex-wrap gap-2" role="group" aria-label="Matrix">
      {FAELLE.map((f) => (
        <button key={f.id} type="button" aria-pressed={fall === f.id} onClick={() => setFall(f.id)} className={fall === f.id ? W_BUTTON_AKTIV : W_BUTTON}>
          A = {f.text}
        </button>
      ))}
    </div>
    <div className="flex flex-wrap items-start gap-3">
      <svg viewBox={`0 0 ${W} ${W}`} width={W} className="max-w-full h-auto" role="img" aria-label={`Einheitsvektor bei ${theta} Grad, quadratische Form ${fmt(q)}`}>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--w-grid-strong)" />
        <line x1={30} y1={C} x2={290} y2={C} stroke="var(--w-axis)" /><line x1={C} y1={30} x2={C} y2={290} stroke="var(--w-axis)" />
        {[-1, 1].map((s) => (
          <g key={s}>
            <line x1={C + s * R} y1={C - 4} x2={C + s * R} y2={C + 4} stroke="var(--w-axis)" />
            <line x1={C - 4} y1={C - s * R} x2={C + 4} y2={C - s * R} stroke="var(--w-axis)" />
            <text x={C + s * R} y={C + 16} textAnchor="middle" fontSize={10} fill="var(--w-muted)">{s === 1 ? "1" : "−1"}</text>
            <text x={C - 8} y={C - s * R + 4} textAnchor="end" fontSize={10} fill="var(--w-muted)">{s === 1 ? "1" : "−1"}</text>
          </g>
        ))}
        <text x={286} y={C - 8} textAnchor="end" fontSize={11} fontStyle="italic" fill="var(--w-muted)">x₁</text>
        <text x={C + 6} y={38} fontSize={11} fontStyle="italic" fill="var(--w-muted)">x₂</text>
        <line x1={C} y1={C} x2={px} y2={py} stroke={BLUE} strokeWidth={4} /><circle cx={px} cy={py} r={8} fill={BLUE} />
        <text x={px + 12 * x[0]} y={py - 12 * x[1] + 4} textAnchor="middle" fill={BLUE} fontSize={13} fontWeight={600}>x</text>
        <text x={18} y={26} fill={hit ? ROT : "var(--w-muted)"} fontSize={12}>xᵀAx = {fmt(q)}</text>
      </svg>
      <div className="min-w-0">
        <p className="mb-1 text-xs" style={{ color: "var(--w-muted)" }}>xᵀAx für alle Richtungen θ</p>
        <svg viewBox={`0 0 ${KW} ${KH}`} width={KW} className="max-w-full h-auto" role="img" aria-label={`Kurve der quadratischen Form über alle Richtungen, Minimum ${fmt(qMin)}, Maximum ${fmt(qMax)}.`}>
          <rect x={0} y={0} width={KW} height={KH} fill="var(--w-bg)" />
          {qMin < 0 && <path d={negFlaeche} fill={ROT} fillOpacity={0.2} stroke="none" />}
          <line x1={KL} y1={ky(0)} x2={KW - KR} y2={ky(0)} stroke="var(--w-axis)" />
          <line x1={KL} y1={KT} x2={KL} y2={KH - KB} stroke="var(--w-axis)" />
          <text x={KL - 4} y={ky(0) + 3} textAnchor="end" fontSize={9} fill="var(--w-muted)">0</text>
          {[0, 90, 180, 270, 360].map((gr) => (
            <text key={gr} x={kx(gr)} y={KH - 6} textAnchor="middle" fontSize={9} fill="var(--w-muted)">{gr}°</text>
          ))}
          <path d={pfad} fill="none" stroke={qMin > 0 ? GRUEN : "var(--w-axis)"} strokeWidth={1.8} />
          <line x1={kx(theta)} y1={KT} x2={kx(theta)} y2={KH - KB} stroke={BLUE} strokeDasharray="3 3" />
          <circle cx={kx(theta)} cy={ky(q)} r={4} fill={hit ? ROT : BLUE} />
        </svg>
      </div>
    </div>
    <Slider label="Richtung θ" value={theta} onChange={setTheta} min={0} max={360} step={1} unit="°" accent={BLUE} />
    <Verdikt kind={F.spd ? "ok" : hit ? "fail" : "warn"}>{verdikt}</Verdikt>
  </div>;
}
