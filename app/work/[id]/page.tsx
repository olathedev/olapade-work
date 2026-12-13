import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Backdrop } from "../../components/backdrop";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DocumentIcon,
  DownloadIcon,
  GitHubIcon,
  GlobeIcon,
} from "../../components/icons";
import { ProjectMedia } from "../../components/project-media";
import { caseStudies, type ProjectLink } from "../../lib/case-studies";
import { projects } from "../../lib/projects";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: project.name,
    description: caseStudies[id]?.summary ?? project.description,
  };
}

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

const linkIcons = {
  site: GlobeIcon,
  github: GitHubIcon,
  "case-study": DocumentIcon,
  download: DownloadIcon,
};

function linkLabel(link: ProjectLink) {
  if (link.label) return link.label;
  return link.kind === "github" ? "GitHub" : host(link.url);
}
const label = "text-[11px] font-medium tracking-[0.18em] text-muted uppercase";

export default async function CaseStudyPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const study = caseStudies[id];
  const next = projects[(index + 1) % projects.length];
  const links = study?.links ?? [{ kind: "site", url: project.url } satisfies ProjectLink];

  const facts = [
    study?.role && { term: "Role", value: study.role },
    { term: study?.timeline ? "Timeline" : "Year", value: study?.timeline ?? String(project.year) },
    (study?.team ?? project.org) && { term: "Team", value: study?.team ?? project.org },
    study?.stack && { term: "Stack", value: study.stack.join(", ") },
  ].filter(Boolean) as { term: string; value: string }[];

  return (
    <main
      className="page-wrap pt-6 pb-24"
      style={{ "--tint": project.tint } as CSSProperties}
    >
      <Link
        href="/work"
        className="group inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-foreground"
      >
        <ArrowRightIcon className="size-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5" />
        All work
      </Link>

      <header className="mt-10 max-w-[35rem] motion-safe:animate-rise">
        <p className={label}>
          Case study · {String(index + 1).padStart(2, "0")}
        </p>
        <h1 className="mt-3 text-[28px] leading-tight font-semibold tracking-tight">
          {project.name}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          {study?.summary ?? project.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
          {links.map((link) => {
            const Icon = linkIcons[link.kind];
            return (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-foreground"
                >
                  <Icon className="size-3.5 text-muted transition-colors group-hover:text-foreground" />
                  <span className="underline decoration-underline decoration-1 underline-offset-4 transition-colors group-hover:decoration-foreground">
                    {linkLabel(link)}
                  </span>
                  <ArrowUpRightIcon className="size-3 text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </a>
              </li>
            );
          })}
        </ul>
      </header>

      <div className="relative mt-10 aspect-[16/10] overflow-hidden bg-surface motion-safe:animate-rise motion-safe:[animation-delay:120ms] sm:aspect-[16/9]">
        <Backdrop name={project.backdrop} />
        <ProjectMedia
          project={project}
          width="w-[80%] sm:w-[72%]"
          sizes="(min-width: 1024px) 700px, 80vw"
          priority
        />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-(--tint)" />
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.term}>
            <dt className={label}>{fact.term}</dt>
            <dd className="mt-1.5 text-[13px] leading-5 text-foreground">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {study && (
        <div className="mt-16 space-y-12">
          {study.sections.map((section, i) => (
            <section
              key={section.title}
              className="grid gap-x-12 gap-y-3 lg:grid-cols-[15rem_minmax(0,35rem)]"
            >
              <h2 className="text-[14px] font-medium text-foreground">
                <span className="mr-3 text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <div className="space-y-4 text-[15px] leading-relaxed text-muted">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <Link
        href={`/work/${next.id}`}
        className="group mt-24 grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_16rem]"
        style={{ "--tint": next.tint } as CSSProperties}
      >
        <div>
          <p className={label}>Next project</p>
          <p className="mt-2 flex items-center gap-2 text-[22px] font-semibold tracking-tight">
            {next.name}
            <ArrowRightIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
          </p>
          <p className="mt-1 max-w-[35rem] text-[13px] leading-5 text-muted">
            {next.description}
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-surface">
          <Backdrop name={next.backdrop} />
          <ProjectMedia project={next} width="w-[84%]" sizes="256px" lift />
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-(--tint) transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        </div>
      </Link>
    </main>
  );
}
