import fs from "fs/promises";
import path from "path";

import { useCallback, useRef, useState } from "react";

import type { GetServerSideProps, NextPage } from "next";
import Script from "next/script";

import { Seo } from "../components/Misc/Seo.component";
import { Sheet } from "../components/Misc/Sheet.component";
import {
  DOCUMENTS,
  DOCUMENTS_DIR,
  type DocumentId,
  isGateBypassable,
  type Owner,
} from "../lib/documents";

type Listing = {
  id: DocumentId;
  label: string;
  size: string;
};

type ResumePageProps = {
  owner: Owner;
  siteKey: string | null;
  bypass: boolean;
  documents: Listing[];
};

type Status = "idle" | "verifying" | "ready" | "error";

const MESSAGES: Record<Status, string> = {
  idle: "Awaiting check",
  verifying: "Verifying",
  ready: "Cleared",
  error: "Check failed, try again",
};

// One gate, two people: /resume?for=dylan lists Dylan's file instead of Cardin's.
const COPY = {
  cardin: {
    title: "Documents | Cardin Nguyen",
    description: "Resume and references for Cardin Nguyen.",
    url: "https://cardin.nguyen.ink/resume",
    masthead: "cardin.nguyen.ink / documents",
    heading: "Resume and references.",
    noKeys: "The documents are locked on this deploy. Email me for a copy.",
  },
  dylan: {
    title: "Resume | Dylan Nguyen",
    description: "Dylan Nguyen's resume.",
    url: "https://dylan.nguyen.ink/resume?for=dylan",
    masthead: "dylan.nguyen.ink / resume",
    heading: "Resume.",
    noKeys:
      "The file is locked on this deploy. Message me on LinkedIn for a copy.",
  },
} as const;

const ResumePage: NextPage<ResumePageProps> = ({
  owner,
  siteKey,
  bypass,
  documents,
}) => {
  const [status, setStatus] = useState<Status>(bypass ? "ready" : "idle");
  const widget = useRef<HTMLDivElement>(null);

  const mountWidget = useCallback(() => {
    if (!siteKey || !widget.current || !window.turnstile) return;

    window.turnstile.render(widget.current, {
      sitekey: siteKey,
      // Follow whatever the reader picked, not just their system setting.
      theme:
        (document.documentElement.getAttribute("data-theme") as
          | "light"
          | "dark"
          | null) ?? "auto",
      callback: async (token) => {
        setStatus("verifying");

        try {
          const response = await fetch("/api/turnstile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token }),
          });

          setStatus(response.ok ? "ready" : "error");
        } catch {
          setStatus("error");
        }
      },
      "error-callback": () => setStatus("error"),
      "expired-callback": () => setStatus("idle"),
    });
  }, [siteKey]);

  const cleared = status === "ready";
  const copy = COPY[owner];

  return (
    <>
      <Seo
        title={copy.title}
        description={copy.description}
        url={copy.url}
        icon={owner === "dylan" ? "dn" : "n"}
        noIndex
      />

      {siteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={mountWidget}
        />
      ) : null}

      <main>
        <Sheet masthead={copy.masthead}>
          <h1 className="max-w-[16ch] text-[clamp(2.25rem,7vw,3.75rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-ink">
            {copy.heading}
          </h1>

          <div className="mt-6">
            <p className="label text-ink-faint" aria-live="polite">
              Status{" "}
              <span className={cleared ? "text-signal" : "text-ink"}>
                {bypass ? "Open, no keys configured" : MESSAGES[status]}
              </span>
            </p>

            {!bypass && siteKey ? <div ref={widget} className="mt-4" /> : null}

            {!bypass && !siteKey ? (
              <p className="mt-4 max-w-measure text-[0.9375rem] leading-[1.7]">
                {copy.noKeys}
              </p>
            ) : null}
          </div>

          <ul className="mt-8 border-b border-rule-soft">
            <li className="label flex items-baseline gap-4 border-b border-ink pb-3 text-ink-faint">
              <span className="flex-1">Document</span>
              <span className="w-16 text-right">Size</span>
            </li>

            {documents.map((entry) => {
              const row = (
                <>
                  <span className="label min-w-0 flex-1 text-ink">
                    {entry.label}
                  </span>
                  <span className="label w-16 text-right">{entry.size}</span>
                </>
              );

              return (
                <li key={entry.id} className="border-t border-rule-soft">
                  {cleared ? (
                    <a
                      href={`/api/documents/${entry.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-mx-4 flex items-baseline gap-4 px-4 py-5 transition-colors hover:bg-paper-sunk"
                    >
                      {row}
                    </a>
                  ) : (
                    <div
                      aria-disabled="true"
                      className="-mx-4 flex items-baseline gap-4 px-4 py-5 opacity-45"
                    >
                      {row}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Sheet>
      </main>
    </>
  );
};

export const getServerSideProps: GetServerSideProps<ResumePageProps> = async ({
  query,
}) => {
  const owner: Owner = query.for === "dylan" ? "dylan" : "cardin";
  const documents = await Promise.all(
    (Object.keys(DOCUMENTS) as DocumentId[])
      .filter((id) => DOCUMENTS[id].owner === owner)
      .map(async (id) => {
        const entry = DOCUMENTS[id];
        let size = "--";

        try {
          const stat = await fs.stat(path.join(DOCUMENTS_DIR, entry.file));
          size = `${Math.round(stat.size / 1024)} KB`;
        } catch {
          // A missing file should grey the row out, not break the page.
        }

        return { id, label: entry.label, size };
      }),
  );

  return {
    props: {
      owner,
      siteKey: process.env.CF_KEY ?? null,
      bypass: isGateBypassable(),
      documents,
    },
  };
};

export default ResumePage;
