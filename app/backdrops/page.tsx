// Temporary: every backdrop side by side, to pick one per project. Delete
// this folder once they're chosen.
import type { Metadata } from "next";
import { Backdrop, backdrops, type BackdropName } from "../components/backdrop";
import { projects } from "../lib/projects";

export const metadata: Metadata = { title: "Backdrops", robots: { index: false } };

export default function BackdropsPage() {
  const names = Object.keys(backdrops) as BackdropName[];

  return (
    <main className="page-wrap pt-6 pb-24">
      <h1 className="text-lg font-semibold tracking-tight">Backdrops</h1>
      <p className="mt-1 text-[13px] text-muted">
        Pick one per project in app/lib/projects.ts.
      </p>

      <div className="mt-8 grid gap-x-4 gap-y-8 sm:grid-cols-2">
        {names.map((name) => {
          const usedBy = projects.find((p) => p.backdrop === name);
          return (
            <figure key={name}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Backdrop name={name} />
              </div>
              <figcaption className="mt-2 flex justify-between text-[13px]">
                <span className="font-medium">{name}</span>
                <span className="text-muted">{usedBy ? usedBy.name : "unused"}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </main>
  );
}
