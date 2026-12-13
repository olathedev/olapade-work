import type { Project } from "../lib/projects";
import { ProjectCard } from "./project-card";

/** Project cards: three per row on desktop, two on tablets, one on phones. */
export function WorkGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
