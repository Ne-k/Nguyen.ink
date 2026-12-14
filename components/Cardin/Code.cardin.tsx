import type { CSSProperties, ReactNode } from "react";

import {
  VscChevronRight,
  VscFilePdf,
  VscJson,
  VscMarkdown,
} from "../Misc/Icons.collection";

type Kids = { children?: ReactNode };

export type Kind = "md" | "ts" | "json" | "pdf";

// Every section is a file in the editor; the explorer and the tabs are built from this list.
export const FILES = [
  { id: "top", name: "README.md", title: "Cardin Nguyen", kind: "md" },
  { id: "about", name: "about.md", title: "About me", kind: "md" },
  { id: "skills", name: "skills.ts", title: "What I work with", kind: "ts" },
  {
    id: "projects",
    name: "projects.json",
    title: "Things I have built",
    kind: "json",
  },
  {
    id: "offline",
    name: "life.md",
    title: "When I'm not writing code",
    kind: "md",
  },
  { id: "contact", name: "contact.ts", title: "Say hello", kind: "ts" },
] as const satisfies readonly {
  id: string;
  name: string;
  title: string;
  kind: Kind;
}[];

/** The file-type icons VS Code puts beside a name, in the language's own colour. */
export const FileIcon = ({ kind }: { kind: Kind }) => {
  if (kind === "ts")
    return (
      <span
        aria-hidden="true"
        className="w-4 shrink-0 text-center font-sans text-[0.5625rem] font-bold text-od-blue"
      >
        TS
      </span>
    );
  const Icon = { md: VscMarkdown, json: VscJson, pdf: VscFilePdf }[kind];
  const colour = {
    md: "text-od-blue",
    json: "text-od-yellow",
    pdf: "text-od-red",
  }[kind];
  return <Icon aria-hidden="true" className={`size-4 shrink-0 ${colour}`} />;
};

/**
 * One logical line. A long one wraps, but keeps a single number, the way word wrap does in the
 * editor. An empty one is a blank line.
 */
export const L = ({ children, indent = 0 }: Kids & { indent?: number }) => (
  <div
    className="ln"
    style={indent ? ({ "--in": indent } as CSSProperties) : undefined}
  >
    {children}
  </div>
);

// Syntax colours. Punctuation is hidden from screen readers so code reads as words, not symbols.
export const Pu = ({ children }: Kids) => (
  <span aria-hidden="true" className="tk-pu">
    {children}
  </span>
);
export const Kw = ({ children }: Kids) => (
  <span className="tk-kw">{children}</span>
);
export const Key = ({ children }: Kids) => (
  <span className="tk-key">{children}</span>
);
export const Num = ({ children }: Kids) => (
  <span className="tk-num">{children}</span>
);
export const Com = ({ children }: Kids) => (
  <span className="tk-com">{children}</span>
);

const external = (href: string) =>
  /^https?:/.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : undefined;

/** A string literal; with `href` the text inside the quotes is a link. */
export const Str = ({ children, href }: Kids & { href?: string }) => (
  <span className="tk-str">
    <span aria-hidden="true">&quot;</span>
    {href ? (
      <a href={href} className="tk-a" {...external(href)}>
        {children}
      </a>
    ) : (
      children
    )}
    <span aria-hidden="true">&quot;</span>
  </span>
);

/** A Markdown heading, with its hashes. Sized up beyond what an editor would, so the page scans. */
export const H = ({
  level,
  as: Tag = "h3",
  children,
}: Kids & { level: number; as?: "h1" | "h2" | "h3" | "p" }) => (
  <Tag className={`tk-h tk-h${level}`}>
    <span aria-hidden="true" className="tk-hm">
      {"#".repeat(level)}{" "}
    </span>
    {children}
  </Tag>
);

/** Text that types itself in on load, one character at a time; screen readers get it whole. */
export const Typed = ({ text }: { text: string }) => (
  <>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true" className="tk-type">
      {[...text].map((char, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {char}
        </span>
      ))}
    </span>
  </>
);

export const B = ({ children }: Kids) => (
  <strong className="tk-b">
    <span aria-hidden="true">**</span>
    {children}
    <span aria-hidden="true">**</span>
  </strong>
);

/** A Markdown link, shown as its bracketed text; the target is left off to keep the line readable. */
export const A = ({ href, children }: Kids & { href: string }) => (
  <span>
    <Pu>[</Pu>
    <a href={href} className="tk-a" {...external(href)}>
      {children}
    </a>
    <Pu>]</Pu>
  </span>
);

type FileProps = Kids & {
  id: string;
  name: string;
  title: string;
  kind: Kind;
  /** Rendered beside the code on wide screens, above it on narrow ones (a Markdown preview). */
  aside?: ReactNode;
  /** README carries the page's h1, so its breadcrumb must not be a heading above it. */
  crumbIsHeading?: boolean;
};

/** A file open in the editor: a sticky breadcrumb, then numbered lines. */
export const File = ({
  id,
  name,
  title,
  kind,
  aside,
  crumbIsHeading = true,
  children,
}: FileProps) => {
  const Crumb = crumbIsHeading ? "h2" : "p";
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-file`}
      className="wb-file"
    >
      <Crumb id={`${id}-file`} className="wb-crumbs">
        <span aria-hidden="true">src</span>
        <VscChevronRight aria-hidden="true" className="size-3.5" />
        <FileIcon kind={kind} />
        <span className="text-od-fg">{name}</span>
        <span className="sr-only">: {title}</span>
      </Crumb>
      {aside ? (
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="lg:order-last">{aside}</div>
          <div className="ed" data-kind={kind}>
            {children}
          </div>
        </div>
      ) : (
        <div className="ed" data-kind={kind}>
          {children}
        </div>
      )}
    </section>
  );
};
