import { useRef } from "react";

import { useScrollSpy } from "../../lib/scrollSpy";
import { ThemeToggle } from "../Misc/ThemeToggle.component";
import Sketch from "./Sketch.dylan";
import Sheet from "./Sheet.dylan";
import { dylan, education, jobs, skills, type Feature } from "./resume.data";

/** Fusion's feature icons, redrawn small and in one colour. */
const Glyph = ({ name }: { name: Feature | "folder" | "body" }) => {
  const paths: Record<string, string> = {
    sketch: "M2.5 2.5h11v11h-11z M5 11 11 5",
    extrude: "M3 6 8 3.5 13 6v5l-5 2.5L3 11z M3 6l5 2.5L13 6 M8 8.5v5",
    body: "M3 6 8 3.5 13 6v5l-5 2.5L3 11z M3 6l5 2.5L13 6 M8 8.5v5",
    revolve: "M8 1.5v13 M10.5 4.2a4.5 4.5 0 1 1-5 0 M3.6 3.4l1.9.8-.6 2",
    fillet: "M3 2.5V8a5 5 0 0 0 5 5h5.5",
    plane: "M1.5 11.5 5.5 4.5h9l-4 7z",
    export: "M8 2v8 M5 5l3-3 3 3 M3 9v4.5h10V9",
    folder: "M1.5 4h4.5l1.5 1.5h7v7h-13z",
    share: "M4 8h0 M12 3.5h0 M12 12.5h0 M5.5 7.2l5-2.8 M5.5 8.8l5 2.8",
  };
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="size-4 shrink-0 fill-none stroke-current"
      strokeWidth={1.25}
      strokeLinejoin="round"
    >
      {name === "fx" ? (
        <text
          x="8"
          y="12"
          textAnchor="middle"
          className="fill-current stroke-none font-mono text-[9px] italic"
        >
          fx
        </text>
      ) : (
        <path d={paths[name]} />
      )}
    </svg>
  );
};

// The order everything appears down the page, which is also the order of the timeline.
const FEATURES: { id: string; label: string; feature: Feature }[] = [
  { id: "top", label: "Sketch1", feature: "sketch" },
  { id: "resume", label: "Resume", feature: "export" },
  ...jobs.map((job) => ({
    id: job.id,
    label: job.short,
    feature: job.feature,
  })),
  { id: "education", label: "Education", feature: "plane" },
  { id: "skills", label: "Skills", feature: "fx" },
  { id: "contact", label: "Contact", feature: "share" },
];

