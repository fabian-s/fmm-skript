/**
 * F1 — DIE EINE EINSICHT: Ein Basiswechsel ändert Koeffizienten und Matrixform,
 * nicht aber den interpolierten Funktionsgraphen.
 * FARBROLLEN: Daten blau, Interpolant grün, Basisbausteine orange.
 * PROVENIENZ: Eigenbau zum Folienbeispiel (0,1),(1,2),(2,5).
 * VERIFIZIERTE ZAHLEN: alle 13^3=2197 Reglerzustände erfüllen die Probe;
 * maximaler Gleichungsfehler 3,6e-15. Für (1,2,5) sind die Koeffizienten
 * (1,0,1) bzw. (1,1,1) und f=1+x².
 * Geprüft mit verify-hdr.mjs, 2026-08-20.
 */
import { useState } from "react";
import { Aufgabe, FMM_COLORS, LabeledPlot, M, Slider, Verdikt, fmtDe } from "../../../lib";
import { fmtExp } from "./S134BSpline";

/**
 * Basisdarstellungs-Rechner (§13.2, Eigenbau).
 *
 * Das Folienbeispiel (0,1), (1,2), (2,5) mit zwei Basissystemen desselben
 * Raums der Polynome vom Grad hoechstens 2:
 *   Monombasis   phi = (1, x, x^2)     -> B nicht in Dreiecksform
 *   Newton-Basis phi = (1, x, x(x-1))  -> B untere Dreiecksmatrix
 * Gezeigt werden die Matrix B, die rechte Seite y, die geloesten
 * Koeffizienten a und die Probe. Die drei y-Werte sind verschiebbar; die
 * Knoten x = 0, 1, 2 bleiben fest, damit B fest bleibt.
 *
 * Geschlossene Loesungsformeln (per node gegen eine Gauss-Elimination mit
 * Spaltenpivotierung ueber ALLE 13^3 = 2197 Reglerzustaende geprueft,
 * groesster Fehler 3,6e-15; dabei zugleich bestaetigt, dass beide Basen an
 * jeder Stelle DIESELBE Funktion liefern):
 *   Monom:  a1 = y1, a3 = (y1 - 2 y2 + y3)/2, a2 = y2 - y1 - a3
 *   Newton: a1 = y1, a2 = y2 - y1, a3 = (y1 - 2 y2 + y3)/2
 * Voreinstellung y = (1, 2, 5): a = (1, 0, 1) bzw. (1, 1, 1), beide Male
 * f(x) = 1 + x^2 mit Probe 1, 2, 5.
 *
 * Fenster [-0,2; 2,2] x [-3; 9]: der Interpolant bleibt ueber alle
 * Reglerzustaende in [-2,64; 8,64] (per node), die einzelnen Bausteine
 * a_k phi_k dagegen nicht (bis +-29); das steht in der Bildunterschrift.
 *
 * Spaltensicht (Phase B, 2026-12-16): Ueberfahren oder Antippen einer
 * Spalte von B zeichnet die Basisfunktion phi_k selbst (orange, durchgezogen)
 * und markiert ihre drei Werte an den Knoten; das sind genau die Eintraege
 * der Spalte. Werte (Hand): Monom (1,1,1), (0,1,2), (0,1,4); Newton (1,1,1),
 * (0,1,2), (0,0,2); alle im Fenster [-3; 9].
 *
 * Farbcode Kapitel 13: Daten blau, Interpolant gruen, Basisfunktionen
 * orange.
 * R5-Nachprüfung: scripts/verify/R5/verify-r5-claims.mjs, 2026-08-20.
 */

const { blau: BLAU, gruen: GRUEN, orange: ORANGE } = FMM_COLORS;

const KNOTEN = [0, 1, 2];

type BasisId = "monom" | "newton";

interface Basis {
  name: string;
  tex: string[];
  phi: ((x: number) => number)[];
  loese: (y: number[]) => number[];
}

