import type { NextPage } from "next";

import { DiscordEmbed } from "../../components/Misc/DiscordEmbed.component";
import { DylanWorkspace } from "../../components/Dylan";
import { dylan, education, jobs } from "../../components/Dylan/resume.data";
import { Seo } from "../../components/Misc/Seo.component";
import { buttons, headline } from "../../lib/discord";

const DESCRIPTION =
  "Dylan Nguyen, mechanical engineering student at Oregon State. Project lead at the OPEnS Lab, previously at Curtiss-Wright and the U.S. Army Corps of Engineers.";

const DylanPage: NextPage = () => {
  return (
    <>
      <Seo
        title="Dylan Nguyen | Mechanical Engineering"
        description={DESCRIPTION}
        url={dylan.url}
        image="https://nguyen.ink/assests/og-nguyen.png"
        imageAlt="nguyen.ink"
        icon="dn"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: dylan.name,
          url: dylan.url,
          jobTitle: jobs[0].role,
          affiliation: { "@type": "Organization", name: jobs[0].org },
          alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Portland",
            addressRegion: "OR",
          },
          sameAs: [dylan.linkedin],
        }}
      />

      <DiscordEmbed
        pieces={[
          headline(
            dylan.name,
            dylan.url,
            [
              "Mechanical engineering, Oregon State University",
              `${jobs[0].role} at the OPEnS Lab`,
            ],
            { label: "LinkedIn", url: dylan.linkedin },
            2,
          ),
          buttons({ label: "nguyen.ink", url: "https://nguyen.ink" }),
        ]}
      />

      <DylanWorkspace />
    </>
  );
};

export default DylanPage;
