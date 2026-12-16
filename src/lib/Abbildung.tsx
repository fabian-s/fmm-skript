import type { ReactNode } from "react";

/**
 * Statische Abbildung (`:::abbildung{bild="…"}` in MDX, siehe KONVENTIONEN.md).
 *
 * Die SVGs erzeugt `npm run gen:figures` aus `figures/<name>.fig.mjs`; remark-fmm
 * importiert sie als Text (`?raw`) in das Kapitelmodul und reicht sie hier
 * herein. Sie werden inline eingesetzt, damit ihre Grautöne den
 * Widget-Variablen (`--w-text` …) und damit hell/dunkel folgen.
 *
 * lage="rand": bei breitem Fenster rechts neben dem Text (float in die
 *   Randspalte, siehe `.fmm-abb-rand` in index.css), sonst nach dem Absatz oder
 *   Kasten, zu dem es gehört (remark-fmm gibt es dafür zweimal aus).
 * lage="text": immer im Textfluss, Bilder nebeneinander.
 */
export function Abbildung({
  svgs,
  lage = "rand",
  nummer,
  anker,
  children,
}: {
  svgs: string[];
  lage?: "rand" | "text";
  /** aus der Nummerntabelle (remark-fmm), z. B. "11.1.2" */
  nummer: string;
  /** Sprungziel; bei Randbildern setzt remark-fmm es als eigene Marke davor */
  anker?: string;
  children: ReactNode;
}) {
  return (
    <figure
      id={anker}
      data-abbildung={lage}
      className={lage === "rand" ? "fmm-abb-rand" : "fmm-abb-text"}
    >
      <div className="fmm-abb-bilder">
        {svgs.map((s, i) => (
          <div key={i} className="fmm-abb-bild" dangerouslySetInnerHTML={{ __html: s }} />
        ))}
      </div>
      <figcaption className="fmm-abb-unterschrift">
        <span className="fmm-abb-nummer">Abbildung {nummer}.</span> {children}
      </figcaption>
    </figure>
  );
}
