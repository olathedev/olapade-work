import type { Metadata } from "next";
import { GridIcon } from "../components/icons";
import { WorkGrid } from "../components/work-grid";
import { projects } from "../lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Everything I've built and shipped.",
};

export default function WorkPage() {
  return (
    <main className="page-wrap pt-6 pb-24">
      <h1 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
        <GridIcon className="size-4 text-muted" />
        Work
      </h1>
      <p className="mt-1 text-[13px] text-muted">
        Everything I’ve built and shipped.
      </p>
      <div className="mt-8">
        <WorkGrid projects={projects} />
      </div>
    </main>
  );
}
