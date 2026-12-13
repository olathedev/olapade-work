import Image from "next/image";
import type { Project } from "../lib/projects";
import { ProjectVideo } from "./project-video";

/**
 * The project's demo clip or screenshot as a floating window, centred on its
 * parent. Pass `lift` to raise it a little when a parent `.group` is hovered.
 */
export function ProjectMedia({
  project,
  width,
  sizes,
  lift = false,
  priority = false,
}: {
  project: Project;
  /** Window width, as a Tailwind class, e.g. w-[84%]. */
  width: string;
  sizes: string;
  lift?: boolean;
  priority?: boolean;
}) {
  const base = `absolute top-1/2 left-1/2 ${width} -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-background shadow-[0_18px_40px_-12px_rgb(0_0_0/0.5)]`;
  const hover = lift
    ? " transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[calc(50%+6px)]"
    : "";

  if (project.video) {
    return (
      <div className={`${base}${hover} aspect-[16/10]`}>
        <ProjectVideo {...project.video} label={`${project.name} demo`} />
      </div>
    );
  }
  if (!project.shot) {
    if (!project.icon) return null;
    // Same box as a window, without the frame: the icon floats on its own.
    return (
      <div
        className={`absolute top-1/2 left-1/2 ${width} -translate-x-1/2 -translate-y-1/2${hover}`}
      >
        <Image
          src={project.icon}
          alt={`${project.name} app icon`}
          sizes="(min-width: 1024px) 240px, 40vw"
          priority={priority}
          className="mx-auto block h-auto w-[44%] drop-shadow-[0_22px_28px_rgb(0_0_0/0.4)]"
        />
      </div>
    );
  }
  return (
    <div className={`${base}${hover}`}>
      <Image
        src={project.shot}
        alt={`${project.name} screenshot`}
        placeholder="blur"
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}