const VIEWS = [
  { id: "top", label: "Home" },
  { id: "resume", label: "Resume" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

// Preselection, as Fusion does it: point at something in the browser or the timeline and the
// matching part lights up everywhere else. Pure CSS; one rule per id so nothing runs on hover.
const PRESELECT = FEATURES.map(
  ({ id }) =>
    `.fx:has([data-pre=${id}]:is(:hover,:focus-visible)) [data-ref=${id}]`,
).join(",");

const Workspace = () => {
  const timeline = useRef<HTMLOListElement>(null);
  // where the last button press is heading, so presses during a smooth scroll keep stepping
  const pending = useRef<{ index: number; timer: number } | null>(null);

  useScrollSpy(".fx-spy a[href^='#']", ".fx-timeline");

  // The timeline's transport buttons: step the playhead a feature at a time, or to either end.
  const step = (to: "start" | "back" | "next" | "end") => {
    const links = [...(timeline.current?.querySelectorAll("a") ?? [])];
    // Worked out from where things sit right now, not from aria-current, which only catches up
    // when scrolling stops. A section counts as reached once it is under the sticky header.
    let at = -1;
    links.forEach((link, i) => {
      const top = document
        .getElementById(link.hash.slice(1))
        ?.getBoundingClientRect().top;
      if (top !== undefined && top <= 100) at = i;
    });
    if (pending.current) {
      at = pending.current.index;
      window.clearTimeout(pending.current.timer);
    }
    const index = {
      start: 0,
      back: Math.max(at - 1, 0),
      next: Math.min(at + 1, links.length - 1),
      end: links.length - 1,
    }[to];
    pending.current = {
      index,
      timer: window.setTimeout(() => (pending.current = null), 1200),
    };
    const target = document.getElementById(links[index].hash.slice(1));
    target?.scrollIntoView({ block: "start" });
    target?.focus({ preventScroll: true });
  };

  return (
    <div className="fx min-h-screen bg-fx-canvas text-fx-ink-soft">
      <style
        dangerouslySetInnerHTML={{
          __html: `${PRESELECT}{background-color:var(--fx-pre);box-shadow:inset 0 0 0 1px var(--color-fx-select)}`,
        }}
      />

      <a
        href="#main"
        className="sr-only z-50 bg-fx-panel px-3 py-2 text-fx-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 flex h-11 items-stretch border-b border-fx-line bg-fx-panel">
        <a
          href="https://nguyen.ink"
          className="hidden items-center border-r border-fx-line px-4 text-[0.75rem] text-fx-ink-faint transition-colors hover:text-fx-ink sm:flex"
        >
          nguyen.ink
        </a>
        <p className="flex items-center gap-2 border-r border-fx-line bg-fx-canvas px-4 text-[0.8125rem] whitespace-nowrap text-fx-ink">
          <Glyph name="body" />
          dylan-nguyen.f3d
        </p>
        <div className="ml-auto flex items-center px-3">
          <ThemeToggle />
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav
          aria-label="Browser"
          className="sticky top-11 hidden h-[calc(100dvh-5.5rem)] overflow-y-auto border-r border-fx-line bg-fx-panel lg:block"
        >
          <p className="border-b border-fx-line px-3 py-2 text-[0.6875rem] font-semibold tracking-[0.06em] text-fx-ink-faint">
            BROWSER
          </p>

          <div className="fx-tree fx-spy py-1 text-[0.8125rem]">
            <details open>
              <summary className="text-fx-ink">
                <Glyph name="body" />
                {dylan.name}
              </summary>
              <ul>
                <li>
                  <details>
                    <summary>
                      <Glyph name="folder" />
                      Document Settings
                    </summary>
                    <ul>
                      <li className="fx-leaf">Units: mm</li>
                      <li className="fx-leaf">{dylan.location}</li>
                    </ul>
                  </details>
                </li>
                <li>
                  <details open>
                    <summary>
                      <Glyph name="folder" />
                      Named Views
                    </summary>
                    <ul>
                      {VIEWS.map((view) => (
                        <li key={view.id}>
                          <a href={`#${view.id}`}>{view.label}</a>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
                <li>
                  <details open>
                    <summary>
                      <Glyph name="folder" />
                      Bodies ({jobs.length})
                    </summary>
                    <ul>
                      {jobs.map((job) => (
                        <li key={job.id}>
                          <a
                            href={`#${job.id}`}
                            data-pre={job.id}
                            data-ref={job.id}
                          >
                            <Glyph name="body" />
                            {job.short}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              </ul>
            </details>
          </div>
        </nav>

        <main id="main" className="fx-grid relative pb-14">
          <div
            aria-hidden="true"
            className="vc fixed top-16 right-6 z-10 hidden xl:block"
          >
            <div className="vc-cube">
              <span className="vc-face vc-front">FRONT</span>
              <span className="vc-face vc-back">BACK</span>
              <span className="vc-face vc-right">RIGHT</span>
              <span className="vc-face vc-left">LEFT</span>
              <span className="vc-face vc-top">TOP</span>
              <span className="vc-face vc-bottom">BOTTOM</span>
            </div>
          </div>

          <div className="mx-auto max-w-[44rem] px-5 sm:px-8">
            <section
              id="top"
              tabIndex={-1}
              data-ref="top"
              aria-labelledby="name"
              className="overflow-x-clip pt-8 pb-10 sm:pt-10"
            >
              <Sketch />

              <h1
                id="name"
                className="mt-8 text-[clamp(2.5rem,8vw,4rem)] leading-[0.95] font-semibold tracking-[-0.03em] text-fx-ink"
              >
                {dylan.name}
              </h1>
              <p className="mt-3 text-[1.0625rem] text-fx-ink">
                Mechanical engineering, Oregon State University
              </p>
              <p className="mt-6 max-w-[34rem] text-[1rem] leading-[1.7]">
                I have been machining, 3D printing and modeling parts in CAD for
                seven years. At Oregon State I study product design and
                manufacturing, and at the OPEnS Lab I lead a project developing
                new rain gauge technology.
              </p>
            </section>

            <section
              id="resume"
              tabIndex={-1}
              data-ref="resume"
              aria-labelledby="resume-heading"
              className="pb-10"
            >
              <h2 id="resume-heading" className="fx-h2">
                Resume
              </h2>

              {/* laid out like Fusion's Export dialog */}
              <div className="fx-export mt-6 border border-fx-line bg-fx-panel sm:grid sm:grid-cols-[15rem_minmax(0,1fr)]">
                <Sheet />
                <div className="flex flex-col">
                  <dl className="fx-props border-0">
                    <dt>Name</dt>
                    <dd>DN_Resume</dd>
                    <dt>Type</dt>
                    <dd>PDF (*.pdf)</dd>
                  </dl>
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-fx-line px-3 py-3">
                    <a
                      href={dylan.resume}
                      className="ml-auto bg-fx-select px-4 py-1.5 text-[0.875rem] font-medium text-fx-panel transition-opacity hover:opacity-90"
                    >
                      Download resume
                    </a>
                  </div>
                </div>
              </div>
            </section>

            <section
              id="experience"
              tabIndex={-1}
              aria-labelledby="experience-heading"
              className="border-t border-fx-line pt-8 pb-10"
            >
              <h2 id="experience-heading" className="fx-h2">
                Experience
              </h2>

              <div className="mt-6 space-y-6">
                {jobs.map((job) => (
                  <article
                    key={job.id}
                    id={job.id}
                    tabIndex={-1}
                    data-ref={job.id}
                    aria-labelledby={`${job.id}-role`}
                    className="-mx-3 px-3 py-4 transition-colors"
                  >
                    <div
                      data-pre={job.id}
                      className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
                    >
                      <span className="translate-y-[3px] text-fx-select">
                        <Glyph name={job.feature} />
                      </span>
                      <h3
                        id={`${job.id}-role`}
                        className="text-[1.125rem] font-semibold text-fx-ink"
                      >
                        {job.role}
                      </h3>
                      <p className="ml-auto text-[0.75rem] text-fx-ink-faint tabular-nums">
                        {job.dates}
                      </p>
                    </div>
                    <p className="mt-1 pl-8 text-[0.9375rem] text-fx-ink">
                      {job.org}, {job.place}
                    </p>
                    <div className="mt-3 space-y-3 pl-8 text-[0.9375rem] leading-[1.7]">
                      {job.body.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section
              id="education"
              tabIndex={-1}
              data-ref="education"
              aria-labelledby="education-heading"
              className="border-t border-fx-line pt-8 pb-10"
            >
              <h2 id="education-heading" className="fx-h2">
                Education
              </h2>

              {/* laid out like Fusion's Properties dialog */}
              <dl className="fx-props mt-6">
                <dt>Degree</dt>
                <dd>{education.degree}</dd>
                <dt>Option</dt>
                <dd>{education.option}</dd>
                <dt>School</dt>
                <dd>{education.school}</dd>
                <dt>Dates</dt>
                <dd className="tabular-nums">{education.dates}</dd>
                <dt>GPA</dt>
                <dd className="tabular-nums">{education.gpa}</dd>
                <dt>Thesis</dt>
                <dd>{education.thesis}</dd>
                <dt>Capstone</dt>
                <dd>{education.capstone}</dd>
              </dl>
            </section>

            <section
              id="skills"
              tabIndex={-1}
              data-ref="skills"
              aria-labelledby="skills-heading"
              className="border-t border-fx-line pt-8 pb-10"
            >
              <h2 id="skills-heading" className="fx-h2">
                Skills
              </h2>

              {/* laid out like Fusion's Change Parameters table */}
              <table className="fx-params mt-6">
                <thead>
                  <tr>
                    <th scope="col">Parameter</th>
                    <th scope="col">Expression</th>
                  </tr>
                </thead>
                <tbody>
                  {skills.map((skill) => (
                    <tr key={skill.name}>
                      <th scope="row">{skill.name}</th>
                      <td>{skill.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section
              id="contact"
              tabIndex={-1}
              data-ref="contact"
              aria-labelledby="contact-heading"
              className="border-t border-fx-line pt-8 pb-8"
            >
              <h2 id="contact-heading" className="fx-h2">
                Contact
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.7]">
                Message me on{" "}
                <a
                  href={dylan.linkedin}
                  className="text-fx-ink underline decoration-fx-select underline-offset-4 hover:decoration-2"
                >
                  LinkedIn
                </a>
                .
              </p>
            </section>
          </div>
        </main>
      </div>

      <nav
        aria-label="Timeline"
        className="fixed inset-x-0 bottom-0 z-40 flex h-11 items-center border-t border-fx-line bg-fx-panel"
      >
        <div className="flex shrink-0 items-center border-r border-fx-line px-1.5">
          {(
            [
              ["start", "Go to start", "M4 3.5v9 M12.5 3.5 6 8l6.5 4.5z"],
              ["back", "Previous", "M11.5 3.5 5 8l6.5 4.5z"],
              ["next", "Next", "M4.5 3.5 11 8l-6.5 4.5z"],
              ["end", "Go to end", "M12 3.5v9 M3.5 3.5 10 8l-6.5 4.5z"],
            ] as const
          ).map(([to, label, d]) => (
            <button
              key={to}
              type="button"
              aria-label={label}
              onClick={() => step(to)}
              className="grid size-8 place-items-center text-fx-ink-soft transition-colors hover:bg-fx-canvas hover:text-fx-ink"
            >
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="size-3.5 fill-current stroke-current"
                strokeWidth={1.25}
                strokeLinejoin="round"
              >
                <path d={d} />
              </svg>
            </button>
          ))}
        </div>

        <ol
          ref={timeline}
          className="fx-timeline fx-spy flex min-w-0 items-center gap-1 overflow-x-auto px-3"
        >
          {FEATURES.map((f) => (
            <li key={f.id}>
              <a
                href={`#${f.id}`}
                title={f.label}
                data-pre={f.id}
                data-ref={f.id}
              >
                <Glyph name={f.feature} />
                <span className="lg:sr-only">{f.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
};

export default Workspace;
