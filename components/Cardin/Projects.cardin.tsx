import type { ReactNode } from "react";

import type { Project } from "../../lib/github";
import { site } from "../../lib/site";
import { A, Com, File, FILES, Key, L, Num, Pu, Str } from "./Code.cardin";

const file = FILES[3];

// Fixed to UTC so the build-time render and the client render always agree.
const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const formatUpdated = (iso: string | null) => {
  if (!iso) return null;
  const parsed = Date.parse(iso);
  return Number.isNaN(parsed) ? null : monthFormatter.format(parsed);
};

/** The fields a project shows, in JSON order; empty ones are left out. */
const fieldsOf = (project: Project) => {
  const updated = formatUpdated(project.pushedAt);
  const fields: { name: string; value: ReactNode }[] = [
    { name: "name", value: <Str href={project.url}>{project.name}</Str> },
  ];
  if (project.description)
    fields.push({
      name: "description",
      value: <Str>{project.description}</Str>,
    });
  if (project.language)
    fields.push({ name: "language", value: <Str>{project.language}</Str> });
  if (project.homepage)
    fields.push({
      name: "site",
      value: (
        <Str href={project.homepage}>
          {project.homepage.replace(/^https?:\/\//, "")}
        </Str>
      ),
    });
  if (project.stars > 0)
    fields.push({ name: "stars", value: <Num>{project.stars}</Num> });
  if (updated) fields.push({ name: "updated", value: <Str>{updated}</Str> });
  return fields;
};

const Projects = ({ projects }: { projects: Project[] }) => {
  if (projects.length === 0) {
    return (
      <File {...file}>
        <L>
          <Com>{"// The GitHub API could not be reached for this build."}</Com>
        </L>
        <L>
          <Com>
            {"// "}
            <A href={site.github}>Browse the repositories directly</A>
          </Com>
        </L>
      </File>
    );
  }

  return (
    <File {...file}>
      <L>
        <Pu>[</Pu>
      </L>
      {projects.map((project, i) => {
        const fields = fieldsOf(project);
        return (
          <div key={project.id} className="blk">
            <L indent={1}>
              <Pu>{"{"}</Pu>
            </L>
            {fields.map((field, f) => (
              <L key={field.name} indent={2}>
                <Key>
                  <Pu>&quot;</Pu>
                  {field.name}
                  <Pu>&quot;</Pu>
                </Key>
                <Pu>: </Pu>
                {field.value}
                {f < fields.length - 1 ? <Pu>,</Pu> : null}
              </L>
            ))}
            <L indent={1}>
              <Pu>{i < projects.length - 1 ? "}," : "}"}</Pu>
            </L>
          </div>
        );
      })}
      <L>
        <Pu>]</Pu>
      </L>
    </File>
  );
};

export default Projects;
