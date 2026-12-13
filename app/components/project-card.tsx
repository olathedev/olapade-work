import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "../lib/projects";
import { Backdrop } from "./backdrop";
import { ProjectMedia } from "./project-media";

/**
 * A project as a grainy gradient with its demo clip or screenshot floating on
 * top, and a short caption. On hover the clip lifts and a line in the
 * product's brand colour slides in along the bottom. The card opens the
 * project's case study.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article id={project.id} className="scroll-mt-6">
      <Link
        href={`/work/${project.id}`}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        style={{ "--tint": project.tint } as CSSProperties}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-surface">
          <Backdrop name={project.backdrop} />
          <ProjectMedia
            project={project}
            width="w-[84%]"
            sizes="(min-width: 1024px) 260px, (min-width: 640px) 42vw, 84vw"
            lift
          />
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 z-10 h-[3px] origin-left scale-x-0 bg-(--tint) transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
          />
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-3">
          <h3 className="text-[14px] font-medium text-foreground">
            {project.name}
            <span
              aria-hidden
              className="ml-1 inline-block text-muted opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
            >
              →
            </span>
          </h3>
          <span className="shrink-0 text-[12px] text-muted tabular-nums">
            {project.org && <>{project.org} · </>}
            {project.year}
          </span>
        </div>
        <p className="mt-0.5 line-clamp-2 text-[13px] leading-5 text-muted">
          {project.description}
        </p>
      </Link>
    </article>
  );
}
