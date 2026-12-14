import Image from "next/image";

import { VscOpenPreview } from "../Misc/Icons.collection";
import { site } from "../../lib/site";
import { A, B, File, FILES, H, L, Pu, Typed } from "./Code.cardin";

const file = FILES[0];

// VS Code's side-by-side Markdown preview, which is where the portrait and the name live.
const Preview = () => (
  <aside
    aria-label="Preview"
    className="border-b border-od-line px-6 py-6 lg:sticky lg:top-[6.25rem] lg:border-b-0 lg:border-l"
  >
    <p className="flex items-center gap-2 text-[0.75rem] text-od-muted">
      <VscOpenPreview aria-hidden="true" className="size-4" />
      Preview README.md
    </p>
    <div className="mt-5 flex items-center gap-5 lg:block">
      <div className="relative size-28 shrink-0 border border-od-line bg-od-side lg:size-40">
        <Image
          src="/assests/avatar.png"
          alt="Portrait of Cardin Nguyen"
          fill
          sizes="(min-width: 1024px) 160px, 112px"
          className="object-cover"
          priority
        />
      </div>
      <div className="lg:mt-5">
        <h1 className="text-[1.75rem] leading-tight font-semibold text-od-strong">
          {site.name}
        </h1>
        <p className="mt-1 text-[0.9375rem] text-od-muted">
          Backend and security
        </p>
      </div>
    </div>
  </aside>
);

const Readme = () => (
  <File {...file} aside={<Preview />} crumbIsHeading={false}>
    <L>
      <H level={1} as="p">
        <Typed text="I build backends, then take them apart." />
        <span aria-hidden="true" className="wb-cursor wb-cursor-typed" />
      </H>
    </L>
    <L />
    <L>
      Hey, I&apos;m Cardin. Backend developer and cybersecurity student in{" "}
      {site.location}. Online I go by <B>Nek</B>, which is what most people who
      know me from the internet still call me.
    </L>
    <L />
    <L>
      I write mostly Python and TypeScript, keep a few Linux boxes alive, and
      spend my spare hours on penetration testing and forensics. Right now
      I&apos;m looking for an internship where I can do more of that.
    </L>
    <L />
    <L>
      <Pu>- </Pu>
      <A href={`mailto:${site.email}`}>Email me</A>
    </L>
    <L>
      <Pu>- </Pu>
      <A href={site.resume}>Resume</A>
    </L>
    <L>
      <Pu>- </Pu>
      <A href={site.github}>GitHub</A>
    </L>
  </File>
);

export default Readme;
