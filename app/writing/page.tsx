import type { Metadata } from "next";
import { TextIcon } from "../components/icons";
import { PlatformGrid } from "../components/platform-card";
import { platforms } from "../lib/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "Where I write about building products.",
};

export default function WritingPage() {
  return (
    <main className="page-wrap pt-6 pb-24">
      <h1 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
        <TextIcon className="size-4 text-muted" />
        Writing
      </h1>
      <p className="mt-1 text-[13px] text-muted">Where I write about building products.</p>
      <div className="mt-8">
        <PlatformGrid platforms={platforms} />
      </div>
    </main>
  );
}
