import { useId, useState, type CSSProperties } from "react";

// The initials as a Fusion sketch, played back the way one gets made: lines go down in blue,
// dimensions snap on, and the moment the last one lands the whole sketch turns solid, which is
// how Fusion shows a fully constrained sketch. Timings are in ms from mount.
const LINES = [
  { d: "M30 120 V20", at: 0 },
  { d: "M30 20 H60", at: 200 },
  { d: "M60 20 A50 50 0 0 1 60 120", at: 380, dur: 420 },
  { d: "M60 120 H30", at: 780 },
  { d: "M130 120 V20", at: 1000 },
  { d: "M130 20 L190 120", at: 1200 },
  { d: "M190 120 V20", at: 1420 },
];

const POINTS = [
  { x: 30, y: 120, at: 0 },
  { x: 30, y: 20, at: 200 },
  { x: 60, y: 20, at: 380 },
  { x: 60, y: 120, at: 780 },
  { x: 130, y: 120, at: 1000 },
  { x: 130, y: 20, at: 1200 },
  { x: 190, y: 120, at: 1420 },
  { x: 190, y: 20, at: 1640 },
];

const DIMS = [
  {
    at: 1800,
    lines: "M26 20 H2 M26 120 H2",
    dim: "M12 20 V120",
    text: "100",
    x: 8,
    y: 70,
    rotate: true,
  },
  {
    at: 1960,
    lines: "M30 16 V-6 M60 16 V-6",
    dim: "M30 -1 H60",
    text: "30",
    x: 45,
    y: -4,
  },
  {
    at: 2100,
    lines: "",
    dim: "M60 70 L95.36 34.64",
    text: "R50",
    x: 99,
    y: 31,
  },
  { at: 2240, lines: "", dim: "M110 70 H130", text: "20", x: 120, y: 65 },
  {
    at: 2380,
    lines: "M130 16 V-6 M190 16 V-6",
    dim: "M130 -1 H190",
    text: "60",
    x: 160,
    y: -4,
  },
];

// when the last dimension is down; the colour change and the status line both key off this
const LOCK = 2600;
// then the camera tilts into 3D, and the closed D profile is extruded. The open N cannot be:
// Fusion only extrudes closed profiles, so it stays a sketch.
const TILT = 2800;
const EXTRUDE = 3300;
const PROFILE = "M30 20 H60 A50 50 0 0 1 60 120 H30 Z";
const LAYERS = Array.from({ length: 16 }, (_, i) => i);

const t = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const Sketch = () => {
  // bumping the key remounts the drawing, which restarts every CSS animation in it
  const [run, setRun] = useState(0);
  const arrow = useId();

  return (
    <figure
      className="sk"
      style={
        {
          "--lock": `${LOCK}ms`,
          "--tilt": `${TILT}ms`,
          "--x": `${EXTRUDE}ms`,
        } as CSSProperties
      }
    >
      <div
        key={run}
        className="sk-stage w-full max-w-[22rem]"
        role="img"
        aria-label="A CAD sketch of the initials DN. Once it is fully dimensioned, the closed D is extruded into a solid."
      >
        <div className="sk-tilt">
          <div className="sk-orbit">
            <div className="sk-turn">
              <svg
                viewBox="-4 -14 240 160"
                className="block w-full"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id={arrow}
                    viewBox="0 0 6 6"
                    refX="6"
                    refY="3"
                    markerWidth="5"
                    markerHeight="5"
                    markerUnits="userSpaceOnUse"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0 L6 3 L0 6 z" className="sk-arrow" />
                  </marker>
                </defs>

                {/* origin axes: already there before anything is drawn, as in a new sketch */}
                <path d="M-4 120 H236" className="sk-axis sk-axis-x" />
                <path d="M30 -14 V146" className="sk-axis sk-axis-y" />

                <path d={PROFILE} className="sk-profile" style={t(1000)} />

                {LINES.map((line) => (
                  <path
                    key={line.d}
                    d={line.d}
                    pathLength={1}
                    className="sk-geo sk-line"
                    style={
                      {
                        ...t(line.at),
                        "--dur": `${line.dur ?? 220}ms`,
                      } as CSSProperties
                    }
                  />
                ))}

                <path
                  d="M57 70 H63 M60 67 V73"
                  className="sk-geo sk-center"
                  style={t(380)}
                />

                {POINTS.map((p) => (
                  <rect
                    key={`${p.x},${p.y}`}
                    x={p.x - 1.6}
                    y={p.y - 1.6}
                    width={3.2}
                    height={3.2}
                    className="sk-geo sk-pt"
                    style={t(p.at)}
                  />
                ))}

                {DIMS.map((dim) => (
                  <g key={dim.text} className="sk-dim" style={t(dim.at)}>
                    {dim.lines ? <path d={dim.lines} /> : null}
                    <path
                      d={dim.dim}
                      markerEnd={`url(#${arrow})`}
                      markerStart={
                        dim.text.startsWith("R") ? undefined : `url(#${arrow})`
                      }
                    />
                    <text
                      x={dim.x}
                      y={dim.y}
                      textAnchor="middle"
                      transform={
                        dim.rotate ? `rotate(-90 ${dim.x} ${dim.y})` : undefined
                      }
                    >
                      {dim.text}
                    </text>
                  </g>
                ))}
              </svg>

              {LAYERS.map((i) => (
                <svg
                  key={i}
                  viewBox="-4 -14 240 160"
                  aria-hidden="true"
                  className="sk-layer"
                  style={{ "--i": i } as CSSProperties}
                >
                  <path
                    d={PROFILE}
                    className={i === LAYERS.length - 1 ? "sk-cap" : undefined}
                  />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center gap-4 text-[0.8125rem] text-fx-ink-faint tabular-nums">
        <span key={run} className="grid">
          <span className="sk-under">
            <span className="text-fx-ink">Sketch1</span> under constrained
          </span>
          <span className="sk-full">
            <span className="text-fx-ink">Sketch1</span> fully constrained
          </span>
          <span className="sk-ext">
            <span className="text-fx-ink">Extrude1</span> 24 mm
          </span>
        </span>
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          className="ml-auto border border-fx-line px-2 py-0.5 text-fx-ink-soft transition-colors hover:border-fx-select hover:text-fx-ink"
        >
          Redraw
        </button>
      </figcaption>
    </figure>
  );
};

export default Sketch;
