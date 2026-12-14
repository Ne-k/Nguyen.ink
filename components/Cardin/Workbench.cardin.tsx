import { useState, type ReactNode } from "react";

import { useScrollSpy } from "../../lib/scrollSpy";
import { site } from "../../lib/site";
import {
  FaLinkedinIn,
  VscCheck,
  VscError,
  VscFiles,
  VscGithubAlt,
  VscMail,
  VscSourceControl,
  VscWarning,
} from "../Misc/Icons.collection";
import { ThemeToggle } from "../Misc/ThemeToggle.component";
import { FileIcon, FILES } from "./Code.cardin";
import Minimap from "./Minimap.cardin";
import NowPlaying from "./NowPlaying.cardin";

const ACTIVITY = [
  { label: "GitHub", url: site.github, Icon: VscGithubAlt },
  { label: "LinkedIn", url: site.linkedin, Icon: FaLinkedinIn },
  { label: "Email", url: `mailto:${site.email}`, Icon: VscMail },
];

/** The VS Code window around the page: title bar, activity bar, explorer, tabs, status bar. */
const Workbench = ({ children }: { children: ReactNode }) => {
  const [explorer, setExplorer] = useState(true);

  // The explorer and the tabs both follow the section in view, like the active editor would.
  useScrollSpy(".wb-spy a[href^='#']", ".wb-tabs");

  return (
    <div className="wb min-h-screen bg-od-bg text-od-fg">
      <a
        href="#main"
        className="sr-only z-50 bg-od-side px-3 py-2 text-od-strong focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 grid h-9 grid-cols-[1fr_auto_1fr] items-center border-b border-od-line bg-od-side px-3 text-[0.8125rem]">
        <a
          href="https://nguyen.ink"
          className="justify-self-start text-od-muted transition-colors hover:text-od-strong"
        >
          nguyen.ink
        </a>
        <p className="hidden text-od-muted sm:block">cardin.nguyen.ink</p>
        <div className="justify-self-end">
          <ThemeToggle />
        </div>
      </header>

      <div className="md:grid md:grid-cols-[3rem_auto_minmax(0,1fr)]">
        <nav
          aria-label="Activity bar"
          className="sticky top-9 hidden h-[calc(100dvh-3.75rem)] flex-col items-center border-r border-od-line bg-od-bg md:flex"
        >
          <button
            type="button"
            aria-label="Explorer"
            aria-pressed={explorer}
            aria-controls="explorer"
            onClick={() => setExplorer((open) => !open)}
            className="wb-act"
          >
            <VscFiles aria-hidden="true" className="size-6" />
          </button>
          {ACTIVITY.map(({ label, url, Icon }) => (
            <a
              key={label}
              href={url}
              aria-label={label}
              title={label}
              className="wb-act"
              {...(url.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <Icon aria-hidden="true" className="size-5" />
            </a>
          ))}
        </nav>

        <nav
          id="explorer"
          aria-label="Explorer"
          className={`sticky top-9 hidden h-[calc(100dvh-3.75rem)] w-56 overflow-y-auto border-r border-od-line bg-od-side text-[0.8125rem] ${explorer ? "md:block" : ""}`}
        >
          <p className="px-5 py-2.5 text-[0.6875rem] text-od-muted">EXPLORER</p>
          <div className="wb-tree wb-spy">
            <details open>
              <summary className="font-semibold text-od-strong">
                CARDIN.NGUYEN.INK
              </summary>
              <details open>
                <summary>src</summary>
                <ul>
                  {FILES.map((file) => (
                    <li key={file.id}>
                      <a href={`#${file.id}`}>
                        <FileIcon kind={file.kind} />
                        {file.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="wb-root-file"
              >
                <FileIcon kind="pdf" />
                resume.pdf
              </a>
            </details>
          </div>
        </nav>

        <div className="min-w-0">
          <nav
            aria-label="Open files"
            className="sticky top-9 z-30 border-b border-od-line bg-od-side"
          >
            <div className="wb-tabs wb-spy flex overflow-x-auto">
              {FILES.map((file) => (
                <a key={file.id} href={`#${file.id}`} className="wb-tab">
                  <FileIcon kind={file.kind} />
                  {file.name}
                </a>
              ))}
            </div>
            <span aria-hidden="true" className="wb-progress" />
          </nav>

          <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_4.5rem]">
            <main id="main" className="min-w-0 pb-6">
              {children}
            </main>
            <Minimap />
          </div>
        </div>
      </div>

      <footer className="fixed inset-x-0 bottom-0 z-40 flex h-6 items-center gap-4 border-t border-od-line bg-od-side px-3 text-[0.75rem] text-od-status">
        <span className="flex shrink-0 items-center gap-1">
          <VscSourceControl aria-hidden="true" />
          main
        </span>
        <span className="flex shrink-0 items-center gap-1">
          <VscError aria-hidden="true" />0
          <VscWarning aria-hidden="true" className="ml-1.5" />0
          <span className="sr-only">problems</span>
        </span>
        <NowPlaying variant="status" />
        <span className="ml-auto hidden shrink-0 items-center gap-1 sm:flex">
          <VscCheck aria-hidden="true" />
          Open to internships
        </span>
      </footer>
    </div>
  );
};

export default Workbench;