const BASEN: Record<BasisId, Basis> = {
  monom: {
    name: "Monombasis",
    tex: ["1", "x", "x^2"],
    phi: [() => 1, (x) => x, (x) => x * x],
    loese: (y) => {
      const a3 = (y[0] - 2 * y[1] + y[2]) / 2;
      return [y[0], y[1] - y[0] - a3, a3];
    },
  },
  newton: {
    name: "Newton-Basis",
    tex: ["1", "x", "x(x-1)"],
    phi: [() => 1, (x) => x, (x) => x * (x - 1)],
    loese: (y) => [y[0], y[1] - y[0], (y[0] - 2 * y[1] + y[2]) / 2],
  },
};

/** Deutsche Zahlformatierung; undefinierte Werte von unendlichen trennen. */
const fmt = fmtDe;

export function BasisRechner() {
  const [basisId, setBasisId] = useState<BasisId>("monom");
  const [y, setY] = useState([1, 2, 5]);
  const [zeigeBausteine, setZeigeBausteine] = useState(false);
  // Spaltensicht: angetippte (festgehaltene) und ueberfahrene Spalte von B
  const [spalteFest, setSpalteFest] = useState<number | null>(null);
  const [spalteHover, setSpalteHover] = useState<number | null>(null);
  const spalte = spalteHover ?? spalteFest;

  const basis = BASEN[basisId];
  const B = KNOTEN.map((x) => basis.phi.map((p) => p(x)));
  const a = basis.loese(y);
  const f = (x: number) => a.reduce((s, ak, k) => s + ak * basis.phi[k](x), 0);
  const probe = KNOTEN.map(f);
  const restMax = Math.max(...probe.map((v, i) => Math.abs(v - y[i])));

  const setYi = (i: number, v: number) =>
    setY((alt) => alt.map((w, j) => (j === i ? v : w)));

  const serien = [
    ...(zeigeBausteine
      ? basis.phi.map((p, k) => ({
          f: (x: number) => a[k] * p(x),
          color: ORANGE,
          dash: [2 + 2 * k, 3],
        }))
      : []),
    ...(spalte !== null ? [{ f: basis.phi[spalte], color: ORANGE }] : []),
    { f, color: GRUEN },
  ];
  const marker = [
    ...KNOTEN.map((x, i) => ({ x, y: y[i], color: BLAU })),
    ...(spalte !== null ? KNOTEN.map((x) => ({ x, y: basis.phi[spalte](x), color: ORANGE, r: 4 })) : []),
  ];

  const dreiecksform = B[0][1] === 0 && B[0][2] === 0 && B[1][2] === 0;
  // Exakt entartet nur über den KONTROLLIERTEN Parameter: bei Reglerschritt 0,5
  // ist y1 - 2 y2 + y3 exakt darstellbar, a3 wird also wirklich null.
  const gerade = y[0] - 2 * y[1] + y[2] === 0;
  // Probe an den drei Knoten; restMax ist reines Rundungsrauschen der Formeln.
  const probeGehtAuf = restMax < 1e-12;
  // Welche der Gewichte a1, a2 verschwinden? (Reglerschritt 0,5: exakt null.)
  const nullGewichte = [0, 1].filter((k) => Math.abs(a[k]) < 1e-12);
  const beitrag =
    nullGewichte.length === 0
      ? `Alle drei Bausteine tragen bei, das Gewicht des quadratischen ist a₃ = ${fmt(a[2])}.`
      : nullGewichte.length === 1
        ? `Hier ist a${nullGewichte[0] === 0 ? "₁" : "₂"} = 0, es tragen also nur zwei Bausteine bei; das Gewicht des quadratischen ist a₃ = ${fmt(a[2])}.`
        : `Hier sind a₁ = a₂ = 0, es trägt also nur der quadratische Baustein bei, mit Gewicht a₃ = ${fmt(a[2])}.`;

  return (
    <div className="my-2">
      <Aufgabe>Verschieben wir einen Messwert und wechseln dann die Basis.</Aufgabe>

      <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
        {(Object.keys(BASEN) as BasisId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setBasisId(id)}
            className={`rounded border px-2 py-1 ${
              basisId === id
                ? "border-slate-500 bg-slate-200 font-semibold dark:bg-slate-700"
                : "border-slate-300 dark:border-slate-600"
            }`}
          >
            {BASEN[id].name}
          </button>
        ))}
        <label className="ml-2 flex items-center gap-1">
          <input
            type="checkbox"
            checked={zeigeBausteine}
            onChange={(e) => setZeigeBausteine(e.target.checked)}
          />
          <span>
            Bausteine <M>{"a_k \\phi_k"}</M> zeigen
          </span>
        </label>
      </div>

      {[0, 1, 2].map((i) => (
        <Slider
          key={i}
          label={`y${["₁", "₂", "₃"][i]} bei x = ${KNOTEN[i]}`}
          value={y[i]}
          onChange={(v) => setYi(i, v)}
          min={0}
          max={6}
          step={0.5}
          fmt={(v) => fmt(v, 1)}
        />
      ))}

      <div className="mt-2 flex flex-wrap items-start gap-5">
        <div
          className="min-w-0"
          role="img"
          aria-label={`Interpolant durch die drei Messwerte ${y.map((v) => fmt(v, 1)).join(", ")} an den Knoten 0, 1, 2, in der ${basis.name} dargestellt.`}
        >
          <LabeledPlot
            xLabel="x"
            yLabel="y"
            series={serien}
            markers={marker}
            xDomain={[-0.2, 2.2]}
            yDomain={[-3, 9]}
            width={320}
            height={230}
          />
          <p className="mt-1 max-w-[20rem] text-center text-xs text-slate-500 dark:text-slate-400">
            Blau die Daten, grün der Interpolant. Sind die orangen Bausteine{" "}
            <M>{"a_k \\phi_k"}</M> eingeschaltet, summieren sie sich punktweise
            zur grünen Kurve; bei starker Reglerstellung laufen sie oben und
            unten aus dem Bild. Durchgezogen orange: die angewählte Spalte von{" "}
            <M>{"\\bB"}</M> als Funktion.
          </p>
        </div>

        <div className="min-w-0 text-sm">
          <p className="mb-1" style={{ color: ORANGE }}>
            <M>{`\\phi_1(x) = ${basis.tex[0]}, \\quad \\phi_2(x) = ${basis.tex[1]}, \\quad \\phi_3(x) = ${basis.tex[2]}`}</M>
          </p>
          <div className="mb-2 overflow-x-auto">
          <table className="font-mono text-xs">
            <thead>
              <tr className="text-slate-500 dark:text-slate-400">
                <th className="pr-2 text-left font-normal">Zeile</th>
                {[1, 2, 3].map((k) => (
                  <th key={k} className="px-0 font-normal sm:px-1">
                    <button
                      type="button"
                      aria-pressed={spalteFest === k - 1}
                      title="Spalte als Funktion im Bild zeigen"
                      onClick={() => setSpalteFest((alt) => (alt === k - 1 ? null : k - 1))}
                      onMouseEnter={() => setSpalteHover(k - 1)}
                      onMouseLeave={() => setSpalteHover(null)}
                      className={`rounded border border-dashed border-orange-300 px-0.5 py-0.5 sm:px-1 dark:border-orange-700 ${
                        spalte === k - 1 ? "bg-orange-100 dark:bg-orange-900/40" : ""
                      }`}
                      style={{ color: ORANGE }}
                    >
                      <M>{`\\phi_${k}(x_i)`}</M>
                    </button>
                  </th>
                ))}
                <th className="pl-2 font-normal sm:pl-3" style={{ color: BLAU }}>
                  <M>{"y_i"}</M>
                </th>
              </tr>
            </thead>
            <tbody>
              {KNOTEN.map((x, i) => (
                <tr key={x}>
                  <td className="whitespace-nowrap pr-2 text-slate-500 dark:text-slate-400">
                    x{["₁", "₂", "₃"][i]} = {x}
                  </td>
                  {B[i].map((b, k) => (
                    <td
                      key={k}
                      className={`px-0.5 text-center sm:px-2 ${spalte === k ? "bg-orange-100 font-semibold dark:bg-orange-900/40" : ""}`}
                      style={{ color: ORANGE }}
                      onMouseEnter={() => setSpalteHover(k)}
                      onMouseLeave={() => setSpalteHover(null)}
                    >
                      {fmt(b, 0)}
                    </td>
                  ))}
                  <td className="pl-2 text-center sm:pl-3" style={{ color: BLAU }}>
                    {fmt(y[i], 1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <p className="mb-2 max-w-[20rem] text-xs text-slate-500 dark:text-slate-400">
            {spalte === null ? (
              <>Eine Spalte antippen oder überfahren: Das Bild zeigt dann die Basisfunktion dazu.</>
            ) : (
              <>
                Spalte {spalte + 1} von <M>{"\\bB"}</M> ist{" "}
                <span style={{ color: ORANGE }}>
                  <M>{`\\phi_${spalte + 1}(x) = ${basis.tex[spalte]}`}</M>
                </span>
                , ausgewertet an den drei Knoten: die orangen Punkte im Bild,{" "}
                <span className="font-mono" style={{ color: ORANGE }}>
                  ({KNOTEN.map((x) => fmt(basis.phi[spalte](x), 0)).join("; ")})
                </span>
                .
              </>
            )}
          </p>

          <p>
            Lösung des Systems <M>{"\\bB\\ba = \\by"}</M>:{" "}
            <span className="font-mono" style={{ color: GRUEN }}>
              a = ({fmt(a[0])}; {fmt(a[1])}; {fmt(a[2])})
            </span>
          </p>
          <p className="mt-1">
            Probe:{" "}
            <span className="font-mono" style={{ color: GRUEN }}>
              {probe.map((v) => fmt(v, 1)).join(" · ")}
            </span>{" "}
            gegen{" "}
            <span className="font-mono" style={{ color: BLAU }}>
              {y.map((v) => fmt(v, 1)).join(" · ")}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            größte Abweichung:{" "}
            {restMax === 0 ? "0 (exakt)" : fmtExp(restMax)}
          </p>

          <p className="mt-2 max-w-[20rem]">
            {dreiecksform
              ? "B ist hier untere Dreiecksmatrix: Zeile 1 gibt a₁ direkt, dann setzen wir nach unten durch. Das ist Vorwärtssubstitution im engen Sinn."
              : "Über der Diagonalen steht in Zeile 2 eine 1, B ist also keine Dreiecksmatrix. Wir lösen mit Elimination: Zeile 1 gibt a₁, das setzen wir in die Zeilen 2 und 3 ein und räumen dann a₂ weg."}
          </p>
        </div>
      </div>
      <Verdikt
        kind={gerade ? "warn" : probeGehtAuf ? "ok" : "neutral"}
        titel={dreiecksform ? "Newton-Basis:" : "Monombasis:"}
      >
        {gerade
          ? `Der quadratische Baustein hat Gewicht a₃ = 0, weil y₁ − 2y₂ + y₃ = 0 ist. Der Interpolant ist hier eine Gerade, obwohl wir im Raum der Polynome vom Grad höchstens 2 gesucht haben: Die drei Punkte liegen auf einer Geraden, und die Basis ist trotzdem dieselbe geblieben.`
          : probeGehtAuf
            ? `${beitrag} Die Probe trifft die drei Messwerte exakt: Die Koeffizienten hängen an der Basis, der Interpolant nicht.`
            : `${beitrag} Die Probe weicht um ${fmtExp(restMax)} ab; das ist Rundung, nicht ein anderer Interpolant.`}
      </Verdikt>
    </div>
  );
}
