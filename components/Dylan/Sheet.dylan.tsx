import type { CSSProperties } from "react";

// Paper thickness, exaggerated: four slices read as a sheet, one reads as a decal.
const SLICES = [0, 1, 2, 3];

// The page layout in grey bars: name, contact line, then three sections. Real text stays in the PDF.
const BLOCKS = [
  { w: 58, h: 7, tone: "ink" },
  { w: 74, h: 2.5, tone: "faint", gap: 4 },
  { w: 100, h: 1, tone: "faint", gap: 7 },
  ...[0, 1, 2].flatMap(() => [
    { w: 34, h: 3.5, tone: "soft", gap: 8 },
    { w: 94, h: 2, tone: "faint", gap: 4 },
    { w: 88, h: 2, tone: "faint", gap: 3 },
    { w: 62, h: 2, tone: "faint", gap: 3 },
  ]),
];

/** The resume as a part in the export dialog's viewport. Decorative. */
const Sheet = () => (
  <div aria-hidden="true" className="rs-view">
    <div className="rs-tilt">
      <div className="rs-sheet">
        {SLICES.map((i) => (
          <div
            key={i}
            className="rs-slice"
            style={{ "--i": i } as CSSProperties}
          />
        ))}
        <div className="rs-face">
          {BLOCKS.map((b, i) => (
            <span
              key={i}
              className={`rs-${b.tone}`}
              style={{ width: `${b.w}%`, height: b.h, marginTop: b.gap ?? 0 }}
            />
          ))}
        </div>
      </div>
    </div>
    <span className="rs-dim">215.9 × 279.4 mm</span>
  </div>
);

export default Sheet;
