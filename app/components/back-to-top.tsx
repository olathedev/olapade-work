"use client";

import { ArrowUpIcon } from "./icons";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })
      }
      className="group inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      Back to top
      <ArrowUpIcon className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
